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
   * tolerando vírgulas extras, formatações em markdown ou truncamentos parciais.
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

    // 4. Se truncado, tenta fechar colchetes e chaves pendentes
    if (primeiro !== -1) {
      let candidate = textoBruto.substring(primeiro).trim();
      // Remove possível vírgula pendente no final
      candidate = candidate.replace(/,\s*$/, '');
      const openBraces = (candidate.match(/\{/g) || []).length;
      const closeBraces = (candidate.match(/\}/g) || []).length;
      const openBrackets = (candidate.match(/\[/g) || []).length;
      const closeBrackets = (candidate.match(/\]/g) || []).length;

      let suffix = '';
      for (let i = 0; i < (openBrackets - closeBrackets); i++) suffix += ']';
      for (let i = 0; i < (openBraces - closeBraces); i++) suffix += '}';

      try {
        return tentarParse(candidate + suffix);
      } catch {}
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

Lembre-se: Extraia o título original completo, o inventário minucioso de métricas, as tabelas cruzadas com TIM e Adaptações, e as melhores adaptações observadas.
`;
    const promptFinal = `${promptExtracao}\n\n${instrucaoContexto}`;
    const respostaTexto = await this.chamarClaudeComPdf(artigo.caminhoCompleto, promptFinal, 8192);
    return this.extrairJsonSeguro<ExtracaoResultado>(respostaTexto);
  }
}
