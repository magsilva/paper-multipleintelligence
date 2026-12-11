import { GoogleGenerativeAI } from '@google/generative-ai';
import type { 
  ArtigoInfo, 
  TriagemResultado, 
  QualidadeResultado, 
  ExtracaoResultado 
} from './types.ts';
import type { ILlmService } from './interfaces/llmService.ts';
import { ArtigoService } from './artigoService.ts';

/**
 * Serviço especializado na comunicação com a API do Google Gemini,
 * utilizando saída estruturada JSON para cada etapa da Revisão Sistemática.
 */
export class GeminiService implements ILlmService {
  public readonly nomeProvedor = 'Google Gemini';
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
   * Executa uma chamada à API com suporte a tentativas automáticas (retry) em caso de 503 ou 429.
   */
  private async executarComRetry<T>(operacao: () => Promise<T>, maxTentativas = 4, delayBaseMs = 5000): Promise<T> {
    for (let tentativa = 1; tentativa <= maxTentativas; tentativa++) {
      try {
        return await operacao();
      } catch (erro: any) {
        const msg = String(erro?.message || erro);
        const isErroTemporario = msg.includes('503') || msg.includes('429') || msg.includes('demand') || msg.includes('unavailable') || msg.includes('overloaded');
        
        if (isErroTemporario && tentativa < maxTentativas) {
          const esperaMs = delayBaseMs * Math.pow(2, tentativa - 1);
          console.warn(`   [Aviso API] Falha temporária (${msg.substring(0, 80)}...). Tentativa ${tentativa}/${maxTentativas}. Aguardando ${esperaMs / 1000}s para tentar novamente...`);
          await new Promise(resolve => setTimeout(resolve, esperaMs));
          continue;
        }
        throw erro;
      }
    }
    throw new Error('Falha após múltiplas tentativas com a API.');
  }
  private extrairJsonSeguro<T>(textoBruto: string): T {
    const tentarParse = (str: string): T => {
      const limpo = str.replace(/,\s*([\]}])/g, '$1');
      return JSON.parse(limpo) as T;
    };

    // 1. Tenta parse direto
    try {
      return tentarParse(textoBruto.trim());
    } catch {}

    // 2. Extrai de bloco de código ```json ... ``` se presente
    const matchBloco = textoBruto.match(/```(?:json)?\s*([\s\S]*?)\s*```/);
    if (matchBloco && matchBloco[1]) {
      try {
        return tentarParse(matchBloco[1].trim());
      } catch {}
    }

    // 3. Extrai entre o primeiro { e o último }
    const primeiro = textoBruto.indexOf('{');
    const ultimo = textoBruto.lastIndexOf('}');
    if (primeiro !== -1 && ultimo > primeiro) {
      const substring = textoBruto.substring(primeiro, ultimo + 1);
      try {
        return tentarParse(substring);
      } catch {}
    }

    // 4. Algoritmo avançado de reparo
    if (primeiro !== -1) {
      try {
        let str = textoBruto.substring(primeiro).trim();
        const mdEnd = str.lastIndexOf('```');
        if (mdEnd !== -1) str = str.substring(0, mdEnd).trim();

        let inString = false;
        let isEscaped = false;
        const stack: string[] = [];
        let reparado = '';

        for (let i = 0; i < str.length; i++) {
          const char = str[i];
          if (inString) {
            if (isEscaped) {
              reparado += char;
              isEscaped = false;
            } else if (char === '\\') {
              reparado += char;
              isEscaped = true;
            } else if (char === '"') {
              reparado += char;
              inString = false;
            } else if (char === '\n') {
              reparado += '\\n';
            } else if (char === '\r') {
              reparado += '\\r';
            } else if (char === '\t') {
              reparado += '\\t';
            } else {
              reparado += char;
            }
          } else {
            if (char === '"') {
              inString = true;
              reparado += char;
            } else if (char === '{') {
              stack.push('}');
              reparado += char;
            } else if (char === '[') {
              stack.push(']');
              reparado += char;
            } else if (char === '}' || char === ']') {
              if (stack.length > 0 && stack[stack.length - 1] === char) {
                stack.pop();
              }
              reparado += char;
            } else {
              reparado += char;
            }
          }
        }

        if (inString) reparado += '"';
        reparado = reparado.replace(/,\s*([\]}])/g, '$1');
        reparado = reparado.replace(/,\s*$/, '');

        while (stack.length > 0) {
          reparado += stack.pop();
        }
        reparado = reparado.replace(/,\s*([\]}])/g, '$1');

        return tentarParse(reparado);
      } catch {}
    }

    throw new Error(`Não foi possível converter a resposta da IA em JSON válido: ${textoBruto.substring(0, 300)}...`);
  }

  /**
   * Executa a Passada 1 (Triagem de Inclusão e Exclusão).
   */
  public async executarPassada1Triagem(
    artigo: ArtigoInfo, 
    promptTriagem: string
  ): Promise<TriagemResultado> {
    const model = this.genAI.getGenerativeModel({ 
      model: this.modeloNome,
      generationConfig: {
        responseMimeType: 'application/json',
        temperature: 0.1
      }
    });

    const instrucaoContexto = `
[CONTEXTO DO ARQUIVO]
ID: ${artigo.id}
Nome do Arquivo: ${artigo.nomeArquivo}

Lembre-se: Extraia apenas dados factuais e citações literais do PDF. Retorne estritamente o JSON solicitado.
`;

    const promptFinal = `${promptTriagem}\n\n${instrucaoContexto}`;
    const pdfAnexo = ArtigoService.carregarPdfComoAnexo(artigo.caminhoCompleto);

    const resultado = await this.executarComRetry(() => model.generateContent([promptFinal, pdfAnexo]));
    const respostaTexto = resultado.response.text();
    return this.extrairJsonSeguro<TriagemResultado>(respostaTexto);
  }

  /**
   * Executa a Passada 2 (Critérios de Qualidade Metodológica e Conceitual CQ1 a CQ5).
   */
  public async executarPassada2Qualidade(
    artigo: ArtigoInfo, 
    promptQualidade: string
  ): Promise<QualidadeResultado> {
    const model = this.genAI.getGenerativeModel({ 
      model: this.modeloNome,
      generationConfig: {
        responseMimeType: 'application/json',
        temperature: 0.2
      }
    });

    const instrucaoContexto = `
[CONTEXTO DO ARQUIVO]
ID: ${artigo.id}
Nome do Arquivo: ${artigo.nomeArquivo}

Lembre-se: Atribua apenas o grau (0.0, 0.5 ou 1.0) e a justificativa para cada CQ. Não faça contas de soma nem cálculos de notas ponderadas.
`;

    const promptFinal = `${promptQualidade}\n\n${instrucaoContexto}`;
    const pdfAnexo = ArtigoService.carregarPdfComoAnexo(artigo.caminhoCompleto);

    const resultado = await this.executarComRetry(() => model.generateContent([promptFinal, pdfAnexo]));
    const respostaTexto = resultado.response.text();
    return this.extrairJsonSeguro<QualidadeResultado>(respostaTexto);
  }

  /**
   * Executa a Passada 3 (Extração Profunda de Dados, Métricas, TIM e Adaptações).
   */
  public async executarPassada3Extracao(
    artigo: ArtigoInfo, 
    promptExtracao: string
  ): Promise<ExtracaoResultado> {
    const model = this.genAI.getGenerativeModel({ 
      model: this.modeloNome,
      generationConfig: {
        responseMimeType: 'application/json',
        temperature: 0.2
      }
    });

    const instrucaoContexto = `
[CONTEXTO DO ARQUIVO]
ID: ${artigo.id}
Nome do Arquivo: ${artigo.nomeArquivo}

Lembre-se:
- Retorne versao_schema: 2 com a lista unificada "metricas" contendo "nome_original_artigo" (sem traduzir) e "nome_pt".
- NÃO infira relação com a TIM por conta própria: use "Explicita_no_Artigo" apenas com evidência direta do texto/tabela; nos demais casos use "Nao_Relacionada_no_Artigo" com lista vazia [].
- Separe rigorosamente "sintese_artigo" (reportado pelos autores) de "avaliacao_critica_avaliador" (retorne null se não houver problemas concretos e verificáveis; não force críticas).
`;

    const promptFinal = `${promptExtracao}\n\n${instrucaoContexto}`;
    const pdfAnexo = ArtigoService.carregarPdfComoAnexo(artigo.caminhoCompleto);

    const resultado = await this.executarComRetry(() => model.generateContent([promptFinal, pdfAnexo]));
    const respostaTexto = resultado.response.text();
    return this.extrairJsonSeguro<ExtracaoResultado>(respostaTexto);
  }
}
