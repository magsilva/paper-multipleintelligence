import * as fs from 'fs';
import * as path from 'path';
import * as dotenv from 'dotenv';
import { GoogleGenerativeAI } from '@google/generative-ai';
import Anthropic from '@anthropic-ai/sdk';
import {
  ArtigoService,
  LlmFactory,
  formatarCategoriaProblema,
  formatarOrigemRelacaoTim,
  isExtracaoV2,
  isExtracaoV2Completa,
  normalizarMetricas,
  obterBeneficiosArtigo,
  obterDesafiosLimitacoesArtigo,
  obterProblemasAvaliador,
  temExtracaoValida,
  validarCompletudeExtracao,
} from '../src/index.ts';
import type { ArtigoInfo, DossieArtigo, ExtracaoResultado, ILlmService } from '../src/index.ts';

dotenv.config({ quiet: true });

// ============================================================================
// Tipagens
// ============================================================================

interface ExtracaoConsolidadaDossie {
  id: string;
  titulo: string;
  nomeArquivo: string;
  origemAnthropic: 'CACHE_PASSADA3' | 'NOVA_EXTRACAO' | 'FALHA';
  origemGemini: 'CACHE_PASSADA3' | 'NOVA_EXTRACAO' | 'FALHA';
  complementadoPeloGemini: boolean;
  notasConsolidacao: string;
  extracaoAnthropic?: ExtracaoResultado;
  extracaoGemini?: ExtracaoResultado;
  extracaoConsolidada: ExtracaoResultado;
  dataConsolidacao: string;
}

// ============================================================================
// Utilitários
// ============================================================================

const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

function parseLinhaCsv(linha: string, delimitador: string): string[] {
  const resultado: string[] = [];
  let atual = '';
  let dentroDeAspas = false;

  for (let i = 0; i < linha.length; i++) {
    const char = linha[i];
    if (char === '"') {
      if (dentroDeAspas && linha[i + 1] === '"') {
        atual += '"';
        i++;
      } else {
        dentroDeAspas = !dentroDeAspas;
      }
    } else if (char === delimitador && !dentroDeAspas) {
      resultado.push(atual.trim());
      atual = '';
    } else {
      atual += char;
    }
  }
  resultado.push(atual.trim());
  return resultado.map(c => c.replace(/^"|"$/g, '').trim());
}

function escaparCsv(valor: string): string {
  const limpo = (valor || '').replace(/\r?\n/g, ' | ').replace(/\s+/g, ' ').trim();
  return `"${limpo.replace(/"/g, '""')}"`;
}

function carregarIdsAceitosVeredito(caminhoCsv: string): Array<{ id: string; titulo: string }> {
  if (!fs.existsSync(caminhoCsv)) {
    throw new Error(`Arquivo de veredito final não encontrado: ${caminhoCsv}. Execute 'npm run veredito' / 'npm run exportar:sheets' antes.`);
  }

  const linhas = fs.readFileSync(caminhoCsv, 'utf8')
    .replace(/^\uFEFF/, '')
    .split(/\r?\n/)
    .filter(l => l.trim().length > 0);

  if (linhas.length < 2) return [];

  const delim = linhas[0].includes(';') ? ';' : ',';
  const cabecalho = parseLinhaCsv(linhas[0], delim);
  const idxId = cabecalho.findIndex(c => c.toLowerCase().includes('id'));
  const idxTitulo = cabecalho.findIndex(c => c.toLowerCase().includes('titulo'));
  const idxStatus = cabecalho.findIndex(c => c.toLowerCase().includes('status'));

  const aceitos: Array<{ id: string; titulo: string }> = [];
  for (let i = 1; i < linhas.length; i++) {
    const cols = parseLinhaCsv(linhas[i], delim);
    const id = cols[idxId] || '';
    const status = (cols[idxStatus] || '').toLowerCase();
    if (id && (status.includes('aceito') || status.includes('aprov'))) {
      aceitos.push({ id, titulo: cols[idxTitulo] || `Artigo ${id}` });
    }
  }
  return aceitos;
}

function buscarExtracaoEmCache(pastaDados: string, id: string, exigirV2 = false): ExtracaoResultado | null {
  if (!fs.existsSync(pastaDados)) return null;
  const arquivo = fs.readdirSync(pastaDados).find(f => f.startsWith(`${id}_`) && f.endsWith('.json'));
  if (!arquivo) return null;
  try {
    const dossie = JSON.parse(fs.readFileSync(path.join(pastaDados, arquivo), 'utf8')) as DossieArtigo;
    if (temExtracaoValida(dossie.extracao)) {
      if (exigirV2) {
        if (!isExtracaoV2Completa(dossie.extracao)) {
          if (isExtracaoV2(dossie.extracao)) {
            console.warn(`   ⚠️ Cache v2 incompleto/truncado detectado em ${path.basename(pastaDados)} para ID ${id} (${validarCompletudeExtracao(dossie.extracao).join('; ')}). Será reextraído.`);
          }
          return null;
        }
      }
      return dossie.extracao!;
    }
  } catch {
    return null;
  }
  return null;
}

// ============================================================================
// Consolidação Semântica (Anthropic Principal + Complementação Gemini)
// ============================================================================

function extrairJsonSeguro<T>(textoBruto: string): T {
  const tentarParse = (str: string): T => {
    const limpo = str.replace(/,\s*([\]}])/g, '$1');
    return JSON.parse(limpo) as T;
  };

  try {
    return tentarParse(textoBruto.trim());
  } catch {}

  const matchBloco = textoBruto.match(/```(?:json)?\s*([\s\S]*?)\s*```/);
  if (matchBloco?.[1]) {
    try {
      return tentarParse(matchBloco[1].trim());
    } catch {}
  }

  const primeiro = textoBruto.indexOf('{');
  const ultimo = textoBruto.lastIndexOf('}');
  if (primeiro !== -1 && ultimo > primeiro) {
    try {
      return tentarParse(textoBruto.substring(primeiro, ultimo + 1));
    } catch {}
  }

  if (primeiro !== -1) {
    let sub = textoBruto.substring(primeiro).trim();
    let inString = false;
    let escaped = false;
    const stack: string[] = [];
    for (let i = 0; i < sub.length; i++) {
      const c = sub[i];
      if (escaped) {
        escaped = false;
        continue;
      }
      if (c === '\\' && inString) {
        escaped = true;
        continue;
      }
      if (c === '"') {
        inString = !inString;
      } else if (!inString) {
        if (c === '{') stack.push('}');
        else if (c === '[') stack.push(']');
        else if ((c === '}' || c === ']') && stack[stack.length - 1] === c) stack.pop();
      }
    }
    if (inString) sub += '"';
    sub = sub.replace(/,\s*([\]}])/g, '$1').replace(/,\s*$/, '');
    while (stack.length > 0) sub += stack.pop();
    sub = sub.replace(/,\s*([\]}])/g, '$1');
    return tentarParse(sub);
  }

  throw new Error(`Resposta não contém JSON válido: ${textoBruto.substring(0, 200)}`);
}

async function chamarLlmConsolidacao(prompt: string, forcarGemini = false): Promise<{ texto: string; truncou: boolean }> {
  if (!forcarGemini && process.env.ANTHROPIC_API_KEY) {
    const client = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY });
    const modelName =
      process.env.ANTHROPIC_MODEL_CONSOLIDACAO ||
      process.env.ANTHROPIC_MODEL ||
      'claude-3-5-sonnet-latest';
    const maxTokens = parseInt(process.env.ANTHROPIC_MAX_TOKENS_EXTRACAO || '64000', 10);
    const niveis = Array.from(new Set([maxTokens, 32768, 16384, 8192].filter(t => t <= maxTokens)));

    for (const tokensTentativa of niveis) {
      try {
        const params: Anthropic.MessageCreateParamsNonStreaming = {
          model: modelName,
          max_tokens: tokensTentativa,
          messages: [{ role: 'user', content: prompt }],
        };
        const res = tokensTentativa > 8192
          ? await client.messages.stream(params).finalMessage()
          : await client.messages.create(params);
        const bloco = res.content.find(c => c.type === 'text');
        const texto = bloco && 'text' in bloco ? bloco.text : '{}';
        return { texto, truncou: res.stop_reason === 'max_tokens' };
      } catch (err: any) {
        const isLimiteTokens = err?.status === 400 && /max_tokens/i.test(String(err?.message || err));
        if (isLimiteTokens && tokensTentativa !== niveis[niveis.length - 1]) {
          continue;
        }
        throw err;
      }
    }
  }

  if (process.env.GEMINI_API_KEY) {
    const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
    const modelName = process.env.GEMINI_MODEL || 'gemini-2.5-flash';
    const model = genAI.getGenerativeModel({
      model: modelName,
      generationConfig: { responseMimeType: 'application/json', temperature: 0.1 },
    });
    const res = await model.generateContent(prompt);
    const finishReason = res.response.candidates?.[0]?.finishReason;
    return { texto: res.response.text(), truncou: finishReason === 'MAX_TOKENS' };
  }

  throw new Error('Nenhuma API key configurada no .env para consolidar as extrações.');
}

async function consolidarExtracoes(
  id: string,
  anthropicData: ExtracaoResultado | null,
  geminiData: ExtracaoResultado | null
): Promise<{ consolidada: ExtracaoResultado; complementado: boolean; notas: string }> {
  if (anthropicData && !geminiData) {
    return {
      consolidada: anthropicData,
      complementado: false,
      notas: 'Utilizada extração integral da Anthropic (Gemini indisponível).',
    };
  }
  if (!anthropicData && geminiData) {
    return {
      consolidada: geminiData,
      complementado: true,
      notas: 'Utilizada extração integral do Gemini (Anthropic indisponível).',
    };
  }
  if (!anthropicData && !geminiData) {
    throw new Error(`Nenhuma extração disponível para o artigo ${id}.`);
  }

  const prompt = `Você é um pesquisador sênior de Revisão Sistemática da Literatura (RSL).
Sua tarefa é gerar UMA ÚNICA extração consolidada (schema v2) para o Artigo ID ${id}, usando:
1. A extração da **ANTHROPIC** como BASE PRINCIPAL (por ter maior rigor e granularidade técnica);
2. A extração do **GEMINI** como COMPLEMENTAÇÃO para preencher lacunas, adicionar métricas/detalhes válidos ausentes na base principal ou corrigir campos vazios/incompletos.

REGRAS ESTRITAS:
- Alinhe e deduplique métricas usando "nome_original_artigo" (sem traduzir o nome original do artigo). Não perca granularidade nem detalhes técnicos/numéricos da base principal.
- Use EXCLUSIVAMENTE os 8 nomes padronizados das inteligências: "Linguística", "Lógico-Matemática", "Espacial/Visual", "Musical", "Corporal-Cinestésica", "Interpessoal", "Intrapessoal", "Naturalista".
- PROIBIDO INFERIR RELAÇÃO COM A TIM: marque "origem_relacao": "Explicita_no_Artigo" SOMENTE quando houver evidência explícita no artigo ("evidencia_artigo"). Caso contrário, marque "Nao_Relacionada_no_Artigo", deixe "inteligencias_relacionadas": [] e "evidencia_artigo": null.
- Em "processo_adaptacao.metricas_usadas", referencie os mesmos "nome_original_artigo" da lista "metricas", incluindo APENAS métricas de ENTRADA do algoritmo/adaptação (NÃO inclua métricas de avaliação de resultado como Accuracy, Precision, Recall, F1-Score, p-value).
- Separe rigorosamente "sintese_artigo" (apenas benefícios, desafios e limitações reportados pelos próprios autores) de "avaliacao_critica_avaliador" (problemas objetivos e verificáveis percebidos pelo avaliador).
- "avaliacao_critica_avaliador" é OPCIONAL: se nenhuma das extrações apontou problemas concretos e verificáveis, retorne exatamente null. Não invente críticas.
- Retorne estritamente o JSON no schema v2 abaixo, conciso e completo (sem omitir nenhuma seção final), em português claro e objetivo (exceto "nome_original_artigo", que permanece no idioma/código original).

[EXTRAÇÃO BASE - ANTHROPIC]:
${JSON.stringify(anthropicData, null, 2)}

[EXTRAÇÃO COMPLEMENTAR - GEMINI]:
${JSON.stringify(geminiData, null, 2)}

Retorne ESTRITAMENTE um JSON válido com esta estrutura:
{
  "complementado_pelo_gemini": true,
  "notas_consolidacao": "Resumo curto do que foi complementado pelo Gemini (ou 'Nenhuma complementação necessária')",
  "extracao": {
    "versao_schema": 2,
    "titulo_artigo": "...",
    "autores": ["..."],
    "ano": 2024,
    "metricas": [
      {
        "nome_original_artigo": "Código ou termo exato no artigo (sem traduzir)",
        "nome_pt": "Nome claro em português",
        "tipo_metrica": "Log de interação | Questionário psicométrico | Teste de conhecimento | Sensor | Métrica de avaliação de ML | Questionário de percepção/satisfação | Outro",
        "descricao": "...",
        "como_foi_utilizada": "...",
        "questoes_pesquisa": ["Q1"],
        "relacao_tim": {
          "origem_relacao": "Explicita_no_Artigo | Nao_Relacionada_no_Artigo",
          "inteligencias_relacionadas": ["..."],
          "como_se_relaciona": "...",
          "evidencia_artigo": "Trecho/tabela/seção ou null"
        }
      }
    ],
    "processo_adaptacao": [{ "metricas_usadas": ["..."], "tecnica_computacional": "...", "mecanismo_adaptacao": "..." }],
    "melhores_adaptacoes": [{ "adaptacao": "...", "evidencia_ou_resultado": "..." }],
    "sintese_artigo": {
      "beneficios_reportados": "...",
      "desafios_limitacoes_reportados": "..."
    },
    "avaliacao_critica_avaliador": null,
    "neurodivergencia_acessibilidade": "..."
  }
}`;

  let parsed: any;
  try {
    const { texto: bruto, truncou } = await chamarLlmConsolidacao(prompt, false);
    parsed = extrairJsonSeguro(bruto);
    const errosComp = validarCompletudeExtracao(parsed?.extracao);
    if (truncou || errosComp.length > 0) {
      throw new Error(`Consolidação truncada/incompleta (${errosComp.join('; ')})`);
    }
  } catch (err: any) {
    if (process.env.GEMINI_API_KEY) {
      console.warn(`   ⚠️ Falha ao consolidar via Anthropic (${err.message}). Tentando fallback via Gemini...`);
      const { texto: brutoFallback, truncou: truncouFallback } = await chamarLlmConsolidacao(prompt, true);
      parsed = extrairJsonSeguro(brutoFallback);
      const errosFallback = validarCompletudeExtracao(parsed?.extracao);
      if (truncouFallback || errosFallback.length > 0) {
        throw new Error(`Consolidação fallback via Gemini também incompleta (${errosFallback.join('; ')})`);
      }
    } else {
      throw err;
    }
  }

  return {
    consolidada: parsed.extracao as ExtracaoResultado,
    complementado: Boolean(parsed.complementado_pelo_gemini),
    notas: String(parsed.notas_consolidacao || 'Consolidado Anthropic + Gemini.'),
  };
}

// ============================================================================
// Formatação de Saída
// ============================================================================

function limparPipe(texto?: string | null): string {
  if (!texto) return '-';
  return String(texto).replace(/[\r\n]+/g, ' ').replace(/\|/g, '/').replace(/\s+/g, ' ').trim();
}

function gerarMarkdownDossie(d: ExtracaoConsolidadaDossie): string {
  const e = d.extracaoConsolidada;
  const metricas = normalizarMetricas(e);
  const beneficiosArtigo = obterBeneficiosArtigo(e);
  const desafiosArtigo = obterDesafiosLimitacoesArtigo(e);
  const problemasAvaliador = obterProblemasAvaliador(e);

  const linhas: string[] = [
    `# Extração Consolidada (Pós-Veredito) — Artigo ${d.id}`,
    '',
    `* **ID:** ${d.id}`,
    `* **Arquivo PDF:** \`${d.nomeArquivo}\``,
    `* **Título:** ${e.titulo_artigo || d.titulo}`,
    `* **Autores:** ${Array.isArray(e.autores) ? e.autores.join(', ') : '-'}`,
    `* **Ano:** ${e.ano || '-'}`,
    `* **Origem Anthropic:** ${d.origemAnthropic} | **Origem Gemini:** ${d.origemGemini}`,
    `* **Complementado pelo Gemini:** ${d.complementadoPeloGemini ? 'Sim' : 'Não'} — ${d.notasConsolidacao}`,
    '',
    '---',
    '',
    '## Q1 — Métricas, Uso Prático e Relação Explícita com a TIM',
    '',
    '| Nome Original (Artigo) | Nome (PT) | Tipo | Descrição | Como foi Utilizada | RQs | Relação TIM Explícita? | Inteligências TIM | Como se Relaciona & Evidência |',
    '| :--- | :--- | :--- | :--- | :--- | :---: | :---: | :--- | :--- |',
  ];

  for (const m of metricas) {
    const origem = formatarOrigemRelacaoTim(m.relacao_tim.origem_relacao);
    const tims = m.relacao_tim.inteligencias_relacionadas.length > 0
      ? m.relacao_tim.inteligencias_relacionadas.join(', ')
      : '-';
    const relTexto = m.relacao_tim.evidencia_artigo
      ? `${limparPipe(m.relacao_tim.como_se_relaciona)} *(Evidência: ${limparPipe(m.relacao_tim.evidencia_artigo)})*`
      : limparPipe(m.relacao_tim.como_se_relaciona);

    linhas.push(
      `| \`${limparPipe(m.nome_original_artigo)}\` | **${limparPipe(m.nome_pt)}** | ${limparPipe(m.tipo_metrica || '-')} | ${limparPipe(m.descricao)} | ${limparPipe(m.como_foi_utilizada)} | ${limparPipe(m.questoes_pesquisa.join(', '))} | ${limparPipe(origem)} | ${limparPipe(tims)} | ${relTexto} |`
    );
  }

  linhas.push('', '## Q2 — Processamento para Personalização e Adaptação', '');
  for (const p of e.processo_adaptacao || []) {
    const mets = Array.isArray(p.metricas_usadas) ? p.metricas_usadas.join(', ') : '';
    linhas.push(`- **[${p.tecnica_computacional}]** *(Métricas: ${mets})*: ${p.mecanismo_adaptacao}`);
  }

  if (e.melhores_adaptacoes?.length) {
    linhas.push('', '### Melhores Adaptações e Resultados');
    for (const m of e.melhores_adaptacoes) {
      linhas.push(`- **${m.adaptacao}:** ${m.evidencia_ou_resultado}`);
    }
  }

  linhas.push(
    '',
    '## Q3 — Benefícios, Desafios e Limitações (Reportados pelo Artigo)',
    '',
    `* **Benefícios Reportados pelos Autores:** ${beneficiosArtigo}`,
    `* **Desafios e Limitações Reconhecidos pelos Autores:** ${desafiosArtigo}`,
    '',
    '### Avaliação Crítica do Avaliador (Problemas e Limitações Percebidos no Artigo)',
    ''
  );

  if (problemasAvaliador.length === 0) {
    linhas.push('_Nenhum problema verificável adicional identificado pelo avaliador._');
  } else {
    for (const prob of problemasAvaliador) {
      linhas.push(`- **[${formatarCategoriaProblema(prob.categoria)}]** ${prob.descricao} *(Evidência/Localização: ${prob.evidencia_localizacao})*`);
    }
  }

  linhas.push(
    '',
    '## Q4 — Neurodivergência e Acessibilidade',
    '',
    e.neurodivergencia_acessibilidade || 'Não abordado',
    ''
  );

  return linhas.join('\n');
}

function salvarTabelasConsolidadas(dossies: ExtracaoConsolidadaDossie[], pastaSaida: string): void {
  const csv: string[] = [
    'ID;Titulo;Ano;Origem_Anthropic;Origem_Gemini;Complementado_Gemini;Notas_Consolidacao;Qtd_Metricas;Qtd_Metricas_TIM_Explicita;Beneficios_Artigo;Desafios_Limitacoes_Artigo;Qtd_Problemas_Avaliador;Problemas_Avaliador;Neurodivergencia',
  ];

  const md: string[] = [
    '# Tabela Consolidada de Extração (Pós-Veredito: Anthropic + Complementação Gemini)',
    '',
    `Total de artigos consolidados: **${dossies.length}**`,
    '',
    '| ID | Título | Ano | Métricas (TIM Explícita) | Problemas Avaliador | Complementado pelo Gemini | Notas |',
    '| :---: | :--- | :---: | :---: | :---: | :---: | :--- |',
  ];

  for (const d of dossies) {
    const e = d.extracaoConsolidada;
    const metricas = normalizarMetricas(e);
    const qtdMetricas = metricas.length;
    const qtdTimDireta = metricas.filter(m => m.relacao_tim.origem_relacao === 'Explicita_no_Artigo').length;
    const beneficiosArtigo = obterBeneficiosArtigo(e);
    const desafiosArtigo = obterDesafiosLimitacoesArtigo(e);
    const problemas = obterProblemasAvaliador(e);
    const problemasStr = problemas.length > 0
      ? problemas.map(p => `[${formatarCategoriaProblema(p.categoria)}] ${p.descricao} (${p.evidencia_localizacao})`).join(' // ')
      : 'Nenhum';

    const titulo = limparPipe(e.titulo_artigo || d.titulo);
    const notas = limparPipe(d.notasConsolidacao);

    md.push(`| ${d.id} | ${titulo} | ${e.ano || '-'} | ${qtdMetricas} (${qtdTimDireta}) | ${problemas.length} | ${d.complementadoPeloGemini ? 'Sim' : 'Não'} | ${notas} |`);

    csv.push([
      escaparCsv(d.id),
      escaparCsv(e.titulo_artigo || d.titulo),
      escaparCsv(String(e.ano || '')),
      escaparCsv(d.origemAnthropic),
      escaparCsv(d.origemGemini),
      escaparCsv(d.complementadoPeloGemini ? 'Sim' : 'Não'),
      escaparCsv(d.notasConsolidacao),
      escaparCsv(String(qtdMetricas)),
      escaparCsv(String(qtdTimDireta)),
      escaparCsv(beneficiosArtigo),
      escaparCsv(desafiosArtigo),
      escaparCsv(String(problemas.length)),
      escaparCsv(problemasStr),
      escaparCsv(e.neurodivergencia_acessibilidade || ''),
    ].join(';'));
  }

  fs.writeFileSync(path.join(pastaSaida, 'tabela_extracao_consolidada.md'), md.join('\n'), 'utf8');
  fs.writeFileSync(path.join(pastaSaida, 'tabela_extracao_consolidada.csv'), '\uFEFF' + csv.join('\n'), 'utf8');

  // Tabela unificada de todas as métricas (uma linha por métrica, sem join frágil)
  const metCsv: string[] = [
    'ID_Artigo;Titulo_Artigo;Ano;Nome_Original_Artigo;Nome_PT;Tipo_Metrica;Descricao;Como_Foi_Utilizada;Questoes_Pesquisa;Relacao_TIM_Explicita;Inteligencias_TIM;Como_Se_Relaciona_TIM;Evidencia_Artigo',
  ];
  const metMd: string[] = [
    '# Inventário Unificado de Métricas e Relação TIM (Pós-Veredito)',
    '',
    `Total de artigos: **${dossies.length}**`,
    '',
    '| ID | Nome Original (Artigo) | Nome (PT) | Tipo | Descrição | Como foi Utilizada | RQs | Relação TIM Explícita? | Inteligências TIM | Como se Relaciona & Evidência |',
    '| :---: | :--- | :--- | :--- | :--- | :--- | :---: | :---: | :--- | :--- |',
  ];

  let totalMetricas = 0;
  let totalComTimExplicita = 0;

  for (const d of dossies) {
    const e = d.extracaoConsolidada;
    const titulo = e.titulo_artigo || d.titulo;
    const metricas = normalizarMetricas(e);

    for (const m of metricas) {
      totalMetricas++;
      if (m.relacao_tim.origem_relacao === 'Explicita_no_Artigo') {
        totalComTimExplicita++;
      }

      const origemTxt = formatarOrigemRelacaoTim(m.relacao_tim.origem_relacao);
      const timStr = m.relacao_tim.inteligencias_relacionadas.length > 0
        ? m.relacao_tim.inteligencias_relacionadas.join(', ')
        : '-';
      const rqsStr = m.questoes_pesquisa.join(', ') || 'Q1';
      const relMd = m.relacao_tim.evidencia_artigo
        ? `${limparPipe(m.relacao_tim.como_se_relaciona)} *(Evidência: ${limparPipe(m.relacao_tim.evidencia_artigo)})*`
        : limparPipe(m.relacao_tim.como_se_relaciona);

      metMd.push(
        `| ${d.id} | \`${limparPipe(m.nome_original_artigo)}\` | **${limparPipe(m.nome_pt)}** | ${limparPipe(m.tipo_metrica || '-')} | ${limparPipe(m.descricao)} | ${limparPipe(m.como_foi_utilizada)} | ${limparPipe(rqsStr)} | ${limparPipe(origemTxt)} | ${limparPipe(timStr)} | ${relMd} |`
      );

      metCsv.push([
        escaparCsv(d.id),
        escaparCsv(titulo),
        escaparCsv(String(e.ano || '')),
        escaparCsv(m.nome_original_artigo),
        escaparCsv(m.nome_pt),
        escaparCsv(m.tipo_metrica || ''),
        escaparCsv(m.descricao),
        escaparCsv(m.como_foi_utilizada),
        escaparCsv(rqsStr),
        escaparCsv(origemTxt),
        escaparCsv(timStr),
        escaparCsv(m.relacao_tim.como_se_relaciona),
        escaparCsv(m.relacao_tim.evidencia_artigo || ''),
      ].join(';'));
    }
  }

  metMd[2] = `Total de artigos: **${dossies.length}** | Total de métricas extraídas: **${totalMetricas}** | Com relação TIM explícita no artigo: **${totalComTimExplicita}**`;

  fs.writeFileSync(path.join(pastaSaida, 'tabela_metricas_consolidadas.md'), metMd.join('\n'), 'utf8');
  fs.writeFileSync(path.join(pastaSaida, 'tabela_metricas_consolidadas.csv'), '\uFEFF' + metCsv.join('\n'), 'utf8');
  console.log(`✅ Tabela unificada de métricas gerada (${totalMetricas} métricas, ${totalComTimExplicita} com TIM explícita): ${path.join(pastaSaida, 'tabela_metricas_consolidadas.csv')}`);
}

// ============================================================================
// Fluxo Principal
// ============================================================================

async function main(): Promise<void> {
  const args = process.argv.slice(2);
  const dryRun = args.includes('--dry-run');
  const apenasTabelas = args.includes('--apenas-tabelas');
  const forcar = args.includes('--forcar') || args.includes('-f');
  const forcarExtracao = args.includes('--forcar-extracao') || args.includes('--reextrair');
  const exigirV2 = args.includes('--v2') || forcarExtracao;
  const permitirParcial = args.includes('--permitir-parcial');
  const argLimite = args.find(a => a.startsWith('--limite='))?.split('=')[1];
  const limiteLote = argLimite ? parseInt(argLimite, 10) : Infinity;
  const idsAlvo = args
    .filter(a => !a.startsWith('-'))
    .flatMap(a => a.split(',').map(s => s.trim()).filter(Boolean));

  const raiz = process.cwd();
  const caminhoVeredito = path.join(raiz, 'resultados', 'comparacoes', 'todos_artigos_pos_veredito.csv');
  const pastaArtigos = path.join(raiz, 'artigos');
  const pastaPromptExtracao = path.join(raiz, 'prompts', 'passada3_extracao.txt');
  const pastaCacheAnthropic = path.join(raiz, 'resultados', 'anthropic', 'dados');
  const pastaCacheGemini = path.join(raiz, 'resultados', 'gemini', 'dados');

  const pastaSaida = path.join(raiz, 'resultados', 'extracao_final');
  const pastaSaidaDados = path.join(pastaSaida, 'dados');
  const pastaSaidaDossies = path.join(pastaSaida, 'dossies');
  const pastaExtraAnthropic = path.join(pastaSaida, 'cache_anthropic_pos_veredito');
  const pastaExtraGemini = path.join(pastaSaida, 'cache_gemini_pos_veredito');

  if (apenasTabelas) {
    if (!fs.existsSync(pastaSaidaDados)) {
      console.log('⚠️ Nenhum dado consolidado encontrado em resultados/extracao_final/dados/.');
      return;
    }
    const todosSalvos: ExtracaoConsolidadaDossie[] = fs.readdirSync(pastaSaidaDados)
      .filter(f => f.endsWith('_consolidado.json'))
      .map(f => JSON.parse(fs.readFileSync(path.join(pastaSaidaDados, f), 'utf8')) as ExtracaoConsolidadaDossie)
      .sort((a, b) => {
        const snowA = /^SNOW-(\d+)$/i.exec(a.id);
        const snowB = /^SNOW-(\d+)$/i.exec(b.id);
        if (!snowA && !snowB) return parseInt(a.id, 10) - parseInt(b.id, 10);
        if (snowA && !snowB) return 1;
        if (!snowA && snowB) return -1;
        return parseInt(snowA![1], 10) - parseInt(snowB![1], 10);
      });
    salvarTabelasConsolidadas(todosSalvos, pastaSaida);
    console.log(`✅ Tabelas de extração final sincronizadas (${todosSalvos.length} artigo(s)).`);
    return;
  }

  let aceitos = carregarIdsAceitosVeredito(caminhoVeredito);
  if (idsAlvo.length > 0) {
    const setIds = new Set(idsAlvo);
    aceitos = aceitos.filter(a => setIds.has(a.id));
  }

  const todosPdfs = ArtigoService.listarArtigos(pastaArtigos);
  const mapaPdfs = new Map<string, ArtigoInfo>();
  for (const pdf of todosPdfs) {
    mapaPdfs.set(pdf.id, pdf);
  }

  const modeloAnthropicExt = process.env.ANTHROPIC_MODEL || 'padrão';
  const modeloAnthropicCons = process.env.ANTHROPIC_MODEL_CONSOLIDACAO || modeloAnthropicExt;
  const modeloGeminiExt = process.env.GEMINI_MODEL || 'padrão';

  console.log('========================================================================');
  console.log('  EXTRAÇÃO CONSOLIDADA PÓS-VEREDITO (ANTHROPIC + COMPLEMENTAÇÃO GEMINI)');
  console.log(`  Artigos aceitos no veredito final: ${aceitos.length}${Number.isFinite(limiteLote) ? ` | Limite deste lote: ${limiteLote}` : ''}`);
  console.log(`  Anthropic (PDF): ${modeloAnthropicExt} | Anthropic (Consolidação): ${modeloAnthropicCons}`);
  console.log(`  Gemini (PDF):    ${modeloGeminiExt} | Parcial sem ambas IAs: ${permitirParcial ? 'Sim' : 'Bloqueado'}`);
  console.log('========================================================================');

  if (dryRun) {
    let faltamAnthropic = 0;
    let faltamGemini = 0;
    let jaConsolidados = 0;

    for (const item of aceitos) {
      const temA = Boolean(buscarExtracaoEmCache(pastaCacheAnthropic, item.id) || buscarExtracaoEmCache(pastaExtraAnthropic, item.id));
      const temG = Boolean(buscarExtracaoEmCache(pastaCacheGemini, item.id) || buscarExtracaoEmCache(pastaExtraGemini, item.id));
      const arqCons = path.join(pastaSaidaDados, `${item.id}_consolidado.json`);
      const temCons = fs.existsSync(arqCons);
      if (!temA) faltamAnthropic++;
      if (!temG) faltamGemini++;
      if (temCons) jaConsolidados++;
      console.log(`- ID ${item.id.padEnd(9)} | Anthropic: ${temA ? '✅' : '⏳ nova chamada'} | Gemini: ${temG ? '✅' : '⏳ nova chamada'} | Consolidado: ${temCons ? '✅' : '⏳'}`);
    }

    console.log('\nResumo (--dry-run):');
    console.log(`- Novas extrações Anthropic necessárias: ${faltamAnthropic}`);
    console.log(`- Novas extrações Gemini necessárias:    ${faltamGemini}`);
    console.log(`- Já consolidados em cache:              ${jaConsolidados}/${aceitos.length}`);
    return;
  }

  [pastaSaida, pastaSaidaDados, pastaSaidaDossies, pastaExtraAnthropic, pastaExtraGemini].forEach(d => {
    if (!fs.existsSync(d)) fs.mkdirSync(d, { recursive: true });
  });

  const promptExtracao = ArtigoService.carregarPrompt(pastaPromptExtracao);
  const delayMs = parseInt(process.env.DELAY_ENTRE_REQUISICOES_MS || '3000', 10);

  let llmAnthropic: ILlmService | null = null;
  let llmGemini: ILlmService | null = null;

  const obterAnthropic = () => {
    if (!llmAnthropic) llmAnthropic = LlmFactory.criarServico('anthropic');
    return llmAnthropic;
  };
  const obterGemini = () => {
    if (!llmGemini) llmGemini = LlmFactory.criarServico('gemini');
    return llmGemini;
  };

  const consolidados: ExtracaoConsolidadaDossie[] = [];
  let processadosNesteLote = 0;

  const isErroCotaOuSaldo = (msg: string) =>
    /429|quota|too many requests|rate.?limit|credit balance|billing|insufficient/i.test(msg);

  for (const item of aceitos) {
    const caminhoConsolidado = path.join(pastaSaidaDados, `${item.id}_consolidado.json`);
    if (fs.existsSync(caminhoConsolidado) && !forcar && !forcarExtracao) {
      const existente = JSON.parse(fs.readFileSync(caminhoConsolidado, 'utf8')) as ExtracaoConsolidadaDossie;
      if (!exigirV2 || isExtracaoV2Completa(existente.extracaoConsolidada)) {
        console.log(`⚡ [ID ${item.id}] Consolidação já carregada do cache.`);
        consolidados.push(existente);
        continue;
      }
    }

    if (processadosNesteLote >= limiteLote) {
      console.log(`\n🛑 Limite do lote atingido (${limiteLote} artigo(s) processado(s)). Encerrando de forma segura.`);
      break;
    }

    const pdf = mapaPdfs.get(item.id);
    if (!pdf) {
      console.warn(`⚠️ [ID ${item.id}] PDF não encontrado em artigos/. Pulando.`);
      continue;
    }

    console.log(`\n📄 [ID ${item.id}] ${pdf.nomeArquivo} (lote: ${processadosNesteLote + 1}${Number.isFinite(limiteLote) ? `/${limiteLote}` : ''})`);

    // 1) Gemini primeiro: se bater cota diária (RPD), paramos antes de gastar créditos na Anthropic!
    let extracaoG = forcarExtracao
      ? null
      : (buscarExtracaoEmCache(pastaCacheGemini, item.id, true)
        || buscarExtracaoEmCache(pastaExtraGemini, item.id, true)
        || (!exigirV2
          ? (buscarExtracaoEmCache(pastaCacheGemini, item.id, false)
            || buscarExtracaoEmCache(pastaExtraGemini, item.id, false))
          : null));
    let origemG: ExtracaoConsolidadaDossie['origemGemini'] = extracaoG ? 'CACHE_PASSADA3' : 'FALHA';
    let erroGeminiMsg = '';

    if (!extracaoG) {
      try {
        console.log(`   🔷 Executando Passada 3 (v2) com Gemini (${modeloGeminiExt})...`);
        extracaoG = await obterGemini().executarPassada3Extracao(pdf, promptExtracao);
        origemG = 'NOVA_EXTRACAO';
        fs.writeFileSync(
          path.join(pastaExtraGemini, `${item.id}_extracao.json`),
          JSON.stringify({ id: item.id, extracao: extracaoG }, null, 2),
          'utf8'
        );
        await delay(delayMs);
      } catch (err: any) {
        erroGeminiMsg = String(err?.message || err);
        console.error(`   ❌ Falha na extração Gemini (ID ${item.id}): ${erroGeminiMsg}`);
        if (isErroCotaOuSaldo(erroGeminiMsg)) {
          console.warn('\n🛑 Cota/limite do Gemini atingido (429/quota). Encerrando lote sem gastar Anthropic nem salvar consolidado incompleto.');
          break;
        }
      }
    } else {
      console.log(`   🔷 Gemini carregado do cache (${isExtracaoV2(extracaoG) ? 'v2' : 'v1 legado'}).`);
    }

    // 2) Anthropic (Base principal) — prioriza v2 já extraído
    let extracaoA = forcarExtracao
      ? null
      : (buscarExtracaoEmCache(pastaCacheAnthropic, item.id, true)
        || buscarExtracaoEmCache(pastaExtraAnthropic, item.id, true)
        || (!exigirV2
          ? (buscarExtracaoEmCache(pastaCacheAnthropic, item.id, false)
            || buscarExtracaoEmCache(pastaExtraAnthropic, item.id, false))
          : null));
    let origemA: ExtracaoConsolidadaDossie['origemAnthropic'] = extracaoA ? 'CACHE_PASSADA3' : 'FALHA';
    let erroAnthropicMsg = '';

    if (!extracaoA) {
      try {
        console.log(`   🟠 Executando Passada 3 (v2) com Anthropic (${modeloAnthropicExt})...`);
        extracaoA = await obterAnthropic().executarPassada3Extracao(pdf, promptExtracao);
        origemA = 'NOVA_EXTRACAO';
        fs.writeFileSync(
          path.join(pastaExtraAnthropic, `${item.id}_extracao.json`),
          JSON.stringify({ id: item.id, extracao: extracaoA }, null, 2),
          'utf8'
        );
        await delay(delayMs);
      } catch (err: any) {
        erroAnthropicMsg = String(err?.message || err);
        console.error(`   ❌ Falha na extração Anthropic (ID ${item.id}): ${erroAnthropicMsg}`);
        if (isErroCotaOuSaldo(erroAnthropicMsg)) {
          console.warn('\n🛑 Saldo/cota da Anthropic atingido. A extração do Gemini (se obtida) ficou salva em cache. Encerrando lote.');
          break;
        }
      }
    } else {
      console.log(`   🟠 Anthropic carregado do cache (${isExtracaoV2(extracaoA) ? 'v2' : 'v1 legado'}).`);
    }

    if (!extracaoA && !extracaoG) {
      console.error(`   ❌ Nenhuma extração disponível para o artigo ${item.id}.`);
      continue;
    }

    if (!permitirParcial && (!extracaoA || !extracaoG)) {
      console.warn(
        `   ⚠️ Pulando consolidação do Artigo ${item.id} pois uma das IAs falhou (Anthropic=${origemA}, Gemini=${origemG}). Extrações individuais bem-sucedidas ficaram salvas em cache. Use --permitir-parcial se quiser consolidar com apenas uma IA.`
      );
      continue;
    }

    // 3) Consolidação semântica
    console.log(`   ⚖️  Consolidando Anthropic (base) + Gemini (complementação) via ${modeloAnthropicCons}...`);
    const resultado = await consolidarExtracoes(item.id, extracaoA, extracaoG);

    const dossieFinal: ExtracaoConsolidadaDossie = {
      id: item.id,
      titulo: resultado.consolidada.titulo_artigo || item.titulo,
      nomeArquivo: pdf.nomeArquivo,
      origemAnthropic: origemA,
      origemGemini: origemG,
      complementadoPeloGemini: resultado.complementado,
      notasConsolidacao: resultado.notas,
      extracaoAnthropic: extracaoA || undefined,
      extracaoGemini: extracaoG || undefined,
      extracaoConsolidada: resultado.consolidada,
      dataConsolidacao: new Date().toISOString(),
    };

    fs.writeFileSync(caminhoConsolidado, JSON.stringify(dossieFinal, null, 2), 'utf8');
    fs.writeFileSync(
      path.join(pastaSaidaDossies, `${item.id}_${pdf.nomeArquivo.replace(/\.pdf$/i, '')}.md`),
      gerarMarkdownDossie(dossieFinal),
      'utf8'
    );

    consolidados.push(dossieFinal);
    processadosNesteLote++;
    console.log(`   ✅ Consolidado (${resultado.complementado ? 'com complementação do Gemini' : 'base Anthropic'}).`);
    await delay(1000);
  }

  const todosSalvos: ExtracaoConsolidadaDossie[] = fs.readdirSync(pastaSaidaDados)
    .filter(f => f.endsWith('_consolidado.json'))
    .map(f => JSON.parse(fs.readFileSync(path.join(pastaSaidaDados, f), 'utf8')) as ExtracaoConsolidadaDossie)
    .sort((a, b) => {
      const snowA = /^SNOW-(\d+)$/i.exec(a.id);
      const snowB = /^SNOW-(\d+)$/i.exec(b.id);
      if (!snowA && !snowB) return parseInt(a.id, 10) - parseInt(b.id, 10);
      if (snowA && !snowB) return 1;
      if (!snowA && snowB) return -1;
      return parseInt(snowA![1], 10) - parseInt(snowB![1], 10);
    });

  salvarTabelasConsolidadas(todosSalvos, pastaSaida);
  console.log(`\n🎉 Concluído! ${todosSalvos.length} artigo(s) consolidados em resultados/extracao_final/`);
}

main().catch(err => {
  console.error('❌ Erro na extração pós-veredito:', err);
  process.exit(1);
});
