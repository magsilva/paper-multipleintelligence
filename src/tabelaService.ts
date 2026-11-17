import * as fs from 'fs';
import * as path from 'path';
import type { DossieArtigo } from './types.ts';

/**
 * Serviço responsável por gerar as tabelas consolidadas (Markdown e CSV)
 * e os dossiês detalhados por artigo.
 */
export class TabelaService {
  /**
   * Formata arrays ou valores únicos em string segura separada por delimitador.
   */
  private static formatarLista(valor: any, separador: string = ', '): string {
    if (!valor) return '-';
    if (Array.isArray(valor)) {
      const itens = valor.filter(v => v !== undefined && v !== null).map(v => String(v).trim());
      return itens.length > 0 ? itens.join(separador) : '-';
    }
    return String(valor).trim() || '-';
  }

  /**
   * Sanitiza strings para tabelas Markdown (remove quebras de linha e pipes).
   */
  private static limparTexto(texto?: string): string {
    if (!texto) return '-';
    return String(texto)
      .replace(/[\r\n]+/g, ' ')
      .replace(/\|/g, '/')
      .replace(/\s+/g, ' ')
      .trim();
  }

  /**
   * Converte uma tabela Markdown para formato CSV com delimitador ';' e BOM UTF-8 (compatível com Excel).
   */
  public static sincronizarComCsv(caminhoMd: string, caminhoCsv: string): void {
    if (!fs.existsSync(caminhoMd)) return;

    const conteudo = fs.readFileSync(caminhoMd, 'utf8');
    const linhas = conteudo
      .split('\n')
      .map(l => l.trim())
      .filter(l => l.startsWith('|') && l.endsWith('|'));

    const linhasCsv: string[] = [];

    for (const linha of linhas) {
      const semPipes = linha.replace(/\|/g, '').trim();
      if (/^[-:\s]+$/.test(semPipes)) continue; // Ignora linha separadora do markdown

      const celulas = linha
        .split('|')
        .slice(1, -1)
        .map(c => `"${c.trim().replace(/"/g, '""')}"`);

      linhasCsv.push(celulas.join(';'));
    }

    fs.writeFileSync(caminhoCsv, '\uFEFF' + linhasCsv.join('\n'), 'utf8');
  }

  /**
   * Gera o relatório consolidado mestre da RSL (tabela_revisao_sistematica.md).
   */
  public static atualizarTabelaMestre(caminhoMd: string, caminhoCsv: string, dossies: DossieArtigo[]): void {
    const cabecalho = 
      '| ID | Arquivo | Título do Artigo | Veredito I/E | Score Qualidade (0-10) | I01 | I02 | I03 | I04 | I05 | E01 | E02 | E03 | E04 | Principais Métricas | Processo de Adaptação | Melhores Adaptações | Motivo Rejeição / Observações |';
    const separador = 
      '|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|';

    const linhasDados: string[] = [];

    for (const d of dossies) {
      const id = d.id;
      const arquivo = this.limparTexto(d.nomeArquivo);
      const titulo = this.limparTexto(d.titulo || d.triagem.titulo_identificado || arquivo);
      const veredito = d.triagem.veredito || 'Pendente';
      
      const score = d.qualidade?.score_total !== undefined 
        ? `${d.qualidade.score_total.toFixed(2)}/10.0` 
        : '-';

      const simNao = (val?: boolean) => (val === true ? 'Sim' : val === false ? 'Não' : '-');
      const simNaoComNivel = (c?: any) => {
        if (!c) return '-';
        const sn = simNao(c.atende);
        return c.nivel ? `${sn} [${c.nivel}]` : sn;
      };
      const inc = d.triagem.criterios_inclusao;
      const exc = d.triagem.criterios_exclusao;

      const i01 = simNao(inc?.I01?.atende);
      const i02 = simNao(inc?.I02?.atende);
      const i03 = simNao(inc?.I03?.atende);
      const i04 = simNaoComNivel(inc?.I04);
      const i05 = simNaoComNivel(inc?.I05);

      const e01 = simNao(exc?.E01?.atende);
      const e02 = simNao(exc?.E02?.atende);
      const e03 = simNao(exc?.E03?.atende);
      const e04 = simNao(exc?.E04?.atende);

      // Métricas sintetizadas
      let metricasStr = '-';
      if (d.extracao?.inventario_metricas && d.extracao.inventario_metricas.length > 0) {
        metricasStr = d.extracao.inventario_metricas.map(m => m.nome).slice(0, 5).join('; ');
      }

      // Processo de Adaptação sintetizado
      let adaptacaoStr = '-';
      if (d.extracao?.processo_adaptacao && d.extracao.processo_adaptacao.length > 0) {
        const p = d.extracao.processo_adaptacao[0];
        adaptacaoStr = `Técnica: ${p.tecnica_computacional} // Mecanismo: ${p.mecanismo_adaptacao}`;
      }

      // Melhores Adaptações
      let melhoresAdaptacoesStr = '-';
      if (d.extracao?.melhores_adaptacoes && d.extracao.melhores_adaptacoes.length > 0) {
        melhoresAdaptacoesStr = d.extracao.melhores_adaptacoes.map(a => `${a.adaptacao}: ${a.evidencia_ou_resultado}`).join(' // ');
      }

      const motivoOuObs = this.limparTexto(d.triagem.motivo_rejeicao || 'Aprovado para RSL');

      const linha = `| ${id} | ${arquivo} | ${titulo} | ${veredito} | ${score} | ${i01} | ${i02} | ${i03} | ${i04} | ${i05} | ${e01} | ${e02} | ${e03} | ${e04} | ${this.limparTexto(metricasStr)} | ${this.limparTexto(adaptacaoStr)} | ${this.limparTexto(melhoresAdaptacoesStr)} | ${motivoOuObs} |`;
      linhasDados.push(linha);
    }

    const conteudoCompleto = `${cabecalho}\n${separador}\n${linhasDados.join('\n')}\n`;
    fs.writeFileSync(caminhoMd, conteudoCompleto, 'utf8');
    this.sincronizarComCsv(caminhoMd, caminhoCsv);
  }

  /**
   * Gera a tabela detalhada de Critérios de Qualidade (CQ1 a CQ5).
   */
  public static atualizarTabelaQualidade(caminhoMd: string, caminhoCsv: string, dossies: DossieArtigo[]): void {
    const cabecalho = 
      '| ID | Arquivo | Título do Artigo | CQ1 Grau | CQ1 Nota (2.5) | CQ2 Grau | CQ2 Nota (2.5) | CQ3 Grau | CQ3 Nota (2.0) | CQ4 Grau | CQ4 Nota (1.5) | CQ5 Grau | CQ5 Nota (1.5) | Score Total (10.0) | Atingiu Corte? |';
    const separador = 
      '|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|';

    const linhasDados: string[] = [];

    for (const d of dossies) {
      if (!d.qualidade) continue;

      const q = d.qualidade;
      const id = d.id;
      const arquivo = this.limparTexto(d.nomeArquivo);
      const titulo = this.limparTexto(d.titulo || arquivo);

      const linha = `| ${id} | ${arquivo} | ${titulo} | ${q.CQ1.grau} | ${q.cq1_nota?.toFixed(2)} | ${q.CQ2.grau} | ${q.cq2_nota?.toFixed(2)} | ${q.CQ3.grau} | ${q.cq3_nota?.toFixed(2)} | ${q.CQ4.grau} | ${q.cq4_nota?.toFixed(2)} | ${q.CQ5.grau} | ${q.cq5_nota?.toFixed(2)} | ${q.score_total?.toFixed(2)} | ${q.atingiu_corte ? 'Sim' : 'Não'} |`;
      linhasDados.push(linha);
    }

    const conteudoCompleto = `${cabecalho}\n${separador}\n${linhasDados.join('\n')}\n`;
    fs.writeFileSync(caminhoMd, conteudoCompleto, 'utf8');
    this.sincronizarComCsv(caminhoMd, caminhoCsv);
  }

  /**
   * Gera a tabela detalhada de Mapeamento de Métricas x Inteligências Múltiplas (Q1).
   */
  public static atualizarTabelaMetricasTim(caminhoMd: string, caminhoCsv: string, dossies: DossieArtigo[]): void {
    const cabecalho = 
      '| ID Artigo | Título Artigo | Métrica | Descrição | Uso Prático / Instrumento | Inteligências Múltiplas (TIM) | Como se Relaciona com a TIM |';
    const separador = 
      '|---|---|---|---|---|---|---|';

    const linhasDados: string[] = [];

    for (const d of dossies) {
      if (!d.extracao?.relacao_metricas_tim || d.extracao.relacao_metricas_tim.length === 0) continue;

      const id = d.id;
      const titulo = this.limparTexto(d.titulo || d.nomeArquivo);

      // Mapa auxiliar de inventário para puxar descrição e instrumento
      const mapaInventario = new Map<string, { desc: string; uso: string }>();
      if (d.extracao.inventario_metricas) {
        for (const item of d.extracao.inventario_metricas) {
          mapaInventario.set(item.nome.trim().toLowerCase(), {
            desc: item.descricao,
            uso: item.como_foi_utilizada
          });
        }
      }

      for (const rel of d.extracao.relacao_metricas_tim) {
        const inv = mapaInventario.get(rel.metrica.trim().toLowerCase());
        const desc = this.limparTexto(inv?.desc || '-');
        const uso = this.limparTexto(inv?.uso || '-');
        const listaTims = (rel as any).inteligencias_relacionadas || (rel as any).inteligences_relacionadas;
        const tims = this.limparTexto(this.formatarLista(listaTims));
        const como = this.limparTexto(rel.como_se_relaciona);

        const linha = `| ${id} | ${titulo} | ${this.limparTexto(rel.metrica)} | ${desc} | ${uso} | ${tims} | ${como} |`;
        linhasDados.push(linha);
      }
    }

    const conteudoCompleto = `${cabecalho}\n${separador}\n${linhasDados.join('\n')}\n`;
    fs.writeFileSync(caminhoMd, conteudoCompleto, 'utf8');
    this.sincronizarComCsv(caminhoMd, caminhoCsv);
  }

  /**
   * Salva todas as 3 tabelas consolidadas (Markdown e CSV) organizadas na pasta resultados/tabelas/.
   */
  public static salvarTodasTabelas(pastaResultados: string, dossies: DossieArtigo[]): void {
    const pastaTabelas = path.join(pastaResultados, 'tabelas');
    if (!fs.existsSync(pastaTabelas)) {
      fs.mkdirSync(pastaTabelas, { recursive: true });
    }

    const mdMestre = path.join(pastaTabelas, 'tabela_revisao_sistematica.md');
    const csvMestre = path.join(pastaTabelas, 'tabela_revisao_sistematica.csv');
    const mdQualidade = path.join(pastaTabelas, 'tabela_qualidade.md');
    const csvQualidade = path.join(pastaTabelas, 'tabela_qualidade.csv');
    const mdMetricas = path.join(pastaTabelas, 'tabela_metricas_tim.md');
    const csvMetricas = path.join(pastaTabelas, 'tabela_metricas_tim.csv');

    this.atualizarTabelaMestre(mdMestre, csvMestre, dossies);
    this.atualizarTabelaQualidade(mdQualidade, csvQualidade, dossies);
    this.atualizarTabelaMetricasTim(mdMetricas, csvMetricas, dossies);
  }

  /**
   * Salva o dossiê individual do artigo em Markdown na pasta resultados/dossies/
   * e os dados estruturados em resultados/dados/.
   */
  public static salvarDossieIndividual(pastaResultados: string, dossie: DossieArtigo): void {
    const pastaDossies = path.join(pastaResultados, 'dossies');
    const pastaDados = path.join(pastaResultados, 'dados');

    [pastaDossies, pastaDados].forEach(dir => {
      if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
    });

    const nomeBase = `${dossie.id}_${dossie.nomeArquivo.replace(/\.pdf$/i, '')}`;
    const caminhoMd = path.join(pastaDossies, `${nomeBase}.md`);
    const caminhoJson = path.join(pastaDados, `${nomeBase}.json`);

    // 1. Salva o JSON estruturado para persistência e reprocessamento
    fs.writeFileSync(caminhoJson, JSON.stringify(dossie, null, 2), 'utf8');

    // 2. Monta o Dossiê Markdown acadêmico
    let md = `# Dossiê RSL: Artigo ID ${dossie.id} - ${dossie.titulo || dossie.nomeArquivo}\n\n`;
    md += `* **Arquivo:** \`${dossie.nomeArquivo}\`\n`;
    md += `* **Título Oficial:** ${dossie.titulo || 'Não extraído'}\n`;
    md += `* **Autores:** ${this.limparTexto(this.formatarLista(dossie.extracao?.autores))}\n`;
    md += `* **Ano:** ${dossie.extracao?.ano || dossie.triagem.ano_publicacao || 'N/A'}\n`;
    md += `* **Data do Processamento:** ${dossie.processadoEm}\n\n`;
    md += `---` + `\n\n`;

    // Seção 1: Triagem
    md += `## 1. Passada 1: Triagem de Inclusão e Exclusão\n\n`;
    md += `* **Veredito da Triagem:** **${dossie.triagem.veredito}**\n`;
    if (dossie.triagem.motivo_rejeicao) {
      md += `* **Motivo/Observação:** ${dossie.triagem.motivo_rejeicao}\n`;
    }
    md += `\n### Critérios de Inclusão (I01 - I05)\n`;
    for (const [cod, obj] of Object.entries(dossie.triagem.criterios_inclusao)) {
      const nivelInfo = obj.nivel ? ` [Nível: **${obj.nivel}**${obj.justificativa_nivel ? ` - ${this.limparTexto(obj.justificativa_nivel)}` : ''}]` : '';
      md += `- **${cod}** (${obj.atende ? '✅ Sim' : '❌ Não'})${nivelInfo}: ${obj.evidencia}\n`;
    }
    md += `\n### Critérios de Exclusão (E01 - E04)\n`;
    for (const [cod, obj] of Object.entries(dossie.triagem.criterios_exclusao)) {
      md += `- **${cod}** (${obj.atende ? '⚠️ Sim (Violou)' : '✅ Não'}): ${obj.evidencia}\n`;
    }
    md += `\n---\n\n`;

    // Seção 2: Qualidade (se realizada)
    if (dossie.qualidade) {
      const q = dossie.qualidade;
      md += `## 2. Passada 2: Critérios de Qualidade (Score: ${q.score_total?.toFixed(2)} / 10.0)\n\n`;
      md += `| Critério | Peso | Grau (0/0.5/1.0) | Nota Obtida | Justificativa e Evidência do Artigo |\n`;
      md += `| :--- | :---: | :---: | :---: | :--- |\n`;
      md += `| **CQ 1 – Implementação efetiva da TIM** | 2,5 | ${q.CQ1.grau} | ${q.cq1_nota?.toFixed(2)} | ${this.limparTexto(q.CQ1.justificativa)} |\n`;
      md += `| **CQ 2 – Abrangência teórica** | 2,5 | ${q.CQ2.grau} | ${q.cq2_nota?.toFixed(2)} | ${this.limparTexto(q.CQ2.justificativa)} |\n`;
      md += `| **CQ 3 – Qualidade metodológica da avaliação** | 2,0 | ${q.CQ3.grau} | ${q.cq3_nota?.toFixed(2)} | ${this.limparTexto(q.CQ3.justificativa)} |\n`;
      md += `| **CQ 4 – Aplicação em contexto educacional real (AVA)** | 1,5 | ${q.CQ4.grau} | ${q.cq4_nota?.toFixed(2)} | ${this.limparTexto(q.CQ4.justificativa)} |\n`;
      md += `| **CQ 5 – Personalização ou adaptação ao aluno** | 1,5 | ${q.CQ5.grau} | ${q.cq5_nota?.toFixed(2)} | ${this.limparTexto(q.CQ5.justificativa)} |\n`;
      md += `| **TOTAL PONDERADO** | **10,0** | - | **${q.score_total?.toFixed(2)}** | **Atingiu Corte: ${q.atingiu_corte ? 'Sim' : 'Não'}** |\n\n`;
      md += `---\n\n`;
    }

    // Seção 3: Extração de Dados (se realizada)
    if (dossie.extracao) {
      const ext = dossie.extracao;
      md += `## 3. Passada 3: Extração de Dados Aprofundada\n\n`;

      // 3.1 Inventário
      md += `### 3.1 Inventário Detalhado de Métricas e Instrumentos\n\n`;
      md += `| Métrica / Variável | Descrição | Como foi Utilizada na Prática |\n`;
      md += `| :--- | :--- | :--- |\n`;
      for (const m of ext.inventario_metricas) {
        md += `| **${this.limparTexto(m.nome)}** | ${this.limparTexto(m.descricao)} | ${this.limparTexto(m.como_foi_utilizada)} |\n`;
      }
      md += `\n`;

      // 3.2 Tabela Q1: Métricas x TIM
      md += `### 3.2 Tabela Q1: Relação das Métricas com as Inteligências Múltiplas (TIM)\n\n`;
      md += `| Métrica | Inteligências Múltiplas Mapeadas | Como se Relaciona com a TIM |\n`;
      md += `| :--- | :--- | :--- |\n`;
      for (const r of ext.relacao_metricas_tim) {
        const listaTims = (r as any).inteligencias_relacionadas || (r as any).inteligences_relacionadas;
        md += `| **${this.limparTexto(r.metrica)}** | ${this.limparTexto(this.formatarLista(listaTims))} | ${this.limparTexto(r.como_se_relaciona)} |\n`;
      }
      md += `\n`;

      // 3.3 Tabela Q2: Processo de Adaptação
      md += `### 3.3 Tabela Q2: Como o Processo de Adaptação Usou as Métricas\n\n`;
      md += `| Métrica(s) de Entrada | Técnica Computacional / IA | Mecanismo de Adaptação no Ambiente |\n`;
      md += `| :--- | :--- | :--- |\n`;
      for (const a of ext.processo_adaptacao) {
        const listaMetricas = (a as any).metricas_usadas || (a as any).metrics_used;
        md += `| **${this.limparTexto(this.formatarLista(listaMetricas))}** | ${this.limparTexto(a.tecnica_computacional)} | ${this.limparTexto(a.mecanismo_adaptacao)} |\n`;
      }
      md += `\n`;

      // 3.4 Melhores Adaptações
      md += `### 3.4 Melhores Adaptações Identificadas no Contexto do Artigo\n\n`;
      for (const ma of ext.melhores_adaptacoes) {
        md += `- **${ma.adaptacao}**: ${ma.evidencia_ou_resultado}\n`;
      }
      md += `\n`;

      // 3.5 Aspectos Pedagógicos e Técnicos
      md += `### 3.5 Síntese Pedagógica e Técnica\n\n`;
      md += `* **Benefícios Reportados:** ${ext.beneficios}\n`;
      md += `* **Desafios e Limitações:** ${ext.desafios_limitacoes}\n`;
      md += `* **Neurodivergência e Acessibilidade:** ${ext.neurodivergencia_acessibilidade}\n`;
    }

    fs.writeFileSync(caminhoMd, md, 'utf8');
  }

  /**
   * Carrega todos os dossiês já salvos na pasta resultados/dados para sincronização rápida sem gastar API.
   */
  public static carregarTodosDossies(pastaResultados: string): DossieArtigo[] {
    const pastaDados = path.join(pastaResultados, 'dados');
    if (!fs.existsSync(pastaDados)) {
      return [];
    }

    const arquivos = fs.readdirSync(pastaDados).filter(f => f.endsWith('.json'));
    const lista: DossieArtigo[] = [];

    for (const arq of arquivos) {
      try {
        const conteudo = fs.readFileSync(path.join(pastaDados, arq), 'utf8');
        const d: DossieArtigo = JSON.parse(conteudo);
        lista.push(d);
      } catch {
        // ignora arquivos corrompidos
      }
    }

    return lista.sort((a, b) => {
      const isSnowA = /^SNOW-\d+$/i.test(a.id);
      const isSnowB = /^SNOW-\d+$/i.test(b.id);
      if (!isSnowA && !isSnowB) {
        const numA = parseInt(a.id, 10);
        const numB = parseInt(b.id, 10);
        if (!isNaN(numA) && !isNaN(numB)) return numA - numB;
      }
      if (isSnowA && !isSnowB) return 1;
      if (!isSnowA && isSnowB) return -1;
      if (isSnowA && isSnowB) {
        const numA = parseInt(a.id.replace(/^SNOW-/i, ''), 10);
        const numB = parseInt(b.id.replace(/^SNOW-/i, ''), 10);
        if (!isNaN(numA) && !isNaN(numB)) return numA - numB;
      }
      return a.nomeArquivo.localeCompare(b.nomeArquivo);
    });
  }
}
