export interface ArtigoInfo {
  id: string;
  nomeArquivo: string;
  caminhoCompleto: string;
}

export type NivelAtendimentoCriterio = 'Ruim' | 'Médio' | 'Bom' | 'Excelente';

export interface CriterioTriagemFato {
  atende: boolean;
  evidencia: string;
  nivel?: NivelAtendimentoCriterio;
  justificativa_nivel?: string;
}

export interface TriagemResultado {
  titulo_identificado?: string;
  ano_publicacao?: number | string;
  idioma?: string;
  tipo_publicacao?: string;
  criterios_inclusao: {
    I01: CriterioTriagemFato;
    I02: CriterioTriagemFato;
    I03: CriterioTriagemFato;
    I04: CriterioTriagemFato;
    I05: CriterioTriagemFato;
    [key: string]: CriterioTriagemFato;
  };
  criterios_exclusao: {
    E01: CriterioTriagemFato;
    E02: CriterioTriagemFato;
    E03: CriterioTriagemFato;
    E04: CriterioTriagemFato;
    [key: string]: CriterioTriagemFato;
  };
  // Campos calculados pelo código determinístico:
  veredito?: 'Aprovado' | 'Rejeitado';
  motivo_rejeicao?: string;
}

export interface CriterioQualidadeFato {
  grau: number; // 0.0, 0.5 ou 1.0
  justificativa: string;
}

export interface QualidadeResultado {
  CQ1: CriterioQualidadeFato;
  CQ2: CriterioQualidadeFato;
  CQ3: CriterioQualidadeFato;
  CQ4: CriterioQualidadeFato;
  CQ5: CriterioQualidadeFato;
  // Campos calculados matematicamente pelo código TypeScript:
  cq1_nota?: number; // grau * 2.5
  cq2_nota?: number; // grau * 2.5
  cq3_nota?: number; // grau * 2.0
  cq4_nota?: number; // grau * 1.5
  cq5_nota?: number; // grau * 1.5
  score_total?: number; // soma de 0.0 a 10.0
  atingiu_corte?: boolean;
}

export interface MetricaInventario {
  nome: string;
  descricao: string;
  como_foi_utilizada: string;
}

export interface MetricaTimRelacao {
  metrica: string;
  inteligencias_relacionadas: string[];
  como_se_relaciona: string;
}

export interface AdaptacaoProcesso {
  metricas_usadas: string[];
  tecnica_computacional: string;
  mecanismo_adaptacao: string;
}

export interface MelhorAdaptacao {
  adaptacao: string;
  evidencia_ou_resultado: string;
}

export interface ExtracaoResultado {
  titulo_artigo: string;
  autores: string[];
  ano: number | string;
  inventario_metricas: MetricaInventario[];
  relacao_metricas_tim: MetricaTimRelacao[];
  processo_adaptacao: AdaptacaoProcesso[];
  melhores_adaptacoes: MelhorAdaptacao[];
  beneficios: string;
  desafios_limitacoes: string;
  neurodivergencia_acessibilidade: string;
}

export interface DossieArtigo {
  id: string;
  nomeArquivo: string;
  titulo: string;
  triagem: TriagemResultado;
  qualidade?: QualidadeResultado;
  extracao?: ExtracaoResultado;
  processadoEm: string;
}

export interface AjusteManualArtigo {
  artigo_id: string;
  overrides?: {
    veredito?: 'Aprovado' | 'Rejeitado';
    criterios_inclusao?: Record<string, boolean>;
    criterios_inclusao_nivel?: Record<string, NivelAtendimentoCriterio>;
    criterios_exclusao?: Record<string, boolean>;
    cq1_grau?: number;
    cq2_grau?: number;
    cq3_grau?: number;
    cq4_grau?: number;
    cq5_grau?: number;
    nota_manual?: string;
  };
}
