import type { ILlmService } from './interfaces/llmService.ts';
import { GeminiService } from './geminiService.ts';
import { AnthropicService } from './anthropicService.ts';

/**
 * Factory responsável por instanciar o provedor de IA correto
 * com base na variável de ambiente LLM_PROVIDER.
 */
export class LlmFactory {
  public static criarServico(provedor?: string): ILlmService {
    const nomeProvedor = (provedor || process.env.LLM_PROVIDER || 'gemini').trim().toLowerCase();

    if (nomeProvedor === 'anthropic' || nomeProvedor === 'claude') {
      return new AnthropicService();
    }

    if (nomeProvedor === 'gemini' || nomeProvedor === 'google') {
      return new GeminiService();
    }

    throw new Error(
      `Provedor de LLM '${nomeProvedor}' não suportado. Utilize 'anthropic' ou 'gemini' na variável LLM_PROVIDER.`
    );
  }
}
