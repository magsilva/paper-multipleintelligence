# Dossiê RSL: Artigo ID 44 - DESIGN OF A MOBILE E-LEARNING FORECASTING SYSTEM BASED ON A CASE STUDY USING MULTIPLE INTELLIGENCE ANALYSIS

* **Arquivo:** `44 Design of a mobile e-learning forecasting system based on a case study using multiple intelligence analysis.pdf`
* **Título Oficial:** DESIGN OF A MOBILE E-LEARNING FORECASTING SYSTEM BASED ON A CASE STUDY USING MULTIPLE INTELLIGENCE ANALYSIS
* **Autores:** Thongchai Kaewkiriya
* **Ano:** 2016
* **Data do Processamento:** 2026-10-22T16:43:42.276Z

---

## 1. Passada 1: Triagem de Inclusão e Exclusão

* **Veredito da Triagem:** **Aprovado**

### Critérios de Inclusão (I01 - I05)
- **I01** (✅ Sim): International Journal of Electronic Commerce Studies Vol. 7, No. 2, pp. 189-200, 2016
- **I02** (✅ Sim): Trabalho redigido em inglês.
- **I03** (✅ Sim): International Journal of Electronic Commerce Studies
- **I04** (✅ Sim): This research aimed to design a mobile e-Learning forecasting system based on case studies using Multiple Intelligence analysis.
- **I05** (✅ Sim): Deploys mobile learning forecasting system to a sample of 150 students, consisting of three sample groups to compare average student scores between the normal e-Learning system and the mobile e-learning forecasting system.

### Critérios de Exclusão (E01 - E04)
- **E01** (✅ Não): Trata-se de um estudo primário que desenvolveu um sistema e conduziu testes experimentais próprios.
- **E02** (✅ Não): Artigo publicado em periódico científico revisado por pares (International Journal of Electronic Commerce Studies).
- **E03** (✅ Não): The evaluation is comprised of two sections. The first section evaluates student achievement. ... Deploys mobile learning forecasting system to a sample of 150 students...
- **E04** (✅ Não): Artigo publicado formalmente em periódico com indicação de volume, número e DOI (doi: 10.7903/ijecs.1413).

---

## 2. Passada 2: Critérios de Qualidade (Score: 10.00 / 10.0)

| Critério | Peso | Grau (0/0.5/1.0) | Nota Obtida | Justificativa e Evidência do Artigo |
| :--- | :---: | :---: | :---: | :--- |
| **CQ 1 – Implementação efetiva da TIM** | 2,5 | 1 | 2.50 | O estudo operacionaliza de forma concreta a Teoria das Inteligências Múltiplas por meio de um framework de seis módulos (Pattern-based, Mapping, Forecasting, Learning portal, Adaptive e Learning content based on case study) que categorizam o conteúdo educacional em três grupos baseados nas inteligências múltiplas (Analítico, Introspectivo e Interativo). |
| **CQ 2 – Abrangência teórica** | 2,5 | 1 | 2.50 | A fundamentação teórica baseia-se explicitamente na Teoria das Inteligências Múltiplas, citando os nove tipos de inteligência propostos (Verbal/Linguistic, Logical/Mathematical, Musical-Rhythmic, Body/Kinesthetic, Visual/Spatial, Interpersonal, Intrapersonal, Naturalist e Existential) e agrupando-os conceitualmente para modelagem no sistema. |
| **CQ 3 – Qualidade metodológica da avaliação** | 2,0 | 1 | 2.00 | A avaliação empírica possui alto rigor metodológico, envolvendo uma amostra de 150 estudantes divididos em três grupos de comparação, uso de pré/pós-teste com 25 questões validadas por especialistas, aplicação de teste estatístico formal (Matched paired t-test) e comparação de algoritmos de mineração de dados (J48, ID3, Naïve Bayes). |
| **CQ 4 – Aplicação em contexto educacional real (AVA)** | 1,5 | 1 | 1.50 | O sistema foi aplicado em contexto educacional real com estudantes universitários, utilizando uma amostra de 2,000 alunos para a base de padrões e um experimento com 150 estudantes reais avaliando o desempenho do sistema móvel de e-learning em comparação ao sistema normal. |
| **CQ 5 – Personalização ou adaptação ao aluno** | 1,5 | 1 | 1.50 | O ambiente apresenta capacidade de adaptação através do Módulo Adaptativo (Adaptive module), que ajusta dinamicamente a rota de aprendizagem com base no desempenho do aluno (encurtando o caminho para notas mais altas ou fornecendo conteúdo adicional/revisão para notas mais baixas) e recomenda conteúdos específicos alinhados ao seu perfil de inteligências múltiplas. |
| **TOTAL PONDERADO** | **10,0** | - | **10.00** | **Atingiu Corte: Sim** |

---

## 3. Passada 3: Extração de Dados Aprofundada

### 3.1 Inventário Detalhado de Métricas e Instrumentos

| Métrica / Variável | Descrição | Como foi Utilizada na Prática |
| :--- | :--- | :--- |
| **Perfil do Estudante (Learner Profile)** | Variáveis independentes que caracterizam o estudante, incluindo sexo, idade, ano de estudo e média de notas (GPA). | Coletado via registro no sistema no momento do login e questionários para mapeamento com a base de padrões. |
| **Exame de Inteligências Múltiplas** | Variável dependente baseada na Teoria das Inteligências Múltiplas para identificar as aptidões intelectuais dominantes dos alunos. | Aplicado por meio de um questionário/exame inicial respondido pelos estudantes (pesquisa com 2.000 alunos). |
| **Notas de Desempenho em Testes de Ciências** | Avaliação quantitativa do conhecimento adquirido pelos alunos antes e depois da intervenção de ensino. | Testes com 25 questões de ciências e tecnologia aplicados aos grupos experimentais e de controle, avaliados estatisticamente via teste t pareto (matched paired t-test). |
| **Precisão de Predição de Algoritmos (Prediction Precision)** | Métrica de avaliação de desempenho dos modelos de mineração de dados para classificar o perfil de inteligência dos alunos. | Calculada em porcentagem através da comparação de três algoritmos de classificação: J48, ID3 e Naïve Bayes. |

### 3.2 Tabela Q1: Relação das Métricas com as Inteligências Múltiplas (TIM)

| Métrica | Inteligências Múltiplas Mapeadas | Como se Relaciona com a TIM |
| :--- | :--- | :--- |
| **Exame de Inteligências Múltiplas e Perfil de Aprendizagem** | Linguística, Lógico-Matemática, Espacial/Visual, Musical, Corporal-Cinestésica, Interpessoal, Intrapessoal, Naturalista, Existencial | O sistema agrupa as nove inteligências em três categorias principais (Analítica, Introspectiva e Interativa) para direcionar conteúdos de estudo de caso adequados ao perfil dominante do aluno. |

### 3.3 Tabela Q2: Como o Processo de Adaptação Usou as Métricas

| Métrica(s) de Entrada | Técnica Computacional / IA | Mecanismo de Adaptação no Ambiente |
| :--- | :--- | :--- |
| **Perfil do Estudante, Exame de Inteligências Múltiplas, Notas em testes de desempenho** | Mineração de dados utilizando o algoritmo J48 (árvore de decisão), complementado por regras de inferência baseadas na Teoria das Inteligências Múltiplas. | Ajuste automático do caminho de aprendizagem: para alunos com notas mais altas, o sistema encurta e acelera o percurso; para alunos com notas mais baixas, o sistema fornece conteúdos adicionais de revisão e casos de estudo específicos (analítico, introspectivo ou interativo). |

### 3.4 Melhores Adaptações Identificadas no Contexto do Artigo

- **Recomendação de conteúdos baseados em estudos de caso adaptados às Inteligências Múltiplas combinada com ajuste de trilha por desempenho.**: Estudantes que utilizaram o sistema móvel de e-learning adaptativo obtiveram notas médias estatisticamente superiores aos do sistema normal em todos os três grupos avaliados (Grupo 1: t = 7.577, p < 0.05; Grupo 2: t = 3.684, p < 0.05; Grupo 3: t = 15.190, p < 0.05). O algoritmo J48 apresentou a maior precisão preditiva (88,286%).

### 3.5 Síntese Pedagógica e Técnica

* **Benefícios Reportados:** Melhoria significativa no desempenho acadêmico dos estudantes em comparação ao e-learning tradicional, maior engajamento com materiais alinhados aos perfis de inteligência e alta precisão preditiva na recomendação de conteúdos por meio de mineração de dados.
* **Desafios e Limitações:** Dificuldade inicial em mapear e categorizar uma grande variedade de conteúdos de cursos de acordo com as múltiplas inteligências, além da necessidade de aprimorar continuamente a precisão da base de padrões com amostras maiores.
* **Neurodivergência e Acessibilidade:** Não abordado
