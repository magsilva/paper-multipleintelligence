import * as fs from 'fs';
import * as path from 'path';
import * as dotenv from 'dotenv';
import { GoogleGenerativeAI } from '@google/generative-ai';

dotenv.config({ quiet: true });

export class BibtexService {
  /**
   * Verifica se a chave BibTeX já possui a string "**Análise PICO" dentro dela.
   */
  public static verificarSeRevisado(caminhoBibtex: string, chaveBibtex: string): boolean {
    if (!fs.existsSync(caminhoBibtex)) return false;

    const conteudo = fs.readFileSync(caminhoBibtex, 'utf8');
    // Busca o bloco da chave específica (ex: @Article{Anastasiou2024, ... })
    const regexBlock = new RegExp(`@[a-zA-Z]+\\{${chaveBibtex},[\\s\\S]*?\\n\\}`, 'im');
    const match = conteudo.match(regexBlock);

    if (match) {
      return match[0].includes('**Análise PICO');
    }
    return false;
  }

  /**
   * Encontra a chave no arquivo e injeta ou atualiza o campo 'comment'
   */
  public static salvarComentario(caminhoBibtex: string, chaveBibtex: string, comentarioIA: string): void {
    if (!fs.existsSync(caminhoBibtex)) {
      console.error(`[Erro] Arquivo .bib não encontrado no caminho: ${caminhoBibtex}`);
      return;
    }

    const conteudo = fs.readFileSync(caminhoBibtex, 'utf8');

    // Captura três partes: (1) O Cabeçalho da chave, (2) O miolo, (3) A chave de fechamento '}'
    const regexBlock = new RegExp(`(@[a-zA-Z]+\\{${chaveBibtex},)([\\s\\S]*?)(^\\})`, 'im');
    const match = conteudo.match(regexBlock);

    if (!match) {
      console.error(`[Erro] A chave '${chaveBibtex}' não foi encontrada no arquivo referências.bib!`);
      return;
    }

    let blocoInterno = match[2];
    const formatacaoComment = `comment = {${comentarioIA.trim()}}`;

    // Se já existe um 'comment = {...}', nós o substituímos
    if (/comment\s*=\s*\{/i.test(blocoInterno)) {
      blocoInterno = blocoInterno.replace(/comment\s*=\s*\{[\s\S]*?\}(?=\s*[,}])/i, formatacaoComment);
    } else {
      // Se não existe, nós adicionamos antes da última chave
      blocoInterno = blocoInterno.trimEnd();
      if (!blocoInterno.endsWith(',')) {
        blocoInterno += ','; // Garante que a linha anterior tenha vírgula
      }
      blocoInterno += `\n  ${formatacaoComment},\n`;
    }

    // Remonta o arquivo e salva
    const novoConteudo = conteudo.replace(regexBlock, `$1${blocoInterno}$3`);
    fs.writeFileSync(caminhoBibtex, novoConteudo, 'utf8');
    console.log(`[Sucesso] Análise PICO injetada com sucesso na chave '${chaveBibtex}'.`);
  }

  /**
   * Verifica se a chave de citação (Ex: 'Anastasiou2024') existe no arquivo .bib.
   */
  public static verificarChaveExiste(caminhoBibtex: string, chaveBibtex: string): boolean {
    if (!fs.existsSync(caminhoBibtex)) return false;

    const conteudo = fs.readFileSync(caminhoBibtex, 'utf8');

    // Procura exatamente pelo padrão de abertura do BibTeX ignorando maiúsculas/minúsculas. 
    // Vai achar: @Article{Anastasiou2024, ou @Inproceedings{Anastasiou2024, etc.
    const regexChave = new RegExp(`@[a-zA-Z]+\\{${chaveBibtex},`, 'i');

    return regexChave.test(conteudo);
  }
}

async function analisarArtigo() {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    console.error("Erro: A variável GEMINI_API_KEY não foi encontrada.");
    return;
  }

  const chaveBibtex = 'Edor2025283';
  const nomeDoPdf = 'Adapting-Language-Curriculum-for-Diverse-Learners.pdf';

  const diretorioArtigos = path.join(process.cwd(), 'artigos');
  const artigoPath = path.join(diretorioArtigos, nomeDoPdf);
  const bibtexPath = path.join(diretorioArtigos, 'referencias.bib');
  const promptPath = path.join(process.cwd(), 'PromptLerArtigo.txt');

  if (!BibtexService.verificarChaveExiste(bibtexPath, chaveBibtex)) {
    console.log(`\n[ALERTA] A chave '${chaveBibtex}' NÃO FOI ENCONTRADA no arquivo .bib!`);
    console.log(`Verifique se você digitou a chave corretamente ou se esqueceu de exportar a referência do Scopus/Zotero.`);
    return;
  }

  console.log(`Verificando o status de '${chaveBibtex}' no arquivo .bib...`);
  if (BibtexService.verificarSeRevisado(bibtexPath, chaveBibtex)) {
    console.log(`\n[Aviso] O artigo '${chaveBibtex}' já contém uma Análise PICO. Processo cancelado.`);
    return;
  }

  const genAI = new GoogleGenerativeAI(apiKey);
  const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" });

  try {
    const promptTexto = fs.readFileSync(promptPath, 'utf8');
    const pdfBuffer = fs.readFileSync(artigoPath);

    const artigoAnexo = {
      inlineData: {
        data: pdfBuffer.toString('base64'),
        mimeType: "application/pdf"
      }
    };

    console.log(`Enviando o PDF para a IA... Aguarde a leitura.`);
    const result = await model.generateContent([promptTexto, artigoAnexo]);
    const respostaIA = await result.response.text();

    console.log("\n================ RESPOSTA DO GEMINI ================\n");
    console.log(respostaIA);
    console.log("\n====================================================");

    // 4. ATUALIZAÇÃO DO ARQUIVO LOCAL
    console.log(`Injetando resposta no arquivo referências.bib...`);
    BibtexService.salvarComentario(bibtexPath, chaveBibtex, respostaIA);

  } catch (error: any) {
    if (error.code === 'ENOENT') {
      console.error(`Erro: Arquivo não encontrado - ${error.path}`);
    } else {
      console.error("Erro na API do Gemini:", error.message || error);
    }
  }
}

async function listarModelos() {
  const apiKey = process.env.GEMINI_API_KEY;

  if (!apiKey) {
    console.error("Chave da API não encontrada no .env");
    return;
  }

  try {
    console.log("Buscando modelos disponíveis no Google AI Studio...\n");

    // Fazendo uma requisição GET direta para a API do Google
    const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models?key=${apiKey}`);
    const data = await response.json() as any;

    if (!response.ok) {
      console.error("Erro na API:", data);
      return;
    }

    console.log("================ MODELOS DISPONÍVEIS ================");
    // Filtra e exibe apenas o nome e a descrição dos modelos
    data.models.forEach((modelo: any) => {
      console.log(`Nome para usar no código: ${modelo.name.replace('models/', '')}`);
      console.log(`Descrição: ${modelo.description}`);
      console.log("-----------------------------------------------------");
    });

  } catch (error) {
    console.error("Erro de conexão:", error);
  }
}

analisarArtigo();
//listarModelos();