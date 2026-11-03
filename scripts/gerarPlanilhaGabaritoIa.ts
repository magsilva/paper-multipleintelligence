import * as fs from 'fs';
import * as path from 'path';

interface ItemGabarito {
  id: string;
  titulo: string;
  criterios: Record<string, boolean | null>;
  status: 'Aceito' | 'Excluído';
}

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

interface DecisaoArbitral {
  id: string;
  titulo: string;
  iaVencedora: 'GEMINI' | 'ANTHROPIC' | 'EMPATE' | 'AMBAS_ERRARAM';
  vereditoCorreto: 'Aprovado' | 'Rejeitado';
  concordaComGabarito: boolean;
  parecerArbitral: string;
  decisaoPorCriterio: Array<{
    criterio: string;
    ia_correta: string;
    justificativa?: string;
  }>;
}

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

function normalizarBooleano(valor?: string): boolean | null {
  if (!valor) return null;
  const v = valor.split('[')[0].trim().toLowerCase();
  if (['true', 'sim', 'yes', 's', '1', 'aceito', 'aprovado'].includes(v)) return true;
  if (['false', 'nao', 'no', 'n', '0', 'excluido', 'rejeitado'].includes(v)) return false;
  return null;
}

function formatarCsvCampo(texto: string): string {
  if (texto.includes(',') || texto.includes('"') || texto.includes('\n')) {
    return `"${texto.replace(/"/g, '""')}"`;
  }
  return texto;
}

function carregarDiretorioJson(dir: string): Map<string, DossieArtigoJson> {
  const mapa = new Map<string, DossieArtigoJson>();
  if (!fs.existsSync(dir)) return mapa;
  for (const arq of fs.readdirSync(dir)) {
    if (arq.endsWith('.json')) {
      try {
        const conteudo = JSON.parse(fs.readFileSync(path.join(dir, arq), 'utf8'));
        if (conteudo.id) mapa.set(String(conteudo.id), conteudo);
      } catch (e) {
        // ignora
      }
    }
  }
  return mapa;
}

function executar() {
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
  
  let cacheJuiz: Record<string, DecisaoArbitral> = {};
  if (fs.existsSync(caminhoCacheJuiz)) {
    cacheJuiz = JSON.parse(fs.readFileSync(caminhoCacheJuiz, 'utf8'));
  }

  // Carregar Gabarito do Danilo
  const linhasGabarito = fs.readFileSync(caminhoGabarito, 'utf8')
    .split(/\r?\n/)
    .map(l => l.trim())
    .filter(l => l.length > 0);

  const gabaritoDanilo: ItemGabarito[] = [];
  const codigosCriterios = ['I01', 'I02', 'I03', 'I04', 'I05', 'E01', 'E02', 'E03', 'E04'];

  for (let i = 1; i < linhasGabarito.length; i++) {
    const colunas = parseLinhaCsv(linhasGabarito[i], ',');
    if (colunas.length < 2) continue;
    const id = colunas[0].trim();
    const titulo = colunas[1] || '';
    const criterios: Record<string, boolean | null> = {};
    for (let c = 0; c < codigosCriterios.length; c++) {
      criterios[codigosCriterios[c]] = normalizarBooleano(colunas[2 + c]);
    }
    const statusBruto = (colunas[11] || '').trim().toLowerCase();
    const status: 'Aceito' | 'Excluído' = 
      statusBruto.includes('aceit') || statusBruto.includes('aprov') ? 'Aceito' : 'Excluído';

    gabaritoDanilo.push({ id, titulo, criterios, status });
  }

  // Função para extrair critérios de um dossiê JSON
  function extrairCriteriosDossie(dossie?: DossieArtigoJson): Record<string, boolean | null> {
    const res: Record<string, boolean | null> = {};
    for (const c of codigosCriterios) {
      if (!dossie) {
        res[c] = null;
        continue;
      }
      const critObj = c.startsWith('I') 
        ? dossie.triagem.criterios_inclusao?.[c] 
        : dossie.triagem.criterios_exclusao?.[c];
      res[c] = critObj ? (critObj.atende ?? null) : null;
    }
    return res;
  }

  interface LinhaResultadoIa {
    id: string;
    titulo: string;
    criterios: Record<string, boolean | null>;
    status: 'Aceito' | 'Excluído';
  }

  const linhasJuiz: LinhaResultadoIa[] = [];
  const linhasGemini: LinhaResultadoIa[] = [];
  const linhasAnthropic: LinhaResultadoIa[] = [];

  for (const item of gabaritoDanilo) {
    const id = item.id;
    const gArtigo = geminiDados.get(id);
    const aArtigo = anthropicDados.get(id);
    const juiz = cacheJuiz[id];

    // Gemini
    const critG = extrairCriteriosDossie(gArtigo);
    const statusG: 'Aceito' | 'Excluído' = (gArtigo?.triagem?.veredito === 'Aprovado') ? 'Aceito' : 'Excluído';
    linhasGemini.push({
      id,
      titulo: item.titulo,
      criterios: critG,
      status: statusG
    });

    // Anthropic
    const critA = extrairCriteriosDossie(aArtigo);
    const statusA: 'Aceito' | 'Excluído' = (aArtigo?.triagem?.veredito === 'Aprovado') ? 'Aceito' : 'Excluído';
    linhasAnthropic.push({
      id,
      titulo: item.titulo,
      criterios: critA,
      status: statusA
    });

    // Juiz Arbitral (Consolidação Inteligente)
    let statusFinal: 'Aceito' | 'Excluído' = statusG;
    const critFinal: Record<string, boolean | null> = {};

    if (juiz) {
      statusFinal = juiz.vereditoCorreto === 'Aprovado' ? 'Aceito' : 'Excluído';
      const iaVencedora = juiz.iaVencedora;
      const mapaDecisaoCrit = new Map<string, string>();
      for (const d of (juiz.decisaoPorCriterio || [])) {
        mapaDecisaoCrit.set(d.criterio, d.ia_correta);
      }

      for (const c of codigosCriterios) {
        const decisao = mapaDecisaoCrit.get(c);
        if (decisao === 'GEMINI') {
          critFinal[c] = critG[c] ?? critA[c] ?? null;
        } else if (decisao === 'ANTHROPIC') {
          critFinal[c] = critA[c] ?? critG[c] ?? null;
        } else {
          // EMPATE ou padrão da IA vencedora
          if (iaVencedora === 'ANTHROPIC' && critA[c] !== null && critA[c] !== undefined) {
            critFinal[c] = critA[c];
          } else if (critG[c] !== null && critG[c] !== undefined) {
            critFinal[c] = critG[c];
          } else {
            critFinal[c] = critA[c] ?? null;
          }
        }
      }
    } else {
      // Artigos sem divergência (Consenso)
      statusFinal = gArtigo ? statusG : statusA;
      for (const c of codigosCriterios) {
        critFinal[c] = (gArtigo ? critG[c] : critA[c]) ?? (aArtigo ? critA[c] : null);
      }
    }

    linhasJuiz.push({
      id,
      titulo: item.titulo,
      criterios: critFinal,
      status: statusFinal
    });
  }

  // Gera CSV exatamente no formato do gabarito original
  function gerarCsvGabarito(linhas: LinhaResultadoIa[]): string {
    const cabecalho = 'ID do estudo,Titulo do artigo,I01,I02,I03,I04,I05,E01,E02,E03,E04,Status';
    const csvLinhas = [cabecalho];

    for (const l of linhas) {
      const vals = [
        l.id,
        formatarCsvCampo(l.titulo),
        l.criterios['I01'] === true ? 'TRUE' : (l.criterios['I01'] === false ? 'FALSE' : ''),
        l.criterios['I02'] === true ? 'TRUE' : (l.criterios['I02'] === false ? 'FALSE' : ''),
        l.criterios['I03'] === true ? 'TRUE' : (l.criterios['I03'] === false ? 'FALSE' : ''),
        l.criterios['I04'] === true ? 'TRUE' : (l.criterios['I04'] === false ? 'FALSE' : ''),
        l.criterios['I05'] === true ? 'TRUE' : (l.criterios['I05'] === false ? 'FALSE' : ''),
        l.criterios['E01'] === true ? 'TRUE' : (l.criterios['E01'] === false ? 'FALSE' : ''),
        l.criterios['E02'] === true ? 'TRUE' : (l.criterios['E02'] === false ? 'FALSE' : ''),
        l.criterios['E03'] === true ? 'TRUE' : (l.criterios['E03'] === false ? 'FALSE' : ''),
        l.criterios['E04'] === true ? 'TRUE' : (l.criterios['E04'] === false ? 'FALSE' : ''),
        l.status
      ];
      csvLinhas.push(vals.join(','));
    }

    return csvLinhas.join('\n');
  }

  // Salvar arquivos no mesmo formato do gabarito
  const caminhoJuizCsv = path.join(dirSaida, 'gabarito_ia_veredito.csv');
  const caminhoGeminiCsv = path.join(dirSaida, 'gabarito_ia_gemini.csv');
  const caminhoAnthropicCsv = path.join(dirSaida, 'gabarito_ia_anthropic.csv');

  fs.writeFileSync(caminhoJuizCsv, gerarCsvGabarito(linhasJuiz), 'utf8');
  fs.writeFileSync(caminhoGeminiCsv, gerarCsvGabarito(linhasGemini), 'utf8');
  fs.writeFileSync(caminhoAnthropicCsv, gerarCsvGabarito(linhasAnthropic), 'utf8');

  // Gerar Planilha Comparativa Lado a Lado (Para análise visual direta no Google Sheets)
  const cabecalhoComparativo = [
    'ID',
    'Titulo do Artigo',
    'Gabarito Danilo',
    'Veredito Final Juiz',
    'Veredito Gemini',
    'Veredito Anthropic',
    'Danilo x Juiz Concordam?',
    'Divergencias Criterios (Danilo vs Juiz)',
    'I01_Juiz', 'I02_Juiz', 'I03_Juiz', 'I04_Juiz', 'I05_Juiz',
    'E01_Juiz', 'E02_Juiz', 'E03_Juiz', 'E04_Juiz',
    'Parecer Sintetico'
  ].join(',');

  const linhasComparativo: string[] = [cabecalhoComparativo];

  for (let i = 0; i < gabaritoDanilo.length; i++) {
    const d = gabaritoDanilo[i];
    const j = linhasJuiz[i];
    const gem = linhasGemini[i];
    const ant = linhasAnthropic[i];
    const juizInfo = cacheJuiz[d.id];

    const concorda = d.status === j.status ? 'SIM' : 'DIVERGENCIA';
    const divergenciasCrit: string[] = [];

    for (const c of codigosCriterios) {
      if (d.criterios[c] !== null && j.criterios[c] !== null && d.criterios[c] !== j.criterios[c]) {
        divergenciasCrit.push(`${c}(Danilo=${d.criterios[c]} vs Juiz=${j.criterios[c]})`);
      }
    }

    const parecer = juizInfo ? juizInfo.parecerArbitral.replace(/\r?\n/g, ' ') : 'Consenso das IAs';

    const linhaComp = [
      d.id,
      formatarCsvCampo(d.titulo),
      d.status,
      j.status,
      gem.status,
      ant.status,
      concorda,
      formatarCsvCampo(divergenciasCrit.length > 0 ? divergenciasCrit.join('; ') : 'Nenhuma'),
      j.criterios['I01'] ? 'TRUE' : 'FALSE',
      j.criterios['I02'] ? 'TRUE' : 'FALSE',
      j.criterios['I03'] ? 'TRUE' : 'FALSE',
      j.criterios['I04'] ? 'TRUE' : 'FALSE',
      j.criterios['I05'] ? 'TRUE' : 'FALSE',
      j.criterios['E01'] ? 'TRUE' : 'FALSE',
      j.criterios['E02'] ? 'TRUE' : 'FALSE',
      j.criterios['E03'] ? 'TRUE' : 'FALSE',
      j.criterios['E04'] ? 'TRUE' : 'FALSE',
      formatarCsvCampo(parecer)
    ];

    linhasComparativo.push(linhaComp.join(','));
  }

  const caminhoComparativoCsv = path.join(dirSaida, 'comparacao_google_sheets_lado_a_lado.csv');
  fs.writeFileSync(caminhoComparativoCsv, linhasComparativo.join('\n'), 'utf8');

  console.log('✅ Arquivos gerados com sucesso!');
  console.log('1. ', caminhoJuizCsv);
  console.log('2. ', caminhoGeminiCsv);
  console.log('3. ', caminhoAnthropicCsv);
  console.log('4. ', caminhoComparativoCsv);
}

executar();
