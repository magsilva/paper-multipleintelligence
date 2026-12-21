import * as path from 'path';
import * as fs from 'fs';
import * as dotenv from 'dotenv';
import { 
  ArtigoService, 
  LlmFactory, 
  RegrasService, 
  TabelaService,
  isExtracaoV2,
  isExtracaoV2Completa,
  normalizarMetricas,
  obterProblemasAvaliador,
  temExtracaoValida,
  validarCompletudeExtracao
} from './src/index.ts';
import type { 
  ArtigoInfo, 
  DossieArtigo,
  ILlmService 
} from './src/index.ts';

dotenv.config({ quiet: true });

const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

async function main() {
  const args = process.argv.slice(2);
  const isSincronizacao = args.includes('--sincronizar') || args.includes('-s');
  const isForcar = args.includes('--forcar') || args.includes('-f') || args.includes('--no-cache');
  const isForcarExtracao = args.includes('--forcar-extracao') || args.includes('--reextrair');
  const isAtualizarV2 = args.includes('--atualizar-v2');

  // Identificação do provedor de IA via argumento CLI ou .env
  const argProvedor = args.find(a => a.startsWith('--provedor='))?.split('=')[1]
    || (args.includes('--anthropic') ? 'anthropic' : args.includes('--gemini') ? 'gemini' : undefined);
  const provedor = (argProvedor || process.env.LLM_PROVIDER || 'gemini').trim().toLowerCase();

  const pastaArtigos = path.join(process.cwd(), 'artigos');
  const pastaPrompts = path.join(process.cwd(), 'prompts');
  const pastaResultadosRaiz = path.join(process.cwd(), 'resultados');
  const pastaResultados = path.join(pastaResultadosRaiz, provedor);
  const pastaTabelas = path.join(pastaResultados, 'tabelas');
  const pastaDossies = path.join(pastaResultados, 'dossies');
  const pastaDados = path.join(pastaResultados, 'dados');
  const pastaRelatorios = path.join(pastaResultados, 'relatorios');

  const caminhoAjustesManuais = path.join(process.cwd(), 'ajustes_manuais.json');

  // Garante que os diretórios necessários existem
  [pastaResultadosRaiz, pastaResultados, pastaTabelas, pastaDossies, pastaDados, pastaRelatorios].forEach(dir => {
    if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
  });

  console.log(`========================================================================`);
  console.log(`  LEITOR DE ARTIGOS RSL - PIPELINE EM 3 PASSADAS (IA + VALIDAÇÃO LÓGICA)`);
  console.log(`  Provedor Ativo: ${provedor.toUpperCase()} | Destino: resultados/${provedor}/`);
  console.log(`========================================================================`);

  // Carrega eventuais intervenções / ajustes manuais do pesquisador
  const ajustesManuais = RegrasService.carregarAjustesManuais(caminhoAjustesManuais);
  if (ajustesManuais.size > 0) {
    console.log(`[Info] ${ajustesManuais.size} regra(s) de ajuste manual carregada(s) de 'ajustes_manuais.json'.`);
  }

  // Se o usuário só quer sincronizar os arquivos já salvos em disco (recalcular notas e tabelas sem gastar API)
  if (isSincronizacao) {
    console.log(`[Modo Sincronização] Recalculando regras determinísticas e regerando todas as tabelas...`);
    const dossiesSalvos = TabelaService.carregarTodosDossies(pastaResultados);
    
    // Reaplica regras e ajustes manuais
    for (const d of dossiesSalvos) {
      const ajuste = ajustesManuais.get(d.id);
      d.triagem = RegrasService.avaliarTriagem(d.triagem, ajuste);
      if (d.qualidade) {
        d.qualidade = RegrasService.calcularQualidade(d.qualidade, 5.0, ajuste);
      }
      TabelaService.salvarDossieIndividual(pastaResultados, d);
    }

    TabelaService.salvarTodasTabelas(pastaResultados, dossiesSalvos);

    console.log(`[Sucesso] ${dossiesSalvos.length} artigo(s) recalculados e sincronizados com sucesso.`);
    return;
  }

  // Carrega os 3 prompts especializados
  let promptTriagem: string;
  let promptQualidade: string;
  let promptExtracao: string;

  try {
    promptTriagem = ArtigoService.carregarPrompt(path.join(pastaPrompts, 'passada1_triagem.txt'));
    promptQualidade = ArtigoService.carregarPrompt(path.join(pastaPrompts, 'passada2_qualidade.txt'));
    promptExtracao = ArtigoService.carregarPrompt(path.join(pastaPrompts, 'passada3_extracao.txt'));
    console.log(`[OK] Prompts das 3 passadas carregados com sucesso.`);
  } catch (error: any) {
    console.error(`[Erro Crítico] Falha ao carregar os prompts:`, error.message);
    process.exit(1);
  }

  // Inicializa o serviço de IA configurado (Gemini ou Anthropic)
  let llm: ILlmService;
  try {
    llm = LlmFactory.criarServico(provedor);
    console.log(`[OK] Serviço de IA inicializado: ${llm.nomeProvedor}.`);
  } catch (error: any) {
    console.error(`[Erro Crítico] Falha ao inicializar o serviço de IA:`, error.message);
    process.exit(1);
  }

  // Identifica quais artigos processar (suporta um ou vários IDs, inclusive separados por vírgula)
  let artigosParaProcessar: ArtigoInfo[] = [];
  const argCorteIdx = args.indexOf('--nota-corte');
  const argumentosAlvo = args
    .filter((a, idx) => !a.startsWith('-') && !(argCorteIdx !== -1 && idx === argCorteIdx + 1))
    .flatMap(a => a.split(',').map(s => s.trim()).filter(Boolean));

  if (argumentosAlvo.length > 0) {
    const todos = ArtigoService.listarArtigos(pastaArtigos);
    for (const alvo of argumentosAlvo) {
      let caminhoCompleto = path.isAbsolute(alvo)
        ? alvo
        : path.join(pastaArtigos, alvo);

      if (!fs.existsSync(caminhoCompleto)) {
        const encontrado = todos.find(a => a.id === alvo || a.nomeArquivo.toLowerCase().includes(alvo.toLowerCase()));
        if (encontrado) {
          caminhoCompleto = encontrado.caminhoCompleto;
        }
      }

      const { id, nomeArquivo } = ArtigoService.extrairIdENome(caminhoCompleto);
      artigosParaProcessar.push({ id, nomeArquivo, caminhoCompleto });
    }
    console.log(`[Modo] Artigo(s) selecionado(s): ${artigosParaProcessar.map(a => `ID ${a.id}`).join(', ')}`);
  } else {
    artigosParaProcessar = ArtigoService.listarArtigos(pastaArtigos);
    console.log(`[Modo] Processamento em lote: ${artigosParaProcessar.length} artigo(s) PDF encontrado(s).`);
  }

  // Nota de corte configurável (padrão: 5.0)
  const argCorte = args.indexOf('--nota-corte');
  const notaCorte = argCorte !== -1 && args[argCorte + 1] ? parseFloat(args[argCorte + 1]) : 5.0;
  console.log(`[Config] Nota de corte para qualidade: ${notaCorte}/10.0`);

  const delayMs = parseInt(process.env.DELAY_ENTRE_REQUISICOES_MS || '15000', 10);

  // Pool de dossiês em memória para consolidar tabelas
  const mapaDossies = new Map<string, DossieArtigo>();
  TabelaService.carregarTodosDossies(pastaResultados).forEach(d => mapaDossies.set(d.id, d));

  // Loop do Pipeline
  for (let i = 0; i < artigosParaProcessar.length; i++) {
    const artigo = artigosParaProcessar[i];
    console.log(`\n========================================================================`);
    console.log(`[${i + 1}/${artigosParaProcessar.length}] Artigo ID ${artigo.id}: ${artigo.nomeArquivo}`);
    console.log(`========================================================================`);

    const nomeBase = `${artigo.id}_${artigo.nomeArquivo.replace(/\.pdf$/i, '')}`;
    const caminhoJsonCache = path.join(pastaDados, `${nomeBase}.json`);
    const ajuste = ajustesManuais.get(artigo.id);

    let dossie: DossieArtigo = {
      id: artigo.id,
      nomeArquivo: artigo.nomeArquivo,
      titulo: '',
      triagem: { criterios_inclusao: {} as any, criterios_exclusao: {} as any },
      processadoEm: new Date().toISOString()
    };

    if (!isForcar && fs.existsSync(caminhoJsonCache)) {
      try {
        dossie = JSON.parse(fs.readFileSync(caminhoJsonCache, 'utf8'));
      } catch {
        // segue com dossie vazio
      }
    } else if (isForcar) {
      console.log(`[Modo Forçar] Ignorando cache local para reavaliar artigo com a IA.`);
    }

    let chamouApiNesteArtigo = false;

    try {
      // -------------------------------------------------------------
      // PASSADA 1: Triagem de Inclusão e Exclusão
      // -------------------------------------------------------------
      if (!dossie.triagem?.criterios_inclusao?.I01) {
        console.log(`-> [Passada 1] Extraindo evidências de Inclusão e Exclusão com ${llm.nomeProvedor}...`);
        chamouApiNesteArtigo = true;
        const triagemRaw = await llm.executarPassada1Triagem(artigo, promptTriagem);
        dossie.triagem = triagemRaw;
        if (triagemRaw.titulo_identificado) {
          dossie.titulo = triagemRaw.titulo_identificado;
        }
        await delay(3000);
      } else {
        console.log(`-> [Passada 1] Evidências de triagem já carregadas do cache local.`);
      }

      // Aplica validação booleana estrita no código TypeScript
      dossie.triagem = RegrasService.avaliarTriagem(dossie.triagem, ajuste);
      console.log(`   Veredito da Triagem: ${dossie.triagem.veredito === 'Aprovado' ? '✅ Aprovado' : '❌ Rejeitado'}`);
      if (dossie.triagem.motivo_rejeicao) {
        console.log(`   Motivo: ${dossie.triagem.motivo_rejeicao}`);
      }

      // Se rejeitado na triagem, encerra o artigo aqui
      if (dossie.triagem.veredito !== 'Aprovado') {
        console.log(`   [Interrupção Rápida] Artigo reprovado na triagem. Pulando Qualidade e Extração.`);
        TabelaService.salvarDossieIndividual(pastaResultados, dossie);
        mapaDossies.set(dossie.id, dossie);
        continue;
      }

      // -------------------------------------------------------------
      // PASSADA 2: Avaliação de Critérios de Qualidade (CQ1 a CQ5)
      // -------------------------------------------------------------
      if (!dossie.qualidade?.CQ1) {
        console.log(`-> [Passada 2] Avaliando Critérios de Qualidade (CQ1..CQ5) com ${llm.nomeProvedor}...`);
        chamouApiNesteArtigo = true;
        const qualidadeRaw = await llm.executarPassada2Qualidade(artigo, promptQualidade);
        dossie.qualidade = qualidadeRaw;
        await delay(3000);
      } else {
        console.log(`-> [Passada 2] Avaliações de qualidade carregadas do cache local.`);
      }

      // Aplica cálculo matemático determinístico dos pesos no código TypeScript
      dossie.qualidade = RegrasService.calcularQualidade(dossie.qualidade, notaCorte, ajuste);
      console.log(`   Score de Qualidade: ${dossie.qualidade.score_total?.toFixed(2)}/10.0 (Corte >= ${notaCorte}: ${dossie.qualidade.atingiu_corte ? 'Sim' : 'Não'})`);
      console.log(`   Notas: CQ1=${dossie.qualidade.cq1_nota} | CQ2=${dossie.qualidade.cq2_nota} | CQ3=${dossie.qualidade.cq3_nota} | CQ4=${dossie.qualidade.cq4_nota} | CQ5=${dossie.qualidade.cq5_nota}`);

      if (!dossie.qualidade.atingiu_corte) {
        console.log(`   [Aviso] Artigo não atingiu a nota de corte de qualidade (${notaCorte}). Pulando Extração Profunda.`);
        TabelaService.salvarDossieIndividual(pastaResultados, dossie);
        mapaDossies.set(dossie.id, dossie);
        continue;
      }

      // -------------------------------------------------------------
      // PASSADA 3: Extração Profunda de Dados, Métricas, TIM e Adaptações
      // -------------------------------------------------------------
      const extracaoV2Incompleta = isExtracaoV2(dossie.extracao) && !isExtracaoV2Completa(dossie.extracao);
      if (extracaoV2Incompleta) {
        console.warn(`   [Aviso Cache] Extração v2 em cache estava incompleta/truncada (${validarCompletudeExtracao(dossie.extracao).join('; ')}). Será reextraída.`);
      }

      const precisaExtrair =
        isForcarExtracao ||
        !temExtracaoValida(dossie.extracao) ||
        extracaoV2Incompleta ||
        (isAtualizarV2 && !isExtracaoV2Completa(dossie.extracao));

      if (precisaExtrair) {
        console.log(`-> [Passada 3] Extraindo Métricas Unificadas (v2), TIM Explícita e Adaptações com ${llm.nomeProvedor}...`);
        chamouApiNesteArtigo = true;
        const extracaoRaw = await llm.executarPassada3Extracao(artigo, promptExtracao);
        dossie.extracao = extracaoRaw;
        dossie.processadoEm = new Date().toISOString();
        if (extracaoRaw.titulo_artigo) {
          dossie.titulo = extracaoRaw.titulo_artigo;
        }
      } else {
        console.log(`-> [Passada 3] Dados aprofundados carregados do cache local (${isExtracaoV2(dossie.extracao) ? 'schema v2' : 'schema v1 legado'}).`);
      }

      const metricasNorm = normalizarMetricas(dossie.extracao);
      const metricasTimDireta = metricasNorm.filter(m => m.relacao_tim.origem_relacao === 'Explicita_no_Artigo').length;
      const problemasAv = obterProblemasAvaliador(dossie.extracao);

      console.log(`   Título Oficial: ${dossie.titulo}`);
      console.log(`   Métricas Identificadas: ${metricasNorm.length} (com relação TIM explícita no artigo: ${metricasTimDireta})`);
      console.log(`   Fluxos de Adaptação Mapeados: ${dossie.extracao?.processo_adaptacao?.length || 0}`);
      console.log(`   Problemas Percebidos pelo Avaliador: ${problemasAv.length > 0 ? problemasAv.length : 'Nenhum (null)'}`);

      // Salva o dossiê individual do artigo
      TabelaService.salvarDossieIndividual(pastaResultados, dossie);
      mapaDossies.set(dossie.id, dossie);
      console.log(`[OK] Dossiê individual salvo em 'resultados/dossies/${nomeBase}.md'.`);

    } catch (error: any) {
      console.error(`[Erro] Falha ao processar artigo '${artigo.nomeArquivo}':`, error.message || error);
    }

    // Intervalo de segurança para cota de API (apenas quando houve chamada real à API)
    if (chamouApiNesteArtigo && i < artigosParaProcessar.length - 1) {
      console.log(`Aguardando ${delayMs / 1000}s para controle de cota da API...`);
      await delay(delayMs);
    }
  }

  // Ao final do loop, gera e atualiza todas as tabelas consolidadas
  console.log(`\n------------------------------------------------------------------------`);
  console.log(`[Consolidação] Atualizando tabelas mestre Markdown e planilhas CSV...`);
  const listaConsolidada = Array.from(mapaDossies.values()).sort((a, b) => {
    const cmp = ArtigoService.compararIds(a.id, b.id);
    if (cmp !== 0) return cmp;
    return a.nomeArquivo.localeCompare(b.nomeArquivo);
  });

  TabelaService.salvarTodasTabelas(pastaResultados, listaConsolidada);

  console.log(`========================================================================`);
  console.log(`Pipeline concluído com sucesso para o provedor: ${provedor.toUpperCase()}`);
  console.log(`* Tabelas Consolidadas da RSL: resultados/${provedor}/tabelas/`);
  console.log(`  - tabela_revisao_sistematica.md / .csv`);
  console.log(`  - tabela_qualidade.md / .csv`);
  console.log(`  - tabela_metricas_tim.md / .csv`);
  console.log(`* Dossiês Detalhados por Artigo: resultados/${provedor}/dossies/`);
  console.log(`* Dados JSON Estruturados:      resultados/${provedor}/dados/`);
  console.log(`========================================================================\n`);
}

main().catch(err => {
  console.error("Erro fatal na execução do pipeline:", err);
});
