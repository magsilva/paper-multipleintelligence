import * as fs from 'fs';
import * as path from 'path';
import * as zlib from 'zlib';
import * as dotenv from 'dotenv';
import { GoogleGenerativeAI } from '@google/generative-ai';
import Anthropic from '@anthropic-ai/sdk';
import { RegrasService } from '../src/regrasService.ts';
import type { TriagemResultado } from '../src/types.ts';

dotenv.config({ quiet: true });

// ============================================================================
// Tipagens do Pipeline de Snowballing
// ============================================================================

interface ArtigoSemente {
  id: number;
  xlsxId: number;
  titulo: string;
  doi: string;
  ano: string;
  idioma: string;
  tipoPublicacao: string;
  deliberacaoRevisao: string;
  iaVencedora: string;
  scoreQualidade?: string;
}

interface ArtigoConhecidoRSL {
  id: number;
  xlsxId?: number;
  titulo: string;
  tituloNormalizado: string;
  doiNormalizado: string;
  isSemente: boolean;
}

interface CandidatoBruto {
  sementeId: number;
  sementeTitulo: string;
  direcao: 'Backward' | 'Forward';
  fonteApi: 'OpenAlex' | 'SemanticScholar' | 'Crossref';
  externalId: string;
  titulo: string;
  ano: number | null;
  idioma: string;
  tipoPublicacao: string;
  veiculo: string;
  autores: string;
  doi: string;
  urlPdfAberto: string;
  resumo: string;
  isRetracted: boolean;
  citacoesCount: number;
  jaNaRslOriginal: boolean;
  idRslConhecido?: number;
}

interface CandidatoDeduplicado {
  idCandidato: string;
  chaveUnica: string;
  origem: 'Backward' | 'Forward' | 'Backward + Forward';
  sementesBackward: number[];
  sementesForward: number[];
  sementesRelacionadas: number[];
  frequenciaCoCitacao: number;
  titulo: string;
  ano: number | null;
  idioma: string;
  tipoPublicacao: string;
  veiculo: string;
  autores: string;
  doi: string;
  urlDoi: string;
  urlPdfAberto: string;
  urlBuscaScholar: string;
  resumo: string;
  isRetracted: boolean;
  citacoesCount: number;
  fonteApi: string;
}

interface ResultadoTriagemSnowballing {
  idCandidato: string;
  metodoAvaliacao: 'IA_LLM' | 'FILTRO_DETERMINISTICO';
  provedorIa?: string;
  triagem: TriagemResultado;
  vereditoPreliminar: 'Promissor' | 'Rejeitado';
  justificativa: string;
  avaliadoEm: string;
}

interface CacheColetaSemente {
  sementeId: number;
  doi: string;
  openAlexId?: string;
  coletadoEm: string;
  referenciasBackward: Omit<CandidatoBruto, 'jaNaRslOriginal' | 'idRslConhecido'>[];
  citacoesForward: Omit<CandidatoBruto, 'jaNaRslOriginal' | 'idRslConhecido'>[];
}

// ============================================================================
// Mapeamento de IDs (PDF ID -> XLSX ID em srl_protocol.xlsx)
// ============================================================================

const PDF_TO_XLSX_ID_MAP: Record<number, number> = {
  117: 59,
  114: 63,
  115: 64,
  113: 68,
  108: 70,
  110: 71,
  111: 72,
  107: 101
};

const XLSX_TO_PDF_ID_MAP: Record<number, number> = {
  59: 117,
  63: 114,
  64: 115,
  68: 113,
  70: 108,
  71: 110,
  72: 111,
  101: 107
};

const USER_AGENT_POLITE = 'LeitorArtigoRSL/2.0 (mailto:danilogarciaba@hotmail.com)';

// ============================================================================
// Utilitários Gerais de Texto, Normalização, CSV e XLSX Nativo
// ============================================================================

const sleep = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

function limparDoi(raw?: string | null): string {
  if (!raw) return '';
  const str = String(raw).trim();
  const match = str.match(/10\.\d{4,9}\/[^\s"<>]+/i);
  if (match) {
    return match[0].toLowerCase().replace(/[.,;:)\]]+$/, '');
  }
  return '';
}

function normalizarTitulo(titulo?: string | null): string {
  if (!titulo) return '';
  return String(titulo)
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9\s]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

/**
 * Calcula similaridade de Dice (bigramas de palavras / tokens) + Jaccard entre dois títulos normalizados.
 */
function calcularSimilaridadeTitulos(t1: string, t2: string): number {
  const n1 = normalizarTitulo(t1);
  const n2 = normalizarTitulo(t2);
  if (!n1 || !n2) return 0;
  if (n1 === n2) return 1.0;
  if (n1.length > 25 && n2.length > 25 && (n1.includes(n2) || n2.includes(n1))) {
    const ratioLen = Math.min(n1.length, n2.length) / Math.max(n1.length, n2.length);
    if (ratioLen >= 0.8) return 0.92;
  }

  const w1 = n1.split(' ').filter(w => w.length > 2);
  const w2 = n2.split(' ').filter(w => w.length > 2);
  if (w1.length === 0 || w2.length === 0) return 0;

  const set1 = new Set(w1);
  const set2 = new Set(w2);
  let inter = 0;
  for (const w of set1) {
    if (set2.has(w)) inter++;
  }
  return (2 * inter) / (set1.size + set2.size);
}

function parseLinhaCsv(linha: string, delimitador = ','): string[] {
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

function formatarCampoCsv(valor: any): string {
  if (valor === undefined || valor === null) return '""';
  const str = String(valor)
    .replace(/\r?\n|\r/g, ' ')
    .replace(/\s+/g, ' ')
    .replace(/"/g, '""')
    .trim();
  return `"${str}"`;
}

/**
 * Leitor nativo de arquivos .xlsx (ZIP + XML) usando apenas módulos nativos do Node.js (fs e zlib).
 */
function lerPlanilhaXlsxNativo(caminhoXlsx: string): Map<number, { idDb: string; idArtigo: number; doi: string; titulo: string; nota: string }> {
  const resultado = new Map<number, { idDb: string; idArtigo: number; doi: string; titulo: string; nota: string }>();
  if (!fs.existsSync(caminhoXlsx)) return resultado;

  const buf = fs.readFileSync(caminhoXlsx);
  const entries = new Map<string, Buffer>();

  // Localiza End of Central Directory (EOCD) para leitura confiável do ZIP
  let eocdOffset = -1;
  for (let i = buf.length - 22; i >= Math.max(0, buf.length - 65557); i--) {
    if (buf.readUInt32LE(i) === 0x06054b50) {
      eocdOffset = i;
      break;
    }
  }

  if (eocdOffset !== -1) {
    const totalEntries = buf.readUInt16LE(eocdOffset + 10);
    let cdOffset = buf.readUInt32LE(eocdOffset + 16);

    for (let e = 0; e < totalEntries && cdOffset + 46 <= buf.length; e++) {
      if (buf.readUInt32LE(cdOffset) !== 0x02014b50) break;
      const method = buf.readUInt16LE(cdOffset + 10);
      const compSize = buf.readUInt32LE(cdOffset + 20);
      const nameLen = buf.readUInt16LE(cdOffset + 28);
      const extraLen = buf.readUInt16LE(cdOffset + 30);
      const commentLen = buf.readUInt16LE(cdOffset + 32);
      const localHeaderOffset = buf.readUInt32LE(cdOffset + 42);
      const fileName = buf.subarray(cdOffset + 46, cdOffset + 46 + nameLen).toString('utf8');

      if (localHeaderOffset + 30 <= buf.length && buf.readUInt32LE(localHeaderOffset) === 0x04034b50) {
        const localNameLen = buf.readUInt16LE(localHeaderOffset + 26);
        const localExtraLen = buf.readUInt16LE(localHeaderOffset + 28);
        const dataStart = localHeaderOffset + 30 + localNameLen + localExtraLen;
        const rawData = buf.subarray(dataStart, dataStart + compSize);
        if (method === 0) {
          entries.set(fileName, rawData);
        } else if (method === 8) {
          entries.set(fileName, zlib.inflateRawSync(rawData));
        }
      }

      cdOffset += 46 + nameLen + extraLen + commentLen;
    }
  }

  const decodificarEntidadesXml = (str: string) =>
    str
      .replace(/&amp;/g, '&')
      .replace(/&lt;/g, '<')
      .replace(/&gt;/g, '>')
      .replace(/&quot;/g, '"')
      .replace(/&apos;/g, "'")
      .replace(/&#(\d+);/g, (_, dec) => String.fromCharCode(parseInt(dec, 10)))
      .replace(/&#x([0-9a-fA-F]+);/g, (_, hex) => String.fromCharCode(parseInt(hex, 16)));

  // 1. Extrai Shared Strings
  const sharedStrings: string[] = [];
  const ssBuf = entries.get('xl/sharedStrings.xml');
  if (ssBuf) {
    const ssXml = ssBuf.toString('utf8');
    const siMatches = ssXml.match(/<si[\s>][\s\S]*?<\/si>/g) || [];
    for (const si of siMatches) {
      const tMatches = si.match(/<t(?:\s+[^>]*)?>([\s\S]*?)<\/t>/g) || [];
      const texto = tMatches
        .map(t => decodificarEntidadesXml(t.replace(/<t(?:\s+[^>]*)?>|<\/t>/g, '')))
        .join('');
      sharedStrings.push(texto);
    }
  }

  // 2. Extrai linhas de sheet1.xml
  const wsBuf = entries.get('xl/worksheets/sheet1.xml');
  if (!wsBuf) return resultado;

  const wsXml = wsBuf.toString('utf8');
  const rowMatches = wsXml.match(/<row\b[^>]*>[\s\S]*?<\/row>/g) || [];

  for (let rIdx = 2; rIdx < rowMatches.length; rIdx++) {
    const rowXml = rowMatches[rIdx];
    const cellMatches = rowXml.match(/<c\b[^>]*?(?:\/>|>[\s\S]*?<\/c>)/g) || [];
    const cols: Record<string, string> = {};

    for (const cXml of cellMatches) {
      const rAttr = cXml.match(/\br="([A-Z]+)\d+"/);
      if (!rAttr) continue;
      const colLetra = rAttr[1];
      const tAttr = cXml.match(/\bt="([^"]+)"/);
      const tipo = tAttr ? tAttr[1] : '';
      const vMatch = cXml.match(/<v>([\s\S]*?)<\/v>/);
      let valor = vMatch ? vMatch[1] : '';

      if (tipo === 's' && valor !== '') {
        const idx = parseInt(valor, 10);
        valor = sharedStrings[idx] ?? valor;
      } else {
        valor = decodificarEntidadesXml(valor);
      }
      cols[colLetra] = valor.trim();
    }

    if (cols['B']) {
      const idArtigo = parseInt(cols['B'], 10);
      if (!isNaN(idArtigo)) {
        resultado.set(idArtigo, {
          idDb: cols['A'] || '',
          idArtigo,
          doi: limparDoi(cols['C']),
          titulo: (cols['D'] || '').trim(),
          nota: cols['J'] || ''
        });
      }
    }
  }

  return resultado;
}

// ============================================================================
// Etapa 1: Carregamento das Decisões da Revisão (Conjunto-Semente & Universo RSL)
// ============================================================================

function carregarSementesEUniverso(modoSemente: string): {
  sementes: ArtigoSemente[];
  universoConhecido: ArtigoConhecidoRSL[];
} {
  const caminhoXlsx = path.join(process.cwd(), 'srl_protocol.xlsx');
  const caminhoPosVeredito = path.join(process.cwd(), 'resultados', 'comparacoes', 'todos_artigos_pos_veredito.csv');
  const caminhoCompletoSheets = path.join(process.cwd(), 'resultados', 'comparacoes', 'todos_artigos_google_sheets_completo.csv');
  const caminhoComparacaoIas = path.join(process.cwd(), 'resultados', 'comparacoes', 'comparacao_gemini_vs_anthropic.csv');
  const caminhoGabarito = path.join(process.cwd(), 'referencia', 'gabarito_danilo.csv');
  const dirGemDados = path.join(process.cwd(), 'resultados', 'gemini', 'dados');
  const dirAntDados = path.join(process.cwd(), 'resultados', 'anthropic', 'dados');

  const xlsxMap = lerPlanilhaXlsxNativo(caminhoXlsx);

  // Carrega scores de qualidade dos dossiês JSON salvos
  const carregarScoresJson = (dir: string): Map<number, { score?: number; titulo?: string; ano?: string; idioma?: string; tipo?: string; veredito?: string }> => {
    const mapa = new Map<number, { score?: number; titulo?: string; ano?: string; idioma?: string; tipo?: string; veredito?: string }>();
    if (!fs.existsSync(dir)) return mapa;
    for (const f of fs.readdirSync(dir)) {
      if (!f.endsWith('.json')) continue;
      try {
        const d = JSON.parse(fs.readFileSync(path.join(dir, f), 'utf8'));
        const idNum = parseInt(String(d.id), 10);
        if (!isNaN(idNum)) {
          mapa.set(idNum, {
            score: d.qualidade?.score_total,
            titulo: d.titulo || d.triagem?.titulo_identificado,
            ano: d.triagem?.ano_publicacao ? String(d.triagem.ano_publicacao) : undefined,
            idioma: d.triagem?.idioma,
            tipo: d.triagem?.tipo_publicacao,
            veredito: d.triagem?.veredito
          });
        }
      } catch {}
    }
    return mapa;
  };

  const gemScores = carregarScoresJson(dirGemDados);
  const antScores = carregarScoresJson(dirAntDados);

  // Lê detalhes analíticos de todos_artigos_google_sheets_completo.csv
  const detalhesConsolidados = new Map<number, {
    titulo: string;
    ano: string;
    idioma: string;
    tipoPublicacao: string;
    vereditoFinal: string;
    deliberacao: string;
    iaVencedora: string;
  }>();

  if (fs.existsSync(caminhoCompletoSheets)) {
    const linhas = fs.readFileSync(caminhoCompletoSheets, 'utf8').replace(/^\uFEFF/, '').split(/\r?\n/).filter(l => l.trim().length > 0);
    for (let i = 1; i < linhas.length; i++) {
      const cols = parseLinhaCsv(linhas[i], ',');
      const id = parseInt(cols[0], 10);
      if (!isNaN(id)) {
        detalhesConsolidados.set(id, {
          titulo: cols[1] || '',
          ano: cols[2] || '-',
          idioma: cols[3] || 'Inglês',
          tipoPublicacao: cols[4] || 'Artigo',
          vereditoFinal: cols[5] || '',
          deliberacao: cols[6] || '',
          iaVencedora: cols[7] || ''
        });
      }
    }
  }

  // Determina IDs aprovados conforme o modo selecionado (padrão: 'veredito' -> decisões consolidadas da revisão)
  const idsSementeSet = new Set<number>();

  if (modoSemente === 'consenso' && fs.existsSync(caminhoComparacaoIas)) {
    const linhas = fs.readFileSync(caminhoComparacaoIas, 'utf8').replace(/^\uFEFF/, '').split(/\r?\n/).filter(l => l.trim().length > 0);
    for (let i = 1; i < linhas.length; i++) {
      const cols = parseLinhaCsv(linhas[i], ';');
      const id = parseInt(cols[0], 10);
      if (!isNaN(id) && cols[2] === 'Aprovado' && cols[3] === 'Aprovado') {
        idsSementeSet.add(id);
      }
    }
  } else if (modoSemente === 'gemini') {
    for (const [id, info] of gemScores.entries()) {
      if (info.veredito === 'Aprovado' && (info.score === undefined || info.score >= 5.0)) {
        idsSementeSet.add(id);
      }
    }
  } else if (modoSemente === 'anthropic') {
    for (const [id, info] of antScores.entries()) {
      if (info.veredito === 'Aprovado' && (info.score === undefined || info.score >= 5.0)) {
        idsSementeSet.add(id);
      }
    }
  } else if (modoSemente === 'gabarito' && fs.existsSync(caminhoGabarito)) {
    const linhas = fs.readFileSync(caminhoGabarito, 'utf8').replace(/^\uFEFF/, '').split(/\r?\n/).filter(l => l.trim().length > 0);
    for (let i = 1; i < linhas.length; i++) {
      const cols = parseLinhaCsv(linhas[i], ',');
      const id = parseInt(cols[0], 10);
      if (!isNaN(id) && (cols[11] || '').toLowerCase().includes('aceit')) {
        idsSementeSet.add(id);
      }
    }
  } else {
    // Padrão: 'veredito' -> Lê de todos_artigos_pos_veredito.csv (decisões já definidas da revisão)
    if (fs.existsSync(caminhoPosVeredito)) {
      const linhas = fs.readFileSync(caminhoPosVeredito, 'utf8').replace(/^\uFEFF/, '').split(/\r?\n/).filter(l => l.trim().length > 0);
      for (let i = 1; i < linhas.length; i++) {
        const cols = parseLinhaCsv(linhas[i], ',');
        const id = parseInt(cols[0], 10);
        const status = (cols[11] || '').trim();
        if (!isNaN(id) && status === 'Aceito') {
          idsSementeSet.add(id);
        }
      }
    } else {
      for (const [id, det] of detalhesConsolidados.entries()) {
        if (det.vereditoFinal === 'Aceito') idsSementeSet.add(id);
      }
    }
  }

  const sementes: ArtigoSemente[] = [];
  const idsOrdenados = Array.from(idsSementeSet).sort((a, b) => a - b);

  for (const id of idsOrdenados) {
    const xlsxId = PDF_TO_XLSX_ID_MAP[id] ?? id;
    const xRow = xlsxMap.get(xlsxId);
    const det = detalhesConsolidados.get(id);
    const gem = gemScores.get(id);
    const ant = antScores.get(id);

    const titulo = det?.titulo || gem?.titulo || ant?.titulo || xRow?.titulo || `Artigo ${id}`;
    const doi = xRow?.doi || '';
    const ano = det?.ano || gem?.ano || ant?.ano || '-';
    const idioma = det?.idioma || gem?.idioma || ant?.idioma || 'Inglês';
    const tipoPublicacao = det?.tipoPublicacao || gem?.tipo || ant?.tipo || 'Periódico';
    const deliberacaoRevisao = det?.deliberacao || 'Decisão Consolidada RSL';
    const iaVencedora = det?.iaVencedora || 'Consenso';

    const scoreNum = iaVencedora === 'ANTHROPIC'
      ? (ant?.score ?? gem?.score)
      : (gem?.score ?? ant?.score);
    const scoreQualidade = scoreNum !== undefined ? `${scoreNum.toFixed(2)}/10.0` : (xRow?.nota ? `${xRow.nota}/10.0` : '-');

    sementes.push({
      id,
      xlsxId,
      titulo,
      doi,
      ano,
      idioma,
      tipoPublicacao,
      deliberacaoRevisao,
      iaVencedora,
      scoreQualidade
    });
  }

  // Constrói o Universo Conhecido completo da RSL (todos os 106 do XLSX + todos os 100 avaliados)
  const universoMap = new Map<string, ArtigoConhecidoRSL>();

  for (const [xlsxId, xRow] of xlsxMap.entries()) {
    const pdfId = XLSX_TO_PDF_ID_MAP[xlsxId] ?? xlsxId;
    const det = detalhesConsolidados.get(pdfId);
    const titulo = det?.titulo || xRow.titulo;
    universoMap.set(`PDF_${pdfId}`, {
      id: pdfId,
      xlsxId,
      titulo,
      tituloNormalizado: normalizarTitulo(titulo),
      doiNormalizado: limparDoi(xRow.doi),
      isSemente: idsSementeSet.has(pdfId)
    });
    // Se o título no XLSX tinha autor/ano concatenado (ex: "EDUCE... de Kelly & Tangney (2006)"), adiciona também a variante do XLSX
    if (xRow.titulo && normalizarTitulo(xRow.titulo) !== normalizarTitulo(titulo)) {
      universoMap.set(`XLSX_${xlsxId}`, {
        id: pdfId,
        xlsxId,
        titulo: xRow.titulo,
        tituloNormalizado: normalizarTitulo(xRow.titulo),
        doiNormalizado: limparDoi(xRow.doi),
        isSemente: idsSementeSet.has(pdfId)
      });
    }
  }

  for (const [id, det] of detalhesConsolidados.entries()) {
    if (!universoMap.has(`PDF_${id}`)) {
      universoMap.set(`PDF_${id}`, {
        id,
        titulo: det.titulo,
        tituloNormalizado: normalizarTitulo(det.titulo),
        doiNormalizado: '',
        isSemente: idsSementeSet.has(id)
      });
    }
  }

  return {
    sementes,
    universoConhecido: Array.from(universoMap.values())
  };
}

function verificarSePertenceAoUniversoRSL(
  doiCandidato: string,
  tituloCandidato: string,
  universo: ArtigoConhecidoRSL[]
): { pertence: boolean; idRsl?: number } {
  const doiLimpo = limparDoi(doiCandidato);
  if (doiLimpo) {
    for (const item of universo) {
      if (item.doiNormalizado && (item.doiNormalizado === doiLimpo || item.doiNormalizado.includes(doiLimpo) || doiLimpo.includes(item.doiNormalizado))) {
        return { pertence: true, idRsl: item.id };
      }
    }
  }

  const titNorm = normalizarTitulo(tituloCandidato);
  if (!titNorm || titNorm.length < 12) return { pertence: false };

  for (const item of universo) {
    if (!item.tituloNormalizado) continue;
    const sim = calcularSimilaridadeTitulos(titNorm, item.tituloNormalizado);
    if (sim >= 0.86) {
      return { pertence: true, idRsl: item.id };
    }
  }

  return { pertence: false };
}

// ============================================================================
// Etapa 2: Provedores Bibliográficos (OpenAlex API + Semantic Scholar + Crossref)
// ============================================================================

async function fetchJsonComRetry(url: string, tentativas = 3, delayBaseMs = 1500): Promise<any | null> {
  for (let t = 1; t <= tentativas; t++) {
    try {
      const controller = new AbortController();
      const timeout = setTimeout(() => controller.abort(), 20000);
      const resp = await fetch(url, {
        headers: {
          'User-Agent': USER_AGENT_POLITE,
          'Accept': 'application/json'
        },
        signal: controller.signal
      });
      clearTimeout(timeout);

      if (resp.status === 404) return null;
      if (resp.status === 429 || resp.status >= 500) {
        if (t < tentativas) {
          await sleep(delayBaseMs * Math.pow(2, t - 1));
          continue;
        }
        return null;
      }
      if (!resp.ok) return null;
      return await resp.json();
    } catch {
      if (t < tentativas) {
        await sleep(delayBaseMs * Math.pow(2, t - 1));
        continue;
      }
      return null;
    }
  }
  return null;
}

function reconstruirResumoOpenAlex(invertedIndex?: Record<string, number[]> | null): string {
  if (!invertedIndex || typeof invertedIndex !== 'object') return '';
  const palavrasPorPosicao: string[] = [];
  for (const [palavra, posicoes] of Object.entries(invertedIndex)) {
    if (Array.isArray(posicoes)) {
      for (const pos of posicoes) {
        if (typeof pos === 'number' && pos >= 0 && pos < 10000) {
          palavrasPorPosicao[pos] = palavra;
        }
      }
    }
  }
  return palavrasPorPosicao.filter(Boolean).join(' ').replace(/\s+/g, ' ').trim();
}

function mapearWorkOpenAlexParaCandidato(
  work: any,
  semente: ArtigoSemente,
  direcao: 'Backward' | 'Forward'
): Omit<CandidatoBruto, 'jaNaRslOriginal' | 'idRslConhecido'> | null {
  if (!work) return null;
  const titulo = String(work.title || work.display_name || '').trim();
  if (!titulo || titulo.length < 5) return null;

  const doi = limparDoi(work.doi || work.ids?.doi);
  const externalId = String(work.id || '').replace('https://openalex.org/', '');
  const ano = typeof work.publication_year === 'number' ? work.publication_year : null;
  const idioma = String(work.language || 'en').toLowerCase();
  const tipoPublicacao = String(work.type || work.type_crossref || 'article').toLowerCase();
  const veiculo = String(
    work.primary_location?.source?.display_name ||
    work.host_venue?.display_name ||
    ''
  ).trim();

  const autoresLista = Array.isArray(work.authorships)
    ? work.authorships
        .slice(0, 5)
        .map((a: any) => a?.author?.display_name)
        .filter(Boolean)
    : [];
  const autores = autoresLista.join('; ');

  const urlPdfAberto = String(
    work.best_oa_location?.pdf_url ||
    work.primary_location?.pdf_url ||
    work.open_access?.oa_url ||
    ''
  ).trim();

  const resumo = reconstruirResumoOpenAlex(work.abstract_inverted_index);
  const isRetracted = Boolean(work.is_retracted) || /\bretracted\b/i.test(titulo);
  const citacoesCount = typeof work.cited_by_count === 'number' ? work.cited_by_count : 0;

  return {
    sementeId: semente.id,
    sementeTitulo: semente.titulo,
    direcao,
    fonteApi: 'OpenAlex',
    externalId,
    titulo,
    ano,
    idioma,
    tipoPublicacao,
    veiculo,
    autores,
    doi,
    urlPdfAberto,
    resumo,
    isRetracted,
    citacoesCount
  };
}

async function buscarWorkSementeOpenAlex(semente: ArtigoSemente): Promise<any | null> {
  // 1. Tenta por DOI exato
  if (semente.doi) {
    const urlDoi = `https://api.openalex.org/works/https://doi.org/${encodeURIComponent(semente.doi)}`;
    const work = await fetchJsonComRetry(urlDoi);
    if (work && work.id) return work;
  }

  // 2. Fallback: busca pelo título
  const queryTitulo = semente.titulo
    .replace(/[^\w\s]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, 140);
  if (!queryTitulo) return null;

  const urlBusca = `https://api.openalex.org/works?search=${encodeURIComponent(queryTitulo)}&per-page=5`;
  const data = await fetchJsonComRetry(urlBusca);
  if (data && Array.isArray(data.results)) {
    for (const cand of data.results) {
      const sim = calcularSimilaridadeTitulos(semente.titulo, cand.title || cand.display_name || '');
      if (sim >= 0.72) {
        return cand;
      }
    }
  }
  return null;
}

async function coletarBackwardOpenAlex(
  referencedWorkUrls: string[],
  semente: ArtigoSemente
): Promise<Omit<CandidatoBruto, 'jaNaRslOriginal' | 'idRslConhecido'>[]> {
  const resultados: Omit<CandidatoBruto, 'jaNaRslOriginal' | 'idRslConhecido'>[] = [];
  if (!Array.isArray(referencedWorkUrls) || referencedWorkUrls.length === 0) return resultados;

  const ids = referencedWorkUrls
    .map(u => String(u).replace('https://openalex.org/', '').trim())
    .filter(id => /^W\d+$/i.test(id));

  // Busca em lotes de até 45 IDs por requisição
  const tamanhoLote = 45;
  for (let i = 0; i < ids.length; i += tamanhoLote) {
    const lote = ids.slice(i, i + tamanhoLote);
    const filtro = lote.join('|');
    const url = `https://api.openalex.org/works?filter=openalex_id:${filtro}&per-page=50`;
    const data = await fetchJsonComRetry(url);
    if (data && Array.isArray(data.results)) {
      for (const w of data.results) {
        const mapeado = mapearWorkOpenAlexParaCandidato(w, semente, 'Backward');
        if (mapeado) resultados.push(mapeado);
      }
    }
    await sleep(200);
  }

  return resultados;
}

async function coletarForwardOpenAlex(
  openAlexId: string,
  semente: ArtigoSemente
): Promise<Omit<CandidatoBruto, 'jaNaRslOriginal' | 'idRslConhecido'>[]> {
  const resultados: Omit<CandidatoBruto, 'jaNaRslOriginal' | 'idRslConhecido'>[] = [];
  const cleanId = openAlexId.replace('https://openalex.org/', '').trim();
  if (!cleanId) return resultados;

  let pagina = 1;
  const maxPaginas = 3; // Até 600 citações por artigo semente
  while (pagina <= maxPaginas) {
    const url = `https://api.openalex.org/works?filter=cites:${cleanId}&per-page=200&page=${pagina}`;
    const data = await fetchJsonComRetry(url);
    if (!data || !Array.isArray(data.results) || data.results.length === 0) break;

    for (const w of data.results) {
      const mapeado = mapearWorkOpenAlexParaCandidato(w, semente, 'Forward');
      if (mapeado) resultados.push(mapeado);
    }

    if (data.results.length < 200) break;
    pagina++;
    await sleep(250);
  }

  return resultados;
}

/**
 * Fallback / Complemento via Semantic Scholar Graph API quando OpenAlex não possui referências ou citações.
 */
async function coletarFallbackSemanticScholar(semente: ArtigoSemente): Promise<{
  backward: Omit<CandidatoBruto, 'jaNaRslOriginal' | 'idRslConhecido'>[];
  forward: Omit<CandidatoBruto, 'jaNaRslOriginal' | 'idRslConhecido'>[];
}> {
  const backward: Omit<CandidatoBruto, 'jaNaRslOriginal' | 'idRslConhecido'>[] = [];
  const forward: Omit<CandidatoBruto, 'jaNaRslOriginal' | 'idRslConhecido'>[] = [];

  const fields = [
    'paperId',
    'title',
    'year',
    'references.paperId',
    'references.title',
    'references.abstract',
    'references.year',
    'references.venue',
    'references.publicationTypes',
    'references.openAccessPdf',
    'references.externalIds',
    'references.citationCount',
    'references.authors',
    'citations.paperId',
    'citations.title',
    'citations.abstract',
    'citations.year',
    'citations.venue',
    'citations.publicationTypes',
    'citations.openAccessPdf',
    'citations.externalIds',
    'citations.citationCount',
    'citations.authors'
  ].join(',');

  let paperData: any = null;
  if (semente.doi) {
    const url = `https://api.semanticscholar.org/graph/v1/paper/DOI:${encodeURIComponent(semente.doi)}?fields=${fields}`;
    paperData = await fetchJsonComRetry(url, 2, 2000);
  }

  if (!paperData) return { backward, forward };

  const converterItemS2 = (item: any, direcao: 'Backward' | 'Forward'): Omit<CandidatoBruto, 'jaNaRslOriginal' | 'idRslConhecido'> | null => {
    if (!item || !item.title || String(item.title).trim().length < 5) return null;
    const titulo = String(item.title).trim();
    const doi = limparDoi(item.externalIds?.DOI);
    const ano = typeof item.year === 'number' ? item.year : null;
    const pubTypes = Array.isArray(item.publicationTypes) ? item.publicationTypes.join(', ').toLowerCase() : 'article';
    const autores = Array.isArray(item.authors)
      ? item.authors.slice(0, 5).map((a: any) => a?.name).filter(Boolean).join('; ')
      : '';
    const urlPdfAberto = String(item.openAccessPdf?.url || '').trim();
    const resumo = String(item.abstract || '').replace(/\s+/g, ' ').trim();

    return {
      sementeId: semente.id,
      sementeTitulo: semente.titulo,
      direcao,
      fonteApi: 'SemanticScholar',
      externalId: String(item.paperId || ''),
      titulo,
      ano,
      idioma: 'en',
      tipoPublicacao: pubTypes || 'article',
      veiculo: String(item.venue || '').trim(),
      autores,
      doi,
      urlPdfAberto,
      resumo,
      isRetracted: /\bretracted\b/i.test(titulo),
      citacoesCount: typeof item.citationCount === 'number' ? item.citationCount : 0
    };
  };

  if (Array.isArray(paperData.references)) {
    for (const ref of paperData.references) {
      const m = converterItemS2(ref, 'Backward');
      if (m) backward.push(m);
    }
  }

  if (Array.isArray(paperData.citations)) {
    for (const cit of paperData.citations) {
      const m = converterItemS2(cit, 'Forward');
      if (m) forward.push(m);
    }
  }

  return { backward, forward };
}

/**
 * Fallback adicional via Crossref API para referências bibliográficas quando OpenAlex e S2 não retornam.
 */
async function coletarBackwardCrossref(semente: ArtigoSemente): Promise<Omit<CandidatoBruto, 'jaNaRslOriginal' | 'idRslConhecido'>[]> {
  const backward: Omit<CandidatoBruto, 'jaNaRslOriginal' | 'idRslConhecido'>[] = [];
  if (!semente.doi) return backward;

  const url = `https://api.crossref.org/works/${encodeURIComponent(semente.doi)}`;
  const data = await fetchJsonComRetry(url, 2, 1500);
  const refs = data?.message?.reference;
  if (!Array.isArray(refs)) return backward;

  for (const r of refs) {
    const doi = limparDoi(r.DOI);
    const titulo = String(r['article-title'] || r['volume-title'] || r.unstructured || '').trim();
    if (!titulo || titulo.length < 8) continue;
    const anoMatch = String(r.year || '').match(/\b(19\d\d|20\d\d)\b/);
    const ano = anoMatch ? parseInt(anoMatch[1], 10) : null;

    backward.push({
      sementeId: semente.id,
      sementeTitulo: semente.titulo,
      direcao: 'Backward',
      fonteApi: 'Crossref',
      externalId: r.key || doi || '',
      titulo,
      ano,
      idioma: 'en',
      tipoPublicacao: 'article',
      veiculo: String(r['journal-title'] || '').trim(),
      autores: String(r.author || '').trim(),
      doi,
      urlPdfAberto: '',
      resumo: '',
      isRetracted: /\bretracted\b/i.test(titulo),
      citacoesCount: 0
    });
  }

  return backward;
}

// ============================================================================
// Etapa 3: Deduplicação, Filtros Determinísticos e Triagem IA (Passada 1 RSL)
// ============================================================================

function deduplicarCandidatos(candidatosBrutos: CandidatoBruto[]): CandidatoDeduplicado[] {
  const mapaUnicos = new Map<string, {
    sementesBackward: Set<number>;
    sementesForward: Set<number>;
    itemBase: CandidatoBruto;
    fontes: Set<string>;
  }>();

  // Mapeamento auxiliar de títulos normalizados para chave única (para unir mesmo artigo com/sem DOI)
  const tituloParaChave = new Map<string, string>();

  for (const c of candidatosBrutos) {
    // Exclui candidatos que já pertencem ao universo dos 106/100 artigos da RSL original
    if (c.jaNaRslOriginal) continue;

    const titNorm = normalizarTitulo(c.titulo);
    if (!titNorm || titNorm.length < 6) continue;

    const doiLimpo = limparDoi(c.doi);
    let chave = doiLimpo ? `DOI:${doiLimpo}` : '';

    if (!chave && tituloParaChave.has(titNorm)) {
      chave = tituloParaChave.get(titNorm)!;
    } else if (chave && tituloParaChave.has(titNorm)) {
      const chaveAntiga = tituloParaChave.get(titNorm)!;
      if (chaveAntiga !== chave && mapaUnicos.has(chaveAntiga) && !mapaUnicos.has(chave)) {
        const regAntigo = mapaUnicos.get(chaveAntiga)!;
        mapaUnicos.delete(chaveAntiga);
        mapaUnicos.set(chave, regAntigo);
      }
    }

    if (!chave) {
      chave = `TIT:${titNorm}`;
    }
    tituloParaChave.set(titNorm, chave);

    const existente = mapaUnicos.get(chave);
    if (!existente) {
      const sementesBackward = new Set<number>();
      const sementesForward = new Set<number>();
      if (c.direcao === 'Backward') sementesBackward.add(c.sementeId);
      else sementesForward.add(c.sementeId);

      mapaUnicos.set(chave, {
        sementesBackward,
        sementesForward,
        itemBase: { ...c },
        fontes: new Set([c.fonteApi])
      });
    } else {
      if (c.direcao === 'Backward') existente.sementesBackward.add(c.sementeId);
      else existente.sementesForward.add(c.sementeId);
      existente.fontes.add(c.fonteApi);

      // Prefere metadados mais completos (com resumo, PDF aberto, DOI, ano)
      const b = existente.itemBase;
      if (!b.doi && c.doi) b.doi = c.doi;
      if ((!b.resumo || b.resumo.length < c.resumo.length) && c.resumo) b.resumo = c.resumo;
      if (!b.urlPdfAberto && c.urlPdfAberto) b.urlPdfAberto = c.urlPdfAberto;
      if (!b.ano && c.ano) b.ano = c.ano;
      if (!b.veiculo && c.veiculo) b.veiculo = c.veiculo;
      if (!b.autores && c.autores) b.autores = c.autores;
      if (c.isRetracted) b.isRetracted = true;
      if (c.citacoesCount > b.citacoesCount) b.citacoesCount = c.citacoesCount;
    }
  }

  const lista: Omit<CandidatoDeduplicado, 'idCandidato'>[] = [];
  for (const [chaveUnica, reg] of mapaUnicos.entries()) {
    const b = reg.itemBase;
    const semBack = Array.from(reg.sementesBackward).sort((x, y) => x - y);
    const semFwd = Array.from(reg.sementesForward).sort((x, y) => x - y);
    const semRel = Array.from(new Set([...semBack, ...semFwd])).sort((x, y) => x - y);

    const origem: 'Backward' | 'Forward' | 'Backward + Forward' =
      semBack.length > 0 && semFwd.length > 0
        ? 'Backward + Forward'
        : semBack.length > 0
          ? 'Backward'
          : 'Forward';

    const urlDoi = b.doi ? `https://doi.org/${b.doi}` : '';
    const urlBuscaScholar = `https://scholar.google.com/scholar?q=${encodeURIComponent(b.doi ? b.doi : `"${b.titulo}"`)}`;

    lista.push({
      chaveUnica,
      origem,
      sementesBackward: semBack,
      sementesForward: semFwd,
      sementesRelacionadas: semRel,
      frequenciaCoCitacao: semRel.length,
      titulo: b.titulo,
      ano: b.ano,
      idioma: b.idioma,
      tipoPublicacao: b.tipoPublicacao,
      veiculo: b.veiculo,
      autores: b.autores,
      doi: b.doi,
      urlDoi,
      urlPdfAberto: b.urlPdfAberto,
      urlBuscaScholar,
      resumo: b.resumo,
      isRetracted: b.isRetracted,
      citacoesCount: b.citacoesCount,
      fonteApi: Array.from(reg.fontes).join(' + ')
    });
  }

  // Ordena por frequência de co-citação (decrescente), depois presença de resumo, depois ano (decrescente)
  lista.sort((a, b) => {
    if (b.frequenciaCoCitacao !== a.frequenciaCoCitacao) {
      return b.frequenciaCoCitacao - a.frequenciaCoCitacao;
    }
    const anoA = a.ano || 0;
    const anoB = b.ano || 0;
    if (anoB !== anoA) return anoB - anoA;
    return a.titulo.localeCompare(b.titulo);
  });

  return lista.map((item, idx) => ({
    idCandidato: `SNOW-${String(idx + 1).padStart(4, '0')}`,
    ...item
  }));
}

/**
 * Avalia se o candidato possui aderência temática mínima aos critérios I04 (Ambiente Digital Educacional)
 * e I05 (Teoria das Inteligências Múltiplas / Gardner) no Título ou Resumo para envio à IA.
 */
function verificarEscopoTematicoPreliminar(cand: CandidatoDeduplicado): {
  temTIM: boolean;
  temAmbienteDigitalEducacional: boolean;
  evidenciaTimDetectada: string;
  evidenciaDigitalDetectada: string;
} {
  const texto = `${cand.titulo} ${cand.resumo} ${cand.veiculo}`.toLowerCase();

  const padroesTIM: Array<{ regex: RegExp; label: string }> = [
    { regex: /\bmultiple\s+intelligen\w*/i, label: 'Multiple Intelligences' },
    { regex: /\bgardner\b/i, label: 'Howard Gardner' },
    { regex: /\bintelig[eê]ncias\s+m[uú]ltipl\w*/i, label: 'Inteligências Múltiplas' },
    { regex: /\bmulti[-\s]?intelligen\w*/i, label: 'Multi-Intelligences' },
    { regex: /\btree\s+of\s+intelligences\b/i, label: 'Tree of Intelligences (TOI)' },
    { regex: /\bintelligence\s+profile\w*/i, label: 'Intelligence Profile' },
    { regex: /\bm\.?i\.?\s+theory\b/i, label: 'MI Theory' },
    { regex: /\bmi[-\s]based\b/i, label: 'MI-based' },
    { regex: /\beight\s+intelligen\w*/i, label: 'Eight Intelligences' }
  ];

  const padroesDigitalEducacional: Array<{ regex: RegExp; label: string }> = [
    { regex: /\be[-\s]?learning\b/i, label: 'E-learning' },
    { regex: /\bm[-\s]?learning\b/i, label: 'M-learning' },
    { regex: /\bonline\s+learning\b/i, label: 'Online Learning' },
    { regex: /\badaptive\s+(?:learning|educational|tutoring|hypermedia|system|e-learning)/i, label: 'Adaptive Educational System' },
    { regex: /\bintelligent\s+tutor\w*/i, label: 'Intelligent Tutoring System (ITS)' },
    { regex: /\btutoring\s+system\w*/i, label: 'Tutoring System' },
    { regex: /\bserious\s+game\w*/i, label: 'Serious Games' },
    { regex: /\beducational\s+game\w*/i, label: 'Educational Game' },
    { regex: /\bvideo\s*game\w*/i, label: 'Videogames' },
    { regex: /\bgame[-\s]?based\s+learning\b/i, label: 'Game-based Learning' },
    { regex: /\bgamif\w*/i, label: 'Gamification' },
    { regex: /\bmoodle\b/i, label: 'Moodle LMS' },
    { regex: /\blearning\s+management\s+system\w*|\blms\b/i, label: 'LMS' },
    { regex: /\bcourseware\b/i, label: 'Courseware' },
    { regex: /\bvirtual\s+(?:learning|environment|lab|reality|classroom)/i, label: 'Virtual Learning Environment' },
    { regex: /\baugmented\s+reality|\brealidad\s+aumentada\b/i, label: 'Augmented Reality' },
    { regex: /\bmultimedia\b|\bmultim[ií]dia\b|\baudiovisual\b/i, label: 'Interactive Multimedia' },
    { regex: /\bmobile\s+(?:learning|application|app)\b|\bandroid\b/i, label: 'Mobile Educational App' },
    { regex: /\beducational\s+(?:software|technology|system|platform|tool|environment)/i, label: 'Educational Software/Platform' },
    { regex: /\bsoftware\b|\bweb[-\s]?based\b|\bplatform\b|\bcomputer[-\s]?assisted\b|\bdigital\b|\btecnolog[ií]a\w*\b/i, label: 'Digital/Software Environment' }
  ];

  const temContextoEducacional = /\b(?:learn\w*|educat\w*|student\w*|teach\w*|school\w*|universit\w*|classroom|curricul\w*|pedagog\w*|aprendiz\w*|educa[cç]\w*|ense[ñn]anza|alumn\w*|estudant\w*)\b/i.test(texto);

  let evidenciaTimDetectada = '';
  for (const p of padroesTIM) {
    if (p.regex.test(texto)) {
      evidenciaTimDetectada = p.label;
      break;
    }
  }

  let evidenciaDigitalDetectada = '';
  for (const p of padroesDigitalEducacional) {
    if (p.regex.test(texto)) {
      evidenciaDigitalDetectada = p.label;
      break;
    }
  }

  return {
    temTIM: Boolean(evidenciaTimDetectada),
    temAmbienteDigitalEducacional: Boolean(evidenciaDigitalDetectada) && temContextoEducacional,
    evidenciaTimDetectada,
    evidenciaDigitalDetectada
  };
}

/**
 * Aplica filtros determinísticos baseados nos critérios objetivos do protocolo (I01..I05, E01..E04).
 * Retorna um ResultadoTriagemSnowballing se o candidato puder ser reprovado deterministicamente sem gastar cota de LLM,
 * ou null se o candidato deve prosseguir para a avaliação detalhada pela IA.
 */
function avaliarFiltroDeterministicoProtocolo(
  cand: CandidatoDeduplicado,
  triarTodosComIa: boolean
): ResultadoTriagemSnowballing | null {
  const anoValido = cand.ano === null || (cand.ano >= 2000 && cand.ano <= 2025);
  const idiomaNorm = (cand.idioma || 'en').toLowerCase();
  const idiomaValido = ['en', 'pt', 'es', 'eng', 'por', 'spa', 'unknown', ''].includes(idiomaNorm);

  const tiposRejeitados = ['book', 'book-series', 'monograph', 'dissertation', 'thesis', 'dataset', 'paratext', 'erratum', 'corrigendum', 'editorial', 'letter', 'peer-review', 'reference-entry', 'standard', 'grant'];
  const tipoValido = !tiposRejeitados.includes(cand.tipoPublicacao.toLowerCase());

  const textoCompleto = `${cand.titulo} ${cand.resumo}`.toLowerCase();
  const isEstudoSecundario = /\b(?:systematic\s+literature\s+review|systematic\s+review|literature\s+review|scoping\s+review|bibliometric\s+analysis|meta[-\s]?analysis|revis[aã]o\s+sistem[aá]tica|mapeamento\s+sistem[aá]tico|estado\s+del?\s+arte)\b/i.test(cand.titulo);
  const isRetratado = cand.isRetracted || /\bretracted\b|\bretraction\s+notice\b/i.test(cand.titulo);

  const escopo = verificarEscopoTematicoPreliminar(cand);

  // Se o candidato possui aderência temática (I04 + I05) E passa nos metadados básicos (I01, I02, I03, E01, E04),
  // encaminha para a IA avaliar com profundidade
  if (anoValido && idiomaValido && tipoValido && !isEstudoSecundario && !isRetratado) {
    if (triarTodosComIa || (escopo.temTIM && escopo.temAmbienteDigitalEducacional)) {
      return null; // Vai para a IA (LLM)!
    }
  }

  // Caso contrário, constrói o objeto TriagemResultado determinístico e valida pelo RegrasService.avaliarTriagem
  const triagemBruta: TriagemResultado = {
    titulo_identificado: cand.titulo,
    ano_publicacao: cand.ano ?? 'N/I',
    idioma: idiomaNorm === 'pt' ? 'Português' : idiomaNorm === 'es' ? 'Espanhol' : idiomaValido ? 'Inglês' : cand.idioma,
    tipo_publicacao: cand.tipoPublicacao || 'Artigo',
    criterios_inclusao: {
      I01: {
        atende: anoValido,
        evidencia: cand.ano ? `Ano de publicação registrado: ${cand.ano} (Critério: 2000 a 2025)` : 'Ano não informado nos metadados'
      },
      I02: {
        atende: idiomaValido,
        evidencia: `Idioma registrado nos metadados: ${cand.idioma || 'en'}`
      },
      I03: {
        atende: tipoValido,
        evidencia: `Tipo de veículo/documento: ${cand.tipoPublicacao}${cand.veiculo ? ` (${cand.veiculo})` : ''}`
      },
      I04: {
        atende: escopo.temAmbienteDigitalEducacional,
        nivel: escopo.temAmbienteDigitalEducacional ? 'Médio' : 'Ruim',
        justificativa_nivel: escopo.temAmbienteDigitalEducacional
          ? `Termos de ambiente digital educacional identificados (${escopo.evidenciaDigitalDetectada}).`
          : 'Título e resumo não descrevem ambiente digital educacional (AVA, jogo educativo, tutor inteligente ou software educacional).',
        evidencia: escopo.temAmbienteDigitalEducacional
          ? `Detectado: ${escopo.evidenciaDigitalDetectada}`
          : 'Ausência de ambiente digital educacional no título/resumo.'
      },
      I05: {
        atende: escopo.temTIM,
        nivel: escopo.temTIM ? 'Médio' : 'Ruim',
        justificativa_nivel: escopo.temTIM
          ? `Referência à Teoria das Inteligências Múltiplas identificada (${escopo.evidenciaTimDetectada}).`
          : 'Título e resumo não abordam a Teoria das Inteligências Múltiplas (TIM / Gardner).',
        evidencia: escopo.temTIM
          ? `Detectado: ${escopo.evidenciaTimDetectada}`
          : 'Ausência de menção ou aplicação da TIM no título/resumo.'
      }
    },
    criterios_exclusao: {
      E01: {
        atende: isEstudoSecundario,
        evidencia: isEstudoSecundario ? 'Título indica tratar-se de revisão secundária/bibliométrica.' : 'Não identificado como revisão secundária.'
      },
      E02: {
        atende: !tipoValido,
        evidencia: !tipoValido ? `Tipo documental excluído pelo protocolo: ${cand.tipoPublicacao}` : 'Publicação científica regular.'
      },
      E03: {
        atende: false,
        evidencia: 'Triagem preliminar por metadados/resumo.'
      },
      E04: {
        atende: isRetratado,
        evidencia: isRetratado ? 'Artigo marcado como retraído (RETRACTED).' : 'Sem registro de retratação.'
      }
    }
  };

  const triagemAvaliada = RegrasService.avaliarTriagem(triagemBruta);
  return {
    idCandidato: cand.idCandidato,
    metodoAvaliacao: 'FILTRO_DETERMINISTICO',
    triagem: triagemAvaliada,
    vereditoPreliminar: triagemAvaliada.veredito === 'Aprovado' ? 'Promissor' : 'Rejeitado',
    justificativa: triagemAvaliada.motivo_rejeicao || 'Reprovado nos critérios preliminares do protocolo.',
    avaliadoEm: new Date().toISOString()
  };
}

/**
 * Extrator seguro de JSON da resposta da IA.
 */
function extrairJsonSeguro<T>(textoBruto: string): T {
  const tentarParse = (str: string): T => {
    const limpo = str.replace(/,\s*([\]}])/g, '$1');
    return JSON.parse(limpo) as T;
  };

  try {
    return tentarParse(textoBruto.trim());
  } catch {}

  const matchBloco = textoBruto.match(/```(?:json)?\s*([\s\S]*?)\s*```/);
  if (matchBloco && matchBloco[1]) {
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

  throw new Error(`Falha ao converter resposta da IA em JSON: ${textoBruto.slice(0, 200)}`);
}

async function avaliarCandidatoComIa(
  cand: CandidatoDeduplicado,
  promptBase: string,
  provedor: 'gemini' | 'anthropic'
): Promise<ResultadoTriagemSnowballing> {
  const contextoCandidato = `
[DADOS DO ARTIGO CANDIDATO - SNOWBALLING]
ID Candidato: ${cand.idCandidato}
Direção Snowballing: ${cand.origem} (Conectado a ${cand.frequenciaCoCitacao} artigo(s)-semente: IDs ${cand.sementesRelacionadas.join(', ')})
Título: ${cand.titulo}
Ano de Publicação: ${cand.ano ?? 'Não informado'}
Idioma (Metadados): ${cand.idioma || 'en'}
Tipo de Publicação: ${cand.tipoPublicacao}
Veículo / Periódico / Conferência: ${cand.veiculo || 'Não informado'}
Autores: ${cand.autores || 'Não informado'}
DOI: ${cand.doi || 'Não informado'}
Status de Retratação: ${cand.isRetracted ? 'RETRACTED (Retraído)' : 'Normal'}
Resumo (Abstract): ${cand.resumo ? cand.resumo : '[Resumo não disponível nas bases abertas - avalie com rigor pelo Título e Veículo]'}
`;

  const promptCompleto = `${promptBase}\n\n${contextoCandidato}`;
  let respostaRaw = '';
  let nomeProvedor = '';

  if (provedor === 'anthropic') {
    const apiKey = process.env.ANTHROPIC_API_KEY;
    if (!apiKey) throw new Error('ANTHROPIC_API_KEY não configurada no .env');
    const client = new Anthropic({ apiKey });
    const model = process.env.ANTHROPIC_MODEL || 'claude-haiku-4-5';
    nomeProvedor = `Anthropic (${model})`;

    for (let t = 1; t <= 4; t++) {
      try {
        const msg = await client.messages.create({
          model,
          max_tokens: 2048,
          temperature: 0.0,
          messages: [{ role: 'user', content: promptCompleto }]
        });
        const bloco = msg.content.find((b: any) => b.type === 'text') as any;
        respostaRaw = bloco ? bloco.text : '';
        break;
      } catch (err: any) {
        if (t < 4) {
          await sleep(4000 * t);
          continue;
        }
        throw err;
      }
    }
  } else {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) throw new Error('GEMINI_API_KEY não configurada no .env');
    const genAI = new GoogleGenerativeAI(apiKey);
    const modelName = process.env.GEMINI_MODEL || 'gemini-2.5-flash';
    nomeProvedor = `Gemini (${modelName})`;
    const model = genAI.getGenerativeModel({
      model: modelName,
      generationConfig: {
        temperature: 0.0,
        responseMimeType: 'application/json'
      }
    });

    for (let t = 1; t <= 4; t++) {
      try {
        const res = await model.generateContent(promptCompleto);
        respostaRaw = res.response.text();
        break;
      } catch (err: any) {
        if (t < 4) {
          await sleep(4000 * t);
          continue;
        }
        throw err;
      }
    }
  }

  const parsed = extrairJsonSeguro<TriagemResultado & { sintese_justificativa?: string }>(respostaRaw);

  // Garante que o critério I01 reflita o intervalo 2000-2025 se houver ano numérico explícito
  if (cand.ano !== null && (cand.ano < 2000 || cand.ano > 2025)) {
    if (parsed.criterios_inclusao?.I01) {
      parsed.criterios_inclusao.I01.atende = false;
      parsed.criterios_inclusao.I01.evidencia = `Ano de publicação (${cand.ano}) fora do intervalo permitido (2000-2025).`;
    }
  }

  // Aplica a validação determinística booleana oficial da revisão (RegrasService)
  const triagemValidada = RegrasService.avaliarTriagem(parsed);
  const vereditoPreliminar: 'Promissor' | 'Rejeitado' =
    triagemValidada.veredito === 'Aprovado' ? 'Promissor' : 'Rejeitado';

  const justificativa =
    vereditoPreliminar === 'Promissor'
      ? parsed.sintese_justificativa ||
        `Aprovado na triagem preliminar (I04: ${triagemValidada.criterios_inclusao?.I04?.nivel || 'Sim'}, I05: ${triagemValidada.criterios_inclusao?.I05?.nivel || 'Sim'}).`
      : `${triagemValidada.motivo_rejeicao}${parsed.sintese_justificativa ? ` — ${parsed.sintese_justificativa}` : ''}`;

  return {
    idCandidato: cand.idCandidato,
    metodoAvaliacao: 'IA_LLM',
    provedorIa: nomeProvedor,
    triagem: triagemValidada,
    vereditoPreliminar,
    justificativa,
    avaliadoEm: new Date().toISOString()
  };
}

// ============================================================================
// Enriquecimento de Resumo via Semantic Scholar para Candidatos Temáticos sem Abstract
// ============================================================================

async function enriquecerResumosCandidatosTematicos(candidatos: CandidatoDeduplicado[]): Promise<number> {
  let enriquecidos = 0;
  const alvos = candidatos.filter(c => {
    if (c.resumo && c.resumo.length >= 40) return false;
    if (!c.doi) return false;
    const anoOk = c.ano === null || (c.ano >= 2000 && c.ano <= 2025);
    if (!anoOk) return false;
    const escopo = verificarEscopoTematicoPreliminar(c);
    return escopo.temTIM || c.frequenciaCoCitacao >= 2;
  });

  if (alvos.length === 0) return 0;
  console.log(`[Enriquecimento] Buscando resumos (abstracts) ausentes para ${alvos.length} candidato(s) relevante(s)...`);

  for (const cand of alvos) {
    // 1. Tenta Semantic Scholar
    const urlS2 = `https://api.semanticscholar.org/graph/v1/paper/DOI:${encodeURIComponent(cand.doi)}?fields=abstract,openAccessPdf,venue,year`;
    const dataS2 = await fetchJsonComRetry(urlS2, 2, 1200);
    if (dataS2) {
      if (dataS2.abstract && String(dataS2.abstract).trim().length > 30) {
        cand.resumo = String(dataS2.abstract).replace(/\s+/g, ' ').trim();
        enriquecidos++;
      }
      if (!cand.urlPdfAberto && dataS2.openAccessPdf?.url) {
        cand.urlPdfAberto = String(dataS2.openAccessPdf.url).trim();
      }
    }

    // 2. Se ainda sem resumo, tenta Crossref
    if (!cand.resumo) {
      const urlCr = `https://api.crossref.org/works/${encodeURIComponent(cand.doi)}`;
      const dataCr = await fetchJsonComRetry(urlCr, 2, 1000);
      const absCr = dataCr?.message?.abstract;
      if (absCr && typeof absCr === 'string') {
        const limpo = absCr.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
        if (limpo.length > 30) {
          cand.resumo = limpo;
          enriquecidos++;
        }
      }
    }
    await sleep(300);
  }

  return enriquecidos;
}

// ============================================================================
// Etapa 4: Salvamento de Tabelas CSV e Relatório Consolidado em Markdown
// ============================================================================

function escreverArquivoSeguro(caminho: string, conteudo: string) {
  try {
    fs.writeFileSync(caminho, conteudo, 'utf8');
  } catch (err: any) {
    if (err?.code === 'EPERM' || err?.code === 'EBUSY') {
      if (process.env.SNOWBALLING_ALT_DIR) {
        fs.mkdirSync(process.env.SNOWBALLING_ALT_DIR, { recursive: true });
        fs.writeFileSync(path.join(process.env.SNOWBALLING_ALT_DIR, path.basename(caminho)), conteudo, 'utf8');
      } else {
        console.warn(`   [Aviso] Não foi possível atualizar '${path.basename(caminho)}' (arquivo pode estar aberto no Excel).`);
      }
    } else {
      throw err;
    }
  }
}

function salvarArquivosSaida(
  dirSaida: string,
  modoSemente: string,
  sementes: ArtigoSemente[],
  cacheColeta: Record<string, CacheColetaSemente>,
  candidatosBrutos: CandidatoBruto[],
  candidatosDeduplicados: CandidatoDeduplicado[],
  resultadosTriagem: Map<string, ResultadoTriagemSnowballing>
) {
  // 1. artigos_semente.csv
  const cabSementes = [
    'ID_Artigo',
    'ID_XLSX',
    'Titulo',
    'Ano',
    'DOI',
    'Deliberacao_Revisao',
    'IA_Vencedora',
    'Score_Qualidade',
    'OpenAlex_ID',
    'Referencias_Backward',
    'Citacoes_Forward',
    'Total_Conexoes'
  ].join(';');

  const linhasSementes = [cabSementes];
  for (const s of sementes) {
    const col = cacheColeta[String(s.id)];
    const qtdBack = col?.referenciasBackward?.length || 0;
    const qtdFwd = col?.citacoesForward?.length || 0;
    linhasSementes.push([
      formatarCampoCsv(s.id),
      formatarCampoCsv(s.xlsxId),
      formatarCampoCsv(s.titulo),
      formatarCampoCsv(s.ano),
      formatarCampoCsv(s.doi),
      formatarCampoCsv(s.deliberacaoRevisao),
      formatarCampoCsv(s.iaVencedora),
      formatarCampoCsv(s.scoreQualidade || '-'),
      formatarCampoCsv(col?.openAlexId || '-'),
      formatarCampoCsv(qtdBack),
      formatarCampoCsv(qtdFwd),
      formatarCampoCsv(qtdBack + qtdFwd)
    ].join(';'));
  }
  escreverArquivoSeguro(path.join(dirSaida, 'artigos_semente.csv'), '\uFEFF' + linhasSementes.join('\n'));

  // 2. candidatos_brutos.csv
  const cabBrutos = [
    'Semente_ID',
    'Semente_Titulo',
    'Direcao',
    'Fonte_API',
    'Titulo_Candidato',
    'Ano',
    'Idioma',
    'Tipo_Publicacao',
    'Veiculo',
    'DOI',
    'URL_PDF_Aberto',
    'Ja_Na_RSL_Original',
    'ID_RSL_Conhecido'
  ].join(';');

  const linhasBrutos = [cabBrutos];
  for (const b of candidatosBrutos) {
    linhasBrutos.push([
      formatarCampoCsv(b.sementeId),
      formatarCampoCsv(b.sementeTitulo),
      formatarCampoCsv(b.direcao),
      formatarCampoCsv(b.fonteApi),
      formatarCampoCsv(b.titulo),
      formatarCampoCsv(b.ano ?? ''),
      formatarCampoCsv(b.idioma),
      formatarCampoCsv(b.tipoPublicacao),
      formatarCampoCsv(b.veiculo),
      formatarCampoCsv(b.doi),
      formatarCampoCsv(b.urlPdfAberto),
      formatarCampoCsv(b.jaNaRslOriginal ? 'Sim' : 'Não'),
      formatarCampoCsv(b.idRslConhecido ?? '')
    ].join(';'));
  }
  escreverArquivoSeguro(path.join(dirSaida, 'candidatos_brutos.csv'), '\uFEFF' + linhasBrutos.join('\n'));

  // 3. candidatos_deduplicados.csv
  const cabDedup = [
    'ID_Candidato',
    'Origem',
    'Artigos_Semente_Relacionados',
    'Frequencia_CoCitacao',
    'Titulo',
    'Ano',
    'Idioma',
    'Tipo_Publicacao',
    'Veiculo',
    'Autores',
    'DOI',
    'Citacoes_Globais',
    'Possui_Resumo',
    'URL_PDF_Aberto',
    'URL_Busca_Scholar'
  ].join(';');

  const linhasDedup = [cabDedup];
  for (const d of candidatosDeduplicados) {
    linhasDedup.push([
      formatarCampoCsv(d.idCandidato),
      formatarCampoCsv(d.origem),
      formatarCampoCsv(d.sementesRelacionadas.join(', ')),
      formatarCampoCsv(d.frequenciaCoCitacao),
      formatarCampoCsv(d.titulo),
      formatarCampoCsv(d.ano ?? ''),
      formatarCampoCsv(d.idioma),
      formatarCampoCsv(d.tipoPublicacao),
      formatarCampoCsv(d.veiculo),
      formatarCampoCsv(d.autores),
      formatarCampoCsv(d.doi),
      formatarCampoCsv(d.citacoesCount),
      formatarCampoCsv(d.resumo ? 'Sim' : 'Não'),
      formatarCampoCsv(d.urlPdfAberto),
      formatarCampoCsv(d.urlBuscaScholar)
    ].join(';'));
  }
  escreverArquivoSeguro(path.join(dirSaida, 'candidatos_deduplicados.csv'), '\uFEFF' + linhasDedup.join('\n'));

  // 4. triagem_snowballing.csv (Ordenando Promissores no topo, seguidos por co-citação)
  const cabTriagem = [
    'ID_Candidato',
    'Origem',
    'Artigos_Semente_Relacionados',
    'Frequencia_CoCitacao',
    'Titulo',
    'Ano',
    'Idioma',
    'Tipo_Publicacao',
    'DOI',
    'URL_PDF_Aberto',
    'URL_Busca_Scholar',
    'Veredito_Preliminar_IA',
    'Metodo_Avaliacao',
    'I01',
    'I02',
    'I03',
    'I04',
    'I04_Nivel',
    'I05',
    'I05_Nivel',
    'E01',
    'E02',
    'E03',
    'E04',
    'Justificativa_IA'
  ].join(';');

  const candidatosOrdenadosTriagem = [...candidatosDeduplicados].sort((a, b) => {
    const ta = resultadosTriagem.get(a.chaveUnica);
    const tb = resultadosTriagem.get(b.chaveUnica);
    const promA = ta?.vereditoPreliminar === 'Promissor' ? 1 : 0;
    const promB = tb?.vereditoPreliminar === 'Promissor' ? 1 : 0;
    if (promB !== promA) return promB - promA;
    const iaA = ta?.metodoAvaliacao === 'IA_LLM' ? 1 : 0;
    const iaB = tb?.metodoAvaliacao === 'IA_LLM' ? 1 : 0;
    if (iaB !== iaA) return iaB - iaA;
    if (b.frequenciaCoCitacao !== a.frequenciaCoCitacao) return b.frequenciaCoCitacao - a.frequenciaCoCitacao;
    return (b.ano || 0) - (a.ano || 0);
  });

  const linhasTriagem = [cabTriagem];
  for (const d of candidatosOrdenadosTriagem) {
    const t = resultadosTriagem.get(d.chaveUnica);
    const inc = t?.triagem?.criterios_inclusao;
    const exc = t?.triagem?.criterios_exclusao;
    const fmtBool = (val?: boolean) => (val === true ? 'Sim' : val === false ? 'Não' : '-');

    linhasTriagem.push([
      formatarCampoCsv(d.idCandidato),
      formatarCampoCsv(d.origem),
      formatarCampoCsv(d.sementesRelacionadas.join(', ')),
      formatarCampoCsv(d.frequenciaCoCitacao),
      formatarCampoCsv(d.titulo),
      formatarCampoCsv(d.ano ?? ''),
      formatarCampoCsv(d.idioma),
      formatarCampoCsv(d.tipoPublicacao),
      formatarCampoCsv(d.doi),
      formatarCampoCsv(d.urlPdfAberto),
      formatarCampoCsv(d.urlBuscaScholar),
      formatarCampoCsv(t?.vereditoPreliminar || 'Pendente'),
      formatarCampoCsv(t?.metodoAvaliacao === 'IA_LLM' ? `IA (${t.provedorIa || 'LLM'})` : 'Filtro Protocolo'),
      formatarCampoCsv(fmtBool(inc?.I01?.atende)),
      formatarCampoCsv(fmtBool(inc?.I02?.atende)),
      formatarCampoCsv(fmtBool(inc?.I03?.atende)),
      formatarCampoCsv(fmtBool(inc?.I04?.atende)),
      formatarCampoCsv(inc?.I04?.nivel || '-'),
      formatarCampoCsv(fmtBool(inc?.I05?.atende)),
      formatarCampoCsv(inc?.I05?.nivel || '-'),
      formatarCampoCsv(fmtBool(exc?.E01?.atende)),
      formatarCampoCsv(fmtBool(exc?.E02?.atende)),
      formatarCampoCsv(fmtBool(exc?.E03?.atende)),
      formatarCampoCsv(fmtBool(exc?.E04?.atende)),
      formatarCampoCsv(t?.justificativa || '')
    ].join(';'));
  }
  escreverArquivoSeguro(path.join(dirSaida, 'triagem_snowballing.csv'), '\uFEFF' + linhasTriagem.join('\n'));

  // 5. relatorio_snowballing.md
  const totalBrutos = candidatosBrutos.length;
  const totalBackwardBruto = candidatosBrutos.filter(c => c.direcao === 'Backward').length;
  const totalForwardBruto = candidatosBrutos.filter(c => c.direcao === 'Forward').length;
  const totalJaConhecidosRsl = candidatosBrutos.filter(c => c.jaNaRslOriginal).length;
  const totalUnicosNovos = candidatosDeduplicados.length;
  const totalCoCitados = candidatosDeduplicados.filter(c => c.frequenciaCoCitacao >= 2).length;

  const avaliadosIa = candidatosDeduplicados.filter(c => resultadosTriagem.get(c.chaveUnica)?.metodoAvaliacao === 'IA_LLM');
  const promissores = candidatosOrdenadosTriagem.filter(c => resultadosTriagem.get(c.chaveUnica)?.vereditoPreliminar === 'Promissor');
  const promissoresComPdfAberto = promissores.filter(c => Boolean(c.urlPdfAberto));

  let md = `# Relatório Consolidado de Snowballing (Backward & Forward) — RSL\n\n`;
  md += `**Data da Execução:** ${new Date().toLocaleString('pt-BR')}\n`;
  md += `**Metodologia:** Diretrizes de Wohlin (2014) combinadas com o Protocolo de Triagem (I01–I05 / E01–E04) e \`RegrasService\`.\n`;
  md += `**Conjunto-Semente Utilizado:** \`${modoSemente.toUpperCase()}\` (**${sementes.length} artigos aprovados na revisão**)\n\n`;

  md += `---\n\n`;
  md += `## 1. Funil Quantitativo do Snowballing\n\n`;
  md += `| Etapa do Funil | Quantidade | Descrição |\n`;
  md += `| :--- | :---: | :--- |\n`;
  md += `| **1. Artigos-Semente (Seeds)** | **${sementes.length}** | Artigos aceitos após as decisões consolidadas da revisão |\n`;
  md += `| **2. Coleta Bruta Total** | **${totalBrutos}** | Soma de todas as referências e citações recuperadas via API |\n`;
  md += `| ├─ *Backward Snowballing (Referências)* | ${totalBackwardBruto} | Trabalhos citados pelos artigos-semente |\n`;
  md += `| └─ *Forward Snowballing (Citações)* | ${totalForwardBruto} | Trabalhos posteriores que citaram os artigos-semente |\n`;
  md += `| **3. Exclusão do Universo Conhecido RSL** | **-${totalJaConhecidosRsl}** | Ocorrências de artigos já pertencentes à busca primária da RSL |\n`;
  md += `| **4. Candidatos Novos Deduplicados** | **${totalUnicosNovos}** | Trabalhos inéditos únicos (sendo **${totalCoCitados}** co-citados por $\\ge 2$ sementes) |\n`;
  md += `| **5. Submetidos à Triagem IA (I04 + I05)** | **${avaliadosIa.length}** | Candidatos com escopo temático em TIM + Ambiente Digital avaliados pelo LLM |\n`;
  md += `| **6. Candidatos Promissores (Aprovados Fase 1)** | **${promissores.length}** | Aprovados em todos os critérios (I01–I05 e não E01–E04) para leitura integral |\n`;
  md += `| └─ *Com Link de PDF Open Access* | ${promissoresComPdfAberto.length} | Disponíveis para download direto sem paywall |\n\n`;

  md += `---\n\n`;
  md += `## 2. Artigos-Semente Analisados (${sementes.length} Estudos)\n\n`;
  md += `| ID | Título do Artigo Semente | DOI | Deliberação na RSL | Backward (Refs) | Forward (Cits) |\n`;
  md += `| :---: | :--- | :--- | :--- | :---: | :---: |\n`;
  for (const s of sementes) {
    const col = cacheColeta[String(s.id)];
    const qb = col?.referenciasBackward?.length || 0;
    const qf = col?.citacoesForward?.length || 0;
    const doiLink = s.doi ? `[${s.doi}](https://doi.org/${s.doi})` : '-';
    md += `| **${s.id}** | ${s.titulo} | ${doiLink} | ${s.deliberacaoRevisao} | ${qb} | ${qf} |\n`;
  }
  md += `\n---\n\n`;

  md += `## 3. Candidatos Promissores Selecionados na Triagem (${promissores.length} Artigos)\n\n`;
  if (promissores.length === 0) {
    md += `*Nenhum candidato atingiu aprovação simultânea em todos os critérios de inclusão e exclusão.*\n\n`;
  } else {
    md += `Estes artigos cumpriram integralmente os critérios **I01 a I05** e não violaram **E01 a E04** na avaliação de Título + Resumo, sendo recomendados para obtenção do PDF e execução no pipeline completo (\`leitorArtigo.ts\`):\n\n`;
    md += `| ID | Origem | Sementes (Co-citação) | Ano | Título do Candidato | I04 | I05 | Acesso (DOI / PDF / Scholar) | Síntese da Avaliação IA |\n`;
    md += `| :---: | :---: | :---: | :---: | :--- | :---: | :---: | :--- | :--- |\n`;

    for (const p of promissores) {
      const t = resultadosTriagem.get(p.chaveUnica)!;
      const nI04 = t.triagem.criterios_inclusao?.I04?.nivel || 'Sim';
      const nI05 = t.triagem.criterios_inclusao?.I05?.nivel || 'Sim';
      const links: string[] = [];
      if (p.urlDoi) links.push(`[DOI](${p.urlDoi})`);
      if (p.urlPdfAberto) links.push(`[PDF Aberto](${p.urlPdfAberto})`);
      links.push(`[Scholar](${p.urlBuscaScholar})`);

      md += `| **${p.idCandidato}** | ${p.origem} | ${p.frequenciaCoCitacao}x (IDs: ${p.sementesRelacionadas.join(', ')}) | ${p.ano ?? '-'} | ${p.titulo} | ${nI04} | ${nI05} | ${links.join(' \\| ')} | ${t.justificativa.replace(/\|/g, '/')} |\n`;
    }
    md += `\n`;
  }

  // Seção adicional: Top candidatos co-citados que foram rejeitados (para transparência e auditoria)
  const rejeitadosCoCitados = candidatosDeduplicados
    .filter(c => resultadosTriagem.get(c.chaveUnica)?.vereditoPreliminar === 'Rejeitado' && c.frequenciaCoCitacao >= 2)
    .slice(0, 20);

  if (rejeitadosCoCitados.length > 0) {
    md += `---\n\n`;
    md += `## 4. Principais Trabalhos Co-Citados Excluídos na Triagem (Top ${rejeitadosCoCitados.length})\n\n`;
    md += `Trabalhos frequentemente referenciados/citados pelas sementes (como livros clássicos de Gardner, artigos teóricos ou de outras áreas) que foram corretamente filtrados pelos critérios da RSL:\n\n`;
    md += `| ID | Co-Citações | Ano | Título | Motivo da Exclusão (Critérios RSL) |\n`;
    md += `| :---: | :---: | :---: | :--- | :--- |\n`;
    for (const r of rejeitadosCoCitados) {
      const t = resultadosTriagem.get(r.chaveUnica);
      md += `| ${r.idCandidato} | ${r.frequenciaCoCitacao}x (IDs: ${r.sementesRelacionadas.join(', ')}) | ${r.ano ?? '-'} | ${r.titulo} | ${(t?.justificativa || '-').replace(/\|/g, '/')} |\n`;
    }
    md += `\n`;
  }

  md += `---\n\n`;
  md += `## 5. Arquivos Gerados\n\n`;
  md += `- \`resultados/snowballing/artigos_semente.csv\`: Os ${sementes.length} artigos-semente e estatísticas de referências/citações.\n`;
  md += `- \`resultados/snowballing/candidatos_brutos.csv\`: Todas as ${totalBrutos} conexões bibliográficas brutas (Backward e Forward).\n`;
  md += `- \`resultados/snowballing/candidatos_deduplicados.csv\`: Os ${totalUnicosNovos} candidatos únicos inéditos ordenados por relevância de co-citação.\n`;
  md += `- \`resultados/snowballing/triagem_snowballing.csv\`: Planilha completa com o julgamento critério a critério (\`I01..I05\`, \`E01..E04\`) e links para download.\n`;

  escreverArquivoSeguro(path.join(dirSaida, 'relatorio_snowballing.md'), md);
}

// ============================================================================
// Download Opcional de PDFs Open Access e Relatório de Pendentes para Fase 2
// ============================================================================

interface StatusDownloadCandidato {
  candidato: CandidatoDeduplicado;
  nomeArquivoSugerido: string;
  baixado: boolean;
  tamanhoKb?: number;
  categoriaPendencia?: 'FALHA_LINK_ABERTO' | 'SEM_LINK_ABERTO';
  motivo: string;
}

function gerarNomeArquivoPdfSnowballing(p: CandidatoDeduplicado): string {
  const nomeLimpo = p.titulo
    .replace(/[<>:"/\\|?*\x00-\x1F]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, 90);
  return `${p.idCandidato} ${nomeLimpo}.pdf`;
}

function salvarRelatorioPendentesDownload(
  dirSaida: string,
  dirPdfs: string,
  statusLista: StatusDownloadCandidato[]
) {
  const baixados = statusLista.filter(s => s.baixado);
  const pendentes = statusLista.filter(s => !s.baixado);
  const falhasLinkAberto = pendentes.filter(s => s.categoriaPendencia === 'FALHA_LINK_ABERTO');
  const semLinkAberto = pendentes.filter(s => s.categoriaPendencia === 'SEM_LINK_ABERTO');

  // 1. Planilha CSV (artigos_pendentes_download.csv)
  const cabCsv = [
    'ID_Candidato',
    'Status_Download',
    'Categoria_Pendencia',
    'Motivo_Falha',
    'Nome_Arquivo_Sugerido',
    'Titulo',
    'Ano',
    'Veiculo',
    'Autores',
    'DOI',
    'URL_PDF_Aberto',
    'URL_DOI',
    'URL_Busca_Scholar'
  ].join(';');

  const linhasCsv = [cabCsv];
  for (const item of pendentes) {
    const c = item.candidato;
    linhasCsv.push([
      formatarCampoCsv(c.idCandidato),
      formatarCampoCsv('Pendente'),
      formatarCampoCsv(
        item.categoriaPendencia === 'FALHA_LINK_ABERTO'
          ? 'Possui Link Aberto (Falhou no Script)'
          : 'Sem Link Aberto (Base Fechada / Paywall)'
      ),
      formatarCampoCsv(item.motivo),
      formatarCampoCsv(item.nomeArquivoSugerido),
      formatarCampoCsv(c.titulo),
      formatarCampoCsv(c.ano ?? ''),
      formatarCampoCsv(c.veiculo),
      formatarCampoCsv(c.autores),
      formatarCampoCsv(c.doi),
      formatarCampoCsv(c.urlPdfAberto),
      formatarCampoCsv(c.urlDoi),
      formatarCampoCsv(c.urlBuscaScholar)
    ].join(';'));
  }
  escreverArquivoSeguro(
    path.join(dirSaida, 'artigos_pendentes_download.csv'),
    '\uFEFF' + linhasCsv.join('\n')
  );

  // 2. Relatório Markdown (artigos_pendentes_download.md)
  let md = `# Artigos Pendentes de Download Manual — Snowballing\n\n`;
  md += `**Data da Verificação:** ${new Date().toLocaleString('pt-BR')}\n`;
  md += `**Pasta de Destino dos PDFs:** \`artigos/\` *(salvar com o prefixo \`SNOW-XXXX\`)*\n\n`;

  md += `## Resumo do Download dos Candidatos Promissores\n\n`;
  md += `| Status | Quantidade | Descrição |\n`;
  md += `| :--- | :---: | :--- |\n`;
  md += `| **Total de Candidatos Promissores** | **${statusLista.length}** | Aprovados na Triagem (Fase 1) para leitura integral |\n`;
  md += `| ✅ **PDFs Já Presentes em \`artigos/\`** | **${baixados.length}** | Já salvos e prontos na pasta \`artigos/\` |\n`;
  md += `| ⚠️ **Pendentes com Link Aberto (Falha no Script)** | **${falhasLinkAberto.length}** | Possuem link Open Access, mas exigem abertura pelo navegador (anti-bot, página HTML ou SSL) |\n`;
  md += `| 🔒 **Pendentes sem Link Aberto (Paywall / Bases)** | **${semLinkAberto.length}** | Sem link direto nas APIs; buscar via DOI / Periódicos CAPES / Google Scholar |\n`;
  md += `| **Total Pendente para Busca Manual** | **${pendentes.length}** | Artigos que precisam ser baixados e salvos em \`artigos/\` |\n\n`;

  md += `---\n\n`;
  md += `## 1. Possuem Link Aberto, mas Falharam no Download Automático (${falhasLinkAberto.length} Artigos)\n\n`;
  md += `> **Dica:** Estes artigos têm acesso aberto registrado, mas o servidor bloqueou o script automático (ou apontou para uma página web intermediária). Basta clicar em **[Abrir Link PDF/Página]** ou **[Abrir DOI]** pelo navegador para baixar.\n\n`;

  if (falhasLinkAberto.length === 0) {
    md += `*Nenhum artigo pendente nesta categoria.*\n\n`;
  } else {
    md += `| ID | Ano | Título | Veículo | Motivo da Falha no Script | Links para Baixar | Nome Sugerido p/ Salvar o PDF |\n`;
    md += `| :---: | :---: | :--- | :--- | :--- | :--- | :--- |\n`;
    for (const item of falhasLinkAberto) {
      const c = item.candidato;
      const links: string[] = [];
      if (c.urlPdfAberto) links.push(`[Abrir Link PDF/Página](${c.urlPdfAberto})`);
      if (c.urlDoi) links.push(`[Abrir DOI](${c.urlDoi})`);
      links.push(`[Google Scholar](${c.urlBuscaScholar})`);
      md += `| **${c.idCandidato}** | ${c.ano ?? '-'} | ${c.titulo} | ${c.veiculo || '-'} | ${item.motivo} | ${links.join(' \\| ')} | \`${item.nomeArquivoSugerido}\` |\n`;
    }
    md += `\n`;
  }

  md += `---\n\n`;
  md += `## 2. Sem Link de PDF Aberto nas APIs — Bases Fechadas / Paywall (${semLinkAberto.length} Artigos)\n\n`;
  md += `> **Dica:** Estes artigos são de editoras fechadas (IEEE, Springer, Sage, Taylor & Francis, IGI Global) ou não possuem URL de PDF aberto cadastrada no OpenAlex/Semantic Scholar. Utilize o **[Google Scholar]** (para verificar versões no ResearchGate/arXiv/repositórios) ou o **[Abrir DOI]** via acesso institucional (CAPES/CAFe).\n\n`;

  if (semLinkAberto.length === 0) {
    md += `*Nenhum artigo pendente nesta categoria.*\n\n`;
  } else {
    md += `| ID | Ano | Título | Veículo / Editora | Autores | Links para Busca | Nome Sugerido p/ Salvar o PDF |\n`;
    md += `| :---: | :---: | :--- | :--- | :--- | :--- | :--- |\n`;
    for (const item of semLinkAberto) {
      const c = item.candidato;
      const links: string[] = [];
      if (c.urlDoi) links.push(`[Abrir DOI](${c.urlDoi})`);
      links.push(`[Google Scholar](${c.urlBuscaScholar})`);
      md += `| **${c.idCandidato}** | ${c.ano ?? '-'} | ${c.titulo} | ${c.veiculo || '-'} | ${c.autores || '-'} | ${links.join(' \\| ')} | \`${item.nomeArquivoSugerido}\` |\n`;
    }
    md += `\n`;
  }

  md += `---\n\n`;
  md += `## 3. Artigos Snowballing Já Presentes em \`artigos/\` (${baixados.length} Artigos)\n\n`;
  if (baixados.length === 0) {
    md += `*Nenhum PDF \`SNOW-XXXX\` encontrado ainda em \`artigos/\`.*\n`;
  } else {
    md += `| ID | Ano | Arquivo Salvo em \`artigos/\` | Tamanho |\n`;
    md += `| :---: | :---: | :--- | :---: |\n`;
    for (const item of baixados) {
      const c = item.candidato;
      const tam = item.tamanhoKb ? `${item.tamanhoKb} KB` : 'OK';
      md += `| **${c.idCandidato}** | ${c.ano ?? '-'} | \`${item.nomeArquivoSugerido}\` | ${tam} |\n`;
    }
  }

  escreverArquivoSeguro(path.join(dirSaida, 'artigos_pendentes_download.md'), md);
}

async function baixarPdfsCandidatosPromissores(
  promissores: CandidatoDeduplicado[],
  dirPdfs: string,
  dirSaida: string,
  executarDownloadRede: boolean
): Promise<{ baixados: number; pendentes: number; statusLista: StatusDownloadCandidato[] }> {
  if (!fs.existsSync(dirPdfs)) {
    try {
      fs.mkdirSync(dirPdfs, { recursive: true });
    } catch {}
  }

  // Se existir a pasta legada 'resultados/snowballing/pdfs/', migra automaticamente qualquer PDF de lá para 'artigos/'
  const dirLegado = path.join(dirSaida, 'pdfs');
  if (fs.existsSync(dirLegado) && path.resolve(dirLegado) !== path.resolve(dirPdfs)) {
    for (const arq of fs.readdirSync(dirLegado)) {
      if (!arq.toLowerCase().endsWith('.pdf')) continue;
      const orig = path.join(dirLegado, arq);
      const dest = path.join(dirPdfs, arq);
      try {
        if (!fs.existsSync(dest)) {
          fs.copyFileSync(orig, dest);
        }
        fs.unlinkSync(orig);
      } catch {}
    }
    try {
      if (fs.readdirSync(dirLegado).length === 0) {
        fs.rmdirSync(dirLegado);
      }
    } catch {}
  }

  // Mapeia arquivos PDF que já existem em 'artigos/' (e eventual remanescente em 'resultados/snowballing/pdfs/')
  const listarPdfsComCaminho = (pasta: string): Array<{ nome: string; caminho: string }> => {
    if (!fs.existsSync(pasta)) return [];
    return fs
      .readdirSync(pasta)
      .filter(f => f.toLowerCase().endsWith('.pdf'))
      .map(f => ({ nome: f, caminho: path.join(pasta, f) }));
  };

  const arquivosDisponiveis = [
    ...listarPdfsComCaminho(dirPdfs),
    ...(fs.existsSync(dirLegado) && path.resolve(dirLegado) !== path.resolve(dirPdfs) ? listarPdfsComCaminho(dirLegado) : [])
  ];

  const statusLista: StatusDownloadCandidato[] = [];

  for (const p of promissores) {
    const nomeArquivo = gerarNomeArquivoPdfSnowballing(p);
    const destinoPadrao = path.join(dirPdfs, nomeArquivo);

    // 1. Procura por prefixo SNOW-XXXX ou similaridade de título (caso o PDF tenha sido salvo sem prefixo)
    const existenteMatch = arquivosDisponiveis.find(item => {
      if (item.nome === nomeArquivo) return true;
      if (item.nome.toUpperCase().startsWith(`${p.idCandidato.toUpperCase()} `) || item.nome.toUpperCase().startsWith(`${p.idCandidato.toUpperCase()}_`)) {
        return true;
      }
      // Se for um PDF sem ID numérico inicial (1..117), verifica se o nome bate com o título do candidato
      if (!/^\d+\s/.test(item.nome)) {
        const sim = calcularSimilaridadeTitulos(item.nome.replace(/\.pdf$/i, ''), p.titulo);
        if (sim >= 0.65) return true;
      }
      return false;
    });

    if (existenteMatch && fs.existsSync(existenteMatch.caminho)) {
      let caminhoFinal = existenteMatch.caminho;
      let nomeFinal = existenteMatch.nome;

      // Se estava sem o prefixo SNOW-XXXX ou na pasta legada, tenta padronizar em 'artigos/'
      if (caminhoFinal !== destinoPadrao && !nomeFinal.toUpperCase().startsWith(`${p.idCandidato.toUpperCase()} `)) {
        try {
          fs.renameSync(caminhoFinal, destinoPadrao);
          caminhoFinal = destinoPadrao;
          nomeFinal = nomeArquivo;
        } catch {}
      }

      const stats = fs.statSync(caminhoFinal);
      const tamanhoKb = Math.round(stats.size / 1024);
      if (executarDownloadRede) {
        console.log(`   [Já Baixado]  ${nomeFinal} (${tamanhoKb} KB)`);
      }
      statusLista.push({
        candidato: p,
        nomeArquivoSugerido: nomeFinal,
        baixado: true,
        tamanhoKb,
        motivo: 'Baixado com sucesso'
      });
      continue;
    }

    if (!p.urlPdfAberto) {
      const motivo = 'Sem link de PDF aberto nas APIs (Paywall / Acesso Institucional)';
      if (executarDownloadRede) {
        console.log(`   [Sem Link OA] ${p.idCandidato} — ${motivo}`);
      }
      statusLista.push({
        candidato: p,
        nomeArquivoSugerido: nomeArquivo,
        baixado: false,
        categoriaPendencia: 'SEM_LINK_ABERTO',
        motivo
      });
      continue;
    }

    const diagnosticarMotivoUrlAberta = (url: string): string => {
      const u = url.toLowerCase();
      if (u.includes('doi.org/')) {
        return 'Link OpenAlex aponta para a página web do DOI (HTML) em vez do arquivo .pdf direto';
      }
      if (u.includes('sciencedirect.com') || u.includes('mdpi.com') || u.includes('dialnet.') || u.includes('iafor.org')) {
        return 'Servidor da editora bloqueia download automatizado por script (proteção anti-bot / exige navegador)';
      }
      if (u.includes('/article/download/') || u.includes('ajol.info') || u.includes('naerjournal') || u.includes('revistas.')) {
        return 'Redirecionamento para página visualizadora da revista (OJS) ou certificado SSL intermediário';
      }
      return 'Download automático barrado pelo servidor externo (abrir link pelo navegador)';
    };

    if (!executarDownloadRede) {
      statusLista.push({
        candidato: p,
        nomeArquivoSugerido: nomeArquivo,
        baixado: false,
        categoriaPendencia: 'FALHA_LINK_ABERTO',
        motivo: diagnosticarMotivoUrlAberta(p.urlPdfAberto)
      });
      continue;
    }

    try {
      const controller = new AbortController();
      const timeout = setTimeout(() => controller.abort(), 25000);
      const resp = await fetch(p.urlPdfAberto, {
        headers: {
          'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0.0.0 Safari/537.36',
          'Accept': 'application/pdf,application/octet-stream;q=0.9,*/*;q=0.8'
        },
        signal: controller.signal
      });
      clearTimeout(timeout);

      if (!resp.ok) {
        const motivo = `Servidor retornou erro HTTP ${resp.status} (${diagnosticarMotivoUrlAberta(p.urlPdfAberto)})`;
        console.log(`   [Falhou]      ${p.idCandidato} — ${motivo}`);
        statusLista.push({
          candidato: p,
          nomeArquivoSugerido: nomeArquivo,
          baixado: false,
          categoriaPendencia: 'FALHA_LINK_ABERTO',
          motivo
        });
        continue;
      }

      const buffer = Buffer.from(await resp.arrayBuffer());
      if (buffer.length > 1024 && buffer.subarray(0, 5).toString('ascii') === '%PDF-') {
        fs.writeFileSync(destinoPadrao, buffer);
        const tamanhoKb = Math.round(buffer.length / 1024);
        console.log(`   [PDF Baixado] ${nomeArquivo} (${tamanhoKb} KB)`);
        statusLista.push({
          candidato: p,
          nomeArquivoSugerido: nomeArquivo,
          baixado: true,
          tamanhoKb,
          motivo: 'Baixado com sucesso'
        });
      } else {
        const contentType = resp.headers.get('content-type') || 'HTML/Texto';
        const motivo = `Link abriu página web (${contentType.split(';')[0]}) em vez de entregar o PDF direto`;
        console.log(`   [Falhou]      ${p.idCandidato} — ${motivo}`);
        statusLista.push({
          candidato: p,
          nomeArquivoSugerido: nomeArquivo,
          baixado: false,
          categoriaPendencia: 'FALHA_LINK_ABERTO',
          motivo
        });
      }
    } catch (err: any) {
      const motivo = diagnosticarMotivoUrlAberta(p.urlPdfAberto);
      console.log(`   [Falhou]      ${p.idCandidato} — ${motivo}`);
      statusLista.push({
        candidato: p,
        nomeArquivoSugerido: nomeArquivo,
        baixado: false,
        categoriaPendencia: 'FALHA_LINK_ABERTO',
        motivo
      });
    }
  }

  salvarRelatorioPendentesDownload(dirSaida, dirPdfs, statusLista);

  const qtdBaixados = statusLista.filter(s => s.baixado).length;
  const qtdPendentes = statusLista.filter(s => !s.baixado).length;
  return { baixados: qtdBaixados, pendentes: qtdPendentes, statusLista };
}

// ============================================================================
// Execução Principal (CLI)
// ============================================================================

async function main() {
  const args = process.argv.slice(2);
  const apenasColeta = args.includes('--apenas-coleta');
  const apenasTriagem = args.includes('--apenas-triagem');
  const forcarColeta = args.includes('--forcar-coleta');
  const forcarTriagem = args.includes('--forcar-triagem') || args.includes('--forcar');
  const triarTodosComIa = args.includes('--triar-todos');
  const baixarPdfs = args.includes('--baixar-pdfs');

  const argSemente = args.find(a => a.startsWith('--semente='))?.split('=')[1]?.toLowerCase() || 'veredito';
  const argProvedor = args.find(a => a.startsWith('--provedor='))?.split('=')[1]?.toLowerCase()
    || (args.includes('--anthropic') ? 'anthropic' : args.includes('--gemini') ? 'gemini' : undefined);
  const provedorIa: 'gemini' | 'anthropic' =
    (argProvedor || process.env.LLM_PROVIDER || 'gemini').trim().toLowerCase() === 'anthropic'
      ? 'anthropic'
      : 'gemini';

  const dirSaida = path.join(process.cwd(), 'resultados', 'snowballing');
  const caminhoCacheColeta = path.join(dirSaida, 'cache_coleta_api.json');
  const caminhoCacheTriagem = path.join(dirSaida, 'cache_triagem_ia.json');
  const caminhoPromptResumo = path.join(process.cwd(), 'prompts', 'snowballing_triagem_resumo.txt');

  if (!fs.existsSync(dirSaida)) {
    fs.mkdirSync(dirSaida, { recursive: true });
  }

  console.log(`========================================================================`);
  console.log(`  SNOWBALLING AUTOMATIZADO DA RSL (BACKWARD & FORWARD + TRIAGEM IA)`);
  console.log(`  Conjunto-Semente: ${argSemente.toUpperCase()} | Provedor IA: ${provedorIa.toUpperCase()}`);
  console.log(`========================================================================\n`);

  // 1. Carrega artigos-semente (decisões consolidadas da revisão) e universo conhecido
  const { sementes, universoConhecido } = carregarSementesEUniverso(argSemente);
  console.log(`* Artigos-Semente carregados (Aceitos na Revisão): ${sementes.length}`);
  console.log(`* Universo Conhecido da RSL mapeado p/ exclusão:   ${universoConhecido.length} entradas\n`);

  if (sementes.length === 0) {
    console.error(`[Erro] Nenhum artigo-semente encontrado para o modo '${argSemente}'.`);
    process.exit(1);
  }

  // 2. Carrega ou executa a coleta bibliográfica nas APIs (OpenAlex + Semantic Scholar + Crossref)
  let cacheColeta: Record<string, CacheColetaSemente> = {};
  if (!forcarColeta && fs.existsSync(caminhoCacheColeta)) {
    try {
      cacheColeta = JSON.parse(fs.readFileSync(caminhoCacheColeta, 'utf8'));
    } catch {
      cacheColeta = {};
    }
  }

  if (!apenasTriagem) {
    console.log(`------------------------------------------------------------------------`);
    console.log(`[Fase 1] Coletando Referências (Backward) e Citações (Forward)...`);
    console.log(`------------------------------------------------------------------------`);

    for (let i = 0; i < sementes.length; i++) {
      const sem = sementes[i];
      const chaveCache = String(sem.id);

      if (!forcarColeta && cacheColeta[chaveCache]) {
        const c = cacheColeta[chaveCache];
        console.log(`[${i + 1}/${sementes.length}] ID ${String(sem.id).padStart(3)} (Cache): ${c.referenciasBackward.length} refs backward | ${c.citacoesForward.length} cits forward — "${sem.titulo.slice(0, 52)}..."`);
        continue;
      }

      console.log(`[${i + 1}/${sementes.length}] Buscando ID ${String(sem.id).padStart(3)} (DOI: ${sem.doi || 'N/A'}): "${sem.titulo.slice(0, 55)}..."`);
      let backward: Omit<CandidatoBruto, 'jaNaRslOriginal' | 'idRslConhecido'>[] = [];
      let forward: Omit<CandidatoBruto, 'jaNaRslOriginal' | 'idRslConhecido'>[] = [];
      let openAlexId: string | undefined;

      // 2.1. Tenta OpenAlex
      const workOa = await buscarWorkSementeOpenAlex(sem);
      if (workOa && workOa.id) {
        openAlexId = String(workOa.id).replace('https://openalex.org/', '');
        const refsUrls = Array.isArray(workOa.referenced_works) ? workOa.referenced_works : [];
        backward = await coletarBackwardOpenAlex(refsUrls, sem);
        forward = await coletarForwardOpenAlex(openAlexId, sem);
      }

      // 2.2. Se OpenAlex não retornou referências ou citações, complementa com Semantic Scholar
      if (backward.length === 0 || forward.length === 0) {
        const s2 = await coletarFallbackSemanticScholar(sem);
        if (backward.length === 0 && s2.backward.length > 0) backward = s2.backward;
        if (forward.length === 0 && s2.forward.length > 0) forward = s2.forward;
      }

      // 2.3. Se ainda sem referências backward, tenta Crossref
      if (backward.length === 0) {
        const crBack = await coletarBackwardCrossref(sem);
        if (crBack.length > 0) backward = crBack;
      }

      console.log(`   -> Recuperados: ${backward.length} Backward (referências) | ${forward.length} Forward (citações) [OpenAlex: ${openAlexId || 'Fallback'}]`);

      cacheColeta[chaveCache] = {
        sementeId: sem.id,
        doi: sem.doi,
        openAlexId,
        coletadoEm: new Date().toISOString(),
        referenciasBackward: backward,
        citacoesForward: forward
      };

      fs.writeFileSync(caminhoCacheColeta, JSON.stringify(cacheColeta, null, 2), 'utf8');
      await sleep(300);
    }
  }

  // 3. Consolida candidatos brutos e verifica presença no universo original da RSL
  const candidatosBrutos: CandidatoBruto[] = [];
  for (const sem of sementes) {
    const col = cacheColeta[String(sem.id)];
    if (!col) continue;

    for (const r of col.referenciasBackward) {
      const check = verificarSePertenceAoUniversoRSL(r.doi, r.titulo, universoConhecido);
      candidatosBrutos.push({
        ...r,
        jaNaRslOriginal: check.pertence,
        idRslConhecido: check.idRsl
      });
    }

    for (const c of col.citacoesForward) {
      const check = verificarSePertenceAoUniversoRSL(c.doi, c.titulo, universoConhecido);
      candidatosBrutos.push({
        ...c,
        jaNaRslOriginal: check.pertence,
        idRslConhecido: check.idRsl
      });
    }
  }

  // 4. Deduplicação de candidatos inéditos
  const candidatosDeduplicados = deduplicarCandidatos(candidatosBrutos);

  console.log(`\n------------------------------------------------------------------------`);
  console.log(`[Fase 2] Deduplicação e Exclusão do Universo Conhecido da RSL`);
  console.log(`------------------------------------------------------------------------`);
  console.log(`* Total de conexões brutas coletadas:              ${candidatosBrutos.length}`);
  console.log(`  - Backward Snowballing (Referências):            ${candidatosBrutos.filter(c => c.direcao === 'Backward').length}`);
  console.log(`  - Forward Snowballing (Citações):                ${candidatosBrutos.filter(c => c.direcao === 'Forward').length}`);
  console.log(`* Ocorrências já pertencentes à RSL original:      ${candidatosBrutos.filter(c => c.jaNaRslOriginal).length}`);
  console.log(`* Candidatos inéditos únicos (Deduplicados):       ${candidatosDeduplicados.length}`);
  console.log(`* Candidatos co-citados por >= 2 artigos-semente:  ${candidatosDeduplicados.filter(c => c.frequenciaCoCitacao >= 2).length}\n`);

  if (apenasColeta) {
    salvarArquivosSaida(dirSaida, argSemente, sementes, cacheColeta, candidatosBrutos, candidatosDeduplicados, new Map());
    console.log(`[Concluído] Coleta e deduplicação salvas em 'resultados/snowballing/'.`);
    return;
  }

  // 5. Carrega cache da Triagem IA antes do enriquecimento para evitar chamadas de rede desnecessárias
  const promptResumo = fs.readFileSync(caminhoPromptResumo, 'utf8');
  let cacheTriagemObj: Record<string, ResultadoTriagemSnowballing> = {};
  if (!forcarTriagem && fs.existsSync(caminhoCacheTriagem)) {
    try {
      cacheTriagemObj = JSON.parse(fs.readFileSync(caminhoCacheTriagem, 'utf8'));
    } catch {
      cacheTriagemObj = {};
    }
  }

  // Enriquecimento de abstracts ausentes apenas se o cache da IA estiver vazio ou se --forcar-triagem foi passado
  const temCacheTriagem = Object.keys(cacheTriagemObj).length > 0;
  if (forcarTriagem || !temCacheTriagem) {
    const qtdEnriquecidos = await enriquecerResumosCandidatosTematicos(candidatosDeduplicados);
    if (qtdEnriquecidos > 0) {
      console.log(`[OK] ${qtdEnriquecidos} resumo(s) adicional(is) recuperado(s) via Semantic Scholar / Crossref.\n`);
    }
  }

  // 6. Triagem de Critérios da Revisão (I01..I05 e E01..E04)
  console.log(`------------------------------------------------------------------------`);
  console.log(`[Fase 3] Triagem de Critérios da Revisão (I01..I05 e E01..E04)`);
  console.log(`------------------------------------------------------------------------`);

  const resultadosTriagem = new Map<string, ResultadoTriagemSnowballing>();
  const candidatosParaIa: CandidatoDeduplicado[] = [];

  for (const cand of candidatosDeduplicados) {
    const avaliacaoDet = avaliarFiltroDeterministicoProtocolo(cand, triarTodosComIa);
    if (avaliacaoDet) {
      resultadosTriagem.set(cand.chaveUnica, avaliacaoDet);
    } else {
      candidatosParaIa.push(cand);
    }
  }

  console.log(`* Filtrados deterministicamente (Ano/Idioma/Tipo/Escopo): ${resultadosTriagem.size}`);
  console.log(`* Selecionados para avaliação profunda com IA (${provedorIa.toUpperCase()}): ${candidatosParaIa.length}\n`);

  for (let i = 0; i < candidatosParaIa.length; i++) {
    const cand = candidatosParaIa[i];
    const cached = cacheTriagemObj[cand.chaveUnica];

    if (!forcarTriagem && cached && cached.metodoAvaliacao === 'IA_LLM') {
      // Revalida com RegrasService para garantir consistência
      cached.triagem = RegrasService.avaliarTriagem(cached.triagem);
      cached.vereditoPreliminar = cached.triagem.veredito === 'Aprovado' ? 'Promissor' : 'Rejeitado';
      cached.idCandidato = cand.idCandidato;
      resultadosTriagem.set(cand.chaveUnica, cached);
      console.log(`[${i + 1}/${candidatosParaIa.length}] ${cand.idCandidato} (Cache IA): ${cached.vereditoPreliminar === 'Promissor' ? '✅ Promissor' : '❌ Rejeitado'} — "${cand.titulo.slice(0, 58)}..."`);
      continue;
    }

    console.log(`[${i + 1}/${candidatosParaIa.length}] Avaliando ${cand.idCandidato} (${cand.origem}, ${cand.frequenciaCoCitacao}x semente): "${cand.titulo.slice(0, 55)}..."`);
    try {
      const resultadoIa = await avaliarCandidatoComIa(cand, promptResumo, provedorIa);
      resultadosTriagem.set(cand.chaveUnica, resultadoIa);
      cacheTriagemObj[cand.chaveUnica] = resultadoIa;
      fs.writeFileSync(caminhoCacheTriagem, JSON.stringify(cacheTriagemObj, null, 2), 'utf8');

      const icone = resultadoIa.vereditoPreliminar === 'Promissor' ? '✅ Promissor' : '❌ Rejeitado';
      console.log(`   -> Veredito: ${icone} | ${resultadoIa.justificativa.slice(0, 95)}`);
      await sleep(1200);
    } catch (err: any) {
      console.error(`   [Erro IA] Falha ao avaliar ${cand.idCandidato}:`, err.message || err);
    }
  }

  // 7. Salva todas as planilhas e o relatório consolidado
  salvarArquivosSaida(
    dirSaida,
    argSemente,
    sementes,
    cacheColeta,
    candidatosBrutos,
    candidatosDeduplicados,
    resultadosTriagem
  );

  const promissores = candidatosDeduplicados.filter(
    c => resultadosTriagem.get(c.chaveUnica)?.vereditoPreliminar === 'Promissor'
  );

  const dirPdfs = path.join(process.cwd(), 'artigos');
  let resumoPdfs = { baixados: 0, pendentes: promissores.length };

  if (promissores.length > 0) {
    if (baixarPdfs) {
      console.log(`\n------------------------------------------------------------------------`);
      console.log(`[Fase 4] Baixando PDFs Open Access dos Candidatos Promissores em 'artigos/'...`);
      console.log(`------------------------------------------------------------------------`);
    }
    const res = await baixarPdfsCandidatosPromissores(promissores, dirPdfs, dirSaida, baixarPdfs);
    resumoPdfs = { baixados: res.baixados, pendentes: res.pendentes };
    if (baixarPdfs) {
      console.log(`\n[OK] ${res.baixados} arquivo(s) PDF SNOW-* disponível(is) na pasta 'artigos/'.`);
      console.log(`[Atenção] ${res.pendentes} artigo(s) pendente(s) listado(s) para busca manual em:`);
      console.log(`   -> resultados/snowballing/artigos_pendentes_download.md`);
      console.log(`   -> resultados/snowballing/artigos_pendentes_download.csv`);
    }
  }

  console.log(`\n========================================================================`);
  console.log(`  RESUMO FINAL DO SNOWBALLING`);
  console.log(`========================================================================`);
  console.log(`* Artigos-Semente (Decisões da Revisão):     ${sementes.length}`);
  console.log(`* Referências e Citações Brutas Coletadas:   ${candidatosBrutos.length}`);
  console.log(`* Candidatos Inéditos Deduplicados:          ${candidatosDeduplicados.length}`);
  console.log(`* Avaliados Profundamente pela IA:           ${candidatosParaIa.length}`);
  console.log(`* Candidatos PROMISSORES (Aprovados Fase 1): ${promissores.length}`);
  console.log(`  - PDFs Baixados Automaticamente:           ${resumoPdfs.baixados}`);
  console.log(`  - PDFs Pendentes p/ Download Manual:       ${resumoPdfs.pendentes}`);
  console.log(`========================================================================`);
  console.log(`Arquivos gerados em 'resultados/snowballing/':`);
  console.log(`  1. artigos_semente.csv`);
  console.log(`  2. candidatos_brutos.csv`);
  console.log(`  3. candidatos_deduplicados.csv`);
  console.log(`  4. triagem_snowballing.csv`);
  console.log(`  5. relatorio_snowballing.md`);
  console.log(`  6. artigos_pendentes_download.md`);
  console.log(`  7. artigos_pendentes_download.csv`);
  console.log(`========================================================================\n`);
}

main().catch(err => {
  console.error('Erro fatal na execução do Snowballing:', err);
  process.exit(1);
});
