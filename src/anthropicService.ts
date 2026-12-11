import Anthropic from '@anthropic-ai/sdk';
import * as fs from 'fs';
import type { 
  ArtigoInfo, 
  TriagemResultado, 
  QualidadeResultado, 
  ExtracaoResultado 
} from './types.ts';
import type { ILlmService } from './interfaces/llmService.ts';

/**
 * Serviço especializado na comunicação com a API da Anthropic (Claude),
 * com envio nativo de arquivos PDF em base64 e saída estruturada JSON.
 */
export class AnthropicService implements ILlmService {
  public readonly nomeProvedor = 'Anthropic Claude';
  private client: Anthropic;
  private modeloNome: string;

  constructor(apiKey?: string, modeloNome?: string) {
    const key = apiKey || process.env.ANTHROPIC_API_KEY;
    if (!key) {
      throw new Error('Chave ANTHROPIC_API_KEY não encontrada nas variáveis de ambiente (.env).');
    }

    this.client = new Anthropic({ apiKey: key });
    this.modeloNome = modeloNome || process.env.ANTHROPIC_MODEL || 'claude-3-5-sonnet-20241022';
  }

  /**
   * Executa uma chamada à API com retry exponencial para tratar limites de taxa (429) ou sobrecarga (529/500).
   */
  private async executarComRetry<T>(operacao: () => Promise<T>, maxTentativas = 4, delayBaseMs = 5000): Promise<T> {
    for (let tentativa = 1; tentativa <= maxTentativas; tentativa++) {
      try {
        return await operacao();
      } catch (erro: any) {
        const msg = String(erro?.message || erro);
        const status = erro?.status;
        const isErroTemporario = 
          status === 429 || 
          status === 529 || 
          status === 500 || 
          status === 503 ||
          msg.includes('rate_limit') || 
          msg.includes('overloaded') || 
          msg.includes('529');
        
        if (isErroTemporario && tentativa < maxTentativas) {
          const esperaMs = delayBaseMs * Math.pow(2, tentativa - 1);
          console.warn(`   [Aviso Anthropic] Falha temporária (${status || ''} - ${msg.substring(0, 80)}...). Tentativa ${tentativa}/${maxTentativas}. Aguardando ${esperaMs / 1000}s para tentar novamente...`);
          await new Promise(resolve => setTimeout(resolve, esperaMs));
          continue;
        }
        throw erro;
      }
    }
    throw new Error('Falha após múltiplas tentativas com a API Anthropic.');
  }

  /**
   * Extrai com segurança o objeto JSON da resposta em texto do Claude,
   * tolerando vírgulas extras, formatações em markdown, caracteres de controle não escapados ou truncamentos parciais.
   */
  private extrairJsonSeguro<T>(textoBruto: string): T {
    const tentarParse = (str: string): T => {
      // Remove possíveis trailing commas antes de fechamento de arrays ou objetos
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

    // 4. Algoritmo avançado de reparo: sanitiza caracteres de controle dentro de strings,
    // remove quebras de linha literais, fecha strings inacabadas e fecha a pilha de chaves/colchetes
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
      } catch (errReparo: any) {
        // segue para mensagem detalhada de erro
      }
    }

    throw new Error(`Não foi possível converter a resposta do Claude em JSON válido: ${textoBruto.substring(0, 300)}...`);
  }

  /**
   * Envia prompt e PDF para o Claude via Messages API.
   */
  private async chamarClaudeComPdf(
    caminhoPdf: string, 
    instrucao: string, 
    maxTokens = 4096
  ): Promise<string> {
    if (!fs.existsSync(caminhoPdf)) {
      throw new Error(`Arquivo PDF não encontrado: ${caminhoPdf}`);
    }

    const pdfBuffer = fs.readFileSync(caminhoPdf);
    const pdfBase64 = pdfBuffer.toString('base64');

    const resposta = await this.executarComRetry(() => 
      this.client.messages.create({
        model: this.modeloNome,
        max_tokens: maxTokens,
        messages: [
          {
            role: 'user',
            content: [
              {
                type: 'document',
                source: {
                  type: 'base64',
                  media_type: 'application/pdf',
                  data: pdfBase64
                }
              },
              {
                type: 'text',
                text: `${instrucao}\n\nIMPORTANTE: Sua resposta DEVE ser estritamente o código JSON solicitado, sem introdução, sem explicações e sem tags de bloco markdown.`
              }
            ]
          }
        ]
      })
    );

    const blocoTexto = resposta.content.find(c => c.type === 'text');
    if (!blocoTexto || !('text' in blocoTexto)) {
      throw new Error('Nenhum conteúdo textual retornado pelo Claude.');
    }

    return blocoTexto.text;
  }

  /**
   * Executa a Passada 1 (Triagem de Inclusão e Exclusão).
   */
  public async executarPassada1Triagem(
    artigo: ArtigoInfo, 
    promptTriagem: string
  ): Promise<TriagemResultado> {
    const instrucaoContexto = `
[CONTEXTO DO ARQUIVO]
ID: ${artigo.id}
Nome do Arquivo: ${artigo.nomeArquivo}

Lembre-se: Extraia apenas dados factuais e citações literais do PDF. Retorne estritamente o JSON solicitado.
`;
    const promptFinal = `${promptTriagem}\n\n${instrucaoContexto}`;
    const respostaTexto = await this.chamarClaudeComPdf(artigo.caminhoCompleto, promptFinal, 4096);
    return this.extrairJsonSeguro<TriagemResultado>(respostaTexto);
  }

  /**
   * Executa a Passada 2 (Critérios de Qualidade Metodológica e Conceitual CQ1 a CQ5).
   */
  public async executarPassada2Qualidade(
    artigo: ArtigoInfo, 
    promptQualidade: string
  ): Promise<QualidadeResultado> {
    const instrucaoContexto = `
[CONTEXTO DO ARQUIVO]
ID: ${artigo.id}
Nome do Arquivo: ${artigo.nomeArquivo}

Lembre-se: Atribua apenas o grau (0.0, 0.5 ou 1.0) e a justificativa para cada CQ. Não faça contas de soma nem cálculos de notas ponderadas.
`;
    const promptFinal = `${promptQualidade}\n\n${instrucaoContexto}`;
    const respostaTexto = await this.chamarClaudeComPdf(artigo.caminhoCompleto, promptFinal, 4096);
    return this.extrairJsonSeguro<QualidadeResultado>(respostaTexto);
  }

  /**
   * Executa a Passada 3 (Extração Profunda de Dados, Métricas, TIM e Adaptações).
   */
  public async executarPassada3Extracao(
    artigo: ArtigoInfo, 
    promptExtracao: string
  ): Promise<ExtracaoResultado> {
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
    const respostaTexto = await this.chamarClaudeComPdf(artigo.caminhoCompleto, promptFinal, 16384);
    return this.extrairJsonSeguro<ExtracaoResultado>(respostaTexto);
  }
}
