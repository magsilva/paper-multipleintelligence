import * as fs from 'fs';
import * as path from 'path';
import * as dotenv from 'dotenv';

dotenv.config({ quiet: true });

interface ArtigoCsvResumo {
  id: string;
  arquivo: string;
  titulo: string;
  veredito: 'Aprovado' | 'Rejeitado';
  scoreQualidade: string;
  criteriosBrutos: Record<string, string>;
  criteriosBooleanos: Record<string, boolean | null>;
  motivo: string;
}

interface ItemGabarito {
  id: string;
  status: 'Aceito' | 'Excluído';
}

/**
 * Função utilitária para dividir linhas de CSV com aspas.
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

function normalizarBooleano(valor?: string): boolean | null {
  if (!valor) return null;
  const v = valor.trim().toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
  if (v.startsWith('sim') || v.startsWith('true') || v.startsWith('yes') || v.startsWith('aceit') || v.startsWith('aprov')) return true;
  if (v.startsWith('nao') || v.startsWith('false') || v.startsWith('no') || v.startsWith('excl') || v.startsWith('rejeit')) return false;
  return null;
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

function carregarCsvTabela(caminhoCsv: string): Map<string, ArtigoCsvResumo> {
  const mapa = new Map<string, ArtigoCsvResumo>();
  if (!fs.existsSync(caminhoCsv)) return mapa;

  const linhas = fs.readFileSync(caminhoCsv, 'utf8')
    .split(/\r?\n/)
    .map(l => l.trim())
    .filter(l => l.length > 0);

  if (linhas.length <= 1) return mapa;

  const codigos = ['I01', 'I02', 'I03', 'I04', 'I05', 'E01', 'E02', 'E03', 'E04'];

  for (let i = 1; i < linhas.length; i++) {
    const colunas = parseLinhaCsv(linhas[i], ';');
    if (colunas.length < 5) continue;

    const id = colunas[0].trim();
    if (!id || (isNaN(parseInt(id, 10)) && !/^SNOW-\d+$/i.test(id))) continue;

    const arquivo = colunas[1] || '';
    const titulo = colunas[2] || '';
    const vereditoStr = (colunas[3] || '').trim();
    const veredito: 'Aprovado' | 'Rejeitado' = vereditoStr.toLowerCase().includes('aprov') ? 'Aprovado' : 'Rejeitado';
    const scoreQualidade = colunas[4] || '-';

    const criteriosBrutos: Record<string, string> = {};
    const criteriosBooleanos: Record<string, boolean | null> = {};

    for (let c = 0; c < codigos.length; c++) {
      const cod = codigos[c];
      const val = colunas[5 + c] || '-';
      criteriosBrutos[cod] = val;
      criteriosBooleanos[cod] = normalizarBooleano(val);
    }

    const motivo = colunas[colunas.length - 1] || '';

    mapa.set(id, {
      id,
      arquivo,
      titulo,
      veredito,
      scoreQualidade,
      criteriosBrutos,
      criteriosBooleanos,
      motivo
    });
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

  for (let i = 1; i < linhas.length; i++) {
    const colunas = parseLinhaCsv(linhas[i], ',');
    if (colunas.length < 2) continue;
    const id = colunas[0].trim();
    if (!id || (isNaN(parseInt(id, 10)) && !/^SNOW-\d+$/i.test(id))) continue;
    const statusBruto = (colunas[11] || '').trim().toLowerCase();
    const status: 'Aceito' | 'Excluído' = 
      statusBruto.includes('aceit') || statusBruto.includes('aprov') ? 'Aceito' : 'Excluído';
    mapa.set(id, { id, status });
  }

  return mapa;
}

function main() {
  const args = process.argv.slice(2);
  const ia1 = (args.find(a => a.startsWith('--ia1='))?.split('=')[1] || 'gemini').trim().toLowerCase();
  const ia2 = (args.find(a => a.startsWith('--ia2='))?.split('=')[1] || 'anthropic').trim().toLowerCase();

  const caminhoCsvIa1 = path.join(process.cwd(), 'resultados', ia1, 'tabelas', 'tabela_revisao_sistematica.csv');
  const caminhoCsvIa2 = path.join(process.cwd(), 'resultados', ia2, 'tabelas', 'tabela_revisao_sistematica.csv');

  console.log(`========================================================================`);
  console.log(`  COMPARAÇÃO ENTRE IAs: ${ia1.toUpperCase()} vs. ${ia2.toUpperCase()}`);
  console.log(`========================================================================`);

  if (!fs.existsSync(caminhoCsvIa1)) {
    console.error(`[Aviso] Arquivo da IA 1 não encontrado: ${caminhoCsvIa1}`);
    console.error(`Certifique-se de executar o leitor para a IA '${ia1}' primeiro.`);
    return;
  }
  if (!fs.existsSync(caminhoCsvIa2)) {
    console.error(`[Aviso] Arquivo da IA 2 não encontrado: ${caminhoCsvIa2}`);
    console.error(`Certifique-se de executar o leitor para a IA '${ia2}' primeiro.`);
    console.log(`\n-> Para processar com Anthropic, configure o .env e execute:`);
    console.log(`   npm run analisar -- --provedor=anthropic\n`);
    return;
  }

  const dadosIa1 = carregarCsvTabela(caminhoCsvIa1);
  const dadosIa2 = carregarCsvTabela(caminhoCsvIa2);
  const gabarito = carregarGabarito(path.join(process.cwd(), 'referencia', 'gabarito_danilo.csv'));

  const idsEmComum = Array.from(dadosIa1.keys())
    .filter(id => dadosIa2.has(id))
    .sort(compararIdsArtigos);

  if (idsEmComum.length === 0) {
    console.log(`[Aviso] Nenhum artigo em comum processado entre ${ia1} e ${ia2}.`);
    return;
  }

  console.log(`* Artigos em comum analisados: ${idsEmComum.length}\n`);

  let concordanciasVeredito = 0;
  let discordanciasVeredito = 0;
  let ia1AcertouGabarito = 0;
  let ia2AcertouGabarito = 0;
  let ambasAcertaramGabarito = 0;
  let ambasErraramGabarito = 0;

  const codigos = ['I01', 'I02', 'I03', 'I04', 'I05', 'E01', 'E02', 'E03', 'E04'];
  const concordanciasPorCriterio: Record<string, number> = {};
  codigos.forEach(c => concordanciasPorCriterio[c] = 0);

  interface LinhaComparacao {
    id: string;
    titulo: string;
    vereditoIa1: string;
    vereditoIa2: string;
    concordamVeredito: boolean;
    statusGabarito?: string;
    vencedorGabarito?: string;
    i04Ia1: string;
    i04Ia2: string;
    i05Ia1: string;
    i05Ia2: string;
    divergenciasCriterios: string[];
  }

  const relatorioItens: LinhaComparacao[] = [];

  for (const id of idsEmComum) {
    const item1 = dadosIa1.get(id)!;
    const item2 = dadosIa2.get(id)!;
    const itemGab = gabarito.get(id);

    const concordaVeredito = item1.veredito === item2.veredito;
    if (concordaVeredito) concordanciasVeredito++;
    else discordanciasVeredito++;

    // Critérios
    const divergencias: string[] = [];
    for (const c of codigos) {
      const b1 = item1.criteriosBooleanos[c];
      const b2 = item2.criteriosBooleanos[c];
      if (b1 !== null && b2 !== null && b1 === b2) {
        concordanciasPorCriterio[c]++;
      } else {
        divergencias.push(`${c}: ${ia1}=${item1.criteriosBrutos[c]} vs ${ia2}=${item2.criteriosBrutos[c]}`);
      }
    }

    // Gabarito Umpire
    let vencedorGabarito = '-';
    if (itemGab) {
      const gabAceito = itemGab.status === 'Aceito';
      const acerto1 = (item1.veredito === 'Aprovado') === gabAceito;
      const acerto2 = (item2.veredito === 'Aprovado') === gabAceito;

      if (acerto1 && acerto2) ambasAcertaramGabarito++;
      else if (!acerto1 && !acerto2) ambasErraramGabarito++;
      else if (acerto1 && !acerto2) {
        ia1AcertouGabarito++;
        vencedorGabarito = ia1.toUpperCase();
      } else if (!acerto1 && acerto2) {
        ia2AcertouGabarito++;
        vencedorGabarito = ia2.toUpperCase();
      }
    }

    relatorioItens.push({
      id,
      titulo: item1.titulo,
      vereditoIa1: item1.veredito,
      vereditoIa2: item2.veredito,
      concordamVeredito: concordaVeredito,
      statusGabarito: itemGab?.status,
      vencedorGabarito,
      i04Ia1: item1.criteriosBrutos['I04'],
      i04Ia2: item2.criteriosBrutos['I04'],
      i05Ia1: item1.criteriosBrutos['I05'],
      i05Ia2: item2.criteriosBrutos['I05'],
      divergenciasCriterios: divergencias
    });
  }

  const taxaConcordanciaVeredito = (concordanciasVeredito / idsEmComum.length) * 100;

  console.log(`--- Resumo da Concordância entre ${ia1.toUpperCase()} e ${ia2.toUpperCase()} ---`);
  console.log(`* Concordância no Veredito Final: ${taxaConcordanciaVeredito.toFixed(1)}% (${concordanciasVeredito}/${idsEmComum.length})`);
  console.log(`* Discordâncias no Veredito:      ${discordanciasVeredito}/${idsEmComum.length}`);

  if (gabarito.size > 0 && discordanciasVeredito > 0) {
    console.log(`\n--- Arbitragem com Gabarito Humano nas Discordâncias ---`);
    console.log(`* Casos onde ${ia1.toUpperCase()} acertou e ${ia2.toUpperCase()} errou: ${ia1AcertouGabarito}`);
    console.log(`* Casos onde ${ia2.toUpperCase()} acertou e ${ia1.toUpperCase()} errou: ${ia2AcertouGabarito}`);
  }

  // Gera Relatório Markdown e CSV
  const pastaComparacoes = path.join(process.cwd(), 'resultados', 'comparacoes');
  if (!fs.existsSync(pastaComparacoes)) {
    fs.mkdirSync(pastaComparacoes, { recursive: true });
  }

  const arquivoMd = path.join(pastaComparacoes, `comparacao_${ia1}_vs_${ia2}.md`);
  const arquivoCsv = path.join(pastaComparacoes, `comparacao_${ia1}_vs_${ia2}.csv`);

  let md = `# Relatório Comparativo: ${ia1.toUpperCase()} vs. ${ia2.toUpperCase()}\n\n`;
  md += `* **Data da Comparação:** ${new Date().toLocaleString('pt-BR')}\n`;
  md += `* **Total de Artigos Analisados:** ${idsEmComum.length}\n`;
  md += `* **Concordância de Veredito:** **${taxaConcordanciaVeredito.toFixed(1)}%** (${concordanciasVeredito}/${idsEmComum.length})\n\n`;

  md += `## 1. Concordância por Critério Específico\n\n`;
  md += `| Critério | Concordâncias | Taxa (%) |\n`;
  md += `| :--- | :---: | :---: |\n`;
  for (const c of codigos) {
    const conc = concordanciasPorCriterio[c];
    const pct = ((conc / idsEmComum.length) * 100).toFixed(1);
    md += `| **${c}** | ${conc}/${idsEmComum.length} | ${pct}% |\n`;
  }
  md += `\n`;

  md += `## 2. Tabela Detalhada Artigo por Artigo\n\n`;
  md += `| ID | Título | Veredito ${ia1.toUpperCase()} | Veredito ${ia2.toUpperCase()} | Concordam? | I04 (${ia1}) | I04 (${ia2}) | I05 (${ia1}) | I05 (${ia2}) | Gabarito | Melhor IA |\n`;
  md += `| :---: | :--- | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: |\n`;

  const linhasCsv: string[] = [
    `"ID";"Titulo";"Veredito_${ia1}";"Veredito_${ia2}";"Concordam";"I04_${ia1}";"I04_${ia2}";"I05_${ia1}";"I05_${ia2}";"Gabarito";"Vencedor_Gabarito";"Divergencias"`
  ];

  for (const r of relatorioItens) {
    const concStr = r.concordamVeredito ? '✅ Sim' : '❌ Não';
    const titLimpo = r.titulo.replace(/\|/g, '/');
    md += `| ${r.id} | ${titLimpo} | ${r.vereditoIa1} | ${r.vereditoIa2} | ${concStr} | ${r.i04Ia1} | ${r.i04Ia2} | ${r.i05Ia1} | ${r.i05Ia2} | ${r.statusGabarito || '-'} | ${r.vencedorGabarito} |\n`;

    linhasCsv.push(
      `"${r.id}";"${titLimpo.replace(/"/g, '""')}";"${r.vereditoIa1}";"${r.vereditoIa2}";"${r.concordamVeredito ? 'SIM' : 'NAO'}";"${r.i04Ia1}";"${r.i04Ia2}";"${r.i05Ia1}";"${r.i05Ia2}";"${r.statusGabarito || '-'}";"${r.vencedorGabarito}";"${r.divergenciasCriterios.join('; ').replace(/"/g, '""')}"`
    );
  }

  fs.writeFileSync(arquivoMd, md, 'utf8');
  fs.writeFileSync(arquivoCsv, '\uFEFF' + linhasCsv.join('\n'), 'utf8');

  console.log(`\n========================================================================`);
  console.log(`Relatório comparativo salvo com sucesso:`);
  console.log(`* Markdown: ${arquivoMd}`);
  console.log(`* Planilha: ${arquivoCsv}`);
  console.log(`========================================================================\n`);
}

main();
