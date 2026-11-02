import * as fs from 'fs';
import type { 
  TriagemResultado, 
  QualidadeResultado, 
  AjusteManualArtigo 
} from './types.ts';

/**
 * Serviço responsável por aplicar regras de negócio determinísticas e cálculos matemáticos,
 * garantindo que a IA generativa nunca tome decisões lógicas ou realize somas aritméticas diretamente.
 */
export class RegrasService {
  /**
   * Extrai com segurança o valor booleano de um critério, tolerando variações de chaves (ex: atende, atenda, atendido)
   * e conversão de strings ('true', 'sim', 'yes').
   */
  public static extrairBooleanoCriterio(criterio: any): boolean {
    if (!criterio) return false;
    const valor = criterio.atende ?? criterio.atenda ?? criterio.atendido ?? criterio.meets ?? criterio.valor ?? criterio.valido;
    if (typeof valor === 'boolean') return valor;
    if (typeof valor === 'string') {
      const v = valor.trim().toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
      return v === 'true' || v === 'sim' || v === 'yes' || v === 's' || v === '1';
    }
    if (typeof valor === 'number') return valor === 1;
    return false;
  }

  /**
   * Normaliza strings para as categorias padronizadas de nível de atendimento (Ruim, Médio, Bom, Excelente).
   */
  public static normalizarNivel(nivelRaw?: string): 'Ruim' | 'Médio' | 'Bom' | 'Excelente' | undefined {
    if (!nivelRaw) return undefined;
    const n = nivelRaw.trim().toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
    if (n.includes('excelent') || n.includes('otim')) return 'Excelente';
    if (n.includes('bom') || n.includes('boa') || n.includes('alto') || n.includes('forte')) return 'Bom';
    if (n.includes('medio') || n.includes('media') || n.includes('parcial') || n.includes('moderado')) return 'Médio';
    if (n.includes('ruim') || n.includes('frac') || n.includes('baixo') || n.includes('inexistente') || n.includes('insuficiente')) return 'Ruim';
    return undefined;
  }

  /**
   * Avalia programaticamente o veredito de inclusão e exclusão de um artigo com base estrita na álgebra booleana.
   * Regra RSL:
   * Aprovado = (I01 AND I02 AND I03 AND I04 AND I05) AND (NOT E01 AND NOT E02 AND NOT E03 AND NOT E04)
   */
  public static avaliarTriagem(
    triagem: TriagemResultado,
    ajuste?: AjusteManualArtigo
  ): TriagemResultado {
    const inc = { ...triagem.criterios_inclusao };
    const exc = { ...triagem.criterios_exclusao };

    // Normaliza os objetos para garantir a chave 'atende' e 'nivel' padronizadas
    for (const [k, v] of Object.entries(inc)) {
      if (v) {
        let atende = this.extrairBooleanoCriterio(v);
        const nivel = this.normalizarNivel(v.nivel);
        if (nivel === 'Ruim') {
          atende = false;
        } else if (nivel && (nivel === 'Médio' || nivel === 'Bom' || nivel === 'Excelente') && v.atende !== false) {
          atende = true;
        }
        inc[k] = { ...v, atende, nivel };
      }
    }
    for (const [k, v] of Object.entries(exc)) {
      if (v) exc[k] = { ...v, atende: this.extrairBooleanoCriterio(v) };
    }

    // Aplica overrides manuais de nível se houver
    if (ajuste?.overrides?.criterios_inclusao_nivel) {
      for (const [k, v] of Object.entries(ajuste.overrides.criterios_inclusao_nivel)) {
        if (inc[k]) {
          inc[k].nivel = v;
          inc[k].atende = v !== 'Ruim';
        }
      }
    }

    // Aplica overrides manuais de booleano se houver
    if (ajuste?.overrides?.criterios_inclusao) {
      for (const [k, v] of Object.entries(ajuste.overrides.criterios_inclusao)) {
        if (inc[k]) inc[k].atende = v;
      }
    }
    if (ajuste?.overrides?.criterios_exclusao) {
      for (const [k, v] of Object.entries(ajuste.overrides.criterios_exclusao)) {
        if (exc[k]) exc[k].atende = v;
      }
    }

    const motivos: string[] = [];

    // Checa Inclusivos
    const inclusivosObrigatorios = ['I01', 'I02', 'I03', 'I04', 'I05'];
    for (const cod of inclusivosObrigatorios) {
      const criterio = inc[cod];
      const atende = this.extrairBooleanoCriterio(criterio);
      if (!atende) {
        const compl = criterio?.nivel ? ` (Nível: ${criterio.nivel})` : '';
        motivos.push(`Não atendeu ao critério inclusivo ${cod}${compl}`);
      }
    }

    // Checa Exclusivos
    const exclusivosProibidos = ['E01', 'E02', 'E03', 'E04'];
    for (const cod of exclusivosProibidos) {
      const criterio = exc[cod];
      const atende = this.extrairBooleanoCriterio(criterio);
      if (atende) {
        motivos.push(`Violou critério exclusivo ${cod}`);
      }
    }

    let veredito: 'Aprovado' | 'Rejeitado' = motivos.length === 0 ? 'Aprovado' : 'Rejeitado';

    // Override explícito de veredito se definido manualmente pelo pesquisador
    if (ajuste?.overrides?.veredito) {
      veredito = ajuste.overrides.veredito;
      if (ajuste.overrides.nota_manual) {
        motivos.push(`[Ajuste Manual]: ${ajuste.overrides.nota_manual}`);
      }
    }

    return {
      ...triagem,
      criterios_inclusao: inc,
      criterios_exclusao: exc,
      veredito,
      motivo_rejeicao: motivos.length > 0 ? motivos.join('; ') : undefined
    };
  }

  /**
   * Calcula o score ponderado de qualidade (CQ1 a CQ5) de forma determinística e precisa.
   * Pesos definidos:
   * CQ1: 2.5 | CQ2: 2.5 | CQ3: 2.0 | CQ4: 1.5 | CQ5: 1.5 -> Total: 10.0
   */
  public static calcularQualidade(
    qualidade: QualidadeResultado,
    notaCorte = 5.0,
    ajuste?: AjusteManualArtigo
  ): QualidadeResultado {
    // Normaliza os graus (0.0 a 1.0) tolerando variações de chaves da IA
    const extrairGrau = (obj: any) => {
      const val = obj?.grau ?? obj?.score ?? obj?.nota ?? obj?.grade ?? obj?.valor ?? 0;
      const num = Number(val);
      return isNaN(num) ? 0 : Math.max(0, Math.min(1.0, num));
    };

    let g1 = extrairGrau(qualidade.CQ1);
    let g2 = extrairGrau(qualidade.CQ2);
    let g3 = extrairGrau(qualidade.CQ3);
    let g4 = extrairGrau(qualidade.CQ4);
    let g5 = extrairGrau(qualidade.CQ5);

    // Aplica overrides manuais se fornecidos pelo pesquisador
    if (ajuste?.overrides?.cq1_grau !== undefined) g1 = ajuste.overrides.cq1_grau;
    if (ajuste?.overrides?.cq2_grau !== undefined) g2 = ajuste.overrides.cq2_grau;
    if (ajuste?.overrides?.cq3_grau !== undefined) g3 = ajuste.overrides.cq3_grau;
    if (ajuste?.overrides?.cq4_grau !== undefined) g4 = ajuste.overrides.cq4_grau;
    if (ajuste?.overrides?.cq5_grau !== undefined) g5 = ajuste.overrides.cq5_grau;

    const round2 = (num: number) => Math.round((num + Number.EPSILON) * 100) / 100;

    const cq1_nota = round2(g1 * 2.5);
    const cq2_nota = round2(g2 * 2.5);
    const cq3_nota = round2(g3 * 2.0);
    const cq4_nota = round2(g4 * 1.5);
    const cq5_nota = round2(g5 * 1.5);

    const score_total = round2(cq1_nota + cq2_nota + cq3_nota + cq4_nota + cq5_nota);
    const atingiu_corte = score_total >= notaCorte;

    return {
      CQ1: { ...qualidade.CQ1, grau: g1 },
      CQ2: { ...qualidade.CQ2, grau: g2 },
      CQ3: { ...qualidade.CQ3, grau: g3 },
      CQ4: { ...qualidade.CQ4, grau: g4 },
      CQ5: { ...qualidade.CQ5, grau: g5 },
      cq1_nota,
      cq2_nota,
      cq3_nota,
      cq4_nota,
      cq5_nota,
      score_total,
      atingiu_corte
    };
  }

  /**
   * Carrega o arquivo de ajustes manuais (se existir) para permitir intervenção e auditoria humana.
   */
  public static carregarAjustesManuais(caminhoArquivo: string): Map<string, AjusteManualArtigo> {
    const mapa = new Map<string, AjusteManualArtigo>();
    if (!fs.existsSync(caminhoArquivo)) {
      return mapa;
    }

    try {
      const conteudo = fs.readFileSync(caminhoArquivo, 'utf8');
      const lista: AjusteManualArtigo[] = JSON.parse(conteudo);
      if (Array.isArray(lista)) {
        for (const item of lista) {
          if (item.artigo_id) {
            mapa.set(String(item.artigo_id), item);
          }
        }
      }
    } catch (e: any) {
      console.warn(`[Aviso] Falha ao processar arquivo de ajustes manuais '${caminhoArquivo}':`, e.message);
    }

    return mapa;
  }
}
