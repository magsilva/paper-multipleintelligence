import * as fs from 'fs';
import * as path from 'path';
import * as dotenv from 'dotenv';

dotenv.config({ quiet: true });

interface ItemGabarito {
  id: string;
  titulo: string;
  criterios: Record<string, boolean | null>;
  status: 'Aceito' | 'Excluído';
}

interface ItemSistema {
  id: string;
  arquivo: string;
  titulo: string;
  veredito: 'Aprovado' | 'Rejeitado';
  scoreQualidade: string;
  criterios: Record<string, boolean | null>;
  criteriosBrutos: Record<string, string>;
  motivo?: string;
}

interface ComparacaoArtigo {
  id: string;
  titulo: string;
  statusGabarito: 'Aceito' | 'Excluído';
  statusSistema: 'Aprovado' | 'Rejeitado';
  concordaVeredito: boolean;
  divergenciasCriterios: string[];
  motivo?: string;
}

/**
 * Função utilitária para dividir linhas de CSV respeitando campos entre aspas.
 */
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

/**
 * Normaliza strings para booleano (suporta sufixos como "[Bom]", "[Ruim]", etc.).
 */
function normalizarBooleano(valor?: string): boolean | null {
  if (!valor) return null;
  const valorBase = valor.split('[')[0].trim();
  const v = valorBase.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
  if (['true', 'sim', 'yes', 's', '1', 'aceito', 'aprovado'].includes(v) || v.startsWith('sim') || v.startsWith('true') || v.startsWith('yes') || v.startsWith('aceit') || v.startsWith('aprov')) return true;
  if (['false', 'nao', 'no', 'n', '0', 'excluido', 'rejeitado'].includes(v) || v.startsWith('nao') || v.startsWith('false') || v.startsWith('no') || v.startsWith('excl') || v.startsWith('rejeit')) return false;
  return null;
}

/**
 * Carrega e faz parse do arquivo de gabarito humano.
 */
function carregarGabarito(caminhoCsv: string): Map<string, ItemGabarito> {
  const mapa = new Map<string, ItemGabarito>();
  if (!fs.existsSync(caminhoCsv)) return mapa;

  const linhas = fs.readFileSync(caminhoCsv, 'utf8')
    .split(/\r?\n/)
    .map(l => l.trim())
    .filter(l => l.length > 0);

  if (linhas.length <= 1) return mapa;

  // Cabeçalho: ID do estudo,Titulo do artigo,I01,I02,I03,I04,I05,E01,E02,E03,E04,Status
  for (let i = 1; i < linhas.length; i++) {
    const colunas = parseLinhaCsv(linhas[i], ',');
    if (colunas.length < 2) continue;

    const id = colunas[0].trim();
    if (!id || isNaN(parseInt(id, 10))) continue;

    const titulo = colunas[1] || '';
    const codigosCriterios = ['I01', 'I02', 'I03', 'I04', 'I05', 'E01', 'E02', 'E03', 'E04'];
    const criterios: Record<string, boolean | null> = {};

    for (let c = 0; c < codigosCriterios.length; c++) {
      const valor = colunas[2 + c];
      criterios[codigosCriterios[c]] = normalizarBooleano(valor);
    }

    const statusBruto = (colunas[11] || '').trim().toLowerCase();
    const status: 'Aceito' | 'Excluído' = 
      statusBruto.includes('aceit') || statusBruto.includes('aprov') ? 'Aceito' : 'Excluído';

    mapa.set(id, { id, titulo, criterios, status });
  }

  return mapa;
}

/**
 * Carrega e faz parse dos resultados gerados pelo sistema.
 */
function carregarResultadosSistema(caminhoCsv: string): Map<string, ItemSistema> {
  const mapa = new Map<string, ItemSistema>();
  if (!fs.existsSync(caminhoCsv)) return mapa;

  const linhas = fs.readFileSync(caminhoCsv, 'utf8')
    .split(/\r?\n/)
    .map(l => l.trim())
    .filter(l => l.length > 0);

  if (linhas.length <= 1) return mapa;

  for (let i = 1; i < linhas.length; i++) {
    const colunas = parseLinhaCsv(linhas[i], ';');
    if (colunas.length < 4) continue;

    const id = colunas[0].trim();
    if (!id) continue;

    const arquivo = colunas[1] || '';
    const titulo = colunas[2] || '';
    const vereditoBruto = colunas[3] || '';
    const veredito: 'Aprovado' | 'Rejeitado' = 
      vereditoBruto.toLowerCase().includes('aprov') || vereditoBruto.toLowerCase().includes('aceit') 
        ? 'Aprovado' 
        : 'Rejeitado';

    const scoreQualidade = colunas[4] || '-';

    const codigosCriterios = ['I01', 'I02', 'I03', 'I04', 'I05', 'E01', 'E02', 'E03', 'E04'];
    const criterios: Record<string, boolean | null> = {};
    const criteriosBrutos: Record<string, string> = {};

    for (let c = 0; c < codigosCriterios.length; c++) {
      const valor = colunas[5 + c] || '';
      criterios[codigosCriterios[c]] = normalizarBooleano(valor);
      criteriosBrutos[codigosCriterios[c]] = valor;
    }

    const motivo = colunas[17] || '';

    mapa.set(id, { id, arquivo, titulo, veredito, scoreQualidade, criterios, criteriosBrutos, motivo });
  }

  return mapa;
}

/**
 * Executa o algoritmo de comparação e calcula métricas estatísticas de concordância.
 */
function executarComparacao() {
  const args = process.argv.slice(2);
  const argProvedor = args.find(a => a.startsWith('--provedor='))?.split('=')[1]
    || (args.includes('--anthropic') ? 'anthropic' : args.includes('--gemini') ? 'gemini' : undefined);
  const provedor = (argProvedor || process.env.LLM_PROVIDER || 'gemini').trim().toLowerCase();

  const caminhoGabarito = path.join(process.cwd(), 'referencia', 'gabarito_danilo.csv');
  const caminhoGabaritoFallback = path.join(process.cwd(), 'gabarito_danilo.csv');
  const caminhoAlvoGabarito = fs.existsSync(caminhoGabarito) ? caminhoGabarito : caminhoGabaritoFallback;

  // Busca na pasta do provedor especificado
  const caminhoProvedorTabelas = path.join(process.cwd(), 'resultados', provedor, 'tabelas', 'tabela_revisao_sistematica.csv');
  const caminhoResultadosTabelas = path.join(process.cwd(), 'resultados', 'tabelas', 'tabela_revisao_sistematica.csv');
  const caminhoResultadosRaiz = path.join(process.cwd(), 'tabela_revisao_sistematica.csv');
  const caminhoResultadosAlt = path.join(process.cwd(), 'resultados', 'tabela_revisao_sistematica.csv');

  let caminhoAlvoResultados = caminhoProvedorTabelas;
  if (!fs.existsSync(caminhoAlvoResultados)) {
    caminhoAlvoResultados = fs.existsSync(caminhoResultadosTabelas)
      ? caminhoResultadosTabelas
      : fs.existsSync(caminhoResultadosAlt) ? caminhoResultadosAlt : caminhoResultadosRaiz;
  }

  console.log(`========================================================================`);
  console.log(`  ALGORITMO DE COMPARAÇÃO COM GABARITO (AVALIAÇÃO DE CONCORDÂNCIA)`);
  console.log(`  Provedor Analisado: ${provedor.toUpperCase()}`);
  console.log(`========================================================================`);
  console.log(`* Gabarito de Referência: ${caminhoAlvoGabarito}`);
  console.log(`* Resultados da IA:       ${caminhoAlvoResultados}\n`);

  const gabarito = carregarGabarito(caminhoAlvoGabarito);
  const sistema = carregarResultadosSistema(caminhoAlvoResultados);

  if (gabarito.size === 0) {
    console.error(`[Erro] Gabarito não encontrado ou vazio.`);
    return;
  }
  if (sistema.size === 0) {
    console.error(`[Erro] Nenhum resultado do sistema encontrado em 'tabela_revisao_sistematica.csv'.`);
    return;
  }

  const codigosCriterios = ['I01', 'I02', 'I03', 'I04', 'I05', 'E01', 'E02', 'E03', 'E04'];
  const comparacoes: ComparacaoArtigo[] = [];

  let totalEmComum = 0;
  let concordanciasVeredito = 0;
  let discordanciasVeredito = 0;

  // Matriz de Confusão para Aceito / Aprovado (Classe Positiva)
  let tp = 0; // True Positive:  Gabarito Aceito & Sistema Aprovado
  let tn = 0; // True Negative:  Gabarito Excluído & Sistema Rejeitado
  let fp = 0; // False Positive: Gabarito Excluído & Sistema Aprovado
  let fn = 0; // False Negative: Gabarito Aceito & Sistema Rejeitado

  // Itera sobre todos os IDs do gabarito ordenados numericamente
  const idsGabarito = Array.from(gabarito.keys()).sort((a, b) => {
    const na = parseInt(a, 10);
    const nb = parseInt(b, 10);
    if (!isNaN(na) && !isNaN(nb)) return na - nb;
    return a.localeCompare(b);
  });

  for (const id of idsGabarito) {
    const itemGab = gabarito.get(id)!;
    const itemSis = sistema.get(id);

    if (!itemSis) {
      continue; // Ainda não processado pelo sistema
    }

    totalEmComum++;
    const gabAceito = itemGab.status === 'Aceito';
    const sisAprovado = itemSis.veredito === 'Aprovado';
    const concordam = gabAceito === sisAprovado;

    if (concordam) {
      concordanciasVeredito++;
      if (gabAceito) tp++;
      else tn++;
    } else {
      discordanciasVeredito++;
      if (!gabAceito && sisAprovado) fp++;
      if (gabAceito && !sisAprovado) fn++;
    }

    // Compara critérios individuais
    const divergenciasCriterios: string[] = [];
    for (const crit of codigosCriterios) {
      const vGab = itemGab.criterios[crit];
      const vSis = itemSis.criterios[crit];
      const brutoSis = itemSis.criteriosBrutos?.[crit] || (vSis ? 'Sim' : 'Não');

      if (vGab !== null && vSis !== null && vGab !== vSis) {
        divergenciasCriterios.push(`${crit}: Gabarito=${vGab ? 'Sim' : 'Não'} vs IA=${brutoSis}`);
      }
    }

    comparacoes.push({
      id,
      titulo: itemSis.titulo || itemGab.titulo,
      statusGabarito: itemGab.status,
      statusSistema: itemSis.veredito,
      concordaVeredito: concordam,
      divergenciasCriterios,
      motivo: itemSis.motivo
    });
  }

  // Cálculos de métricas
  const acuracia = totalEmComum > 0 ? (concordanciasVeredito / totalEmComum) * 100 : 0;
  const precisao = (tp + fp) > 0 ? (tp / (tp + fp)) * 100 : 0;
  const revocacao = (tp + fn) > 0 ? (tp / (tp + fn)) * 100 : 0;
  const f1Score = (precisao + revocacao) > 0 ? (2 * (precisao * revocacao)) / (precisao + revocacao) : 0;

  console.log(`========================================================================`);
  console.log(`  RESUMO DA AVALIAÇÃO ESTATÍSTICA (N = ${totalEmComum} artigos comparados)`);
  console.log(`========================================================================`);
  console.log(`* Concordâncias no Veredito: ${concordanciasVeredito} / ${totalEmComum} (${acuracia.toFixed(1)}%)`);
  console.log(`* Discrepâncias no Veredito: ${discordanciasVeredito} / ${totalEmComum}`);
  console.log(`\n--- Matriz de Confusão ---`);
  console.log(`* Verdadeiros Positivos (TP - Ambos Aceito):   ${tp}`);
  console.log(`* Verdadeiros Negativos (TN - Ambos Excluído): ${tn}`);
  console.log(`* Falsos Positivos     (FP - Gabarito Excluiu, mas IA Aprovou): ${fp}`);
  console.log(`* Falsos Negativos     (FN - Gabarito Aceitou, mas IA Rejeitou): ${fn}`);
  console.log(`\n--- Métricas Científicas ---`);
  console.log(`* Acurácia Global (Accuracy): ${acuracia.toFixed(1)}%`);
  console.log(`* Precisão (Precision):       ${precisao.toFixed(1)}%`);
  console.log(`* Revocação / Recall:         ${revocacao.toFixed(1)}%`);
  console.log(`* F1-Score:                   ${f1Score.toFixed(1)}%\n`);

  // Detalhamento das Divergências no Terminal
  const artigosDivergentes = comparacoes.filter(c => !c.concordaVeredito || c.divergenciasCriterios.length > 0);
  
  if (artigosDivergentes.length > 0) {
    console.log(`========================================================================`);
    console.log(`  ARTIGOS COM DIVERGÊNCIAS DETECTADAS (${artigosDivergentes.length} artigo(s))`);
    console.log(`========================================================================`);
    for (const d of artigosDivergentes) {
      const icone = d.concordaVeredito ? '⚠️ (Critérios)' : '❌ (Veredito)';
      console.log(`\n[Artigo ID ${d.id}] ${icone}`);
      console.log(`* Título: ${d.titulo}`);
      console.log(`* Status Gabarito: ${d.statusGabarito} | Status Sistema: ${d.statusSistema}`);
      if (d.divergenciasCriterios.length > 0) {
        console.log(`* Divergências nos Critérios:`);
        d.divergenciasCriterios.forEach(div => console.log(`   - ${div}`));
      } else {
        console.log(`* (Veredito divergiu devido à combinação dos critérios)`);
      }
      if (d.motivo && d.motivo !== '-') {
        console.log(`* Motivo / Justificativa da IA: ${d.motivo}`);
      }
    }
  } else {
    console.log(`[Perfeito] Concordância de 100% em todos os artigos comparados!`);
  }

  // Gera o relatório em Markdown e CSV na pasta do provedor
  const pastaRelatorios = path.join(process.cwd(), 'resultados', provedor, 'relatorios');
  if (!fs.existsSync(pastaRelatorios)) {
    fs.mkdirSync(pastaRelatorios, { recursive: true });
  }

  const caminhoRelatorioMd = path.join(pastaRelatorios, 'relatorio_comparacao_gabarito.md');
  const caminhoRelatorioCsv = path.join(pastaRelatorios, 'relatorio_comparacao_gabarito.csv');

  let md = `# Relatório de Comparação: Gabarito Danilo vs. ${provedor.toUpperCase()}\n\n`;
  md += `* **Provedor Analisado:** ${provedor.toUpperCase()}\n`;
  md += `* **Data da Comparação:** ${new Date().toLocaleString('pt-BR')}\n`;
  md += `* **Gabarito Utilizado:** \`referencia/gabarito_danilo.csv\`\n`;
  md += `* **Arquivo Analisado:** \`${caminhoAlvoResultados}\`\n`;
  md += `* **Total de Artigos Comparados:** ${totalEmComum}\n\n`;

  md += `## 1. Resumo das Métricas de Validação\n\n`;
  md += `| Métrica | Valor Obtido |\n`;
  md += `| :--- | :---: |\n`;
  md += `| **Acurácia (Concordância Geral)** | **${acuracia.toFixed(1)}%** (${concordanciasVeredito}/${totalEmComum}) |\n`;
  md += `| **Precisão (Precision)** | **${precisao.toFixed(1)}%** |\n`;
  md += `| **Revocação (Recall / Sensibilidade)** | **${revocacao.toFixed(1)}%** |\n`;
  md += `| **F1-Score** | **${f1Score.toFixed(1)}%** |\n`;
  md += `| **Verdadeiros Positivos (TP)** | ${tp} |\n`;
  md += `| **Verdadeiros Negativos (TN)** | ${tn} |\n`;
  md += `| **Falsos Positivos (FP - IA aprovou o que foi excluído)** | ${fp} |\n`;
  md += `| **Falsos Negativos (FN - IA rejeitou o que foi aceito)** | ${fn} |\n\n`;

  md += `## 2. Detalhamento Artigo por Artigo\n\n`;
  md += `| ID | Título do Artigo | Gabarito Danilo | Sistema IA | Concorda? | Divergências nos Critérios | Observações / Motivo da IA |\n`;
  md += `| :---: | :--- | :---: | :---: | :---: | :--- | :--- |\n`;

  const linhasCsv: string[] = [
    '"ID";"Titulo";"Status_Gabarito";"Status_Sistema";"Concorda_Veredito";"Divergencias_Criterios";"Motivo_IA"'
  ];

  for (const c of comparacoes) {
    const concordaStr = c.concordaVeredito ? '✅ Sim' : '❌ Não';
    const divsStr = c.divergenciasCriterios.length > 0 ? c.divergenciasCriterios.join('; ') : 'Nenhuma';
    const tituloLimpo = c.titulo.replace(/\|/g, '/').replace(/"/g, '""');
    const motivoLimpo = (c.motivo || '-').replace(/\|/g, '/').replace(/"/g, '""');

    md += `| ${c.id} | ${tituloLimpo} | ${c.statusGabarito} | ${c.statusSistema} | ${concordaStr} | ${divsStr} | ${motivoLimpo} |\n`;

    linhasCsv.push(`"${c.id}";"${tituloLimpo}";"${c.statusGabarito}";"${c.statusSistema}";"${c.concordaVeredito ? 'SIM' : 'NAO'}";"${divsStr.replace(/"/g, '""')}";"${motivoLimpo}"`);
  }

  fs.writeFileSync(caminhoRelatorioMd, md, 'utf8');
  fs.writeFileSync(caminhoRelatorioCsv, '\uFEFF' + linhasCsv.join('\n'), 'utf8');

  console.log(`\n========================================================================`);
  console.log(`Relatório salvo com sucesso:`);
  console.log(`* Markdown: ${caminhoRelatorioMd}`);
  console.log(`* Planilha: ${caminhoRelatorioCsv}`);
  console.log(`========================================================================\n`);
}

executarComparacao();
