import type {
  ExtracaoResultado,
  MetricaExtracao,
  OrigemRelacaoTim,
  ProblemaAvaliador,
} from './types.ts';

/**
 * Verifica se a extração está no formato v2 (métricas unificadas + separação artigo/avaliador).
 */
export function isExtracaoV2(ext?: ExtracaoResultado | null): boolean {
  if (!ext) return false;
  return ext.versao_schema === 2 || Array.isArray(ext.metricas);
}

/**
 * Verifica se há qualquer extração válida (v2 ou v1 legada).
 */
export function temExtracaoValida(ext?: ExtracaoResultado | null): boolean {
  if (!ext) return false;
  return Array.isArray(ext.metricas) || Array.isArray(ext.inventario_metricas);
}

/**
 * Normaliza métricas de uma extração (v2 nativa ou v1 legada) para o formato unificado MetricaExtracao[].
 */
export function normalizarMetricas(ext?: ExtracaoResultado | null): MetricaExtracao[] {
  if (!ext) return [];

  if (Array.isArray(ext.metricas)) {
    return ext.metricas.map((m: any) => {
      const rel = m?.relacao_tim || {};
      const origemRaw = String(rel.origem_relacao || '').trim();
      const origem: OrigemRelacaoTim =
        origemRaw === 'Explicita_no_Artigo'
          ? 'Explicita_no_Artigo'
          : origemRaw === 'Nao_Relacionada_no_Artigo'
            ? 'Nao_Relacionada_no_Artigo'
            : Array.isArray(rel.inteligencias_relacionadas) && rel.inteligencias_relacionadas.length > 0
              ? 'Explicita_no_Artigo'
              : 'Nao_Relacionada_no_Artigo';

      const inteligencias = Array.isArray(rel.inteligencias_relacionadas)
        ? rel.inteligencias_relacionadas.map((i: any) => String(i).trim()).filter(Boolean)
        : [];

      const questoes = Array.isArray(m?.questoes_pesquisa)
        ? m.questoes_pesquisa.map((q: any) => String(q).trim()).filter(Boolean)
        : ['Q1'];

      return {
        nome_original_artigo: String(m?.nome_original_artigo || m?.nome_pt || m?.nome || '-').trim(),
        nome_pt: String(m?.nome_pt || m?.nome || m?.nome_original_artigo || '-').trim(),
        tipo_metrica: m?.tipo_metrica ? String(m.tipo_metrica).trim() : undefined,
        descricao: String(m?.descricao || '-').trim(),
        como_foi_utilizada: String(m?.como_foi_utilizada || '-').trim(),
        questoes_pesquisa: questoes.length > 0 ? questoes : ['Q1'],
        relacao_tim: {
          origem_relacao: origem,
          inteligencias_relacionadas: origem === 'Explicita_no_Artigo' ? inteligencias : [],
          como_se_relaciona: String(
            rel.como_se_relaciona ||
              (origem === 'Nao_Relacionada_no_Artigo'
                ? 'Não relacionada explicitamente à TIM pelo artigo.'
                : '-')
          ).trim(),
          evidencia_artigo:
            origem === 'Explicita_no_Artigo' && rel.evidencia_artigo
              ? String(rel.evidencia_artigo).trim()
              : null,
        },
      };
    });
  }

  // Fallback para schema v1 legado (inventario_metricas + relacao_metricas_tim)
  const inventario = Array.isArray(ext.inventario_metricas) ? ext.inventario_metricas : [];
  const relacoes = Array.isArray(ext.relacao_metricas_tim) ? ext.relacao_metricas_tim : [];

  const mapaRel = new Map<string, { ints: string[]; como: string }>();
  for (const r of relacoes) {
    const chave = String(r.metrica || '').trim().toLowerCase();
    const lista = (r as any).inteligencias_relacionadas || (r as any).inteligences_relacionadas || [];
    mapaRel.set(chave, {
      ints: Array.isArray(lista) ? lista.map((x: any) => String(x).trim()).filter(Boolean) : [],
      como: String(r.como_se_relaciona || '-').trim(),
    });
  }

  return inventario.map(m => {
    const chave = String(m.nome || '').trim().toLowerCase();
    const rel = mapaRel.get(chave);
    return {
      nome_original_artigo: String(m.nome || '-').trim(),
      nome_pt: String(m.nome || '-').trim(),
      descricao: String(m.descricao || '-').trim(),
      como_foi_utilizada: String(m.como_foi_utilizada || '-').trim(),
      questoes_pesquisa: ['Q1'],
      relacao_tim: {
        origem_relacao: 'Nao_Informado_Legado',
        inteligencias_relacionadas: rel?.ints || [],
        como_se_relaciona: rel?.como || '-',
        evidencia_artigo: null,
      },
    };
  });
}

export function obterBeneficiosArtigo(ext?: ExtracaoResultado | null): string {
  if (!ext) return '-';
  return String(ext.sintese_artigo?.beneficios_reportados || ext.beneficios || '-').trim();
}

export function obterDesafiosLimitacoesArtigo(ext?: ExtracaoResultado | null): string {
  if (!ext) return '-';
  return String(ext.sintese_artigo?.desafios_limitacoes_reportados || ext.desafios_limitacoes || '-').trim();
}

export function obterProblemasAvaliador(ext?: ExtracaoResultado | null): ProblemaAvaliador[] {
  if (!ext || !Array.isArray(ext.avaliacao_critica_avaliador)) return [];
  return ext.avaliacao_critica_avaliador
    .filter(p => p && (p.descricao || p.categoria))
    .map(p => ({
      categoria: String(p.categoria || 'Outro').trim(),
      descricao: String(p.descricao || '-').trim(),
      evidencia_localizacao: String(p.evidencia_localizacao || '-').trim(),
    }));
}

export function formatarOrigemRelacaoTim(origem?: OrigemRelacaoTim | string): string {
  switch (origem) {
    case 'Explicita_no_Artigo':
      return 'Sim (Explícita no artigo)';
    case 'Nao_Relacionada_no_Artigo':
      return 'Não';
    case 'Nao_Informado_Legado':
      return 'Legado (não classificado)';
    default:
      return 'Não';
  }
}

export function formatarCategoriaProblema(categoria?: string): string {
  switch (categoria) {
    case 'Erro_Numerico_ou_Inconsistencia':
      return 'Erro numérico / Inconsistência';
    case 'Tabela_ou_Dado_Incompleto':
      return 'Tabela ou dado incompleto';
    case 'Referencia_Errada_ou_Inconsistente':
      return 'Referência errada / inconsistente';
    case 'Lacuna_Metodologica':
      return 'Lacuna metodológica';
    case 'Afirmacao_Sem_Evidencia':
      return 'Afirmação sem evidência';
    default:
      return categoria || 'Observação';
  }
}
