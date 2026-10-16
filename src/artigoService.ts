import * as fs from 'fs';
import * as path from 'path';
import type { ArtigoInfo } from './types.ts';

/**
 * Serviço responsável pela manipulação e leitura de arquivos de artigos.
 */
export class ArtigoService {
  /**
   * Extrai o ID numérico inicial e o nome do arquivo.
   * Exemplo: '1 Adapting to intelligence profile.pdf' -> { id: '1', nomeArquivo: '1 Adapting to intelligence profile.pdf' }
   */
  public static extrairIdENome(caminhoOuNome: string): { id: string; nomeArquivo: string } {
    const nomeArquivo = path.basename(caminhoOuNome);
    const match = nomeArquivo.match(/^(\d+)/);
    const id = match ? match[1] : '-';

    return {
      id,
      nomeArquivo
    };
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

    // Ordenação inteligente: tenta ordenar pelo número do ID primeiro
    return lista.sort((a, b) => {
      const numA = parseInt(a.id, 10);
      const numB = parseInt(b.id, 10);
      if (!isNaN(numA) && !isNaN(numB)) {
        return numA - numB;
      }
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
