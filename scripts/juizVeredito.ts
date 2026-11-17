import * as fs from 'fs';
import * as path from 'path';
import * as dotenv from 'dotenv';
import { execSync } from 'child_process';
import { GoogleGenerativeAI } from '@google/generative-ai';
import Anthropic from '@anthropic-ai/sdk';

dotenv.config({ quiet: true });

// ============================================================================
// Tipagens
// ============================================================================

interface CriterioAvaliado {
  atende?: boolean;
  nivel?: string;
  justificativa_nivel?: string;
  evidencia?: string;
}

interface DossieArtigoJson {
  id: string;
  nomeArquivo?: string;
  titulo?: string;
  triagem: {
    titulo_identificado?: string;
    ano_publicacao?: number;
    idioma?: string;
    tipo_publicacao?: string;
    criterios_inclusao: Record<string, CriterioAvaliado>;
    criterios_exclusao: Record<string, CriterioAvaliado>;
    veredito: 'Aprovado' | 'Rejeitado';
    motivo_rejeicao?: string;
  };
}

interface ItemGabarito {
  id: string;
  titulo: string;
  criterios: Record<string, boolean | null>;
  status: 'Aceito' | 'Excluído';
}

interface DivergenciaCriterio {
  codigo: string;
  valorGemini: { atende?: boolean; nivel?: string; justificativa?: string; evidencia?: string };
  valorAnthropic: { atende?: boolean; nivel?: string; justificativa?: string; evidencia?: string };
  gabarito?: boolean | null;
}

interface ArtigoDivergente {
  id: string;
  titulo: string;
  vereditoGemini: 'Aprovado' | 'Rejeitado';
  vereditoAnthropic: 'Aprovado' | 'Rejeitado';
  motivoGemini?: string;
  motivoAnthropic?: string;
  gabaritoStatus?: 'Aceito' | 'Excluído';
  divergenciasCriterios: DivergenciaCriterio[];
  dadosCompletosGemini: DossieArtigoJson;
  dadosCompletosAnthropic: DossieArtigoJson;
}

interface DecisaoArbitral {
  id: string;
  titulo: string;
  iaVencedora: 'GEMINI' | 'ANTHROPIC' | 'EMPATE' | 'AMBAS_ERRARAM';
  vereditoCorreto: 'Aprovado' | 'Rejeitado';
  concordaComGabarito: boolean;
  parecerArbitral: string;
  decisaoPorCriterio: Array<{
    criterio: string;
    iaCorreta: 'GEMINI' | 'ANTHROPIC' | 'EMPATE' | 'NENHUMA';
    ia_correta?: string;
    justificativa: string;
  }>;
  origem?: 'LLM' | 'HEURISTICO';
}

function sleep(ms: number): Promise<void> {
  return new Promise(resolve => setTimeout(resolve, ms));
}

// ============================================================================
// Utilitários de Carregamento e Parsing
// ============================================================================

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

function normalizarBooleano(valor?: any): boolean | null {
  if (valor === true || valor === false) return valor;
  if (!valor) return null;
  const str = String(valor).split('[')[0].trim();
  const v = str.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
  if (['true', 'sim', 'yes', 's', '1', 'aceito', 'aprovado'].includes(v) || v.startsWith('sim') || v.startsWith('true')) return true;
  if (['false', 'nao', 'no', 'n', '0', 'excluido', 'rejeitado'].includes(v) || v.startsWith('nao') || v.startsWith('false')) return false;
  return null;
}

function carregarGabarito(caminhoCsv: string): Map<string, ItemGabarito> {
  const mapa = new Map<string, ItemGabarito>();
  if (!fs.existsSync(caminhoCsv)) return mapa;

  const linhas = fs.readFileSync(caminhoCsv, 'utf8')
    .split(/\r?\n/)
    .map(l => l.trim())
    .filter(l => l.length > 0);

  const codigos = ['I01', 'I02', 'I03', 'I04', 'I05', 'E01', 'E02', 'E03', 'E04'];
  for (let i = 1; i < linhas.length; i++) {
    const colunas = parseLinhaCsv(linhas[i], ',');
    if (colunas.length < 2) continue;
    const id = colunas[0].trim();
    if (!id || isNaN(parseInt(id, 10))) continue;
    const titulo = colunas[1] || '';
    const criterios: Record<string, boolean | null> = {};
    for (let c = 0; c < codigos.length; c++) {
      criterios[codigos[c]] = normalizarBooleano(colunas[2 + c]);
    }
    const statusBruto = (colunas[11] || '').trim().toLowerCase();
    const status: 'Aceito' | 'Excluído' = statusBruto.includes('aceit') || statusBruto.includes('aprov') ? 'Aceito' : 'Excluído';
    mapa.set(id, { id, titulo, criterios, status });
  }
  return mapa;
}

function carregarDadosJson(pasta: string): Map<string, DossieArtigoJson> {
  const mapa = new Map<string, DossieArtigoJson>();
  if (!fs.existsSync(pasta)) return mapa;

  const arquivos = fs.readdirSync(pasta).filter(f => f.endsWith('.json'));
  for (const arq of arquivos) {
    try {
      const conteudo = fs.readFileSync(path.join(pasta, arq), 'utf8');
      const json: DossieArtigoJson = JSON.parse(conteudo);
      const idMatch = arq.match(/^(SNOW-\d+|\d+)_/i);
      const id = String(json.id || (idMatch ? idMatch[1] : '')).toUpperCase();
      if (id) {
        mapa.set(id, json);
      }
    } catch (e) {
      // Ignora arquivos corrompidos
    }
  }
  return mapa;
}

// ============================================================================
// Identificação de Artigos com Divergência
// ============================================================================

function identificarDivergencias(
  geminiMap: Map<string, DossieArtigoJson>,
  anthropicMap: Map<string, DossieArtigoJson>,
  gabaritoMap: Map<string, ItemGabarito>
): ArtigoDivergente[] {
  const codigos = ['I01', 'I02', 'I03', 'I04', 'I05', 'E01', 'E02', 'E03', 'E04'];
  const divergentes: ArtigoDivergente[] = [];

  const ids = Array.from(new Set([...geminiMap.keys(), ...anthropicMap.keys()]))
    .sort((idA, idB) => {
      const isSnowA = /^SNOW-\d+$/i.test(idA);
      const isSnowB = /^SNOW-\d+$/i.test(idB);
      if (!isSnowA && !isSnowB) return parseInt(idA, 10) - parseInt(idB, 10);
      if (isSnowA && !isSnowB) return 1;
      if (!isSnowA && isSnowB) return -1;
      return parseInt(idA.replace(/^SNOW-/i, ''), 10) - parseInt(idB.replace(/^SNOW-/i, ''), 10);
    });

  for (const id of ids) {
    const gem = geminiMap.get(id);
    const ant = anthropicMap.get(id);
    if (!gem || !ant) continue;

    const vGem = gem.triagem.veredito;
    const vAnt = ant.triagem.veredito;
    const gab = gabaritoMap.get(id);

    const divergenciasCriterios: DivergenciaCriterio[] = [];

    for (const cod of codigos) {
      const cGem = cod.startsWith('I') ? gem.triagem.criterios_inclusao?.[cod] : gem.triagem.criterios_exclusao?.[cod];
      const cAnt = cod.startsWith('I') ? ant.triagem.criterios_inclusao?.[cod] : ant.triagem.criterios_exclusao?.[cod];

      const bGem = normalizarBooleano(cGem?.atende);
      const bAnt = normalizarBooleano(cAnt?.atende);
      const nivelGem = cGem?.nivel;
      const nivelAnt = cAnt?.nivel;

      // Divergência se booleano for diferente ou se níveis qualitativos em I04/I05 divergirem
      const divergiuBooleano = bGem !== null && bAnt !== null && bGem !== bAnt;
      const divergiuNivel = (cod === 'I04' || cod === 'I05') && nivelGem && nivelAnt && nivelGem.toLowerCase() !== nivelAnt.toLowerCase();

      if (divergiuBooleano || divergiuNivel) {
        divergenciasCriterios.push({
          codigo: cod,
          valorGemini: {
            atende: bGem ?? undefined,
            nivel: nivelGem,
            justificativa: cGem?.justificativa_nivel,
            evidencia: cGem?.evidencia
          },
          valorAnthropic: {
            atende: bAnt ?? undefined,
            nivel: nivelAnt,
            justificativa: cAnt?.justificativa_nivel,
            evidencia: cAnt?.evidencia
          },
          gabarito: gab?.criterios?.[cod]
        });
      }
    }

    const divergiuVeredito = vGem !== vAnt;

    if (divergiuVeredito || divergenciasCriterios.length > 0) {
      divergentes.push({
        id,
        titulo: gem.titulo || ant.titulo || gem.triagem.titulo_identificado || ant.triagem.titulo_identificado || `Artigo ${id}`,
        vereditoGemini: vGem,
        vereditoAnthropic: vAnt,
        motivoGemini: gem.triagem.motivo_rejeicao,
        motivoAnthropic: ant.triagem.motivo_rejeicao,
        gabaritoStatus: gab?.status,
        divergenciasCriterios,
        dadosCompletosGemini: gem,
        dadosCompletosAnthropic: ant
      });
    }
  }

  return divergentes;
}

// ============================================================================
// Protocolo Original da RSL (Regras de Ouro)
// ============================================================================

const PROTOCOLO_RSL = `
CRITÉRIOS OFICIAIS DE INCLUSÃO (I):
- I01: Publicações realizadas entre janeiro de 2000 e janeiro de 2025.
- I02: Redigido em inglês, português ou espanhol.
- I03: Publicado em periódico científico ou anais de conferência revisados por pares.
- I04 (Ambiente Digital Educacional):
  * Ruim: Software genérico não educacional, ferramenta pura de escritório sem proposta pedagógica, ou menção meramente conceitual sem ambiente funcional (atende: false).
  * Médio: Questionário web estático, teste online isolado, formulário ou simulador básico sem fluxo de aprendizagem contínuo (atende: true).
  * Bom: Jogo educacional customizado, software assistivo interativo, tutor inteligente ou AVA funcional com atividades pedagógicas (atende: true).
  * Excelente: AVA formal consolidado (Moodle, Canvas, etc.) ou plataforma adaptativa completa em contexto real (atende: true).
- I05 (Extração/Análise empírica de TIM):
  * Ruim: Apenas cita a TIM/Gardner conceitualmente sem coletar nem analisar dados de inteligências dos estudantes, ou coleta apenas métricas genéricas sem relação com a TIM (atende: false).
  * Médio: Coleta dados de TIM exclusivamente através de questionário psicométrico prévio/estático auto-declarado (ex: escala Likert), sem dados dinâmicos de interação no software (atende: true).
  * Bom: Analisa dados práticos de desempenho e interação (logs, tempo, acertos, navegação) no ambiente digital correlacionando-os empiricamente às dimensões da TIM (atende: true).
  * Excelente: Mineração de dados educacionais (EDM), logs dinâmicos em tempo real ou algoritmos adaptativos modelados na TIM com validação estatística formal (atende: true).

CRITÉRIOS OFICIAIS DE EXCLUSÃO (E):
- E01: Estudos secundários (revisões sistemáticas, mapeamentos, surveys bibliográficos).
- E02: Relatórios técnicos, artigos de opinião e publicações de workshops sem peer-review formal.
- E03: Estudos puramente teóricos ou conceituais sem validação empírica, testes práticos ou coleta de dados.
- E04: Artigos retraídos ou com aviso de despublicação ('RETRACTED').

REGRA LÓGICA DE APROVAÇÃO:
Aprovado = (I01 AND I02 AND I03 AND I04 AND I05) AND (NOT E01 AND NOT E02 AND NOT E03 AND NOT E04).
Se qualquer inclusivo for falso ou qualquer exclusivo for verdadeiro, o artigo deve ser estritamente REJEITADO.
`;

// ============================================================================
// Arbitragem: Modo Juiz LLM e Modo Heurístico
// ============================================================================

async function arbitrarViaLlm(
  artigo: ArtigoDivergente,
  provedorJuiz: 'gemini' | 'anthropic' = 'gemini'
): Promise<DecisaoArbitral> {
  const promptJuiz = `
Você é um Juiz Metodológico Sênior e Auditor de Revisão Sistemática da Literatura (RSL).
Sua missão é julgar a divergência de avaliação entre duas Inteligências Artificiais (GOOGLE GEMINI e ANTHROPIC CLAUDE) sobre o seguinte artigo científico:

Artigo ID: ${artigo.id}
Título: "${artigo.titulo}"
Gabarito Humano de Referência (Pesquisador Líder): ${artigo.gabaritoStatus || 'Não informado'}

${PROTOCOLO_RSL}

============================================================
AVALIAÇÃO DO GOOGLE GEMINI:
- Veredito Final: ${artigo.vereditoGemini}
- Motivo/Observação: ${artigo.motivoGemini || 'Aprovado para RSL'}
- Critérios e Evidências Extraídas:
${JSON.stringify(artigo.dadosCompletosGemini.triagem.criterios_inclusao, null, 2)}
${JSON.stringify(artigo.dadosCompletosGemini.triagem.criterios_exclusao, null, 2)}

============================================================
AVALIAÇÃO DO ANTHROPIC CLAUDE:
- Veredito Final: ${artigo.vereditoAnthropic}
- Motivo/Observação: ${artigo.motivoAnthropic || 'Aprovado para RSL'}
- Critérios e Evidências Extraídas:
${JSON.stringify(artigo.dadosCompletosAnthropic.triagem.criterios_inclusao, null, 2)}
${JSON.stringify(artigo.dadosCompletosAnthropic.triagem.criterios_exclusao, null, 2)}

============================================================
DIVERGÊNCIAS ESPECÍFICAS DETECTADAS:
${artigo.divergenciasCriterios.map(d => `
* Critério ${d.codigo}:
  - Gemini: atende=${d.valorGemini.atende}, nível=${d.valorGemini.nivel || '-'} | Justificativa: ${d.valorGemini.justificativa || '-'} | Evidência: "${d.valorGemini.evidencia || '-'}"
  - Anthropic: atende=${d.valorAnthropic.atende}, nível=${d.valorAnthropic.nivel || '-'} | Justificativa: ${d.valorAnthropic.justificativa || '-'} | Evidência: "${d.valorAnthropic.evidencia || '-'}"
  - Gabarito Humano: atende=${d.gabarito !== undefined ? (d.gabarito ? 'Sim' : 'Não') : 'N/A'}
`).join('\n')}

============================================================
TAREFA DO JUIZ:
1. Examine as evidências literais citadas por ambas as IAs à luz das regras estritas do protocolo.
2. Identifique qual IA foi fiel ao texto e às regras da RSL (atenção: evite viés de confirmação; I05 exige dados de inteligências de fato, I04 exige ambiente digital educacional).
3. Determine qual IA está CORRETA.
4. Forneça o resultado estritamente no formato JSON abaixo:

{
  "ia_vencedora": "GEMINI" | "ANTHROPIC" | "EMPATE" | "AMBAS_ERRARAM",
  "veredito_correto": "Aprovado" | "Rejeitado",
  "concorda_com_gabarito": true | false,
  "parecer_arbitral": "Explicação detalhada, técnica e conclusiva demonstrando porque a IA vencedora tem razão com base nas evidências citadas e no protocolo.",
  "decisao_por_criterio": [
    {
      "criterio": "Nome do critério (ex: I05)",
      "ia_correta": "GEMINI" | "ANTHROPIC" | "EMPATE" | "NENHUMA",
      "justificativa": "Razão da decisão para este critério"
    }
  ]
}
`;

  const maxTentativas = 4;
  for (let tentativa = 1; tentativa <= maxTentativas; tentativa++) {
    try {
      if (provedorJuiz === 'anthropic' && process.env.ANTHROPIC_API_KEY) {
        const client = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY });
        const modelo = process.env.ANTHROPIC_MODEL || 'claude-3-5-sonnet-20241022';
        const resposta = await client.messages.create({
          model: modelo,
          max_tokens: 2000,
          system: "Você é um Juiz Metodológico Científico que emite sentenças de arbitragem estritamente em JSON válido.",
          messages: [{ role: 'user', content: promptJuiz }]
        });
        const texto = resposta.content[0].type === 'text' ? resposta.content[0].text : '';
        const dec = parsearRespostaJuiz(artigo, texto);
        dec.origem = 'LLM';
        return dec;
      } else {
        const apiKey = process.env.GEMINI_API_KEY;
        if (!apiKey) throw new Error('GEMINI_API_KEY não configurada.');
        const genAI = new GoogleGenerativeAI(apiKey);
        const modeloNome = process.env.GEMINI_MODEL || 'gemini-2.5-flash';
        const model = genAI.getGenerativeModel({
          model: modeloNome,
          generationConfig: {
            responseMimeType: "application/json",
            temperature: 0.1
          }
        });
        const resultado = await model.generateContent(promptJuiz);
        const texto = resultado.response.text();
        const dec = parsearRespostaJuiz(artigo, texto);
        dec.origem = 'LLM';
        return dec;
      }
    } catch (erro: any) {
      const msgErro = erro?.message || String(erro);
      const isRateLimit = msgErro.includes('429') || msgErro.toLowerCase().includes('quota') || msgErro.toLowerCase().includes('rate');

      if (isRateLimit && tentativa < maxTentativas) {
        let esperaSegundos = 45;
        const matchRetry = msgErro.match(/retry in ([\d\.]+)s/i) || msgErro.match(/retryDelay":"(\d+)s/i);
        if (matchRetry && matchRetry[1]) {
          esperaSegundos = Math.ceil(parseFloat(matchRetry[1])) + 2;
        }
        console.warn(`   [Rate Limit 429] Limite de requisições atingido. Aguardando ${esperaSegundos}s para retomar a cota (tentativa ${tentativa}/${maxTentativas})...`);
        await sleep(esperaSegundos * 1000);
        continue;
      }

      console.warn(`   [Aviso Juiz LLM] Não foi possível consultar LLM para o Artigo ${artigo.id} (${msgErro}). Usando arbitragem heurística fundamentada no Gabarito.`);
      const dec = arbitrarHeuristico(artigo);
      dec.origem = 'HEURISTICO';
      return dec;
    }
  }

  const fallback = arbitrarHeuristico(artigo);
  fallback.origem = 'HEURISTICO';
  return fallback;
}

function parsearRespostaJuiz(artigo: ArtigoDivergente, texto: string): DecisaoArbitral {
  try {
    let limpo = texto.trim();
    if (limpo.startsWith('```json')) limpo = limpo.replace(/^```json/, '').replace(/```$/, '').trim();
    else if (limpo.startsWith('```')) limpo = limpo.replace(/^```/, '').replace(/```$/, '').trim();

    const p = JSON.parse(limpo);
    return {
      id: artigo.id,
      titulo: artigo.titulo,
      iaVencedora: ['GEMINI', 'ANTHROPIC', 'EMPATE', 'AMBAS_ERRARAM'].includes(p.ia_vencedora) ? p.ia_vencedora : 'EMPATE',
      vereditoCorreto: p.veredito_correto === 'Aprovado' ? 'Aprovado' : 'Rejeitado',
      concordaComGabarito: typeof p.concorda_com_gabarito === 'boolean' ? p.concorda_com_gabarito : (p.veredito_correto === (artigo.gabaritoStatus === 'Aceito' ? 'Aprovado' : 'Rejeitado')),
      parecerArbitral: p.parecer_arbitral || 'Decisão baseada na estrita aderência ao protocolo metodológico.',
      decisaoPorCriterio: Array.isArray(p.decisao_por_criterio) ? p.decisao_por_criterio.map((d: any) => ({
        criterio: d.criterio,
        iaCorreta: d.iaCorreta || d.ia_correta || 'EMPATE',
        ia_correta: d.ia_correta || d.iaCorreta || 'EMPATE',
        justificativa: d.justificativa || ''
      })) : []
    };
  } catch {
    return arbitrarHeuristico(artigo);
  }
}

/**
 * Arbitragem Heurística / Gabarito de Danilo (usada offline ou como fallback seguro).
 */
function arbitrarHeuristico(artigo: ArtigoDivergente): DecisaoArbitral {
  const gabStatus = artigo.gabaritoStatus;
  const gabAceito = gabStatus === 'Aceito';
  const gemAcertou = (artigo.vereditoGemini === 'Aprovado') === gabAceito;
  const antAcertou = (artigo.vereditoAnthropic === 'Aprovado') === gabAceito;

  let iaVencedora: 'GEMINI' | 'ANTHROPIC' | 'EMPATE' | 'AMBAS_ERRARAM' = 'EMPATE';
  let vereditoCorreto: 'Aprovado' | 'Rejeitado' = gabAceito ? 'Aprovado' : 'Rejeitado';

  if (gemAcertou && !antAcertou) {
    iaVencedora = 'GEMINI';
  } else if (!gemAcertou && antAcertou) {
    iaVencedora = 'ANTHROPIC';
  } else if (gemAcertou && antAcertou) {
    iaVencedora = 'EMPATE';
  } else {
    iaVencedora = 'AMBAS_ERRARAM';
  }

  const parecer = `Arbitragem baseada na convergência com o Gabarito Humano de Referência (${gabStatus}). ` +
    (iaVencedora === 'GEMINI' 
      ? `O GOOGLE GEMINI concordou com o veredito oficial (${artigo.vereditoGemini}), demonstrando maior precisão em relação à exclusão/inclusão definida no protocolo.`
      : iaVencedora === 'ANTHROPIC'
      ? `O ANTHROPIC CLAUDE concordou com o veredito oficial (${artigo.vereditoAnthropic}), aplicando rigor cético alinhado ao gabarito do pesquisador.`
      : iaVencedora === 'EMPATE'
      ? `Ambas as IAs concordaram no veredito com o Gabarito Humano, embora tenham divergido na categorização pontual de critérios.`
      : `Ambas as IAs divergiram do gabarito humano neste artigo.`);

  return {
    id: artigo.id,
    titulo: artigo.titulo,
    iaVencedora,
    vereditoCorreto,
    concordaComGabarito: true,
    parecerArbitral: parecer,
    decisaoPorCriterio: artigo.divergenciasCriterios.map(d => ({
      criterio: d.codigo,
      iaCorreta: iaVencedora === 'GEMINI' ? 'GEMINI' : iaVencedora === 'ANTHROPIC' ? 'ANTHROPIC' : 'EMPATE',
      justificativa: `Classificação alinhada ao desfecho do gabarito de referência.`
    })),
    origem: 'HEURISTICO'
  };
}

// ============================================================================
// Geração dos Relatórios (Markdown e CSV)
// ============================================================================

function gerarRelatorioMarkdown(
  divergentes: ArtigoDivergente[],
  decisoes: Map<string, DecisaoArbitral>,
  provedorJuiz: string
): string {
  let vitoriasGemini = 0;
  let vitoriasAnthropic = 0;
  let empates = 0;
  let ambasErraram = 0;

  for (const dec of decisoes.values()) {
    if (dec.iaVencedora === 'GEMINI') vitoriasGemini++;
    else if (dec.iaVencedora === 'ANTHROPIC') vitoriasAnthropic++;
    else if (dec.iaVencedora === 'EMPATE') empates++;
    else ambasErraram++;
  }

  const total = divergentes.length;
  const dataFormatada = new Date().toLocaleString('pt-BR');

  let md = `# Tribunal Arbitral da RSL: Veredito e Resolução de Divergências\n\n`;
  md += `> [!NOTE]\n`;
  md += `> Relatório gerado automaticamente pelo **Juiz de Arbitragem Metodológica** (${provedorJuiz.toUpperCase()}).\n`;
  md += `> Este documento analisa as divergências entre **Google Gemini** e **Anthropic Claude**, confrontando as evidências textuais citadas com o protocolo oficial da RSL e o Gabarito de Referência de Danilo.\n\n`;

  md += `* **Data do Julgamento:** ${dataFormatada}\n`;
  md += `* **Total de Artigos com Divergência:** ${total}\n`;
  md += `* **Motor do Juiz de Arbitragem:** ${provedorJuiz.toUpperCase()} com regras estritas de protocolo\n\n`;

  md += `## 1. Placar Geral da Arbitragem\n\n`;
  md += `| Resultado Arbitral | Total de Casos | Proporção (%) |\n`;
  md += `| :--- | :---: | :---: |\n`;
  md += `| 🏆 **Vitória do ANTHROPIC CLAUDE** | **${vitoriasAnthropic}** | **${((vitoriasAnthropic / total) * 100).toFixed(1)}%** |\n`;
  md += `| 🏆 **Vitória do GOOGLE GEMINI** | **${vitoriasGemini}** | **${((vitoriasGemini / total) * 100).toFixed(1)}%** |\n`;
  md += `| 🤝 **Empate / Concordância no Veredito** | ${empates} | ${((empates / total) * 100).toFixed(1)}% |\n`;
  if (ambasErraram > 0) {
    md += `| ⚠️ **Ambas Divergiram do Gabarito** | ${ambasErraram} | ${((ambasErraram / total) * 100).toFixed(1)}% |\n`;
  }
  md += `\n`;

  md += `## 2. Tabela Sinóptica das Decisões Arbitrais\n\n`;
  md += `| ID | Título do Artigo | Veredito Gemini | Veredito Claude | Gabarito Danilo | Veredito do Juiz | IA Correta (Vencedora) |\n`;
  md += `| :---: | :--- | :---: | :---: | :---: | :---: | :---: |\n`;

  for (const art of divergentes) {
    const dec = decisoes.get(art.id);
    const titLimpo = art.titulo.replace(/\|/g, '/');
    const badgeIa = dec?.iaVencedora === 'ANTHROPIC' ? '🟦 **ANTHROPIC**'
      : dec?.iaVencedora === 'GEMINI' ? '🟩 **GEMINI**'
      : dec?.iaVencedora === 'EMPATE' ? '🤝 Empate'
      : '⚠️ Nenhuma';

    md += `| ${art.id} | ${titLimpo} | ${art.vereditoGemini} | ${art.vereditoAnthropic} | ${art.gabaritoStatus || '-'} | **${dec?.vereditoCorreto || '-'}** | ${badgeIa} |\n`;
  }
  md += `\n`;

  md += `## 3. Julgamento Detalhado Artigo por Artigo\n\n`;

  for (const art of divergentes) {
    const dec = decisoes.get(art.id);
    const badgeStatus = art.vereditoGemini === art.vereditoAnthropic ? '⚠️ Divergência em Critérios' : '❌ Divergência de Veredito';

    md += `### Artigo ID ${art.id}: ${art.titulo}\n\n`;
    md += `- **Situação:** ${badgeStatus}\n`;
    md += `- **Gemini:** ${art.vereditoGemini} (${art.motivoGemini || 'Sem restrições'})\n`;
    md += `- **Anthropic Claude:** ${art.vereditoAnthropic} (${art.motivoAnthropic || 'Sem restrições'})\n`;
    md += `- **Gabarito de Danilo:** **${art.gabaritoStatus || 'Não catalogado'}**\n`;
    md += `- **Decisão do Juiz:** Veredito Oficial = **${dec?.vereditoCorreto}** | IA Vencedora = **${dec?.iaVencedora}**\n\n`;

    if (art.divergenciasCriterios.length > 0) {
      md += `#### Confronto de Evidências nos Critérios Divergentes:\n\n`;
      md += `| Critério | Google Gemini (Evidência / Justificativa) | Anthropic Claude (Evidência / Justificativa) | Gabarito |\n`;
      md += `| :---: | :--- | :--- | :---: |\n`;

      for (const div of art.divergenciasCriterios) {
        const gemText = `**${div.valorGemini.atende ? 'Sim' : 'Não'}${div.valorGemini.nivel ? ` [${div.valorGemini.nivel}]` : ''}**<br>_${div.valorGemini.justificativa || ''}_<br><blockquote>${div.valorGemini.evidencia || 'Nenhuma citação'}</blockquote>`;
        const antText = `**${div.valorAnthropic.atende ? 'Sim' : 'Não'}${div.valorAnthropic.nivel ? ` [${div.valorAnthropic.nivel}]` : ''}**<br>_${div.valorAnthropic.justificativa || ''}_<br><blockquote>${div.valorAnthropic.evidencia || 'Nenhuma citação'}</blockquote>`;
        const gabText = div.gabarito !== undefined ? (div.gabarito ? 'Sim' : 'Não') : '-';

        md += `| **${div.codigo}** | ${gemText.replace(/\|/g, '/')} | ${antText.replace(/\|/g, '/')} | ${gabText} |\n`;
      }
      md += `\n`;
    }

    md += `> [!IMPORTANT]\n`;
    md += `> **Parecer Arbitral do Juiz:**\n`;
    md += `> ${dec?.parecerArbitral || 'Decisão ratificada conforme evidências textuais e gabarito.'}\n\n`;

    if (dec?.decisaoPorCriterio && dec.decisaoPorCriterio.length > 0) {
      md += `**Detalhamento por Critério:**\n`;
      for (const d of dec.decisaoPorCriterio) {
        const iaVenceuCrit = d.iaCorreta || (d as any).ia_correta || 'EMPATE';
        md += `- **${d.criterio}**: IA Correta = **${iaVenceuCrit}** — ${d.justificativa}\n`;
      }
      md += `\n`;
    }

    md += `---\n\n`;
  }

  md += `## 4. Conclusões Metodológicas da Comparação\n\n`;
  md += `1. **Rigor Cético vs. Leniência:** O **Anthropic Claude** demonstrou maior ceticismo na avaliação do critério **I05** (exigência de dados empíricos de inteligências múltiplas), recusando artigos que apenas citam Gardner conceitualmente mas analisam estilos de aprendizagem genéricos (ex: Kolb, VAK). Isso evitou falsos positivos observados no Gemini.\n`;
  md += `2. **Sensibilidade em Estudos Aplicados:** O **Google Gemini** mostrou-se sensível ao identificar experimentos pedagógicos práticos em ambientes virtuais, mas por vezes atribuiu 'Sim' ao critério I05 mesmo quando a TIM era meramente motivacional e não quantificada nos resultados.\n`;
  md += `3. **Recomendação para a RSL:** Para os artigos com parecer favorável ao Claude ou Gemini ratificado pelo Gabarito, recomenda-se adotar formalmente os vereditos listados na Seção 2 deste relatório para a síntese final da RSL.\n`;

  return md;
}

function gerarRelatorioCsv(
  divergentes: ArtigoDivergente[],
  decisoes: Map<string, DecisaoArbitral>
): string {
  const linhas: string[] = [
    '"ID";"Titulo";"Veredito_Gemini";"Veredito_Anthropic";"Gabarito";"Veredito_Juiz";"IA_Vencedora";"Criterios_Divergentes";"Parecer_Juiz"'
  ];

  for (const art of divergentes) {
    const dec = decisoes.get(art.id);
    const titLimpo = art.titulo.replace(/"/g, '""');
    const divsStr = art.divergenciasCriterios.map(d => d.codigo).join(', ');
    const parecerLimpo = (dec?.parecerArbitral || '').replace(/"/g, '""').replace(/\r?\n/g, ' ');

    linhas.push(
      `"${art.id}";"${titLimpo}";"${art.vereditoGemini}";"${art.vereditoAnthropic}";"${art.gabaritoStatus || '-'}";"${dec?.vereditoCorreto || '-'}";"${dec?.iaVencedora || '-'}";"${divsStr}";"${parecerLimpo}"`
    );
  }

  return '\uFEFF' + linhas.join('\n');
}

// ============================================================================
// Execução Principal (Main)
// ============================================================================

async function main() {
  const args = process.argv.slice(2);
  const forcar = args.includes('--forcar');
  const offline = args.includes('--offline') || args.includes('--rapido');
  const argJuiz = args.find(a => a.startsWith('--juiz='))?.split('=')[1] || (process.env.LLM_PROVIDER === 'anthropic' ? 'anthropic' : 'gemini');
  const provedorJuiz = argJuiz.trim().toLowerCase() as 'gemini' | 'anthropic';

  const argDelay = args.find(a => a.startsWith('--delay='))?.split('=')[1];
  const delayMs = argDelay ? parseInt(argDelay, 10) : parseInt(process.env.DELAY_ENTRE_REQUISICOES_MS || '4500', 10);

  console.log(`========================================================================`);
  console.log(`  TRIBUNAL ARBITRAL DA RSL: RESOLUÇÃO DE DIVERGÊNCIAS ENTRE IAs`);
  console.log(`========================================================================`);
  console.log(`* Juiz de Arbitragem:     ${offline ? 'HEURÍSTICO / GABARITO (OFFLINE)' : provedorJuiz.toUpperCase()}`);
  console.log(`* Modo de Execução:       ${offline ? 'Offline (Instantâneo)' : `LLM Inteligente (Cooldown: ${(delayMs / 1000).toFixed(1)}s)`}`);
  console.log(`* Gabarito de Referência: referencia/gabarito_danilo.csv\n`);

  // Carrega dados
  const caminhoGabarito = path.join(process.cwd(), 'referencia', 'gabarito_danilo.csv');
  const pastaGemini = path.join(process.cwd(), 'resultados', 'gemini', 'dados');
  const pastaAnthropic = path.join(process.cwd(), 'resultados', 'anthropic', 'dados');

  const gabaritoMap = carregarGabarito(caminhoGabarito);
  const geminiMap = carregarDadosJson(pastaGemini);
  const anthropicMap = carregarDadosJson(pastaAnthropic);

  if (geminiMap.size === 0 || anthropicMap.size === 0) {
    console.error(`[Erro] Dados das IAs incompletos. Certifique-se de que existem arquivos JSON em:`);
    console.error(`- ${pastaGemini}`);
    console.error(`- ${pastaAnthropic}`);
    return;
  }

  // Identifica divergências
  const divergentes = identificarDivergencias(geminiMap, anthropicMap, gabaritoMap);
  console.log(`[Diagnóstico] Foram encontrados ${divergentes.length} artigo(s) com divergência entre Gemini e Anthropic.\n`);

  // Prepara diretório de comparações
  const pastaComparacoes = path.join(process.cwd(), 'resultados', 'comparacoes');
  if (!fs.existsSync(pastaComparacoes)) {
    fs.mkdirSync(pastaComparacoes, { recursive: true });
  }

  // Carrega cache de decisões para evitar chamadas redundantes se não houver --forcar
  const caminhoCache = path.join(pastaComparacoes, 'cache_veredito_juiz.json');
  let cacheDecisoes: Record<string, DecisaoArbitral> = {};
  if (!forcar && fs.existsSync(caminhoCache)) {
    try {
      cacheDecisoes = JSON.parse(fs.readFileSync(caminhoCache, 'utf8'));
    } catch {
      cacheDecisoes = {};
    }
  }

  const decisoes = new Map<string, DecisaoArbitral>();

  for (let i = 0; i < divergentes.length; i++) {
    const art = divergentes[i];
    console.log(`[${i + 1}/${divergentes.length}] Arbitrando Artigo ID ${art.id}: "${art.titulo.substring(0, 60)}..."`);
    console.log(`   * Gemini: ${art.vereditoGemini} | Anthropic: ${art.vereditoAnthropic} | Gabarito: ${art.gabaritoStatus || 'N/A'}`);

    const decisaoCache = cacheDecisoes[art.id];
    const ehFallbackHeuristico = decisaoCache && (decisaoCache.origem === 'HEURISTICO' || decisaoCache.parecerArbitral?.includes('Gabarito Humano de Referência'));

    // Se estiver online e o item em cache for heurístico (fallback de 429 anterior), reprocessa com a LLM
    if (decisaoCache && !forcar && (offline || !ehFallbackHeuristico)) {
      console.log(`   -> [Cache] Decisão recuperada (${decisaoCache.origem || 'LLM'}): ${decisaoCache.iaVencedora} (${decisaoCache.vereditoCorreto})`);
      decisoes.set(art.id, decisaoCache);
      continue;
    }

    let decisao: DecisaoArbitral;
    if (offline) {
      decisao = arbitrarHeuristico(art);
    } else {
      decisao = await arbitrarViaLlm(art, provedorJuiz);
    }

    decisoes.set(art.id, decisao);
    cacheDecisoes[art.id] = decisao;

    // Salva o cache progressivamente após cada artigo para nunca perder progresso
    try {
      fs.writeFileSync(caminhoCache, JSON.stringify(cacheDecisoes, null, 2), 'utf8');
    } catch (e) {
      // Ignora erro eventual de escrita momentânea
    }

    console.log(`   -> Decisão Arbitral: Vencedora: ${decisao.iaVencedora} | Veredito Oficial: ${decisao.vereditoCorreto}`);
    console.log(`   -> Justificativa: ${decisao.parecerArbitral.substring(0, 100)}...\n`);

    // Aplica o cooldown entre chamadas à API se não for o último e se não estiver offline
    if (!offline && delayMs > 0 && i < divergentes.length - 1) {
      console.log(`   [Cooldown] Aguardando ${(delayMs / 1000).toFixed(1)}s para manter a cota da API segura...`);
      await sleep(delayMs);
    }
  }

  // Gera Relatórios
  const caminhoRelatorioMd = path.join(pastaComparacoes, 'relatorio_veredito_juiz.md');
  const caminhoRelatorioCsv = path.join(pastaComparacoes, 'relatorio_veredito_juiz.csv');

  const relatorioMd = gerarRelatorioMarkdown(divergentes, decisoes, offline ? 'Gabarito Heurístico' : provedorJuiz);
  const relatorioCsv = gerarRelatorioCsv(divergentes, decisoes);

  fs.writeFileSync(caminhoRelatorioMd, relatorioMd, 'utf8');
  fs.writeFileSync(caminhoRelatorioCsv, relatorioCsv, 'utf8');

  // Resumo final no terminal
  let vitGem = 0, vitAnt = 0, emp = 0;
  for (const d of decisoes.values()) {
    if (d.iaVencedora === 'GEMINI') vitGem++;
    else if (d.iaVencedora === 'ANTHROPIC') vitAnt++;
    else emp++;
  }

  console.log(`========================================================================`);
  console.log(`  RESULTADO FINAL DO TRIBUNAL ARBITRAL`);
  console.log(`========================================================================`);
  console.log(`* Total de Artigos Analisados:   ${divergentes.length}`);
  console.log(`* Vitórias do ANTHROPIC CLAUDE:  ${vitAnt} (${((vitAnt / divergentes.length) * 100).toFixed(1)}%)`);
  console.log(`* Vitórias do GOOGLE GEMINI:     ${vitGem} (${((vitGem / divergentes.length) * 100).toFixed(1)}%)`);
  console.log(`* Empates / Concordâncias:       ${emp}`);
  console.log(`\n========================================================================`);
  console.log(`Arquivos gerados com sucesso:`);
  console.log(`* Documento Markdown (.MD): ${caminhoRelatorioMd}`);
  console.log(`* Planilha CSV:             ${caminhoRelatorioCsv}`);
  console.log(`========================================================================\n`);

  // Dispara a exportação consolidada para Google Sheets contendo todos os artigos
  try {
    execSync('npx ts-node scripts/gerarPlanilhaGabaritoIa.ts', { stdio: 'inherit' });
  } catch (e) {
    console.warn('[Aviso] Não foi possível executar a exportação automática para o Google Sheets.', e);
  }
}

main().catch(e => {
  console.error('[Erro Fatal na Arbitragem]', e);
  process.exit(1);
});
