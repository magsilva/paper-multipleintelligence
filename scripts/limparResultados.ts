import * as fs from 'fs';
import * as path from 'path';

/**
 * Script para limpar a pasta de resultados com segurança, realizando backup prévio automático.
 */
function limparResultados() {
  const pastaResultados = path.join(process.cwd(), 'resultados');
  const pastaBackup = path.join(process.cwd(), 'resultados_backup');

  console.log(`========================================================================`);
  console.log(`  LIMPEZA DE RESULTADOS E PREPARAÇÃO PARA NOVO PROCESSAMENTO`);
  console.log(`========================================================================`);

  if (!fs.existsSync(pastaResultados)) {
    console.log(`[Info] A pasta 'resultados' não existe. Criando nova pasta...`);
    fs.mkdirSync(path.join(pastaResultados, 'dados'), { recursive: true });
    console.log(`[OK] Pasta 'resultados/dados' pronta.`);
    return;
  }

  // 1. Faz backup automático da pasta atual
  try {
    if (fs.existsSync(pastaBackup)) {
      try {
        fs.rmSync(pastaBackup, { recursive: true, force: true });
      } catch {
        // ignora se houver lock no backup
      }
    }
    fs.cpSync(pastaResultados, pastaBackup, { recursive: true });
    console.log(`[Backup] Cópia de segurança criada com sucesso em: 'resultados_backup/'.`);
  } catch (err: any) {
    console.warn(`[Aviso] Falha ao criar backup (prosseguindo com a limpeza):`, err.message);
  }

  // 2. Remove o conteúdo interno da pasta resultados
  let errosBloqueio: string[] = [];
  try {
    const itens = fs.readdirSync(pastaResultados);
    for (const item of itens) {
      const caminhoItem = path.join(pastaResultados, item);
      try {
        fs.rmSync(caminhoItem, { recursive: true, force: true });
      } catch (errItem: any) {
        // Se estiver bloqueado (ex: arquivo aberto no Excel/LibreOffice), tenta sobrescrever com vazio
        try {
          if (fs.statSync(caminhoItem).isFile()) {
            fs.writeFileSync(caminhoItem, '', 'utf8');
          }
        } catch {
          errosBloqueio.push(item);
        }
      }
    }
    ['tabelas', 'relatorios', 'dossies', 'dados'].forEach(sub => {
      fs.mkdirSync(path.join(pastaResultados, sub), { recursive: true });
    });
    console.log(`[OK] Subpastas de 'resultados/' (tabelas, relatorios, dossies, dados) reinicializadas.`);
  } catch (err: any) {
    console.error(`[Erro] Falha ao limpar conteúdo de resultados:`, err.message);
  }

  // 3. Remove as tabelas geradas na raiz se existirem
  const tabelasRaiz = [
    'tabela_revisao_sistematica.md',
    'tabela_revisao_sistematica.csv',
    'tabela_qualidade.md',
    'tabela_qualidade.csv',
    'tabela_metricas_tim.md',
    'tabela_metricas_tim.csv'
  ];

  for (const tab of tabelasRaiz) {
    const caminho = path.join(process.cwd(), tab);
    if (fs.existsSync(caminho)) {
      try {
        fs.unlinkSync(caminho);
      } catch {
        try {
          fs.writeFileSync(caminho, '', 'utf8');
        } catch {
          errosBloqueio.push(tab);
        }
      }
    }
  }
  console.log(`[OK] Tabelas da raiz resetadas para nova geração.`);

  if (errosBloqueio.length > 0) {
    console.log(`\n[Atenção] Os seguintes arquivos não puderam ser excluídos porque estão abertos no Excel/LibreOffice:`);
    errosBloqueio.forEach(e => console.log(` - ${e}`));
    console.log(`Feche o aplicativo de planilhas se desejar que sejam totalmente removidos.`);
  }

  console.log(`========================================================================`);
  console.log(`Ambiente pronto para reexecutar o pipeline completo!`);
  console.log(`Execute agora: npm start`);
  console.log(`========================================================================\n`);
}

limparResultados();
