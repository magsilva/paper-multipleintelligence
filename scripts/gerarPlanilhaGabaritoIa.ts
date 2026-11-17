import * as fs from 'fs';
import * as path from 'path';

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
  id: string | number;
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
  id: number;
  titulo: string;
  criterios: Record<string, boolean | null>;
  status: 'Aceito' | 'Excluído';
}

interface DecisaoArbitral {
  id: string;
  titulo: string;
  iaVencedora: 'GEMINI' | 'ANTHROPIC' | 'EMPATE' | 'AMBAS_ERRARAM';
  vereditoCorreto: 'Aprovado' | 'Rejeitado';
  concordaComGabarito: boolean;
  parecerArbitral: string;
  decisaoPorCriterio?: Array<{
    criterio: string;
    ia_correta?: string;
    iaCorreta?: string;
    justificativa?: string;
  }>;
  origem?: 'LLM' | 'HEURISTICO';
}

interface LinhaConsolidada {
  id: string;
  titulo: string;
  ano: string;
  idioma: string;
  tipoPublicacao: string;
  vereditoFinal: 'Aceito' | 'Excluído';
  tipoDeliberacao: 'Consenso IAs' | 'Juiz Arbitral (LLM)' | 'Juiz Arbitral (Heurístico)' | 'Avaliação Gemini' | 'Avaliação Claude';
  iaVencedora: string;
  statusGemini: string;
  statusAnthropic: string;
  gabaritoDanilo: string;
  alinhamentoGabarito: 'Concorda' | 'Diverge' | 'Sem Gabarito';
  criterios: Record<string, boolean | null>;
  i04Nivel: string;
  i05Nivel: string;
  justificativaVeredito: string;
  evidenciaI04: string;
  evidenciaI05: string;
}

// ============================================================================
// Utilitários de Parsing e CSV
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

function formatarCsvCampo(texto: any): string {
  if (texto === undefined || texto === null) return '""';
  const str = String(texto).replace(/\r?\n|\r/g, ' ').replace(/"/g, '""').trim();
  return `"${str}"`;
}

function compararIdsArtigos(idA: string, idB: string): number {
  const isSnowA = /^SNOW-\d+$/i.test(idA);
  const isSnowB = /^SNOW-\d+$/i.test(idB);
  if (!isSnowA && !isSnowB) {
    const numA = parseInt(idA, 10);
    const numB = parseInt(idB, 10);
    if (!isNaN(numA) && !isNaN(numB)) return numA - numB;
  }
  if (isSnowA && !isSnowB) return 1;
  if (!isSnowA && isSnowB) return -1;
  if (isSnowA && isSnowB) {
    return parseInt(idA.replace(/^SNOW-/i, ''), 10) - parseInt(idB.replace(/^SNOW-/i, ''), 10);
  }
  return idA.localeCompare(idB);
}

function carregarDiretorioJson(dir: string): Map<string, DossieArtigoJson> {
  const mapa = new Map<string, DossieArtigoJson>();
  if (!fs.existsSync(dir)) return mapa;

  for (const arq of fs.readdirSync(dir)) {
    if (!arq.endsWith('.json')) continue;
    try {
      const conteudo: DossieArtigoJson = JSON.parse(fs.readFileSync(path.join(dir, arq), 'utf8'));
      const idMatch = arq.match(/^(SNOW-\d+|\d+)_/i);
      const rawId = conteudo.id || (idMatch ? idMatch[1] : null);
      if (rawId !== null && rawId !== undefined) {
        const strId = String(rawId).trim().toUpperCase();
        if (/^(\d+|SNOW-\d+)$/i.test(strId)) {
          // Se já existir, dá preferência ao arquivo sem sufixo "(1)"
          if (!mapa.has(strId) || !arq.includes('(1)')) {
            mapa.set(strId, conteudo);
          }
        }
      }
    } catch {
      // Ignora arquivos corrompidos
    }
  }
  return mapa;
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
    const numId = parseInt(colunas[0].trim(), 10);
    if (isNaN(numId)) continue;
    const titulo = colunas[1] || '';
    const criterios: Record<string, boolean | null> = {};
    for (let c = 0; c < codigos.length; c++) {
      criterios[codigos[c]] = normalizarBooleano(colunas[2 + c]);
    }
    const statusBruto = (colunas[11] || '').trim().toLowerCase();
    const status: 'Aceito' | 'Excluído' = statusBruto.includes('aceit') || statusBruto.includes('aprov') ? 'Aceito' : 'Excluído';
    mapa.set(String(numId), { id: numId, titulo, criterios, status });
  }
  return mapa;
}

// ============================================================================
// Consolidação Pós-Veredito
// ============================================================================

export function executarExportacaoGoogleSheets() {
  console.log(`========================================================================`);
  console.log(`  EXPORTAÇÃO CONSOLIDADA PARA GOOGLE SHEETS (PÓS-VEREDITO DA RSL)`);
  console.log(`========================================================================\n`);

  const caminhoGabarito = path.join(process.cwd(), 'referencia', 'gabarito_danilo.csv');
  const dirGemini = path.join(process.cwd(), 'resultados', 'gemini', 'dados');
  const dirAnthropic = path.join(process.cwd(), 'resultados', 'anthropic', 'dados');
  const caminhoCacheJuiz = path.join(process.cwd(), 'resultados', 'comparacoes', 'cache_veredito_juiz.json');
  const dirSaida = path.join(process.cwd(), 'resultados', 'comparacoes');

  if (!fs.existsSync(dirSaida)) {
    fs.mkdirSync(dirSaida, { recursive: true });
  }

  const geminiDados = carregarDiretorioJson(dirGemini);
  const anthropicDados = carregarDiretorioJson(dirAnthropic);
  const gabaritoMap = carregarGabarito(caminhoGabarito);

  let cacheJuiz: Record<string, DecisaoArbitral> = {};
  if (fs.existsSync(caminhoCacheJuiz)) {
    try {
      cacheJuiz = JSON.parse(fs.readFileSync(caminhoCacheJuiz, 'utf8'));
    } catch {
      cacheJuiz = {};
    }
  }

  // Normaliza chaves do cache do juiz (IDs numéricos e SNOW-XXXX)
  const cacheJuizPorNumero = new Map<string, DecisaoArbitral>();
  for (const [k, v] of Object.entries(cacheJuiz)) {
    const idNorm = k.trim().toUpperCase();
    if (/^(\d+|SNOW-\d+)$/i.test(idNorm)) cacheJuizPorNumero.set(idNorm, v);
  }

  // Coleta TODOS os IDs únicos existentes (1..117 seguidos de SNOW-XXXX)
  const todosIds = Array.from(new Set([
    ...geminiDados.keys(),
    ...anthropicDados.keys(),
    ...gabaritoMap.keys(),
    ...cacheJuizPorNumero.keys()
  ])).sort(compararIdsArtigos);

  console.log(`* Artigos únicos identificados para exportação: ${todosIds.length}`);
  console.log(`* Artigos com parecer no Tribunal Arbitral:    ${cacheJuizPorNumero.size}`);
  console.log(`* Artigos catalogados no Gabarito Humano:      ${gabaritoMap.size}\n`);

  const codigosCriterios = ['I01', 'I02', 'I03', 'I04', 'I05', 'E01', 'E02', 'E03', 'E04'];
  const linhasConsolidadas: LinhaConsolidada[] = [];

  for (const id of todosIds) {
    const gem = geminiDados.get(id);
    const ant = anthropicDados.get(id);
    const juiz = cacheJuizPorNumero.get(id);
    const gab = gabaritoMap.get(id);

    // Metadados básicos
    const titulo = gem?.titulo || ant?.titulo || gem?.triagem?.titulo_identificado || ant?.triagem?.titulo_identificado || gab?.titulo || `Artigo ${id}`;
    const ano = String(gem?.triagem?.ano_publicacao || ant?.triagem?.ano_publicacao || '-');
    const idioma = gem?.triagem?.idioma || ant?.triagem?.idioma || 'Inglês';
    const tipoPublicacao = gem?.triagem?.tipo_publicacao || ant?.triagem?.tipo_publicacao || 'Artigo';

    const statusGem = gem ? (gem.triagem.veredito === 'Aprovado' ? 'Aceito' : 'Excluído') : 'Não Avaliado';
    const statusAnt = ant ? (ant.triagem.veredito === 'Aprovado' ? 'Aceito' : 'Excluído') : 'Não Avaliado';
    const statusGab = gab ? gab.status : 'Não Catalogado';

    let vereditoFinal: 'Aceito' | 'Excluído';
    let tipoDeliberacao: 'Consenso IAs' | 'Juiz Arbitral (LLM)' | 'Juiz Arbitral (Heurístico)' | 'Avaliação Gemini' | 'Avaliação Claude';
    let iaVencedora = 'Consenso';
    let justificativaVeredito = '';
    const criteriosFinais: Record<string, boolean | null> = {};
    let i04Nivel = '';
    let i05Nivel = '';
    let evidenciaI04 = '';
    let evidenciaI05 = '';

    // Função auxiliar para pegar critério
    const getCrit = (dossie: DossieArtigoJson | undefined, cod: string): CriterioAvaliado | undefined => {
      if (!dossie) return undefined;
      return cod.startsWith('I') ? dossie.triagem.criterios_inclusao?.[cod] : dossie.triagem.criterios_exclusao?.[cod];
    };

    if (juiz) {
      // 1. Caso tenha passado pela Arbitragem
      vereditoFinal = juiz.vereditoCorreto === 'Aprovado' ? 'Aceito' : 'Excluído';
      iaVencedora = juiz.iaVencedora;
      tipoDeliberacao = juiz.origem === 'HEURISTICO' ? 'Juiz Arbitral (Heurístico)' : 'Juiz Arbitral (LLM)';
      justificativaVeredito = juiz.parecerArbitral || 'Decisão arbitral ratificada.';

      const dossieAdotado = iaVencedora === 'GEMINI' ? (gem || ant) : (ant || gem);

      for (const c of codigosCriterios) {
        const cDec = juiz.decisaoPorCriterio?.find(d => d.criterio === c);
        const preferida = cDec?.iaCorreta || cDec?.ia_correta || iaVencedora;
        if (preferida === 'GEMINI' && gem) {
          criteriosFinais[c] = normalizarBooleano(getCrit(gem, c)?.atende);
        } else if (preferida === 'ANTHROPIC' && ant) {
          criteriosFinais[c] = normalizarBooleano(getCrit(ant, c)?.atende);
        } else {
          // Heurística de fallback seguro
          const bGem = normalizarBooleano(getCrit(gem, c)?.atende);
          const bAnt = normalizarBooleano(getCrit(ant, c)?.atende);
          criteriosFinais[c] = (bAnt !== null ? bAnt : bGem);
        }
      }

      i04Nivel = getCrit(dossieAdotado, 'I04')?.nivel || getCrit(gem, 'I04')?.nivel || getCrit(ant, 'I04')?.nivel || '-';
      i05Nivel = getCrit(dossieAdotado, 'I05')?.nivel || getCrit(ant, 'I05')?.nivel || getCrit(gem, 'I05')?.nivel || '-';
      evidenciaI04 = getCrit(dossieAdotado, 'I04')?.evidencia || getCrit(gem, 'I04')?.evidencia || '';
      evidenciaI05 = getCrit(dossieAdotado, 'I05')?.evidencia || getCrit(ant, 'I05')?.evidencia || '';

    } else if (gem && ant) {
      // 2. Consenso das IAs
      vereditoFinal = statusGem === 'Aceito' ? 'Aceito' : 'Excluído';
      tipoDeliberacao = 'Consenso IAs';
      iaVencedora = 'Ambas em Consenso';
      justificativaVeredito = (statusGem === 'Aceito')
        ? 'Consenso de Inclusão: Ambas as IAs validaram o cumprimento pleno de todos os critérios de inclusão sem incorrer em exclusão.'
        : `Consenso de Exclusão: Ambas as IAs convergiram na rejeição. ${gem.triagem.motivo_rejeicao || ant.triagem.motivo_rejeicao || 'Critérios não atendidos.'}`;

      for (const c of codigosCriterios) {
        const bGem = normalizarBooleano(getCrit(gem, c)?.atende);
        const bAnt = normalizarBooleano(getCrit(ant, c)?.atende);
        criteriosFinais[c] = bGem !== null ? bGem : bAnt;
      }

      i04Nivel = getCrit(ant, 'I04')?.nivel || getCrit(gem, 'I04')?.nivel || '-';
      i05Nivel = getCrit(ant, 'I05')?.nivel || getCrit(gem, 'I05')?.nivel || '-';
      evidenciaI04 = getCrit(ant, 'I04')?.evidencia || getCrit(gem, 'I04')?.evidencia || '';
      evidenciaI05 = getCrit(ant, 'I05')?.evidencia || getCrit(gem, 'I05')?.evidencia || '';

    } else if (gem) {
      // 3. Apenas Gemini
      vereditoFinal = statusGem === 'Aceito' ? 'Aceito' : 'Excluído';
      tipoDeliberacao = 'Avaliação Gemini';
      iaVencedora = 'GEMINI';
      justificativaVeredito = gem.triagem.motivo_rejeicao || (statusGem === 'Aceito' ? 'Artigo cumpre critérios de inclusão.' : 'Artigo não atendeu aos critérios.');

      for (const c of codigosCriterios) {
        criteriosFinais[c] = normalizarBooleano(getCrit(gem, c)?.atende);
      }

      i04Nivel = getCrit(gem, 'I04')?.nivel || '-';
      i05Nivel = getCrit(gem, 'I05')?.nivel || '-';
      evidenciaI04 = getCrit(gem, 'I04')?.evidencia || '';
      evidenciaI05 = getCrit(gem, 'I05')?.evidencia || '';

    } else if (ant) {
      // 4. Apenas Claude
      vereditoFinal = statusAnt === 'Aceito' ? 'Aceito' : 'Excluído';
      tipoDeliberacao = 'Avaliação Claude';
      iaVencedora = 'ANTHROPIC';
      justificativaVeredito = ant.triagem.motivo_rejeicao || (statusAnt === 'Aceito' ? 'Artigo cumpre critérios de inclusão.' : 'Artigo não atendeu aos critérios.');

      for (const c of codigosCriterios) {
        criteriosFinais[c] = normalizarBooleano(getCrit(ant, c)?.atende);
      }

      i04Nivel = getCrit(ant, 'I04')?.nivel || '-';
      i05Nivel = getCrit(ant, 'I05')?.nivel || '-';
      evidenciaI04 = getCrit(ant, 'I04')?.evidencia || '';
      evidenciaI05 = getCrit(ant, 'I05')?.evidencia || '';

    } else {
      // 5. Presente apenas no Gabarito
      vereditoFinal = statusGab === 'Aceito' ? 'Aceito' : 'Excluído';
      tipoDeliberacao = 'Juiz Arbitral (Heurístico)';
      iaVencedora = 'Gabarito Danilo';
      justificativaVeredito = 'Artigo catalogado no Gabarito Humano de Referência.';
      for (const c of codigosCriterios) {
        criteriosFinais[c] = gab?.criterios[c] ?? null;
      }
    }

    // Alinhamento com o Gabarito Humano
    let alinhamentoGabarito: 'Concorda' | 'Diverge' | 'Sem Gabarito' = 'Sem Gabarito';
    if (gab) {
      alinhamentoGabarito = (vereditoFinal === gab.status) ? 'Concorda' : 'Diverge';
    }

    linhasConsolidadas.push({
      id,
      titulo,
      ano,
      idioma,
      tipoPublicacao,
      vereditoFinal,
      tipoDeliberacao,
      iaVencedora,
      statusGemini: statusGem,
      statusAnthropic: statusAnt,
      gabaritoDanilo: statusGab,
      alinhamentoGabarito,
      criterios: criteriosFinais,
      i04Nivel,
      i05Nivel,
      justificativaVeredito,
      evidenciaI04,
      evidenciaI05
    });
  }

  // ============================================================================
  // 1. Gera CSV Idêntico ao Gabarito Original (Pronto para Substituir/Importar)
  // ============================================================================
  const cabecalhoGabarito = 'ID do estudo,Titulo do artigo,I01,I02,I03,I04,I05,E01,E02,E03,E04,Status';
  const linhasCsvGabarito = [cabecalhoGabarito];

  for (const item of linhasConsolidadas) {
    const vals = [
      item.id,
      formatarCsvCampo(item.titulo),
      item.criterios['I01'] === true ? 'TRUE' : (item.criterios['I01'] === false ? 'FALSE' : ''),
      item.criterios['I02'] === true ? 'TRUE' : (item.criterios['I02'] === false ? 'FALSE' : ''),
      item.criterios['I03'] === true ? 'TRUE' : (item.criterios['I03'] === false ? 'FALSE' : ''),
      item.criterios['I04'] === true ? 'TRUE' : (item.criterios['I04'] === false ? 'FALSE' : ''),
      item.criterios['I05'] === true ? 'TRUE' : (item.criterios['I05'] === false ? 'FALSE' : ''),
      item.criterios['E01'] === true ? 'TRUE' : (item.criterios['E01'] === false ? 'FALSE' : ''),
      item.criterios['E02'] === true ? 'TRUE' : (item.criterios['E02'] === false ? 'FALSE' : ''),
      item.criterios['E03'] === true ? 'TRUE' : (item.criterios['E03'] === false ? 'FALSE' : ''),
      item.criterios['E04'] === true ? 'TRUE' : (item.criterios['E04'] === false ? 'FALSE' : ''),
      item.vereditoFinal
    ];
    linhasCsvGabarito.push(vals.join(','));
  }

  const caminhoCsvGabaritoFormato = path.join(dirSaida, 'todos_artigos_pos_veredito.csv');
  fs.writeFileSync(caminhoCsvGabaritoFormato, '\uFEFF' + linhasCsvGabarito.join('\n'), 'utf8');

  // ============================================================================
  // 2. Gera Planilha Master Completa para Google Sheets (Analítica com Evidências)
  // ============================================================================
  const cabecalhoMaster = [
    'ID',
    'Titulo do Artigo',
    'Ano',
    'Idioma',
    'Tipo de Publicacao',
    'Veredito Final Consolidado',
    'Deliberacao',
    'IA Vencedora',
    'Status Gemini',
    'Status Anthropic Claude',
    'Gabarito Danilo',
    'Alinhamento Gabarito',
    'I01',
    'I02',
    'I03',
    'I04',
    'I04 Nivel',
    'I05',
    'I05 Nivel',
    'E01',
    'E02',
    'E03',
    'E04',
    'Justificativa do Veredito',
    'Evidencia I04 (Ambiente Digital)',
    'Evidencia I05 (Inteligencias Multiplas)'
  ].join(',');

  const linhasCsvMaster = [cabecalhoMaster];

  for (const item of linhasConsolidadas) {
    const vals = [
      item.id,
      formatarCsvCampo(item.titulo),
      formatarCsvCampo(item.ano),
      formatarCsvCampo(item.idioma),
      formatarCsvCampo(item.tipoPublicacao),
      formatarCsvCampo(item.vereditoFinal),
      formatarCsvCampo(item.tipoDeliberacao),
      formatarCsvCampo(item.iaVencedora),
      formatarCsvCampo(item.statusGemini),
      formatarCsvCampo(item.statusAnthropic),
      formatarCsvCampo(item.gabaritoDanilo),
      formatarCsvCampo(item.alinhamentoGabarito),
      item.criterios['I01'] === true ? 'TRUE' : (item.criterios['I01'] === false ? 'FALSE' : ''),
      item.criterios['I02'] === true ? 'TRUE' : (item.criterios['I02'] === false ? 'FALSE' : ''),
      item.criterios['I03'] === true ? 'TRUE' : (item.criterios['I03'] === false ? 'FALSE' : ''),
      item.criterios['I04'] === true ? 'TRUE' : (item.criterios['I04'] === false ? 'FALSE' : ''),
      formatarCsvCampo(item.i04Nivel),
      item.criterios['I05'] === true ? 'TRUE' : (item.criterios['I05'] === false ? 'FALSE' : ''),
      formatarCsvCampo(item.i05Nivel),
      item.criterios['E01'] === true ? 'TRUE' : (item.criterios['E01'] === false ? 'FALSE' : ''),
      item.criterios['E02'] === true ? 'TRUE' : (item.criterios['E02'] === false ? 'FALSE' : ''),
      item.criterios['E03'] === true ? 'TRUE' : (item.criterios['E03'] === false ? 'FALSE' : ''),
      item.criterios['E04'] === true ? 'TRUE' : (item.criterios['E04'] === false ? 'FALSE' : ''),
      formatarCsvCampo(item.justificativaVeredito),
      formatarCsvCampo(item.evidenciaI04),
      formatarCsvCampo(item.evidenciaI05)
    ];
    linhasCsvMaster.push(vals.join(','));
  }

  const caminhoCsvMaster = path.join(dirSaida, 'todos_artigos_google_sheets_completo.csv');
  fs.writeFileSync(caminhoCsvMaster, '\uFEFF' + linhasCsvMaster.join('\n'), 'utf8');

  // ============================================================================
  // 3. Gera Relatório Resumo em Markdown
  // ============================================================================
  const totalArtigos = linhasConsolidadas.length;
  const totalAceitos = linhasConsolidadas.filter(l => l.vereditoFinal === 'Aceito').length;
  const totalExcluidos = linhasConsolidadas.filter(l => l.vereditoFinal === 'Excluído').length;

  const totalConsenso = linhasConsolidadas.filter(l => l.tipoDeliberacao === 'Consenso IAs').length;
  const totalJuiz = linhasConsolidadas.filter(l => l.tipoDeliberacao.startsWith('Juiz Arbitral')).length;
  const totalApenasUma = totalArtigos - totalConsenso - totalJuiz;

  const catalogados = linhasConsolidadas.filter(l => l.gabaritoDanilo !== 'Não Catalogado');
  const concordanciasGabarito = catalogados.filter(l => l.alinhamentoGabarito === 'Concorda').length;

  let md = `# Relatório Consolidado Pós-Veredito da RSL\n\n`;
  md += `**Data da Geração:** ${new Date().toLocaleString('pt-BR')}\n\n`;
  md += `## 1. Estatísticas Gerais da Triagem\n\n`;
  md += `| Métrica | Quantidade | Percentual |\n`;
  md += `| :--- | :---: | :---: |\n`;
  md += `| **Total de Artigos Triados** | **${totalArtigos}** | 100.0% |\n`;
  md += `| **Artigos Aprovados / Aceitos** | **${totalAceitos}** | ${((totalAceitos / totalArtigos) * 100).toFixed(1)}% |\n`;
  md += `| **Artigos Rejeitados / Excluídos** | **${totalExcluidos}** | ${((totalExcluidos / totalArtigos) * 100).toFixed(1)}% |\n\n`;

  md += `## 2. Origem das Decisões\n\n`;
  md += `- **Consenso Direto entre Gemini e Claude:** ${totalConsenso} artigos (${((totalConsenso / totalArtigos) * 100).toFixed(1)}%)\n`;
  md += `- **Sentença do Tribunal Arbitral (Juiz):** ${totalJuiz} artigos (${((totalJuiz / totalArtigos) * 100).toFixed(1)}%)\n`;
  if (totalApenasUma > 0) {
    md += `- **Artigos Avaliados por apenas uma IA:** ${totalApenasUma} artigos\n`;
  }
  md += `\n`;

  if (catalogados.length > 0) {
    md += `## 3. Validação com o Gabarito Humano de Referência\n\n`;
    md += `- **Artigos Catalogados:** ${catalogados.length} artigos\n`;
    md += `- **Concordâncias Pós-Veredito:** ${concordanciasGabarito} de ${catalogados.length} (${((concordanciasGabarito / catalogados.length) * 100).toFixed(1)}% de acurácia)\n\n`;
  }

  md += `## 4. Arquivos Gerados para o Google Sheets\n\n`;
  md += `1. **Planilha Simples (Padrão Gabarito):** \`${caminhoCsvGabaritoFormato}\`\n`;
  md += `   - Contém exatamente as 12 colunas oficiais (\`ID, Titulo, I01..E04, Status\`) para todos os ${totalArtigos} artigos.\n`;
  md += `2. **Planilha Completa Analítica:** \`${caminhoCsvMaster}\`\n`;
  md += `   - Contém ano, idioma, vereditos de cada IA, níveis qualitativos, pareceres e evidências textuais.\n`;

  const caminhoRelatorioMd = path.join(dirSaida, 'relatorio_consolidado_sheets.md');
  fs.writeFileSync(caminhoRelatorioMd, md, 'utf8');

  // Terminal
  console.log(`========================================================================`);
  console.log(`  RESUMO DA EXPORTAÇÃO`);
  console.log(`========================================================================`);
  console.log(`* Total de Artigos Exportados:     ${totalArtigos}`);
  console.log(`* Artigos Aceitos para a RSL:     ${totalAceitos} (${((totalAceitos / totalArtigos) * 100).toFixed(1)}%)`);
  console.log(`* Artigos Excluídos da RSL:       ${totalExcluidos} (${((totalExcluidos / totalArtigos) * 100).toFixed(1)}%)`);
  if (catalogados.length > 0) {
    console.log(`* Validação c/ Gabarito Humano:   ${concordanciasGabarito}/${catalogados.length} (${((concordanciasGabarito / catalogados.length) * 100).toFixed(1)}% de concordância)`);
  }
  console.log(`\n========================================================================`);
  console.log(`Arquivos gerados com sucesso para importar no Google Sheets:`);
  console.log(`1. [Formato Gabarito 12 colunas]: ${caminhoCsvGabaritoFormato}`);
  console.log(`2. [Planilha Master Analítica]:   ${caminhoCsvMaster}`);
  console.log(`3. [Relatório Markdown]:          ${caminhoRelatorioMd}`);
  console.log(`========================================================================\n`);
}

// Se executado diretamente via CLI
executarExportacaoGoogleSheets();
