import * as fs from 'fs';
import * as path from 'path';
import * as dotenv from 'dotenv';
import { GoogleGenerativeAI } from '@google/generative-ai';
import Anthropic from '@anthropic-ai/sdk';
import type { DossieArtigo, ExtracaoResultado } from '../src/types.ts';
import {
  formatarCategoriaProblema,
  formatarOrigemRelacaoTim,
  normalizarMetricas,
  obterBeneficiosArtigo,
  obterDesafiosLimitacoesArtigo,
  obterProblemasAvaliador,
} from '../src/extracaoHelpers.ts';

dotenv.config({ quiet: true });

// ============================================================================
// Tipagens
// ============================================================================

type CodigoQuestao = 'Q1' | 'Q2' | 'Q3' | 'Q4';

interface ExtracaoManual {
  id: string;
  arquivo: string;
  titulo: string;
  autores: string;
  questoes: Record<CodigoQuestao, string>;
}

interface ExtracaoIaNormalizada {
  disponivel: boolean;
  statusTriagem: string;
  scoreQualidade: string;
  motivoAusencia?: string;
  extracaoBruta?: ExtracaoResultado;
  questoes: Record<CodigoQuestao, string>;
}

interface AvaliacaoModeloQuestao {
  cobertura: number; // 0, 0.5, 1
  fidelidade: 'Alta' | 'Média' | 'Baixa';
  complementaridade: string;
  divergencias: string;
}

interface ParecerQuestao {
  questao: CodigoQuestao;
  gemini?: AvaliacaoModeloQuestao;
  anthropic?: AvaliacaoModeloQuestao;
  vencedora: 'GEMINI' | 'ANTHROPIC' | 'EMPATE' | 'NENHUMA' | 'APENAS_GEMINI' | 'APENAS_ANTHROPIC';
  resumoComparativo: string;
}

interface ParecerArtigoExtracao {
  id: string;
  titulo: string;
  pareceres: ParecerQuestao[];
  sinteseGeral: string;
  melhorIaGeral: 'GEMINI' | 'ANTHROPIC' | 'EMPATE' | 'NENHUMA' | 'APENAS_GEMINI' | 'APENAS_ANTHROPIC';
}

// ============================================================================
// Utilitários
// ============================================================================

const QUESTOES: CodigoQuestao[] = ['Q1', 'Q2', 'Q3', 'Q4'];

const DESCRICAO_QUESTOES: Record<CodigoQuestao, string> = {
  Q1: 'Métricas, logs, dados de interação e relação com a TIM',
  Q2: 'Processamento dos dados para personalização e adaptação',
  Q3: 'Principais desafios e benefícios (pedagogia e engenharia)',
  Q4: 'Contemplação de estudantes neurodivergentes',
};

function sleep(ms: number): Promise<void> {
  return new Promise(resolve => setTimeout(resolve, ms));
}

function escaparCsv(valor: string): string {
  const limpo = (valor || '').replace(/\r?\n/g, ' | ').replace(/\s+/g, ' ').trim();
  return `"${limpo.replace(/"/g, '""')}"`;
}

function carregarExtracoesManuais(pasta: string): ExtracaoManual[] {
  if (!fs.existsSync(pasta)) {
    throw new Error(`Pasta de extrações manuais não encontrada: ${pasta}`);
  }

  const arquivos = fs.readdirSync(pasta)
    .filter(f => /^artigo_\d+\.md$/i.test(f))
    .sort((a, b) => {
      const idA = parseInt(a.match(/\d+/)?.[0] || '0', 10);
      const idB = parseInt(b.match(/\d+/)?.[0] || '0', 10);
      return idA - idB;
    });

  return arquivos.map(nome => {
    const caminho = path.join(pasta, nome);
    const conteudo = fs.readFileSync(caminho, 'utf8').replace(/\r\n/g, '\n');
    const idMatch = nome.match(/(\d+)/);
    const id = idMatch ? String(parseInt(idMatch[1], 10)) : nome;

    const tituloMatch = conteudo.match(/^\*\s+\*\*Título:\*\*\s*(.+)$/m)
      || conteudo.match(/^\*\s+\*\*Arquivo PDF:\*\*\s*`(.+?)`$/m);
    const autoresMatch = conteudo.match(/^\*\s+\*\*Autores?:\*\*\s*(.+)$/m);

    const questoes: Record<CodigoQuestao, string> = { Q1: '', Q2: '', Q3: '', Q4: '' };
    const regexSecao = /^##\s+(Q[1-4])\b[^\n]*\n([\s\S]*?)(?=^##\s+Q[1-4]\b|\Z)/gm;
    let match: RegExpExecArray | null;
    while ((match = regexSecao.exec(conteudo)) !== null) {
      const q = match[1] as CodigoQuestao;
      questoes[q] = match[2].trim();
    }

    return {
      id,
      arquivo: nome,
      titulo: tituloMatch ? tituloMatch[1].trim() : `Artigo ${id}`,
      autores: autoresMatch ? autoresMatch[1].trim() : '-',
      questoes,
    };
  });
}

function formatarExtracaoIa(extracao: ExtracaoResultado): Record<CodigoQuestao, string> {
  const q1Partes: string[] = [];
  const metricas = normalizarMetricas(extracao);

  if (metricas.length > 0) {
    q1Partes.push('Métricas Unificadas (Nome Original | Nome PT | Uso | Relação TIM):');
    for (const m of metricas) {
      const origem = formatarOrigemRelacaoTim(m.relacao_tim.origem_relacao);
      const tims = m.relacao_tim.inteligencias_relacionadas.length > 0
        ? `[${m.relacao_tim.inteligencias_relacionadas.join(', ')}]`
        : '[Sem TIM explícita]';
      const evid = m.relacao_tim.evidencia_artigo ? ` | Evidência: ${m.relacao_tim.evidencia_artigo}` : '';
      const rqs = m.questoes_pesquisa.join(', ');
      q1Partes.push(
        `- \`${m.nome_original_artigo}\` (${m.nome_pt}) [RQs: ${rqs}]: ${m.descricao} (Uso: ${m.como_foi_utilizada}) -> TIM (${origem}): ${tims} — ${m.relacao_tim.como_se_relaciona}${evid}`
      );
    }
  }

  const q2Partes: string[] = [];
  if (extracao.processo_adaptacao?.length) {
    q2Partes.push('Processo de Adaptação:');
    for (const p of extracao.processo_adaptacao) {
      const mets = Array.isArray(p.metricas_usadas) ? p.metricas_usadas.join(', ') : '';
      q2Partes.push(`- [${p.tecnica_computacional}] (Métricas: ${mets}): ${p.mecanismo_adaptacao}`);
    }
  }
  if (extracao.melhores_adaptacoes?.length) {
    q2Partes.push('Melhores Adaptações / Resultados:');
    for (const m of extracao.melhores_adaptacoes) {
      q2Partes.push(`- ${m.adaptacao}: ${m.evidencia_ou_resultado}`);
    }
  }

  const q3Partes: string[] = [];
  const beneficiosArtigo = obterBeneficiosArtigo(extracao);
  const desafiosArtigo = obterDesafiosLimitacoesArtigo(extracao);
  const problemasAvaliador = obterProblemasAvaliador(extracao);

  if (beneficiosArtigo !== '-') q3Partes.push(`Benefícios (reportados pelo artigo): ${beneficiosArtigo}`);
  if (desafiosArtigo !== '-') q3Partes.push(`Desafios e Limitações (reportados pelo artigo): ${desafiosArtigo}`);
  if (problemasAvaliador.length > 0) {
    q3Partes.push('Avaliação Crítica do Avaliador (problemas percebidos no artigo):');
    for (const prob of problemasAvaliador) {
      q3Partes.push(`- [${formatarCategoriaProblema(prob.categoria)}] ${prob.descricao} (Evidência: ${prob.evidencia_localizacao})`);
    }
  } else {
    q3Partes.push('Avaliação Crítica do Avaliador: Nenhum problema adicional identificado (null).');
  }

  const q4 = extracao.neurodivergencia_acessibilidade || 'Não informado';

  return {
    Q1: q1Partes.join('\n') || 'Sem dados extraídos.',
    Q2: q2Partes.join('\n') || 'Sem dados extraídos.',
    Q3: q3Partes.join('\n') || 'Sem dados extraídos.',
    Q4: q4,
  };
}

function carregarExtracaoIa(pastaDados: string, id: string): ExtracaoIaNormalizada {
  if (!fs.existsSync(pastaDados)) {
    return {
      disponivel: false,
      statusTriagem: 'Pasta ausente',
      scoreQualidade: '-',
      motivoAusencia: `Diretório não encontrado: ${pastaDados}`,
      questoes: { Q1: '-', Q2: '-', Q3: '-', Q4: '-' },
    };
  }

  const prefixo = `${id}_`;
  const arquivo = fs.readdirSync(pastaDados).find(f => f.startsWith(prefixo) && f.endsWith('.json'));
  if (!arquivo) {
    return {
      disponivel: false,
      statusTriagem: 'Não processado',
      scoreQualidade: '-',
      motivoAusencia: 'JSON do artigo não encontrado.',
      questoes: { Q1: '-', Q2: '-', Q3: '-', Q4: '-' },
    };
  }

  const dossie = JSON.parse(fs.readFileSync(path.join(pastaDados, arquivo), 'utf8')) as DossieArtigo;
  const statusTriagem = dossie.triagem?.veredito || 'Desconhecido';
  const scoreQualidade = dossie.qualidade?.score_total !== undefined
    ? `${dossie.qualidade.score_total.toFixed(2)}/10`
    : '-';

  if (!dossie.extracao) {
    return {
      disponivel: false,
      statusTriagem,
      scoreQualidade,
      motivoAusencia: dossie.triagem?.motivo_rejeicao
        || `Não chegou à Passada 3 (Triagem: ${statusTriagem}, Qualidade: ${scoreQualidade}).`,
      questoes: { Q1: '-', Q2: '-', Q3: '-', Q4: '-' },
    };
  }

  return {
    disponivel: true,
    statusTriagem,
    scoreQualidade,
    extracaoBruta: dossie.extracao,
    questoes: formatarExtracaoIa(dossie.extracao),
  };
}

// ============================================================================
// Juiz Semântico (opcional via --juiz)
// ============================================================================

async function chamarLlmJuiz(prompt: string): Promise<string> {
  const provedor = (process.env.LLM_PROVIDER || (process.env.GEMINI_API_KEY ? 'gemini' : 'anthropic')).toLowerCase();

  if (provedor === 'gemini' && process.env.GEMINI_API_KEY) {
    const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
    const modelName = process.env.GEMINI_MODEL || 'gemini-2.5-flash';
    const model = genAI.getGenerativeModel({
      model: modelName,
      generationConfig: { responseMimeType: 'application/json', temperature: 0.1 },
    });
    const res = await model.generateContent(prompt);
    return res.response.text();
  }

  if (process.env.ANTHROPIC_API_KEY) {
    const client = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY });
    const modelName = process.env.ANTHROPIC_MODEL || 'claude-3-5-sonnet-latest';
    const res = await client.messages.create({
      model: modelName,
      max_tokens: 4096,
      messages: [{ role: 'user', content: prompt }],
    });
    const bloco = res.content.find(c => c.type === 'text');
    return bloco && 'text' in bloco ? bloco.text : '{}';
  }

  throw new Error('Nenhuma API key configurada no .env (GEMINI_API_KEY ou ANTHROPIC_API_KEY) para executar --juiz.');
}

async function avaliarArtigoComJuiz(
  manual: ExtracaoManual,
  gemini: ExtracaoIaNormalizada,
  anthropic: ExtracaoIaNormalizada
): Promise<ParecerArtigoExtracao> {
  const prompt = `Você é um auditor científico de Revisão Sistemática da Literatura (RSL) avaliando a qualidade da extração de dados feita por IAs (Gemini e Anthropic) em comparação com a EXTRAÇÃO MANUAL de referência (padrão-ouro).

Artigo ID ${manual.id}: ${manual.titulo}

Para cada questão (Q1, Q2, Q3, Q4), compare a Extração Manual com as extrações disponíveis (Gemini e/ou Anthropic).
- cobertura: número entre 0, 0.5 ou 1 (1 = capturou todos os pontos essenciais da extração manual; 0.5 = capturou parcialmente; 0 = omitiu ou errou).
- fidelidade: "Alta", "Média" ou "Baixa" (se manteve precisão factual sem distorcer/alucinar em relação ao gabarito manual).
- complementaridade: lista curta de pontos válidos/úteis extras que a IA trouxe além do manual (ou "Nenhum").
- divergencias: resumo objetivo de omissões ou diferenças relevantes em relação ao manual.
- vencedora: "GEMINI" | "ANTHROPIC" | "EMPATE" | "NENHUMA" | "APENAS_GEMINI" | "APENAS_ANTHROPIC" (use APENAS_GEMINI ou APENAS_ANTHROPIC quando só uma IA tiver extração disponível).

DADOS PARA COMPARAÇÃO:
${QUESTOES.map(q => `
=== ${q} (${DESCRICAO_QUESTOES[q]}) ===
[MANUAL]:
${manual.questoes[q] || 'N/A'}

[GEMINI - ${gemini.disponivel ? 'Disponível' : 'INDISPONÍVEL: ' + gemini.motivoAusencia}]:
${gemini.disponivel ? gemini.questoes[q] : 'INDISPONÍVEL'}

[ANTHROPIC - ${anthropic.disponivel ? 'Disponível' : 'INDISPONÍVEL: ' + anthropic.motivoAusencia}]:
${anthropic.disponivel ? anthropic.questoes[q] : 'INDISPONÍVEL'}
`).join('\n')}

Responda ESTRITAMENTE em JSON válido com este formato:
{
  "pareceres": [
    {
      "questao": "Q1",
      "gemini": { "cobertura": 1, "fidelidade": "Alta", "complementaridade": "...", "divergencias": "..." },
      "anthropic": { "cobertura": 0.5, "fidelidade": "Alta", "complementaridade": "...", "divergencias": "..." },
      "vencedora": "GEMINI",
      "resumoComparativo": "..."
    }
  ],
  "sinteseGeral": "Resumo comparativo do artigo",
  "melhorIaGeral": "GEMINI"
}
Observação: omita o campo "gemini" ou "anthropic" dentro de cada parecer se aquela IA estiver INDISPONÍVEL para o artigo.`;

  const bruto = await chamarLlmJuiz(prompt);
  const jsonLimpo = bruto.replace(/^```json\s*/i, '').replace(/```\s*$/i, '').trim();
  const parsed = JSON.parse(jsonLimpo);

  return {
    id: manual.id,
    titulo: manual.titulo,
    pareceres: parsed.pareceres || [],
    sinteseGeral: parsed.sinteseGeral || '',
    melhorIaGeral: parsed.melhorIaGeral || 'EMPATE',
  };
}

// ============================================================================
// Geração de Relatórios
// ============================================================================

function gerarRelatoriosLadoALado(
  registros: Array<{
    manual: ExtracaoManual;
    gemini: ExtracaoIaNormalizada;
    anthropic: ExtracaoIaNormalizada;
  }>,
  pastaSaida: string
): void {
  fs.mkdirSync(pastaSaida, { recursive: true });

  const total = registros.length;
  const ambas = registros.filter(r => r.gemini.disponivel && r.anthropic.disponivel).length;
  const soGemini = registros.filter(r => r.gemini.disponivel && !r.anthropic.disponivel).length;
  const soAnthropic = registros.filter(r => !r.gemini.disponivel && r.anthropic.disponivel).length;
  const nenhuma = registros.filter(r => !r.gemini.disponivel && !r.anthropic.disponivel).length;

  const md: string[] = [
    '# Comparação Lado a Lado: Extração Manual vs. Gemini vs. Anthropic',
    '',
    `Gerado em: ${new Date().toISOString()}`,
    '',
    '## Resumo de Cobertura dos Artigos de Referência',
    '',
    `- **Total de artigos com extração manual:** ${total}`,
    `- **Extração disponível em ambas as IAs (Gemini + Anthropic):** ${ambas}`,
    `- **Extração disponível apenas no Gemini:** ${soGemini}`,
    `- **Extração disponível apenas na Anthropic:** ${soAnthropic}`,
    `- **Sem extração em nenhuma IA (rejeitados antes da Passada 3):** ${nenhuma}`,
    '',
    '| ID | Manual | Gemini | Anthropic |',
    '| :---: | :---: | :--- | :--- |',
  ];

  for (const { manual, gemini, anthropic } of registros) {
    const gTxt = gemini.disponivel
      ? `✅ Extraído (${gemini.scoreQualidade})`
      : `❌ Indisponível (${gemini.statusTriagem})`;
    const aTxt = anthropic.disponivel
      ? `✅ Extraído (${anthropic.scoreQualidade})`
      : `❌ Indisponível (${anthropic.statusTriagem})`;
    md.push(`| ${manual.id} | ✅ | ${gTxt} | ${aTxt} |`);
  }

  md.push('', '---', '');

  const csvLinhas: string[] = [
    'ID_Artigo;Questao;Status_Gemini;Status_Anthropic;Extracao_Manual;Extracao_Gemini;Extracao_Anthropic',
  ];

  for (const { manual, gemini, anthropic } of registros) {
    md.push(`## Artigo ${manual.id} — ${manual.titulo}`);
    md.push('');
    md.push(`* **Referência Manual:** \`referencia/extracoes_manuais/${manual.arquivo}\``);
    md.push(`* **Gemini:** ${gemini.disponivel ? `Aprovado (${gemini.scoreQualidade})` : gemini.motivoAusencia}`);
    md.push(`* **Anthropic:** ${anthropic.disponivel ? `Aprovado (${anthropic.scoreQualidade})` : anthropic.motivoAusencia}`);
    md.push('');

    if (gemini.disponivel && anthropic.disponivel && gemini.extracaoBruta && anthropic.extracaoBruta) {
      const mG = normalizarMetricas(gemini.extracaoBruta);
      const mA = normalizarMetricas(anthropic.extracaoBruta);
      const mapaG = new Map(mG.map(m => [m.nome_original_artigo.toLowerCase(), m]));
      const mapaA = new Map(mA.map(m => [m.nome_original_artigo.toLowerCase(), m]));
      const chaves = Array.from(new Set([...mapaG.keys(), ...mapaA.keys()]));

      if (chaves.length > 0) {
        md.push('### Alinhamento de Métricas por `nome_original_artigo` (Gemini vs. Anthropic)', '');
        md.push('| Nome Original (Artigo) | Gemini (TIM Explícita) | Anthropic (TIM Explícita) |');
        md.push('| :--- | :--- | :--- |');
        for (const ch of chaves) {
          const g = mapaG.get(ch);
          const a = mapaA.get(ch);
          const nomeOrig = g?.nome_original_artigo || a?.nome_original_artigo || ch;
          const gCel = g
            ? `${g.nome_pt} — **${formatarOrigemRelacaoTim(g.relacao_tim.origem_relacao)}**${g.relacao_tim.inteligencias_relacionadas.length ? ` (${g.relacao_tim.inteligencias_relacionadas.join(', ')})` : ''}`
            : '_Ausente_';
          const aCel = a
            ? `${a.nome_pt} — **${formatarOrigemRelacaoTim(a.relacao_tim.origem_relacao)}**${a.relacao_tim.inteligencias_relacionadas.length ? ` (${a.relacao_tim.inteligencias_relacionadas.join(', ')})` : ''}`
            : '_Ausente_';
          md.push(`| \`${nomeOrig.replace(/\|/g, '/')}\` | ${gCel.replace(/\|/g, '/')} | ${aCel.replace(/\|/g, '/')} |`);
        }
        md.push('');
      }
    }

    for (const q of QUESTOES) {
      md.push(`### ${q} — ${DESCRICAO_QUESTOES[q]}`);
      md.push('');
      md.push('#### 📘 Extração Manual');
      md.push(manual.questoes[q] || '_Vazio_');
      md.push('');
      md.push('#### 🔷 Gemini');
      md.push(gemini.disponivel ? gemini.questoes[q] : `_Indisponível (${gemini.motivoAusencia})_`);
      md.push('');
      md.push('#### 🟠 Anthropic');
      md.push(anthropic.disponivel ? anthropic.questoes[q] : `_Indisponível (${anthropic.motivoAusencia})_`);
      md.push('');

      csvLinhas.push([
        escaparCsv(manual.id),
        escaparCsv(q),
        escaparCsv(gemini.disponivel ? `Extraido (${gemini.scoreQualidade})` : `Indisponivel (${gemini.statusTriagem})`),
        escaparCsv(anthropic.disponivel ? `Extraido (${anthropic.scoreQualidade})` : `Indisponivel (${anthropic.statusTriagem})`),
        escaparCsv(manual.questoes[q]),
        escaparCsv(gemini.disponivel ? gemini.questoes[q] : `INDISPONIVEL: ${gemini.motivoAusencia}`),
        escaparCsv(anthropic.disponivel ? anthropic.questoes[q] : `INDISPONIVEL: ${anthropic.motivoAusencia}`),
      ].join(';'));
    }

    md.push('---', '');
  }

  const caminhoMd = path.join(pastaSaida, 'comparacao_extracao_lado_a_lado.md');
  const caminhoCsv = path.join(pastaSaida, 'comparacao_extracao_lado_a_lado.csv');

  fs.writeFileSync(caminhoMd, md.join('\n'), 'utf8');
  fs.writeFileSync(caminhoCsv, '\uFEFF' + csvLinhas.join('\n'), 'utf8');

  console.log(`✅ Relatório Markdown gerado: ${caminhoMd}`);
  console.log(`✅ Planilha CSV gerada:     ${caminhoCsv}`);
}

function gerarRelatoriosJuiz(pareceres: ParecerArtigoExtracao[], pastaSaida: string): void {
  const md: string[] = [
    '# Validação Semântica da Extração: Manual vs. Gemini vs. Anthropic',
    '',
    `Gerado em: ${new Date().toISOString()}`,
    '',
    '| ID | Melhor IA Geral | Cobertura Média Gemini | Cobertura Média Anthropic | Síntese |',
    '| :---: | :---: | :---: | :---: | :--- |',
  ];

  const csv: string[] = [
    'ID_Artigo;Questao;Vencedora;Gemini_Cobertura;Gemini_Fidelidade;Gemini_Divergencias;Anthropic_Cobertura;Anthropic_Fidelidade;Anthropic_Divergencias;Resumo_Comparativo',
  ];

  for (const art of pareceres) {
    const gCobs = art.pareceres.map(p => p.gemini?.cobertura).filter((v): v is number => v !== undefined);
    const aCobs = art.pareceres.map(p => p.anthropic?.cobertura).filter((v): v is number => v !== undefined);
    const mediaG = gCobs.length ? `${((gCobs.reduce((s, v) => s + v, 0) / gCobs.length) * 100).toFixed(0)}%` : '-';
    const mediaA = aCobs.length ? `${((aCobs.reduce((s, v) => s + v, 0) / aCobs.length) * 100).toFixed(0)}%` : '-';

    md.push(`| ${art.id} | **${art.melhorIaGeral}** | ${mediaG} | ${mediaA} | ${art.sinteseGeral.replace(/\|/g, '/')} |`);
  }

  md.push('', '---', '');

  for (const art of pareceres) {
    md.push(`## Artigo ${art.id} — ${art.titulo}`);
    md.push(`* **Melhor IA Geral:** ${art.melhorIaGeral}`);
    md.push(`* **Síntese:** ${art.sinteseGeral}`, '');

    for (const p of art.pareceres) {
      md.push(`### ${p.questao} — Vencedora: ${p.vencedora}`);
      md.push(`* **Resumo:** ${p.resumoComparativo}`);
      if (p.gemini) {
        md.push(`* **Gemini:** Cobertura \`${p.gemini.cobertura}\` | Fidelidade \`${p.gemini.fidelidade}\` | Complementaridade: ${p.gemini.complementaridade} | Divergências: ${p.gemini.divergencias}`);
      }
      if (p.anthropic) {
        md.push(`* **Anthropic:** Cobertura \`${p.anthropic.cobertura}\` | Fidelidade \`${p.anthropic.fidelidade}\` | Complementaridade: ${p.anthropic.complementaridade} | Divergências: ${p.anthropic.divergencias}`);
      }
      md.push('');

      csv.push([
        escaparCsv(art.id),
        escaparCsv(p.questao),
        escaparCsv(p.vencedora),
        escaparCsv(p.gemini ? String(p.gemini.cobertura) : '-'),
        escaparCsv(p.gemini ? p.gemini.fidelidade : '-'),
        escaparCsv(p.gemini ? p.gemini.divergencias : '-'),
        escaparCsv(p.anthropic ? String(p.anthropic.cobertura) : '-'),
        escaparCsv(p.anthropic ? p.anthropic.fidelidade : '-'),
        escaparCsv(p.anthropic ? p.anthropic.divergencias : '-'),
        escaparCsv(p.resumoComparativo),
      ].join(';'));
    }
    md.push('---', '');
  }

  const caminhoMd = path.join(pastaSaida, 'relatorio_validacao_extracao.md');
  const caminhoCsv = path.join(pastaSaida, 'relatorio_validacao_extracao.csv');

  fs.writeFileSync(caminhoMd, md.join('\n'), 'utf8');
  fs.writeFileSync(caminhoCsv, '\uFEFF' + csv.join('\n'), 'utf8');

  console.log(`✅ Relatório Juiz Markdown gerado: ${caminhoMd}`);
  console.log(`✅ Relatório Juiz CSV gerado:      ${caminhoCsv}`);
}

// ============================================================================
// Fluxo Principal
// ============================================================================

async function main(): Promise<void> {
  const args = process.argv.slice(2);
  const usarJuiz = args.includes('--juiz');
  const forcarJuiz = args.includes('--forcar');

  const raiz = process.cwd();
  const pastaManuais = path.join(raiz, 'referencia', 'extracoes_manuais');
  const pastaGemini = path.join(raiz, 'resultados', 'gemini', 'dados');
  const pastaAnthropic = path.join(raiz, 'resultados', 'anthropic', 'dados');
  const pastaComparacoes = path.join(raiz, 'resultados', 'comparacoes');

  console.log('📚 Carregando extrações manuais de referência...');
  const manuais = carregarExtracoesManuais(pastaManuais);
  console.log(`   -> ${manuais.length} artigos encontrados.`);

  const registros = manuais.map(manual => ({
    manual,
    gemini: carregarExtracaoIa(pastaGemini, manual.id),
    anthropic: carregarExtracaoIa(pastaAnthropic, manual.id),
  }));

  gerarRelatoriosLadoALado(registros, pastaComparacoes);

  if (!usarJuiz) {
    console.log('\n💡 Dica: execute com `--juiz` para rodar também a avaliação semântica automática (cobertura/fidelidade) via LLM.');
    return;
  }

  const caminhoCache = path.join(pastaComparacoes, 'cache_juiz_extracao.json');
  let cache: Record<string, ParecerArtigoExtracao> = {};
  if (fs.existsSync(caminhoCache) && !forcarJuiz) {
    cache = JSON.parse(fs.readFileSync(caminhoCache, 'utf8'));
  }

  const pareceres: ParecerArtigoExtracao[] = [];
  const delayMs = parseInt(process.env.DELAY_ENTRE_REQUISICOES_MS || '2000', 10);

  for (const reg of registros) {
    if (!reg.gemini.disponivel && !reg.anthropic.disponivel) {
      pareceres.push({
        id: reg.manual.id,
        titulo: reg.manual.titulo,
        pareceres: QUESTOES.map(q => ({
          questao: q,
          vencedora: 'NENHUMA',
          resumoComparativo: 'Nenhuma das IAs gerou extração para este artigo.',
        })),
        sinteseGeral: 'Nenhuma das IAs aprovou este artigo até a Passada 3.',
        melhorIaGeral: 'NENHUMA',
      });
      continue;
    }

    if (cache[reg.manual.id] && !forcarJuiz) {
      console.log(`⚡ Cache encontrado para Artigo ${reg.manual.id}.`);
      pareceres.push(cache[reg.manual.id]);
      continue;
    }

    console.log(`⚖️  Avaliando extração do Artigo ${reg.manual.id} via LLM Juiz...`);
    const parecer = await avaliarArtigoComJuiz(reg.manual, reg.gemini, reg.anthropic);
    cache[reg.manual.id] = parecer;
    pareceres.push(parecer);
    fs.writeFileSync(caminhoCache, JSON.stringify(cache, null, 2), 'utf8');
    await sleep(delayMs);
  }

  gerarRelatoriosJuiz(pareceres, pastaComparacoes);
}

main().catch(err => {
  console.error('❌ Erro ao comparar extrações:', err);
  process.exit(1);
});
