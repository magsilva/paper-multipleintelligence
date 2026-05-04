import * as fs from 'fs';
import * as path from 'path';
import * as dotenv from 'dotenv'; // 1. Importa o dotenv
import { GoogleGenerativeAI } from '@google/generative-ai';

// 2. Carrega as variáveis do arquivo .env para a memória (process.env)
dotenv.config();

async function analisarArtigo() {
  const apiKey = process.env.GEMINI_API_KEY;
  
  if (!apiKey) {
    console.error("Erro: A variável GEMINI_API_KEY não foi encontrada.");
    console.error("Certifique-se de que o arquivo .env existe na mesma pasta e contém a sua chave.");
    return;
  }

  // Inicializa o SDK
  const genAI = new GoogleGenerativeAI(apiKey);
  const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" });

  try {
    // Resolve os caminhos dos arquivos
    const promptPath = path.join(process.cwd(), 'PromptLerArtigo.txt');
    const artigoPath = path.join(process.cwd(), 'artigos', 'Adapting-Language-Curriculum-for-Diverse-Learners-Strategy-for-Inclusive-Education_2025_Bilingual-Publishing-Group.pdf');

    // 1. Lê o prompt como texto normal
    const promptTexto = fs.readFileSync(promptPath, 'utf8');

    // 2. Lê o PDF como Buffer e converte para Base64 (sem quebrar o arquivo!)
    const pdfBuffer = fs.readFileSync(artigoPath);
    const pdfBase64 = pdfBuffer.toString('base64');

    // 3. Monta a estrutura de "Anexo" que a API do Gemini exige
    const artigoAnexo = {
      inlineData: {
        data: pdfBase64,
        mimeType: "application/pdf" // Avisa o Gemini que isso é um PDF
      }
    };

    console.log("Enviando prompt e PDF anexado para o Gemini... Aguarde.");

    // 4. Envia os dois juntos (texto + arquivo) dentro de um Array
    const result = await model.generateContent([
      promptTexto, 
      artigoAnexo
    ]);
    
    const response = await result.response;
    
    console.log("\n================ RESPOSTA DO GEMINI ================\n");
    console.log(response.text());
    console.log("\n====================================================");

  } catch (error: any) {
    if (error.code === 'ENOENT') {
      console.error(`Erro: Arquivo não encontrado - ${error.path}`);
    } else {
      console.error("Erro na comunicação com a API do Gemini:", error.message || error);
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

// Executa a função
analisarArtigo();
//listarModelos();