# Dossiê RSL: Artigo ID 44 - DESIGN OF A MOBILE E-LEARNING FORECASTING SYSTEM BASED ON A CASE STUDY USING MULTIPLE INTELLIGENCE ANALYSIS

* **Arquivo:** `44 Design of a mobile e-learning forecasting system based on a case study using multiple intelligence analysis.pdf`
* **Título Oficial:** DESIGN OF A MOBILE E-LEARNING FORECASTING SYSTEM BASED ON A CASE STUDY USING MULTIPLE INTELLIGENCE ANALYSIS
* **Autores:** Thongchai Kaewkiriya
* **Ano:** 2016
* **Data do Processamento:** 2026-11-02T22:38:58.316Z

---

## 1. Passada 1: Triagem de Inclusão e Exclusão

* **Veredito da Triagem:** **Aprovado**

### Critérios de Inclusão (I01 - I05)
- **I01** (✅ Sim): International Journal of Electronic Commerce Studies Vol. 7, No. 2, pp. 189-200, 2016
- **I02** (✅ Sim): Trabalho redigido inteiramente em inglês.
- **I03** (✅ Sim): International Journal of Electronic Commerce Studies
- **I04** (✅ Sim) [Nível: **Bom** - O estudo desenvolveu e implementou um sistema adaptativo de e-learning em ambiente móvel com módulos específicos de tutoria, portal de aprendizagem e adaptação pedagógica baseada em casos.]: This research aimed to design a mobile e-Learning forecasting system based on case studies using Multiple Intelligence analysis.
- **I05** (✅ Sim) [Nível: **Excelente** - O estudo utilizou mineração de dados educacionais (algoritmos J48, ID3 e Naïve Bayes) para criar uma base de padrões baseada na Teoria das Inteligências Múltiplas e avaliou empiricamente o desempenho de estudantes por meio de testes e análise estatística (t-test).]: We compared three algorithms: 1) J48 algorithm, 2) ID3 algorithm, and the 3) Naïve Bayes algorithm. The J48 algorithm had the highest value at 88.286%.

### Critérios de Exclusão (E01 - E04)
- **E01** (✅ Não): Trata-se de um estudo primário que desenvolveu uma plataforma e conduziu experimento prático com estudantes.
- **E02** (✅ Não): Publicado como artigo em periódico científico revisado por pares (International Journal of Electronic Commerce Studies).
- **E03** (✅ Não): O estudo apresenta validação empírica e testes práticos com 150 estudantes divididos em grupos experimentais.
- **E04** (✅ Não): Artigo formalmente publicado em periódico acadêmico, sem avisos de retração.

---

## 2. Passada 2: Critérios de Qualidade (Score: 10.00 / 10.0)

| Critério | Peso | Grau (0/0.5/1.0) | Nota Obtida | Justificativa e Evidência do Artigo |
| :--- | :---: | :---: | :---: | :--- |
| **CQ 1 – Implementação efetiva da TIM** | 2,5 | 1 | 2.50 | O estudo apresenta uma operacionalização concreta da Teoria das Inteligências Múltiplas (TIM) por meio de um framework de seis módulos (Pattern-based, Mapping, Forecasting, Learning portal, Adaptive e Learning content based on case study). O sistema categoriza as inteligências em três grupos principais (Analytical, Introspective, Interactive) e utiliza mineração de dados para classificar os perfis dos alunos e recomendar conteúdos de estudo de caso adequados. |
| **CQ 2 – Abrangência teórica** | 2,5 | 1 | 2.50 | A fundamentação teórica é sólida, baseada na teoria de Gardner e na divisão dos nove tipos de inteligência em três grandes grupos de aptidões cognitivas (Analytical, Introspective e Interactive), conforme discutido na seção 3.1 e ilustrado na Figura 1. |
| **CQ 3 – Qualidade metodológica da avaliação** | 2,0 | 1 | 2.00 | O rigor metodológico da avaliação empírica é bem descrito. O estudo envolveu uma amostra de 150 estudantes divididos em três grupos para comparar o desempenho entre o e-learning normal e o sistema proposto, utilizando testes estatísticos formais (teste t pareado) e avaliando a precisão de algoritmos de predição (J48, ID3, Naïve Bayes). |
| **CQ 4 – Aplicação em contexto educacional real (AVA)** | 1,5 | 1 | 1.50 | Houve aplicação prática com estudantes reais (2.000 alunos na pesquisa de levantamento para o padrão e 150 alunos na avaliação experimental) em ambiente educacional formal (Thai Nichi Institute of Technology), utilizando um sistema móvel de e-learning estruturado. |
| **CQ 5 – Personalização ou adaptação ao aluno** | 1,5 | 1 | 1.50 | O ambiente possui capacidade explícita de adaptação através do Módulo Adaptativo (Adaptive Module), que ajusta dinamicamente a rota de aprendizagem com base no desempenho do aluno (encurtando o caminho para notas mais altas ou fornecendo conteúdo adicional para pontuações mais baixas), além de recomendar conteúdos específicos baseados no perfil de inteligências múltiplas. |
| **TOTAL PONDERADO** | **10,0** | - | **10.00** | **Atingiu Corte: Sim** |

---

## 3. Passada 3: Extração de Dados Aprofundada

### 3.1 Tabela Unificada (Q1): Métricas, Uso Prático e Relação Explícita com a TIM

| Nome Original (Artigo) | Nome (PT) | Tipo | Descrição | Como foi Utilizada | RQs | Relação TIM Explícita? | Inteligências TIM | Como se Relaciona & Evidência |
| :--- | :--- | :--- | :--- | :--- | :---: | :---: | :--- | :--- |
| `Multiple Intelligence (MI) Exam Score` | **Multiple Intelligence (MI) Exam Score** | - | Avaliação para determinar o perfil de inteligências múltiplas do aluno (variável dependente). | Questionário aplicado aos estudantes para classificar suas aptidões cognitivas em nove tipos. | Q1 | Legado (não classificado) | Linguística, Lógico-Matemática, Espacial/Visual, Musical, Corporal-Cinestésica, Interpessoal, Intrapessoal, Naturalista, Existencial | O escore categoriza os alunos em três grandes grupos baseados na Teoria das Inteligências Múltiplas: Grupo Analítico (Lógico-matemática, Musical, Naturalista), Grupo Introspectivo (Intrapessoal, Espacial, Existencial) e Grupo Interativo (Linguística, Interpessoal, Cinestésica), direcionando o conteúdo de estudo de caso adequado. |
| `Learner Profile Variables (Sexo, Idade, Ano de Estudo, GPA)` | **Learner Profile Variables (Sexo, Idade, Ano de Estudo, GPA)** | - | Atributos demográficos e acadêmicos do perfil do estudante (variáveis independentes). | Registrados no login do sistema e utilizados para mapeamento e modelagem preditiva no Pattern-base. | Q1 | Legado (não classificado) | - | - |
| `Science Technology Test Score (Desempenho Acadêmico)` | **Science Technology Test Score (Desempenho Acadêmico)** | - | Notas obtidas pelos alunos em testes de ciências antes e depois do uso do sistema. | Testes de 25 questões aplicados em grupos experimentais para avaliar o ganho de conhecimento via testes estatísticos t-test pareados. | Q1 | Legado (não classificado) | - | - |
| `Prediction Precision Percentage` | **Prediction Precision Percentage** | - | Taxa de acerto dos algoritmos de mineração de dados na previsão da habilidade/perfil do aluno. | Métrica avaliada comparando os algoritmos J48, ID3 e Naïve Bayes. | Q1 | Legado (não classificado) | - | - |

### 3.2 Tabela Q2: Processo de Adaptação Orientado a Métricas

| Métrica(s) de Entrada (Nome Original) | Técnica Computacional / IA | Mecanismo de Adaptação no Ambiente |
| :--- | :--- | :--- |
| **Learner Profile (GPA, ano de estudo, etc.), Multiple Intelligence Exam Score** | Mineração de dados utilizando os algoritmos de classificação J48, ID3 e Naïve Bayes (com destaque para o J48). | Recomendação e entrega automatizada de conteúdos de aprendizado baseados em estudos de caso adaptados ao perfil de inteligência múltipla do aluno (Analítico, Introspectivo ou Interativo), além do ajuste na extensão da trilha de aprendizagem com base nas notas (trilhas mais curtas para notas mais altas e conteúdo adicional para notas mais baixas). |

### 3.3 Melhores Adaptações / Resultados Identificados no Artigo

- **Sistema de recomendação de estudos de caso baseados em Inteligências Múltiplas combinado com ajuste dinâmico da trilha de aprendizagem.**: Os estudantes que utilizaram o sistema móvel de e-learning com previsão baseada em MI obtiveram desempenho superior com significância estatística (p < 0.05) em comparação ao sistema tradicional de e-learning em todos os três grupos analisados (ex: Grupo 3 com t = 15.190, p < 0.000). O algoritmo J48 alcançou a maior precisão preditiva, atingindo 88,286%.

### 3.4 Q3 — Síntese Pedagógica e Técnica (Reportada pelo Artigo)

* **Benefícios Reportados pelos Autores:** Os principais benefícios pedagógicos incluem o direcionamento personalizado de conteúdos de estudos de caso alinhados às aptidões cognitivas dos alunos, resultando em pontuações de testes significativamente maiores. Tecnicamente, o uso de algoritmos de mineração de dados (como J48) permitiu automatizar a classificação e previsão precisa do perfil do estudante em um ambiente móvel.
* **Desafios e Limitações Reconhecidos pelos Autores:** Dificuldade inicial em mapear e identificar cursos e lições de e-learning tradicionais de acordo com a análise de Inteligências Múltiplas devido à grande variedade de conteúdos curriculares.

### 3.5 Avaliação Crítica do Avaliador (Problemas e Limitações Percebidos no Artigo)

_Nenhum problema verificável adicional identificado pelo avaliador._

### 3.6 Q4 — Neurodivergência e Acessibilidade Cognitiva

Não abordado
