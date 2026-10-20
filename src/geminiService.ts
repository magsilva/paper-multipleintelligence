import { GoogleGenerativeAI } from '@google/generative-ai';
import type { ArtigoInfo } from './types.ts';
import { ArtigoService } from './artigoService.ts';

/**
 * Serviço responsável pela comunicação com a API do Google Gemini.
 */
export class GeminiService {
  private genAI: GoogleGenerativeAI;
  private modeloNome: string;

  constructor(apiKey?: string, modeloNome?: string) {
    const key = apiKey || process.env.GEMINI_API_KEY;
    if (!key) {
      throw new Error('Chave GEMINI_API_KEY não encontrada nas variáveis de ambiente.');
    }

    this.genAI = new GoogleGenerativeAI(key);
    this.modeloNome = modeloNome || process.env.GEMINI_MODEL || 'gemini-2.5-flash';
  }

  /**
   * Constrói o prompt enriquecido com o contexto do artigo atual.
   */
  private montarPromptContextualizado(promptBase: string, artigo: ArtigoInfo): string {
    const instrucaoArtigo = `
<ContextoArtigoAtual>
    <Id>${artigo.id}</Id>
    <NomeArquivo>${artigo.nomeArquivo}</NomeArquivo>
    <InstrucaoColunas>
        IMPORTANTE: Na tabela Markdown de saída, as duas primeiras colunas DEVEM ser:
        1ª coluna: ID (preencher com "${artigo.id}")
        2ª coluna: Arquivo (preencher com "${artigo.nomeArquivo}")
        Em seguida, preencha as colunas: Veredito Final | I01 | I02 | I03 | I04 | I05 | E01 | E02 | E03 | E04 | Q1a | Q1b | Q2 | Q3 | Q4
    </InstrucaoColunas>
</ContextoArtigoAtual>
`;
    return `${promptBase}\n\n${instrucaoArtigo}`;
  }

  /**
   * Envia o artigo e o prompt para o modelo Gemini e retorna a resposta de texto.
   */
  public async analisarArtigo(promptBase: string, artigo: ArtigoInfo): Promise<string> {
    const model = this.genAI.getGenerativeModel({ model: this.modeloNome });
    const promptFinal = this.montarPromptContextualizado(promptBase, artigo);
    const pdfAnexo = ArtigoService.carregarPdfComoAnexo(artigo.caminhoCompleto);

    const resultado = await model.generateContent([promptFinal, pdfAnexo]);
    const resposta = resultado.response.text();
    return resposta;
  }
}
