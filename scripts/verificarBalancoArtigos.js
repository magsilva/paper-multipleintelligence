import fs from 'fs';
import path from 'path';

/**
 * Lista de anotações/links fornecida por você.
 * Você pode atualizar esta string sempre que quiser conferir novos status.
 */
const listaUsuarioTexto = `
40 - https://www.igi-global.com/gateway/article/120617
42 - https://www.igi-global.com/gateway/article/123205
47 - https://www.tandfonline.com/doi/abs/10.1080/15575330.2011.621086
50 - https://www.tandfonline.com/doi/abs/10.1080/09720502.2013.842044
52 - https://www.inderscienceonline.com/doi/pdf/10.1504/IJMLO.2012.050047
56 - https://www.tandfonline.com/doi/abs/10.1080/15332276.2005.11673450
58 - Retratado
59 - Não tem referencia
63 - Não tem referencia
64 - Não tem referencia
68 - Não tem referencia
70 - Não tem referencia
71 - Não tem referencia
72 - Não tem referencia
97 - https://www.inderscienceonline.com/doi/abs/10.1504/IJICT.2020.106307
101 - Não tem referencia
109 - Não tem referencia
112 - Não tem referencia
116 - Não tem referencia
`;

export function calcularBalancoArtigos(pastaArtigos = 'artigos', textoLista = listaUsuarioTexto, maxManual = 117) {
  // 1. Ler arquivos da pasta
  const arquivos = fs.existsSync(pastaArtigos) ? fs.readdirSync(pastaArtigos) : [];
  const pdfs = arquivos.filter(f => f.toLowerCase().endsWith('.pdf'));

  const contagemArquivosPorId = new Map();
  pdfs.forEach(arquivo => {
    const match = arquivo.match(/^(\d+)/);
    if (match) {
      const id = parseInt(match[1], 10);
      const lista = contagemArquivosPorId.get(id) || [];
      lista.push(arquivo);
      contagemArquivosPorId.set(id, lista);
    }
  });

  const idsNaPasta = new Set(contagemArquivosPorId.keys());
  const duplicados = [...contagemArquivosPorId.entries()].filter(([_, arquivos]) => arquivos.length > 1);

  // 2. Processar a lista informada pelo usuário
  const itensLista = new Map();
  textoLista.split('\n').forEach(linha => {
    const trim = linha.trim();
    if (!trim) return;
    const match = trim.match(/^(\d+)\s*[-:]\s*(.*)$/);
    if (match) {
      const id = parseInt(match[1], 10);
      const status = match[2].trim();
      itensLista.set(id, status);
    }
  });

  const idsListados = new Set(itensLista.keys());

  // 3. Determinar o limite máximo da série
  const maxPasta = idsNaPasta.size > 0 ? Math.max(...idsNaPasta) : 0;
  const maxLista = idsListados.size > 0 ? Math.max(...idsListados) : 0;
  const maxId = maxManual || Math.max(maxPasta, maxLista);

  // 4. Calcular faltantes gerais na pasta (1 a maxId)
  const faltamNaPasta = [];
  for (let i = 1; i <= maxId; i++) {
    if (!idsNaPasta.has(i)) {
      faltamNaPasta.push(i);
    }
  }

  // 5. Cruzar:
  // - Deveriam estar na lista mas não estão (estão faltando na pasta, mas NÃO foram listados)
  const esquecidosNaLista = faltamNaPasta.filter(id => !idsListados.has(id));

  // - Listados que estão faltando na pasta
  const listadosFaltantes = [...idsListados].filter(id => !idsNaPasta.has(id)).sort((a, b) => a - b);

  // - Listados que já estão presentes na pasta (ex: já baixados)
  const listadosJaPresentes = [...idsListados].filter(id => idsNaPasta.has(id)).sort((a, b) => a - b);

  // Classificação dos itens listados
  const comLink = [];
  const semReferencia = [];
  const retratados = [];
  const outros = [];

  for (const [id, desc] of itensLista.entries()) {
    const descLower = desc.toLowerCase();
    if (descLower.includes('http://') || descLower.includes('https://')) {
      comLink.push({ id, desc });
    } else if (descLower.includes('não tem referencia') || descLower.includes('sem referencia')) {
      semReferencia.push({ id, desc });
    } else if (descLower.includes('retratad')) {
      retratados.push({ id, desc });
    } else {
      outros.push({ id, desc });
    }
  }

  return {
    totalEsperado: maxId,
    presentesNaPasta: idsNaPasta.size,
    totalArquivosPdf: pdfs.length,
    duplicados: duplicados.map(([id, files]) => ({ id, files })),
    totalFaltamNaPasta: faltamNaPasta.length,
    faltamNaPasta,
    totalListados: idsListados.size,
    listados: {
      comLink,
      semReferencia,
      retratados,
      outros,
      listadosFaltantes,
      listadosJaPresentes
    },
    totalDeveriamEstarNaLista: esquecidosNaLista.length,
    deveriamEstarNaLista: esquecidosNaLista
  };
}

// Execução direta via terminal (node scripts/verificarBalancoArtigos.js)
if (process.argv[1] && path.resolve(process.argv[1]) === path.resolve(new URL(import.meta.url).pathname.replace(/^\/([A-Z]:)/, '$1'))) {
  const resultado = calcularBalancoArtigos();

  console.log('='.repeat(65));
  console.log('             BALANÇO GERAL DOS ARTIGOS (1 A ' + resultado.totalEsperado + ')');
  console.log('='.repeat(65));

  console.log(`\n📁 STATUS DA PASTA "artigos/":`);
  console.log(`  • Arquivos PDF encontrados:  ${resultado.totalArquivosPdf}`);
  console.log(`  • Artigos únicos presentes:  ${resultado.presentesNaPasta}`);
  if (resultado.duplicados.length > 0) {
    console.log(`  • ⚠️  IDs duplicados:         ${resultado.duplicados.map(d => `${d.id} (${d.files.length} arquivos)`).join(', ')}`);
  }

  console.log(`\n🔴 1. QUANTOS QUE FALTAM NA PASTA?`);
  console.log(`  • Total que falta:           ${resultado.totalFaltamNaPasta} artigos`);
  console.log(`  • Códigos ausentes:          [ ${resultado.faltamNaPasta.join(', ')} ]`);

  console.log(`\n📝 2. QUANTOS QUE VOCÊ LISTOU?`);
  console.log(`  • Total listados:            ${resultado.totalListados} artigos`);
  console.log(`    - Com link para download:  ${resultado.listados.comLink.length} (IDs: ${resultado.listados.comLink.map(x => x.id).join(', ')})`);
  console.log(`    - Sem referência:          ${resultado.listados.semReferencia.length} (IDs: ${resultado.listados.semReferencia.map(x => x.id).join(', ')})`);
  console.log(`    - Retratados:              ${resultado.listados.retratados.length} (IDs: ${resultado.listados.retratados.map(x => x.id).join(', ')})`);
  if (resultado.listados.outros.length > 0) {
    console.log(`    - Outros:                  ${resultado.listados.outros.length} (IDs: ${resultado.listados.outros.map(x => x.id).join(', ')})`);
  }
  if (resultado.listados.listadosJaPresentes.length > 0) {
    console.log(`    - ℹ️  Já presentes na pasta:  ${resultado.listados.listadosJaPresentes.join(', ')} (ex: retratado já baixado)`);
  }

  console.log(`\n⚠️  3. QUANTOS DEVERIAM ESTAR NA LISTA MAS NÃO ESTÃO?`);
  console.log(`  • Total esquecidos/não listados: ${resultado.totalDeveriamEstarNaLista} artigos`);
  console.log(`  • Códigos que faltam mapear:     👉 [ ${resultado.deveriamEstarNaLista.join(', ')} ]`);

  console.log('\n' + '='.repeat(65));
  console.log('📌 RESUMO CONSOLIDADO:');
  console.log(`   ${resultado.totalFaltamNaPasta} (faltam na pasta) = ` +
              `${resultado.listados.listadosFaltantes.length} (da sua lista) + ` +
              `${resultado.totalDeveriamEstarNaLista} (esquecidos da lista)`);
  console.log('='.repeat(65) + '\n');
}
