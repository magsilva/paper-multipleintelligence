import type {
  ExtracaoResultado,
  MetricaExtracao,
  OrigemRelacaoTim,
  ProblemaAvaliador,
} from './types.ts';

/**
 * Normaliza a classificação de distância do dado bruto para um dos 3 níveis padronizados.
 */
export function normalizarDistanciaDadoBruto(valor?: string): string | undefined {
  const limpo = String(valor || '').trim();
  if (!limpo) return undefined;
  const base = limpo
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '');

  if (base.includes('0') || base.includes('bruto') || base.includes('raw')) {
    return 'Nível 0 - Dado Bruto';
  }
  if (base.includes('1') || base.includes('derivad') || base.includes('agregad')) {
    return 'Nível 1 - Derivada/Agregada';
  }
  if (base.includes('2') || base.includes('construto') || base.includes('inferid') || base.includes('perfil')) {
    return 'Nível 2 - Construto/Perfil Inferido';
  }
  return limpo;
}

/**
 * Normaliza variações de nomenclatura das 8 Inteligências Múltiplas de Gardner
 * para uma lista fechada e padronizada (evitando duplicidades em filtros/CSVs).
 */
export function normalizarNomeInteligencia(nome: string): string {
  const limpo = String(nome || '').trim();
  if (!limpo) return '';

  const base = limpo
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[_/]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();

  if (base.includes('logic') || base.includes('matemat') || base.includes('math')) {
    return 'Lógico-Matemática';
  }
  if (base.includes('lingu') || base.includes('verbal')) {
    return 'Linguística';
  }
  if (base.includes('espac') || base.includes('spati') || base.includes('visual')) {
    return 'Espacial/Visual';
  }
  if (base.includes('music') || base.includes('ritm') || base.includes('rhythm')) {
    return 'Musical';
  }
  if (base.includes('cinest') || base.includes('kinest') || base.includes('kinet') || base.includes('corpor') || base.includes('bodil')) {
    return 'Corporal-Cinestésica';
  }
  if (base.includes('interpess') || base.includes('interpers')) {
    return 'Interpessoal';
  }
  if (base.includes('intrapess') || base.includes('intrapers')) {
    return 'Intrapessoal';
  }
  if (base.includes('natural')) {
    return 'Naturalista';
  }

  return limpo;
}

/**
 * Valida se uma extração v2 está completa (sem truncamento de campos finais).
 * Retorna lista de problemas de completude (vazia = completa).
 */
export function validarCompletudeExtracao(ext?: ExtracaoResultado | null): string[] {
  const erros: string[] = [];
  if (!ext || typeof ext !== 'object') {
    return ['Objeto de extração nulo ou inválido'];
  }
  if (!Array.isArray(ext.metricas) || ext.metricas.length === 0) {
    erros.push('Campo "metricas" ausente ou vazio');
  }
  if (!Array.isArray(ext.processo_adaptacao)) {
    erros.push('Campo "processo_adaptacao" ausente (provável truncamento)');
  }
  if (!Array.isArray(ext.melhores_adaptacoes)) {
    erros.push('Campo "melhores_adaptacoes" ausente (provável truncamento)');
  }
  if (
    !ext.sintese_artigo ||
    !String(ext.sintese_artigo.beneficios_reportados || '').trim() ||
    !String(ext.sintese_artigo.desafios_limitacoes_reportados || '').trim()
  ) {
    erros.push('Campo "sintese_artigo" ausente ou incompleto (provável truncamento)');
  }
  if (!String(ext.neurodivergencia_acessibilidade || '').trim()) {
    erros.push('Campo "neurodivergencia_acessibilidade" ausente (provável truncamento)');
  }
  if (Array.isArray(ext.avaliacao_critica_avaliador)) {
    const ultimoProb = ext.avaliacao_critica_avaliador[ext.avaliacao_critica_avaliador.length - 1];
    if (ultimoProb && (!String(ultimoProb.descricao || '').trim() || !String(ultimoProb.evidencia_localizacao || '').trim())) {
      erros.push('Último item de "avaliacao_critica_avaliador" está incompleto (provável truncamento)');
    }
  }
  return erros;
}

/**
 * Verifica se a extração está no formato v2 E completa (sem truncamento).
 */
export function isExtracaoV2Completa(ext?: ExtracaoResultado | null): boolean {
  return isExtracaoV2(ext) && validarCompletudeExtracao(ext).length === 0;
}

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
        ? Array.from(
            new Set(
              rel.inteligencias_relacionadas
                .map((i: any) => normalizarNomeInteligencia(String(i)))
                .filter(Boolean)
            )
          )
        : [];

      const questoes = Array.isArray(m?.questoes_pesquisa)
        ? m.questoes_pesquisa.map((q: any) => String(q).trim()).filter(Boolean)
        : ['Q1'];

      return {
        nome_original_artigo: String(m?.nome_original_artigo || m?.nome_pt || m?.nome || '-').trim(),
        nome_pt: String(m?.nome_pt || m?.nome || m?.nome_original_artigo || '-').trim(),
        tipo_metrica: m?.tipo_metrica ? String(m.tipo_metrica).trim() : undefined,
        distancia_dado_bruto: normalizarDistanciaDadoBruto(m?.distancia_dado_bruto),
        derivacao_dado_bruto: m?.derivacao_dado_bruto ? String(m.derivacao_dado_bruto).trim() : undefined,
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
      ints: Array.isArray(lista)
        ? Array.from(new Set(lista.map((x: any) => normalizarNomeInteligencia(String(x))).filter(Boolean)))
        : [],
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
