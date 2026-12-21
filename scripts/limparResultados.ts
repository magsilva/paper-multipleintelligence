import * as fs from 'fs';
import * as path from 'path';
import * as dotenv from 'dotenv';

dotenv.config({ quiet: true });

/**
 * Script para limpar resultados de um provedor específico (Gemini ou Anthropic)
 * ou de todos, com backup prévio automático de segurança.
 */
function limparResultados() {
  const args = process.argv.slice(2);
  const isTodos = args.includes('--todos') || args.includes('-t');
  const isGemini = args.includes('--gemini') || args.includes('-g') || (!isTodos && args.find(a => a.includes('gemini')) !== undefined);
  const isAnthropic = args.includes('--anthropic') || args.includes('-a') || (!isTodos && args.find(a => a.includes('anthropic')) !== undefined);

  let provedorAlvo: 'gemini' | 'anthropic' | 'todos' = 'todos';
  if (isGemini) provedorAlvo = 'gemini';
  else if (isAnthropic) provedorAlvo = 'anthropic';
  else if (!isTodos) {
    const provEnv = (process.env.LLM_PROVIDER || '').trim().toLowerCase();
    if (provEnv === 'gemini' || provEnv === 'anthropic') {
      provedorAlvo = provEnv;
    }
  }

  console.log(`========================================================================`);
  console.log(`  LIMPEZA DE RESULTADOS E PREPARAÇÃO PARA NOVO PROCESSAMENTO`);
  console.log(`  Alvo selecionado: ${provedorAlvo.toUpperCase()}`);
  console.log(`========================================================================`);

  const pastaResultadosRaiz = path.join(process.cwd(), 'resultados');
  const pastaBackupRaiz = path.join(process.cwd(), 'resultados_backup');

  // Função utilitária para limpar uma pasta mantendo as subpastas essenciais
  const limparSubpastas = (pasta: string) => {
    if (!fs.existsSync(pasta)) {
      fs.mkdirSync(pasta, { recursive: true });
    }
    const erros: string[] = [];
    const itens = fs.readdirSync(pasta);
    for (const item of itens) {
      const p = path.join(pasta, item);
      try {
        fs.rmSync(p, { recursive: true, force: true });
      } catch {
        try {
          if (fs.statSync(p).isFile()) fs.writeFileSync(p, '', 'utf8');
        } catch {
          erros.push(item);
        }
      }
    }
    ['dados', 'dossies', 'tabelas', 'relatorios'].forEach(sub => {
      fs.mkdirSync(path.join(pasta, sub), { recursive: true });
    });
    return erros;
  };

  // 1. Limpeza do Gemini
  if (provedorAlvo === 'gemini' || provedorAlvo === 'todos') {
    const pastaGemini = path.join(pastaResultadosRaiz, 'gemini');
    const backupGemini = path.join(pastaBackupRaiz, 'gemini');

    if (fs.existsSync(pastaGemini)) {
      try {
        if (!fs.existsSync(pastaBackupRaiz)) fs.mkdirSync(pastaBackupRaiz, { recursive: true });
        fs.cpSync(pastaGemini, backupGemini, { recursive: true });
        console.log(`[Backup] Cópia de segurança criada em: 'resultados_backup/gemini/'.`);
      } catch (err: any) {
        console.warn(`[Aviso] Falha no backup do Gemini:`, err.message);
      }
      limparSubpastas(pastaGemini);
      console.log(`[OK] Resultados do Gemini reinicializados com sucesso.`);
    }

    // Limpa também resíduos legados da raiz de resultados se existirem
    ['dados', 'dossies', 'tabelas', 'relatorios'].forEach(sub => {
      const p = path.join(pastaResultadosRaiz, sub);
      if (fs.existsSync(p)) {
        try { fs.rmSync(p, { recursive: true, force: true }); } catch {}
      }
    });
  }

  // 2. Limpeza do Anthropic
  if (provedorAlvo === 'anthropic' || provedorAlvo === 'todos') {
    const pastaAnthropic = path.join(pastaResultadosRaiz, 'anthropic');
    const backupAnthropic = path.join(pastaBackupRaiz, 'anthropic');

    if (fs.existsSync(pastaAnthropic)) {
      try {
        if (!fs.existsSync(pastaBackupRaiz)) fs.mkdirSync(pastaBackupRaiz, { recursive: true });
        fs.cpSync(pastaAnthropic, backupAnthropic, { recursive: true });
        console.log(`[Backup] Cópia de segurança criada em: 'resultados_backup/anthropic/'.`);
      } catch (err: any) {
        console.warn(`[Aviso] Falha no backup do Anthropic:`, err.message);
      }
      limparSubpastas(pastaAnthropic);
      console.log(`[OK] Resultados do Anthropic reinicializados com sucesso.`);
    }
  }

  console.log(`========================================================================`);
  console.log(`Ambiente pronto para reexecutar o pipeline!`);
  if (provedorAlvo === 'gemini') {
    console.log(`Para reanalisar com o Gemini, execute:`);
    console.log(`   npm run analisar:gemini`);
  } else if (provedorAlvo === 'anthropic') {
    console.log(`Para reanalisar com o Anthropic, execute:`);
    console.log(`   npm run analisar`);
  }
  console.log(`========================================================================\n`);
}

limparResultados();
