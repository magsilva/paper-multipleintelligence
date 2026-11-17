import * as fs from 'fs';
import * as path from 'path';
import type { ArtigoInfo } from './types.ts';

/**
 * Serviço responsável pela manipulação e leitura de arquivos de artigos.
 */
export class ArtigoService {
  /**
   * Extrai o ID inicial (numérico ou SNOW-XXXX) e o nome do arquivo.
   * Exemplo: '1 Adapting to intelligence profile.pdf' -> { id: '1', nomeArquivo: '1 Adapting to intelligence profile.pdf' }
   * Exemplo: 'SNOW-0163 The Effect of AI.pdf' -> { id: 'SNOW-0163', nomeArquivo: 'SNOW-0163 The Effect of AI.pdf' }
   */
  public static extrairIdENome(caminhoOuNome: string): { id: string; nomeArquivo: string } {
    const nomeArquivo = path.basename(caminhoOuNome);
    const match = nomeArquivo.match(/^(SNOW-\d+|\d+)/i);
    const id = match ? match[1].toUpperCase() : '-';

    return {
      id,
      nomeArquivo
    };
  }

  /**
   * Compara dois IDs de artigos ordenando números (1..117) primeiro e depois códigos SNOW-XXXX.
   */
  public static compararIds(idA: string, idB: string): number {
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
      const numA = parseInt(idA.replace(/^SNOW-/i, ''), 10);
      const numB = parseInt(idB.replace(/^SNOW-/i, ''), 10);
      if (!isNaN(numA) && !isNaN(numB)) return numA - numB;
    }

    return idA.localeCompare(idB);
  }

  /**
   * Carrega o arquivo PDF e formata para o padrão aceito pelo Gemini SDK (inlineData em base64).
   */
  public static carregarPdfComoAnexo(caminhoPdf: string) {
    if (!fs.existsSync(caminhoPdf)) {
      throw new Error(`Arquivo PDF não encontrado: ${caminhoPdf}`);
    }

    const buffer = fs.readFileSync(caminhoPdf);
    return {
      inlineData: {
        data: buffer.toString('base64'),
        mimeType: 'application/pdf'
      }
    };
  }

  /**
   * Lista todos os PDFs em uma pasta e os retorna ordenados numericamente pelo ID.
   */
  public static listarArtigos(caminhoPasta: string): ArtigoInfo[] {
    if (!fs.existsSync(caminhoPasta)) {
      throw new Error(`Diretório de artigos não encontrado: ${caminhoPasta}`);
    }

    const arquivos = fs.readdirSync(caminhoPasta);
    const pdfs = arquivos.filter(arquivo => arquivo.toLowerCase().endsWith('.pdf'));

    const lista: ArtigoInfo[] = pdfs.map(arquivo => {
      const { id, nomeArquivo } = this.extrairIdENome(arquivo);
      return {
        id,
        nomeArquivo,
        caminhoCompleto: path.join(caminhoPasta, arquivo)
      };
    });

    // Ordenação inteligente: números (1..117) primeiro, depois SNOW-XXXX
    return lista.sort((a, b) => {
      const cmp = this.compararIds(a.id, b.id);
      if (cmp !== 0) return cmp;
      return a.nomeArquivo.localeCompare(b.nomeArquivo);
    });
  }

  /**
   * Lê o arquivo de prompt em formato texto/XML.
   */
  public static carregarPrompt(caminhoPrompt: string): string {
    if (!fs.existsSync(caminhoPrompt)) {
      throw new Error(`Arquivo de prompt não encontrado: ${caminhoPrompt}`);
    }
    return fs.readFileSync(caminhoPrompt, 'utf8');
  }
}
