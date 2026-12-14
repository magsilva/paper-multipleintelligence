import * as fs from 'fs';
import * as path from 'path';
import { execFileSync } from 'child_process';
import {
  TabelaService,
  isExtracaoV2Completa,
  temExtracaoValida,
} from '../src/index.ts';
import type { DossieArtigo, ExtracaoResultado } from '../src/index.ts';

function formatarTimestamp(): string {
  const agora = new Date();
  const pad = (n: number) => String(n).padStart(2, '0');
  return `${agora.getFullYear()}-${pad(agora.getMonth() + 1)}-${pad(agora.getDate())}_${pad(agora.getHours())}-${pad(agora.getMinutes())}-${pad(agora.getSeconds())}`;
}

function copiarSeExistir(origem: string, destino: string): boolean {
  if (!fs.existsSync(origem)) return false;
  fs.mkdirSync(path.dirname(destino), { recursive: true });
  fs.cpSync(origem, destino, { recursive: true });
  return true;
}

function main() {
  const args = process.argv.slice(2);
  const dryRun = args.includes('--dry-run');
  const limparTudo = args.includes('--tudo') || args.includes('--all');
  const semBackup = args.includes('--sem-backup');

  const raiz = process.cwd();
  const pastaResultados = path.join(raiz, 'resultados');
  const pastaBackup = path.join(raiz, 'resultados_backup', `extracao_legada_${formatarTimestamp()}`);

  console.log('========================================================================');
  console.log('  LIMPEZA CIRÚRGICA DA PASSADA 3 (EXTRAÇÕES LEGADAS v1 / TRUNCADAS)');
  console.log(`  Modo: ${limparTudo ? 'LIMPAR TODAS AS EXTRAÇÕES (mantendo Triagem e Qualidade)' : 'MANTER v2 COMPLETAS + Triagem e Qualidade'}`);
  if (dryRun) console.log('  [DRY-RUN] Nenhuma alteração será gravada em disco.');
  console.log('========================================================================\n');

  // 1. Backup automático de segurança
  if (!dryRun && !semBackup) {
    console.log(`📦 Criando backup de segurança em: ${path.relative(raiz, pastaBackup)}/`);
    copiarSeExistir(path.join(pastaResultados, 'anthropic', 'dados'), path.join(pastaBackup, 'anthropic', 'dados'));
    copiarSeExistir(path.join(pastaResultados, 'gemini', 'dados'), path.join(pastaBackup, 'gemini', 'dados'));
    copiarSeExistir(path.join(pastaResultados, 'extracao_final'), path.join(pastaBackup, 'extracao_final'));
    copiarSeExistir(
      path.join(pastaResultados, 'comparacoes', 'cache_juiz_extracao.json'),
      path.join(pastaBackup, 'comparacoes', 'cache_juiz_extracao.json')
    );
    console.log('✅ Backup concluído.\n');
  }

  // 2. Limpeza cirúrgica em resultados/anthropic e resultados/gemini (mantendo Passada 1 e Passada 2)
  for (const provedor of ['anthropic', 'gemini'] as const) {
    const pastaProv = path.join(pastaResultados, provedor);
    const pastaDados = path.join(pastaProv, 'dados');
    if (!fs.existsSync(pastaDados)) continue;

    const arquivos = fs.readdirSync(pastaDados).filter(f => f.endsWith('.json'));
    let removidas = 0;
    let preservadasV2 = 0;
    let semExtracao = 0;
    const idsPreservados: string[] = [];

    for (const arq of arquivos) {
      const caminho = path.join(pastaDados, arq);
      let dossie: DossieArtigo;
      try {
        dossie = JSON.parse(fs.readFileSync(caminho, 'utf8')) as DossieArtigo;
      } catch {
        continue;
      }

      if (!temExtracaoValida(dossie.extracao)) {
        semExtracao++;
        continue;
      }

      const manter = !limparTudo && isExtracaoV2Completa(dossie.extracao);
      if (manter) {
        preservadasV2++;
        idsPreservados.push(dossie.id);
        continue;
      }

      removidas++;
      if (!dryRun) {
        delete dossie.extracao;
        TabelaService.salvarDossieIndividual(pastaProv, dossie);
      }
    }

    if (!dryRun) {
      const todos = TabelaService.carregarTodosDossies(pastaProv);
      TabelaService.salvarTodasTabelas(pastaProv, todos);
    }

    console.log(
      `🔹 ${provedor.toUpperCase()}: ${removidas} extração(ões) legada(s) removida(s) | ${preservadasV2} v2 preservada(s) [${idsPreservados.join(', ') || '-'}] | ${semExtracao} já sem Passada 3 (Triagem/Qualidade intactas)`
    );
  }

  // 3. Limpeza cirúrgica em resultados/extracao_final/
  const pastaFinal = path.join(pastaResultados, 'extracao_final');
  if (fs.existsSync(pastaFinal)) {
    const pastaDadosFinal = path.join(pastaFinal, 'dados');
    const pastaDossiesFinal = path.join(pastaFinal, 'dossies');
    const cachesExtras = [
      path.join(pastaFinal, 'cache_anthropic_pos_veredito'),
      path.join(pastaFinal, 'cache_gemini_pos_veredito'),
    ];

    let cachesRemovidos = 0;
    let cachesPreservados = 0;
    for (const dirCache of cachesExtras) {
      if (!fs.existsSync(dirCache)) continue;
      for (const arq of fs.readdirSync(dirCache).filter(f => f.endsWith('.json'))) {
        const caminho = path.join(dirCache, arq);
        let ext: ExtracaoResultado | null = null;
        try {
          const parsed = JSON.parse(fs.readFileSync(caminho, 'utf8'));
          ext = parsed?.extracao || null;
        } catch {}

        const manter = !limparTudo && isExtracaoV2Completa(ext);
        if (manter) {
          cachesPreservados++;
        } else {
          cachesRemovidos++;
          if (!dryRun) fs.rmSync(caminho, { force: true });
        }
      }
    }

    let consRemovidos = 0;
    let consPreservados = 0;
    const idsConsPreservados = new Set<string>();

    if (fs.existsSync(pastaDadosFinal)) {
      for (const arq of fs.readdirSync(pastaDadosFinal).filter(f => f.endsWith('_consolidado.json'))) {
        const caminho = path.join(pastaDadosFinal, arq);
        let obj: any = null;
        try {
          obj = JSON.parse(fs.readFileSync(caminho, 'utf8'));
        } catch {}

        const manter = !limparTudo && isExtracaoV2Completa(obj?.extracaoConsolidada);
        if (manter && obj?.id) {
          consPreservados++;
          idsConsPreservados.add(String(obj.id));
        } else {
          consRemovidos++;
          if (!dryRun) fs.rmSync(caminho, { force: true });
        }
      }
    }

    // Remove dossiês .md em extracao_final/dossies que não pertencem aos consolidados preservados
    let dossiesFinalRemovidos = 0;
    if (fs.existsSync(pastaDossiesFinal)) {
      for (const arq of fs.readdirSync(pastaDossiesFinal).filter(f => f.endsWith('.md'))) {
        const idMatch = arq.match(/^(SNOW-\d+|\d+)_/i);
        const id = idMatch ? idMatch[1].toUpperCase() : '';
        if (!id || !idsConsPreservados.has(id)) {
          dossiesFinalRemovidos++;
          if (!dryRun) fs.rmSync(path.join(pastaDossiesFinal, arq), { force: true });
        }
      }
    }

    console.log(
      `🔹 EXTRACAO_FINAL: ${consRemovidos} consolidado(s) e ${dossiesFinalRemovidos} dossiê(s) legado(s) removido(s) | ${consPreservados} consolidado(s) v2 preservado(s) [${Array.from(idsConsPreservados).join(', ') || '-'}]`
    );
    console.log(
      `🔹 CACHES POS-VEREDITO: ${cachesRemovidos} arquivo(s) legado(s)/truncado(s) removido(s) | ${cachesPreservados} v2 completo(s) preservado(s)`
    );
  }

  // 4. Limpar cache do juiz de extração (avaliado sobre v1) preservando veredito da triagem
  const cacheJuizExtracao = path.join(pastaResultados, 'comparacoes', 'cache_juiz_extracao.json');
  if (fs.existsSync(cacheJuizExtracao)) {
    if (!dryRun) fs.rmSync(cacheJuizExtracao, { force: true });
    console.log('🔹 COMPARACOES: cache_juiz_extracao.json (legado v1) removido; vereditos da triagem preservados.');
  }

  // 5. Regerar tabelas finais e comparativo lado a lado sem lixo legado
  if (!dryRun) {
    console.log('\n🔄 Sincronizando tabelas consolidadas e comparativo lado a lado...');
    execFileSync(process.execPath, [path.join(raiz, 'scripts', 'extrairPosVeredito.ts'), '--apenas-tabelas'], {
      stdio: 'inherit',
    });
    execFileSync(process.execPath, [path.join(raiz, 'scripts', 'compararExtracao.ts')], {
      stdio: 'inherit',
    });
  }

  console.log('\n========================================================================');
  console.log('  ✅ Limpeza cirúrgica concluída! Triagem, Qualidade e Veredito intactos.');
  console.log('========================================================================');
}

main();
