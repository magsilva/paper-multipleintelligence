import * as fs from 'fs';
import * as path from 'path';
import * as dotenv from 'dotenv';
import { GoogleGenerativeAI } from '@google/generative-ai';

dotenv.config({ quiet: true });

// ============================================================================
// SERVIÇO DE MANIPULAÇÃO DO BIBTEX
// ============================================================================
export class BibtexService {
  
  public static normalizarDoi(doi: string): string {
    if (!doi) return '';
    return doi.replace(/https?:\/\/(dx\.)?doi\.org\//i, '').trim().toLowerCase();
  }

  public static verificarSeRevisadoPorArquivo(caminhoBibtex: string, nomeArquivo: string): boolean {
    if (!fs.existsSync(caminhoBibtex)) return false;
    const conteudo = fs.readFileSync(caminhoBibtex, 'utf8');
    return conteudo.includes(`% FILE: ${nomeArquivo}`);
  }

  public static normalizarTextoPesado(texto: string): string {
    if (!texto) return '';
    return texto
      .normalize("NFD") // Separa os acentos das letras
      .replace(/[\u0300-\u036f]/g, "") // Remove os acentos isolados
      .replace(/[^a-zA-Z0-9]/g, '') // Remove TUDO que não for letra ou número
      .toLowerCase();
  }

  public static extrairTituloDaResposta(resposta: string): string | null {
    // Busca a linha do título e captura o resto
    const regexTitulo = /\*\*T[íi]tulo:\*\*\s*(.+)/i;
    const match = resposta.match(regexTitulo);
    return match && match[1] ? match[1].trim() : null;
  }

  public static encontrarChavePorTitulo(caminhoBibtex: string, tituloBuscado: string): string | null {
    if (!fs.existsSync(caminhoBibtex) || !tituloBuscado) return null;
    
    const conteudo = fs.readFileSync(caminhoBibtex, 'utf8');
    const tituloLimpoBuscado = this.normalizarTextoPesado(tituloBuscado);
    
    const regexEntradas = /@[a-zA-Z]+\{([^,]+),([\s\S]*?)(^\})/gim;
    let match;

    while ((match = regexEntradas.exec(conteudo)) !== null) {
      const chave = match[1];
      const miolo = match[2];
      
      // Captura o campo title = { ... } lidando com possíveis quebras de linha dentro das chaves
      const matchTituloInterno = miolo.match(/title\s*=\s*[{"]([\s\S]*?)[}"]/i);
      if (matchTituloInterno && matchTituloInterno[1]) {
        const tituloDaChaveLimpo = this.normalizarTextoPesado(matchTituloInterno[1]);
        
        // Se a string super limpa do bibtex for igual ou contiver a string da IA, é match!
        if (tituloDaChaveLimpo === tituloLimpoBuscado || tituloDaChaveLimpo.includes(tituloLimpoBuscado)) {
          return chave.trim();
        }
      }
    }
    return null;
  }

  public static extrairDoiDaResposta(resposta: string): string | null {
    const regexDoi = /\*\*DOI:\*\*\s*(10\.\d{4,9}\/[-._;()/:A-Z0-9]+)/i;
    const match = resposta.match(regexDoi);
    return match && match[1] ? this.normalizarDoi(match[1]) : null;
  }

  public static extrairGrupoDaResposta(resposta: string): string {
    const regexVeredito = /\*\*VEREDITO FINAL:\*\*\s*\[?(INCLUIR|EXCLUIR)/i;
    const match = resposta.match(regexVeredito);
    
    if (match && match[1].toUpperCase().includes('INCLUIR')) {
      return 'Incluídos na Revisão';
    }
    return 'Excluídos da Revisão';
  }

  public static encontrarChavePorDoi(caminhoBibtex: string, doiBuscado: string): string | null {
    if (!fs.existsSync(caminhoBibtex) || !doiBuscado) return null;
    
    const conteudo = fs.readFileSync(caminhoBibtex, 'utf8');
    const doiLimpo = this.normalizarDoi(doiBuscado);
    
    const regexEntradas = /@[a-zA-Z]+\{([^,]+),([\s\S]*?)(^\})/gim;
    let match;

    while ((match = regexEntradas.exec(conteudo)) !== null) {
      const chave = match[1];
      const miolo = match[2];
      
      const matchDoiInterno = miolo.match(/doi\s*=\s*[{"]([^}"]+)[}"]/i);
      if (matchDoiInterno && matchDoiInterno[1]) {
        const doiDaChave = this.normalizarDoi(matchDoiInterno[1]);
        if (doiDaChave === doiLimpo) {
          return chave.trim();
        }
      }
    }
    return null;
  }

  // ATUALIZADO: Agora recebe o parâmetro 'grupo' para injetar
  public static salvarComentarioEGrupo(caminhoBibtex: string, chaveBibtex: string, comentarioIA: string, nomeArquivo: string, grupo: string): void {
    const conteudo = fs.readFileSync(caminhoBibtex, 'utf8');

    // CORREÇÃO 3: Escapa caracteres especiais da chave que vieram sujos do Scopus (ex: pontos, espaços)
    const chaveEscapada = chaveBibtex.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const regexBlock = new RegExp(`(@[a-zA-Z]+\\{${chaveEscapada},)([\\s\\S]*?)(^\\})`, 'im');
    const match = conteudo.match(regexBlock);

    if (!match) return;

    const cabecalho = match[1]; // @Article{Chave,
    let blocoInterno = match[2];
    const fechamento = match[3]; // }

    // CORREÇÃO 2: Limpa chaves {} acidentais geradas pela IA trocando-as por colchetes []
    const comentarioSeguro = comentarioIA.replace(/\{/g, '[').replace(/\}/g, ']');

    const formatacaoComment = `comment = {${comentarioSeguro.trim()}}`;
    const formatacaoGroup = `groups = {${grupo}}`;

    // Substitui ou cria o campo comment
    if (/comment\s*=\s*\{/i.test(blocoInterno)) {
      blocoInterno = blocoInterno.replace(/comment\s*=\s*\{[\s\S]*?\}(?=\s*[,}])/i, formatacaoComment);
    } else {
      blocoInterno = blocoInterno.trimEnd();
      if (!blocoInterno.endsWith(',')) blocoInterno += ',';
      blocoInterno += `\n  ${formatacaoComment},`;
    }

    // Substitui ou cria o campo groups
    if (/groups\s*=\s*\{/i.test(blocoInterno)) {
      blocoInterno = blocoInterno.replace(/groups\s*=\s*\{[\s\S]*?\}(?=\s*[,}])/i, formatacaoGroup);
    } else {
      blocoInterno = blocoInterno.trimEnd();
      if (!blocoInterno.endsWith(',')) blocoInterno += ',';
      blocoInterno += `\n  ${formatacaoGroup},`;
    }

    // CORREÇÃO 1: Adiciona o Recibo (% FILE) DO LADO DE FORA da entrada BibTeX, e não mais no miolo
    let tagArquivo = '';
    if (!conteudo.includes(`% FILE: ${nomeArquivo}`)) {
      tagArquivo = `% FILE: ${nomeArquivo}\n`;
    }

    // Remonta: Tag(Fora) + Cabeçalho + Bloco(Campos) + Fechamento
    const novoConteudo = conteudo.replace(regexBlock, `${tagArquivo}${cabecalho}${blocoInterno}\n${fechamento}`);
    fs.writeFileSync(caminhoBibtex, novoConteudo, 'utf8');
    console.log(`[Sucesso] Análise PICO salva! Arquivo enviado para o grupo: '${grupo}'.`);
  }

  public static limparChavesEPdfs(diretorioArtigos: string, caminhoBibtex: string): void {
    if (!fs.existsSync(caminhoBibtex)) return;
    
    let conteudo = fs.readFileSync(caminhoBibtex, 'utf8');
    let alteracoes = 0;
  
    // Busca todas as linhas de abertura de chave, ex: @Article{la Cruz 2026,
    const regexAbertura = /(@[a-zA-Z]+\{)([^,]+)(,)/g;
  
    const novoConteudo = conteudo.replace(regexAbertura, (match, tagAbertura, chaveSuja, virgula) => {
      // Verifica se a chave tem espaços ou caracteres que não sejam letras e números
      if (/[^a-zA-Z0-9]/.test(chaveSuja)) {
        
        // Remove TUDO que não for letra ou número (Tira espaços, pontos, hífens)
        const chaveLimpa = chaveSuja.replace(/[^a-zA-Z0-9]/g, '');
        
        // Tenta encontrar o PDF com o nome sujo para renomear
        const pdfAntigo = path.join(diretorioArtigos, `${chaveSuja}.pdf`);
        const pdfNovo = path.join(diretorioArtigos, `${chaveLimpa}.pdf`);
  
        if (fs.existsSync(pdfAntigo)) {
          fs.renameSync(pdfAntigo, pdfNovo);
          console.log(`[Faxina Automática] Renomeado: '${chaveSuja}.pdf' -> '${chaveLimpa}.pdf'`);
        }
  
        alteracoes++;
        return `${tagAbertura}${chaveLimpa}${virgula}`;
      }
      return match; // Se a chave já for limpa, não faz nada
    });
  
    // Se encontrou sujeira, salva o arquivo .bib corrigido
    if (alteracoes > 0) {
      fs.writeFileSync(caminhoBibtex, novoConteudo, 'utf8');
      console.log(`[Faxina Automática] ${alteracoes} chaves corrompidas foram consertadas no referencias.bib!\n`);
    }
  }
}


// ============================================================================
// ORQUESTRADOR DE LOTE
// ============================================================================

const delay = (ms: number) => new Promise(res => setTimeout(res, ms));

async function processarPastaArtigos() {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    console.error("Erro: A variável GEMINI_API_KEY não foi encontrada no .env.");
    return;
  }

  const diretorioArtigos = path.join(process.cwd(), 'artigos');
  const bibtexPath = path.join(diretorioArtigos, 'referencias.bib');
  const promptPath = path.join(process.cwd(), 'PromptLerArtigo.txt');

  if (!fs.existsSync(bibtexPath)) {
    console.error(`[Erro Crítico] O arquivo referencias.bib não foi encontrado na pasta 'artigos'.`);
    return;
  }

  // === ADICIONE ESTA LINHA AQUI ===
  console.log("Iniciando faxina de chaves corrompidas do Scopus...");
  BibtexService.limparChavesEPdfs(diretorioArtigos, bibtexPath);
  // ================================

  // Lê a pasta e filtra ESTRITAMENTE por arquivos .pdf (agora com nomes limpos!)
  const arquivosNaPasta = fs.readdirSync(diretorioArtigos);

  const pdfs = arquivosNaPasta.filter(arquivo => arquivo.toLowerCase().endsWith('.pdf'));

  console.log(`\n====================================================`);
  console.log(`Iniciando triagem. ${pdfs.length} arquivo(s) PDF encontrado(s).`);
  console.log(`====================================================\n`);

  const genAI = new GoogleGenerativeAI(apiKey);
  const model = genAI.getGenerativeModel({ model: "gemini-3.1-flash-lite" }); 
  const promptTexto = fs.readFileSync(promptPath, 'utf8');

  for (let i = 0; i < pdfs.length; i++) {
    const nomeDoPdf = pdfs[i];
    console.log(`\n[${i + 1}/${pdfs.length}] Processando arquivo: ${nomeDoPdf}`);

    if (BibtexService.verificarSeRevisadoPorArquivo(bibtexPath, nomeDoPdf)) {
      console.log(`[Aviso] PDF já analisado anteriormente (Recibo encontrado). Pulando...`);
      continue;
    }

    try {
      const artigoPath = path.join(diretorioArtigos, nomeDoPdf);
      const pdfBuffer = fs.readFileSync(artigoPath);
      
      const artigoAnexo = {
        inlineData: {
          data: pdfBuffer.toString('base64'),
          mimeType: "application/pdf"
        }
      };

      console.log(`Enviando para a IA para extração de Metadados e PICO...`);
      const result = await model.generateContent([promptTexto, artigoAnexo]);
      const respostaIA = result.response.text();

      // ... (código acima se mantém igual: const respostaIA = result.response.text();)

      const doiExtraido = BibtexService.extrairDoiDaResposta(respostaIA);
      const tituloExtraido = BibtexService.extrairTituloDaResposta(respostaIA);
      
      let chaveCorrespondente: string | null = null;
      let metodoDeMatch = "";

      // TENTATIVA 1: Busca pelo DOI
      if (doiExtraido && doiExtraido !== 'NÃO ENCONTRADO') {
        chaveCorrespondente = BibtexService.encontrarChavePorDoi(bibtexPath, doiExtraido);
        if (chaveCorrespondente) metodoDeMatch = "DOI";
      }

      // TENTATIVA 2: Busca pelo Título Normalizado (O nosso Fallback!)
      if (!chaveCorrespondente && tituloExtraido) {
        console.log(`DOI falhou ou ausente. Tentando localizar pelo título: "${tituloExtraido.substring(0, 40)}..."`);
        chaveCorrespondente = BibtexService.encontrarChavePorTitulo(bibtexPath, tituloExtraido);
        if (chaveCorrespondente) metodoDeMatch = "TÍTULO";
      }

      // TENTATIVA 3: Busca pelo Nome do Arquivo (A Salvação Manual)
      if (!chaveCorrespondente) {
        const possivelChavePeloNome = nomeDoPdf.replace('.pdf', '').replace('.PDF', '');
        // Verifica se o nome do arquivo existe como chave no .bib
        const conteudoBib = fs.readFileSync(bibtexPath, 'utf8');
        const regexChave = new RegExp(`@[a-zA-Z]+\\{${possivelChavePeloNome},`, 'i');
        
        if (regexChave.test(conteudoBib)) {
          chaveCorrespondente = possivelChavePeloNome;
          metodoDeMatch = "NOME DO ARQUIVO";
        }
      }

      // RESULTADO DA BUSCA
      if (!chaveCorrespondente) {
        console.log(`\n[ALERTA CRÍTICO] O artigo '${nomeDoPdf}' NÃO FOI ENCONTRADO no referencias.bib!`);
        console.log(`Nenhum match para DOI, Título ou Nome do Arquivo. O artigo foi processado pela IA, mas não há onde salvar.`);
        console.log(`--> Ação Manual Sugerida: Descubra a chave dele no JabRef e renomeie este PDF para 'ChaveDoArtigo.pdf'.\n`);
        continue;
      }

      const grupoAtribuido = BibtexService.extrairGrupoDaResposta(respostaIA);
      console.log(`Sucesso! Encontrado por [${metodoDeMatch}] (Chave: ${chaveCorrespondente}). Veredito: ${grupoAtribuido}`);
      
      BibtexService.salvarComentarioEGrupo(bibtexPath, chaveCorrespondente, respostaIA, nomeDoPdf, grupoAtribuido);

    } catch (error: any) {
      console.error(`[Erro API] Falha ao processar '${nomeDoPdf}':`, error.message || error);
    }

    if (i < pdfs.length - 1) {
      console.log(`Aguardando 35 segundos para respeitar a cota gratuita do Google...`);
      await delay(35000);
    }
  }

  console.log(`\n====================================================`);
  console.log(`Processamento em lote finalizado!`);
  console.log(`====================================================\n`);
}

processarPastaArtigos();