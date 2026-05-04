import { BibtexService } from "./analisarArtigo.ts";
import * as fs from 'fs';
import * as path from 'path';
import * as dotenv from 'dotenv';

dotenv.config();

const nomeDoPdf = 'Adapting-Language-Curriculum-for-Diverse-Learners-Strategy-for-Inclusive-Education_2025_Bilingual-Publishing-Group.pdf';
const diretorioArtigos = path.join(process.cwd(), 'artigos');
const artigoPath = path.join(diretorioArtigos, nomeDoPdf);
const bibtexPath = path.join(diretorioArtigos, 'referencias.bib');
const promptPath = path.join(process.cwd(), 'PromptLerArtigo.txt');


//if(!BibtexService.verificarSeRevisado(bibtexPath, nomeDoPdf)){
//  BibtexService.salvar(bibtexPath, nomeDoPdf, );
//}
