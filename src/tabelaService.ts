import * as fs from 'fs';
import * as path from 'path';
import type { ArtigoInfo } from './types.ts';

/**
 * Serviço responsável por gerenciar a tabela Markdown e CSV da RSL.
 */
export class TabelaService {
  public static readonly CABECALHO_TABELA = 
    '| ID | Arquivo | Veredito Final | I01 | I02 | I03 | I04 | I05 | E01 | E02 | E03 | Q1a (Métricas/Variáveis) | Q1b (Instrumento/Uso Real) | Q2 (Processamento/Adaptação) | Q3 (Desafios/Benefícios) | Q4 (Neurodivergência) |';
  
  public static readonly SEPARADOR_TABELA = 
    '|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|';

  /**
   * Extrai e normaliza a linha de dados gerada pelo Gemini, garantindo que contenha ID e Nome do Arquivo.
   */
  public static extrairLinhaFormatada(respostaIa: string, artigo: ArtigoInfo): string {
    const linhas = respostaIa
      .split('\n')
      .map(l => l.trim())
      .filter(l => l.startsWith('|') && l.endsWith('|'));

    // Localiza a linha separadora padrão de markdown (ex: |---|---|...)
    const idxSeparador = linhas.findIndex(l => {
      const semPipes = l.replace(/\|/g, '').trim();
      return semPipes.length > 0 && /^[-:\s]+$/.test(semPipes);
    });

    let linhasDados: string[] = [];

    if (idxSeparador !== -1 && idxSeparador + 1 < linhas.length) {
      // Todas as linhas após o separador são linhas de dados
      linhasDados = linhas.slice(idxSeparador + 1);
    } else {
      // Fallback: se não achar o separador explícito, filtra apenas o cabeçalho pelas primeiras células
      linhasDados = linhas.filter(l => {
        const celulas = l.split('|').slice(1, -1).map(c => c.trim().toLowerCase());
        const primeira = celulas[0] || '';
        const segunda = celulas[1] || '';
        const isCabecalho = primeira === 'id' || primeira === 'veredito final' || segunda === 'arquivo';
        const semPipes = l.replace(/\|/g, '').trim();
        const isSeparador = /^[-:\s]+$/.test(semPipes);
        return !isCabecalho && !isSeparador;
      });
    }

    let dadosBrutos: string[] = [];

    if (linhasDados.length > 0) {
      // Pega a primeira linha de dados válida
      const linhaEscolhida = linhasDados[0];
      // Quebra pelas colunas
      const celulas = linhaEscolhida
        .split('|')
        .slice(1, -1)
        .map(c => c.trim().replace(/\r?\n/g, ' '));

      // Se a IA já tiver colocado ID e Arquivo nas primeiras colunas
      if (celulas.length >= 2 && (celulas[0] === artigo.id || celulas[1] === artigo.nomeArquivo)) {
        celulas[0] = artigo.id;
        celulas[1] = artigo.nomeArquivo;
        dadosBrutos = celulas;
      } else {
        // Se a IA gerou a partir de 'Veredito Final', prefixamos ID e Arquivo
        dadosBrutos = [artigo.id, artigo.nomeArquivo, ...celulas];
      }
    } else {
      // Fallback de contingência caso a IA não tenha formatado como tabela
      const textoLimpo = respostaIa.replace(/\r?\n/g, ' ').substring(0, 100);
      dadosBrutos = [artigo.id, artigo.nomeArquivo, 'Erro de Formato', textoLimpo];
    }

    // Sanitiza cada célula garantindo compatibilidade total com Pandas/CSV/Markdown:
    // 1. Substitui pipes internos por '/' para não quebrar a tabela Markdown
    // 2. Converte quebras HTML (<br>) em ' // '
    // 3. Remove tags HTML de listas não suportadas
    // 4. Remove caracteres de marcadores (bullets •, etc.)
    // 5. Normaliza espaços e separadores
    const celulasSanitizadas = dadosBrutos.map(c => 
      c.replace(/\|/g, '/')
       .replace(/<br\s*\/?>/gi, ' // ')
       .replace(/<\/?(ul|ol)>/gi, '')
       .replace(/<\/?li>/gi, '; ')
       .replace(/[\u2022\u2023\u25E6\u2043\u2219]/g, '')
       .replace(/\s+/g, ' ')
       .replace(/\s*;\s*;/g, '; ')
       .replace(/\/\/\s*\/\//g, '// ')
       .trim()
       .replace(/^[-•*;\s]+/, '')
    );

    return `| ${celulasSanitizadas.join(' | ')} |`;
  }

  /**
   * Verifica se o artigo já foi inserido na tabela consolidada.
   */
  public static verificarSeJaProcessado(caminhoTabela: string, id: string, nomeArquivo: string): boolean {
    if (!fs.existsSync(caminhoTabela)) {
      return false;
    }

    const conteudo = fs.readFileSync(caminhoTabela, 'utf8');
    const linhas = conteudo.split('\n');

    return linhas.some(linha => {
      if (!linha.startsWith('|')) return false;
      const partes = linha.split('|').slice(1, -1).map(p => p.trim());
      if (partes.length >= 2) {
        return partes[0] === id && partes[1] === nomeArquivo;
      }
      return false;
    });
  }

  /**
   * Adiciona a linha formatada na tabela consolidada Markdown (cria arquivo com cabeçalho se não existir).
   */
  public static adicionarLinhaNaTabela(caminhoTabela: string, linhaFormatada: string): void {
    const diretorio = path.dirname(caminhoTabela);
    if (!fs.existsSync(diretorio)) {
      fs.mkdirSync(diretorio, { recursive: true });
    }

    if (!fs.existsSync(caminhoTabela)) {
      const conteudoInicial = `${this.CABECALHO_TABELA}\n${this.SEPARADOR_TABELA}\n${linhaFormatada}\n`;
      fs.writeFileSync(caminhoTabela, conteudoInicial, 'utf8');
    } else {
      fs.appendFileSync(caminhoTabela, `${linhaFormatada}\n`, 'utf8');
    }
  }

  /**
   * Converte a tabela Markdown para formato CSV para facilitar importação em planilhas.
   */
  public static sincronizarComCsv(caminhoTabelaMd: string, caminhoCsv: string): void {
    if (!fs.existsSync(caminhoTabelaMd)) return;

    const conteudo = fs.readFileSync(caminhoTabelaMd, 'utf8');
    const linhas = conteudo
      .split('\n')
      .map(l => l.trim())
      .filter(l => l.startsWith('|') && l.endsWith('|'));

    const linhasCsv: string[] = [];

    for (const linha of linhas) {
      const semPipes = linha.replace(/\|/g, '').trim();
      if (/^[-:\s]+$/.test(semPipes)) continue; // Pula separador do markdown

      const celulas = linha
        .split('|')
        .slice(1, -1)
        .map(c => `"${c.trim().replace(/"/g, '""')}"`);

      linhasCsv.push(celulas.join(';'));
    }

    fs.writeFileSync(caminhoCsv, '\uFEFF' + linhasCsv.join('\n'), 'utf8'); // BOM UTF-8 para Excel
  }
}
