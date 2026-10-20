import * as path from 'path';
import * as fs from 'fs';
import * as dotenv from 'dotenv';
import { ArtigoService, GeminiService, TabelaService } from './src/index.ts';
import type { ArtigoInfo } from './src/index.ts';

dotenv.config({ quiet: true });

const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

async function main() {
  const pastaArtigos = path.join(process.cwd(), 'artigos');
  const caminhoPrompt = path.join(process.cwd(), 'PromptLerArtigo.txt');
  const caminhoTabelaMd = path.join(process.cwd(), 'tabela_revisao_sistematica.md');
  const caminhoTabelaCsv = path.join(process.cwd(), 'tabela_revisao_sistematica.csv');
  const pastaResultados = path.join(process.cwd(), 'resultados');

  // Garante que a pasta de resultados existe
  if (!fs.existsSync(pastaResultados)) {
    fs.mkdirSync(pastaResultados, { recursive: true });
  }

  console.log(`====================================================`);
  console.log(`  LEITOR DE ARTIGOS - REVISÃO SISTEMÁTICA (RSL)`);
  console.log(`====================================================`);

  // 1. Carrega o prompt base
  let promptBase: string;
  try {
    promptBase = ArtigoService.carregarPrompt(caminhoPrompt);
    console.log(`[OK] Prompt carregado com sucesso de '${path.basename(caminhoPrompt)}'.`);
  } catch (error: any) {
    console.error(`[Erro Crítico] Falha ao carregar o prompt:`, error.message);
    process.exit(1);
  }

  // 2. Inicializa o serviço do Gemini
  let gemini: GeminiService;
  try {
    gemini = new GeminiService();
    console.log(`[OK] Serviço Gemini inicializado com sucesso.`);
  } catch (error: any) {
    console.error(`[Erro Crítico] Falha ao inicializar o Gemini:`, error.message);
    process.exit(1);
  }

  // 3. Define lista de artigos a processar
  let artigosParaProcessar: ArtigoInfo[] = [];
  const argumentoArquivo = process.argv[2];

  if (argumentoArquivo === '--reprocessar-tabela' || argumentoArquivo === '--sincronizar') {
    console.log(`[Modo] Reprocessando cabeçalhos e aplicando validação lógica na tabela existente...`);
    const { total, corrigidos } = TabelaService.reprocessarTabelaExistente(caminhoTabelaMd, caminhoTabelaCsv);
    console.log(`[OK] Tabela reprocessada: ${total} linha(s) analisada(s), ${corrigidos} veredito(s) corrigido(s) com sucesso.`);
    return;
  }

  if (argumentoArquivo && !argumentoArquivo.startsWith('--')) {
    // Modo arquivo único
    const caminhoCompleto = path.isAbsolute(argumentoArquivo)
      ? argumentoArquivo
      : path.join(pastaArtigos, argumentoArquivo);

    const { id, nomeArquivo } = ArtigoService.extrairIdENome(caminhoCompleto);
    artigosParaProcessar = [{ id, nomeArquivo, caminhoCompleto }];
    console.log(`[Modo] Execução para artigo único: ID ${id} (${nomeArquivo})`);
  } else {
    // Modo lote (pasta inteira)
    artigosParaProcessar = ArtigoService.listarArtigos(pastaArtigos);
    console.log(`[Modo] Lote completo: ${artigosParaProcessar.length} arquivo(s) PDF encontrado(s) ordenados por ID.`);
  }

  const delayMs = parseInt(process.env.DELAY_ENTRE_REQUISICOES_MS || '35000', 10);

  // 4. Itera e processa os artigos
  for (let i = 0; i < artigosParaProcessar.length; i++) {
    const artigo = artigosParaProcessar[i];
    console.log(`\n----------------------------------------------------`);
    console.log(`[${i + 1}/${artigosParaProcessar.length}] Processando Artigo ID ${artigo.id}: ${artigo.nomeArquivo}`);

    // Verifica se já foi analisado anteriormente
    if (TabelaService.verificarSeJaProcessado(caminhoTabelaMd, artigo.id, artigo.nomeArquivo)) {
      console.log(`[Aviso] Artigo já registrado na tabela consolidada. Pulando...`);
      continue;
    }

    try {
      console.log(`-> Enviando PDF e prompt para o Gemini...`);
      const respostaIa = await gemini.analisarArtigo(promptBase, artigo);

      // Extrai e normaliza a linha da tabela
      const linhaFormatada = TabelaService.extrairLinhaFormatada(respostaIa, artigo);

      // Adiciona na tabela Markdown consolidada
      TabelaService.adicionarLinhaNaTabela(caminhoTabelaMd, linhaFormatada);

      // Sincroniza com a planilha CSV
      TabelaService.sincronizarComCsv(caminhoTabelaMd, caminhoTabelaCsv);

      // Salva a resposta bruta do Gemini em um arquivo individual de auditoria
      const nomeArquivoResultado = `${artigo.id}_${artigo.nomeArquivo.replace(/\.pdf$/i, '')}.md`;
      const caminhoAuditoria = path.join(pastaResultados, nomeArquivoResultado);
      fs.writeFileSync(caminhoAuditoria, `# Artigo ID ${artigo.id} - ${artigo.nomeArquivo}\n\n${respostaIa}\n`, 'utf8');

      console.log(`[Sucesso] Artigo processado e adicionado à tabela consolidada!`);
      console.log(`Linha gerada:`);
      console.log(linhaFormatada);
    } catch (error: any) {
      console.error(`[Erro] Falha ao processar artigo '${artigo.nomeArquivo}':`, error.message || error);
    }

    // Intervalo de espera para respeitar a cota da API (quando houver próximos)
    if (i < artigosParaProcessar.length - 1) {
      console.log(`Aguardando ${delayMs / 1000}s para controle de cota...`);
      await delay(delayMs);
    }
  }

  console.log(`\n====================================================`);
  console.log(`Processamento concluído!`);
  console.log(`Tabela Markdown: ${caminhoTabelaMd}`);
  console.log(`Planilha CSV:    ${caminhoTabelaCsv}`);
  console.log(`Respostas salvas em: ${pastaResultados}`);
  console.log(`====================================================\n`);
}

main().catch(err => {
  console.error("Erro inesperado na execução:", err);
});
