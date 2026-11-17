# Guia Resumido de Comandos & Fluxo de Teste

Guia rápido dos comandos disponíveis no projeto e fluxo para testar **Google Gemini**, **Anthropic Claude** e o **Algoritmo Juiz**.

---

## 1. O que cada comando faz?

### 🔬 Análise de Artigos (Extração e Triagem)
| Comando | O que faz |
| :--- | :--- |
| `npm run analisar:gemini` | Executa a análise dos PDFs em `artigos/` usando a API do **Gemini** (salva em `resultados/gemini/`). |
| `npm run analisar:anthropic` | Executa a análise dos PDFs usando a API da **Anthropic (Claude)** (salva em `resultados/anthropic/`). |
| `npm run analisar` *(ou `npm start`)* | Executa a análise com o provedor padrão configurado no arquivo `.env`. |
| `npm run sincronizar` *(ou `reprocessar`)* | Recalcula regras de aprovação e regera tabelas locais **sem gastar créditos de API**. |
| `npm run reanalisar` *(ou `forcar`)* | Força a reanálise completa de todos os artigos ignorando o cache existente. |

---

### 📊 Comparação com Gabarito Humano
| Comando | O que faz |
| :--- | :--- |
| `npm run comparar:gemini` | Mede acurácia, concordância e divergências do **Gemini** em relação ao `gabarito_danilo.csv`. |
| `npm run comparar:anthropic` | Mede acurácia, concordância e divergências do **Anthropic** em relação ao gabarito. |
| `npm run comparar` *(ou `validar`)* | Compara o provedor atualmente ativo com o gabarito. |

---

### ⚖️ Comparação entre IAs & Algoritmo Juiz
| Comando | O que faz |
| :--- | :--- |
| `npm run comparar:ias` | Cruza os dados do Gemini e Anthropic, listando divergências de veredito e critérios. |
| `npm run veredito` *(ou `arbitrar`)* | **Executa o Algoritmo Juiz**: arbitra os casos divergentes, analisa evidências e emite o parecer arbitral com a IA vencedora. |
| `npm run exportar:sheets` | Gera o CSV final consolidado (Gabarito + Gemini + Anthropic + Juiz) pronto para o Google Sheets/Excel. |

---

### ❄️ Snowballing (Backward & Forward + Triagem de Critérios)
| Comando | O que faz |
| :--- | :--- |
| `npm run snowballing` | Executa o pipeline completo de Snowballing (Backward e Forward) sobre os artigos aprovados na revisão + triagem de critérios (`I01..I05`, `E01..E04`). |
| `npm run snowballing:coletar` | Executa apenas a coleta de referências e citações (OpenAlex / Semantic Scholar / Crossref) e deduplicação, sem chamar a IA. |
| `npm run snowballing:triar` | Executa a triagem de critérios sobre os candidatos já coletados em cache. |
| `npm run snowballing:pdfs` | Executa o Snowballing, baixa automaticamente os PDFs Open Access direto em `artigos/` (com prefixo `SNOW-XXXX`) e atualiza a lista de pendentes em `resultados/snowballing/artigos_pendentes_download.md`. |

---

### 🧹 Limpeza & Manutenção
| Comando | O que faz |
| :--- | :--- |
| `npm run limpar:gemini` | Remove os resultados gerados do Gemini (faz backup automático em `resultados_backup/`). |
| `npm run limpar:anthropic` | Remove os resultados gerados da Anthropic (com backup de segurança). |
| `npm run limpar` *(ou `resetar`)* | Limpa resultados de ambos os provedores. |
| `npm run reiniciar` | Limpa os resultados e já dispara uma nova análise imediata. |

---

## 2. Fluxo Recomendado de Teste

Siga este passo a passo para testar todo o ecossistema de ponta a ponta:

```
[1. Testar Gemini] ──► [2. Testar Anthropic] ──► [3. Cruzar IAs] ──► [4. Algoritmo Juiz] ──► [5. Planilha Final]
```

### Passo 1: Testar o Google Gemini
```bash
# 1. Executa a leitura e triagem dos artigos via Gemini
npm run analisar:gemini

# 2. Avalia a precisão do Gemini contra o gabarito humano
npm run comparar:gemini
```
*Gera relatórios em `resultados/gemini/relatorios/` e dossiês em `resultados/gemini/dossies/`.*

---

### Passo 2: Testar o Anthropic Claude
```bash
# 1. Executa a leitura e triagem dos artigos via Claude
npm run analisar:anthropic

# 2. Avalia a precisão do Anthropic contra o gabarito humano
npm run comparar:anthropic
```
*Gera relatórios em `resultados/anthropic/relatorios/` e dossiês em `resultados/anthropic/dossies/`.*

---

### Passo 3: Cruzar os Resultados (Gemini vs Anthropic)
```bash
npm run comparar:ias
```
*Gera em `resultados/comparacoes/`: matriz de concordância, taxa de divergência e artigos com discordância.*

---

### Passo 4: Executar o Algoritmo Juiz
```bash
npm run veredito
```
*O Juiz avalia as evidências extraídas de cada artigo divergente e define a IA vencedora, gerando:*
- `resultados/comparacoes/relatorio_veredito_juiz.md`
- `resultados/comparacoes/relatorio_veredito_juiz.csv`

---

### Passo 5: Gerar Planilha Consolidada
```bash
npm run exportar:sheets
```
*Cria a tabela final integrada com todas as colunas lado a lado para fácil importação no Google Sheets.*
