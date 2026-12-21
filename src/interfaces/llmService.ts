import type { 
  ArtigoInfo, 
  TriagemResultado, 
  QualidadeResultado, 
  ExtracaoResultado 
} from '../types.ts';

/**
 * Contrato comum para os provedores de IA (Gemini, Anthropic Claude, etc.)
 * responsáveis pelas 3 passadas da Revisão Sistemática da Literatura.
 */
export interface ILlmService {
  readonly nomeProvedor: string;

  /**
   * Executa a Passada 1: Triagem de Critérios de Inclusão e Exclusão.
   */
  executarPassada1Triagem(
    artigo: ArtigoInfo, 
    promptTriagem: string
  ): Promise<TriagemResultado>;

  /**
   * Executa a Passada 2: Critérios de Qualidade Metodológica e Conceitual (CQ1 a CQ5).
   */
  executarPassada2Qualidade(
    artigo: ArtigoInfo, 
    promptQualidade: string
  ): Promise<QualidadeResultado>;

  /**
   * Executa a Passada 3: Extração Profunda de Dados, Métricas, TIM e Adaptações.
   */
  executarPassada3Extracao(
    artigo: ArtigoInfo, 
    promptExtracao: string
  ): Promise<ExtracaoResultado>;
}
