import * as fs from 'fs';
import * as path from 'path';
import type { ArtigoInfo } from './types.ts';

/**
 * Serviço responsável por gerenciar a tabela Markdown e CSV da RSL.
 */
export class TabelaService {
  public static readonly CABECALHO_TABELA = 
    '| ID | Arquivo | Veredito Final | I01 | I02 | I03 | I04 | I05 | E01 | E02 | E03 | E04 | Q1a (Métricas/Variáveis) | Q1b (Instrumento/Uso Real) | Q2 (Processamento/Adaptação) | Q3 (Desafios/Benefícios) | Q4 (Neurodivergência) |';
  
  public static readonly SEPARADOR_TABELA = 
    '|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|';

  /**
   * Avalia programaticamente o veredito final com base estrita nos critérios da RSL:
   * Aprovado se e somente se:
   * - TODOS os critérios inclusivos (I01..I05) forem "Sim"
   * - TODOS os critérios exclusivos (E01..E04) forem "Não"
   */
  public static calcularVeredito(celulas: string[]): string {
    const isSim = (val?: string) => {
      if (!val) return false;
      const v = val.trim().toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
      return v === 'sim' || v === 'yes' || v === 'true' || v === 's';
    };

    const isNao = (val?: string) => {
      if (!val) return false;
      const v = val.trim().toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
      return v === 'nao' || v === 'no' || v === 'false' || v === 'n';
    };

    // Índices em celulas:
    // 0: ID, 1: Arquivo, 2: Veredito, 3: I01, 4: I02, 5: I03, 6: I04, 7: I05, 8: E01, 9: E02, 10: E03, 11: E04
    const inclusivosOk = [3, 4, 5, 6, 7].every(i => isSim(celulas[i]));
    const exclusivosOk = [8, 9, 10, 11].every(i => isNao(celulas[i]));

    return inclusivosOk && exclusivosOk ? 'Aprovado' : 'Rejeitado';
  }

  /**
   * Normaliza um conjunto de células para garantir exatamente as 17 colunas esperadas:
   * 1. Detecta se E04 foi omitido (se a coluna 11 não for um valor booleano/critério)
   * 2. Detecta se Q1a e Q1b vieram mesclados em uma única célula e desmembra
   * 3. Recalcula o Veredito Final estritamente por lógica
   */
  public static normalizarColunas(celulas: string[]): string[] {
    const isSimOuNao = (val?: string) => {
      if (!val) return false;
      const v = val.trim().toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
      return ['sim', 'nao', 'yes', 'no', 'true', 'false', 'n/a', 'na'].includes(v);
    };

    const res = [...celulas];

    // Se o índice 11 não for um critério (Sim/Não/N/A), E04 foi omitido antes das perguntas
    if (res.length >= 11 && !isSimOuNao(res[11])) {
      res.splice(11, 0, 'Não');
    }

    // Se após inserir E04 ainda tiver 16 colunas porque Q1a e Q1b vieram agrupados em uma única célula
    if (res.length === 16 && res[12] && res[12].includes('// Instrumento:')) {
      const partesQ1 = res[12].split(/\s*\/\/\s*(?=Instrumento:)/i);
      if (partesQ1.length >= 2) {
        res[12] = partesQ1[0].trim();
        res.splice(13, 0, partesQ1.slice(1).join(' // ').trim());
      }
    }

    // Garante preenchimento de colunas mínimas caso a IA tenha truncado
    while (res.length < 17) {
      res.push('-');
    }

    // Recalcula o Veredito Final estritamente por lógica
    if (res.length >= 12) {
      res[2] = this.calcularVeredito(res);
    }

    return res;
  }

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

      dadosBrutos = this.normalizarColunas(dadosBrutos);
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

  /**
   * Atualiza a tabela Markdown existente e o CSV, adicionando a coluna E04 se ausente
   * e recalculando o Veredito Final com base estrita na lógica de inclusão/exclusão.
   */
  public static reprocessarTabelaExistente(caminhoTabelaMd: string, caminhoCsv: string): { total: number; corrigidos: number } {
    if (!fs.existsSync(caminhoTabelaMd)) {
      return { total: 0, corrigidos: 0 };
    }

    const conteudo = fs.readFileSync(caminhoTabelaMd, 'utf8');
    const linhas = conteudo
      .split('\n')
      .map(l => l.trim())
      .filter(l => l.startsWith('|') && l.endsWith('|'));

    if (linhas.length <= 2) {
      return { total: 0, corrigidos: 0 };
    }

    let corrigidos = 0;
    const novasLinhasDados: string[] = [];

    for (let i = 2; i < linhas.length; i++) {
      const linha = linhas[i];
      const semPipes = linha.replace(/\|/g, '').trim();
      if (/^[-:\s]+$/.test(semPipes)) continue;

      const celulas = linha
        .split('|')
        .slice(1, -1)
        .map(c => c.trim());

      if (celulas.length < 12) {
        novasLinhasDados.push(linha);
        continue;
      }

      const celulasNormalizadas = this.normalizarColunas(celulas);
      const vereditoAnterior = celulas[2];
      const vereditoCalculado = celulasNormalizadas[2];
      if (vereditoAnterior !== vereditoCalculado) {
        corrigidos++;
      }

      novasLinhasDados.push(`| ${celulasNormalizadas.join(' | ')} |`);
    }

    const novoMd = `${this.CABECALHO_TABELA}\n${this.SEPARADOR_TABELA}\n${novasLinhasDados.join('\n')}\n`;
    fs.writeFileSync(caminhoTabelaMd, novoMd, 'utf8');
    this.sincronizarComCsv(caminhoTabelaMd, caminhoCsv);

    return { total: novasLinhasDados.length, corrigidos };
  }
}
