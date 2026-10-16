export interface ArtigoInfo {
  id: string;
  nomeArquivo: string;
  caminhoCompleto: string;
}

export interface ResultadoExtracao {
  id: string;
  nomeArquivo: string;
  linhaTabela: string;
  respostaBruta: string;
  sucesso: boolean;
  erro?: string;
}
