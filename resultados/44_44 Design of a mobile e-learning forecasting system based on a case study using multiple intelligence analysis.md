# Dossiê RSL: Artigo ID 44 - DESIGN OF A MOBILE E-LEARNING FORECASTING SYSTEM BASED ON A CASE STUDY USING MULTIPLE INTELLIGENCE ANALYSIS

* **Arquivo:** `44 Design of a mobile e-learning forecasting system based on a case study using multiple intelligence analysis.pdf`
* **Título Oficial:** DESIGN OF A MOBILE E-LEARNING FORECASTING SYSTEM BASED ON A CASE STUDY USING MULTIPLE INTELLIGENCE ANALYSIS
* **Autores:** Thongchai Kaewkiriya
* **Ano:** 2016
* **Data do Processamento:** 2026-10-22T14:17:10.248Z

---

## 1. Passada 1: Triagem de Inclusão e Exclusão

* **Veredito da Triagem:** **Aprovado**

### Critérios de Inclusão (I01 - I05)
- **I01** (✅ Sim): International Journal of Electronic Commerce Studies, Vol. 7, No. 2, pp. 189-200, 2016
- **I02** (✅ Sim): Trabalho redigido inteiramente em inglês.
- **I03** (✅ Sim): International Journal of Electronic Commerce Studies
- **I04** (✅ Sim): This research aimed to design a mobile e-Learning forecasting system based on case studies using Multiple Intelligence analysis.
- **I05** (✅ Sim): Deploys mobile learning forecasting system to a sample of 150 students, consisting of three sample groups to compare average student scores between the normal e-Learning system and the mobile e-learning forecasting system.

### Critérios de Exclusão (E01 - E04)
- **E01** (✅ Não): Trabalho trata-se de estudo primário com aplicação prática e testes empíricos próprios, e não de uma revisão sistemática ou mapeamento.
- **E02** (✅ Não): Artigo publicado em periódico revisado por pares (International Journal of Electronic Commerce Studies).
- **E03** (✅ Não): The evaluation is comprised of two sections. The first section evaluates student achievement... Deploys mobile learning forecasting system to a sample of 150 students...
- **E04** (✅ Não): Artigo formal de periódico com DOI (doi: 10.7903/ijecs.1413), sem indicação de retração.

---

## 2. Passada 2: Critérios de Qualidade (Score: 10.00 / 10.0)

| Critério | Peso | Grau (0/0.5/1.0) | Nota Obtida | Justificativa e Evidência do Artigo |
| :--- | :---: | :---: | :---: | :--- |
| **CQ 1 – Implementação efetiva da TIM** | 2,5 | 1 | 2.50 | O estudo operacionaliza concretamente a Teoria das Inteligências Múltiplas (TIM) por meio de um sistema dividido em seis módulos integrados (Pattern-based, Mapping, Forecasting, Learning portal, Adaptive e Learning content based on case study), categorizando os alunos em grupos analítico, introspectivo e interativo para entregar conteúdos personalizados. |
| **CQ 2 – Abrangência teórica** | 2,5 | 1 | 2.50 | Apresenta fundamentação teórica sólida na Teoria das Inteligências Múltiplas de Gardner, listando as nove tipologias de inteligência (verbal/linguística, lógico-matemática, musical, cinestésica, visual/espacial, interpessoal, intrapersonal, naturalista e existencial) e organizando-as em três grupos estruturados para a modelagem do sistema. |
| **CQ 3 – Qualidade metodológica da avaliação** | 2,0 | 1 | 2.00 | O estudo possui desenho metodológico rigoroso, incluindo uma amostra de 2.000 alunos para a base de dados/mineração e testes experimentais comparativos com 150 estudantes divididos em três grupos, utilizando testes estatísticos formais como o teste t parelhado (paired t-test) e análise preditiva com algoritmos de machine learning (J48, ID3, Naïve Bayes). |
| **CQ 4 – Aplicação em contexto educacional real (AVA)** | 1,5 | 1 | 1.50 | A aplicação foi realizada em contexto educacional real, envolvendo uma amostra de 1.500 alunos (e pesquisa survey prévia com 2.000 estudantes) do Thai-Nichi Institute of Technology, avaliando o desempenho acadêmico comparando o sistema móvel proposto com um ambiente tradicional de e-learning. |
| **CQ 5 – Personalização ou adaptação ao aluno** | 1,5 | 1 | 1.50 | O sistema realiza adaptação ativa e personalizada por meio do Módulo Adaptativo e do Módulo de Previsão, ajustando dinamicamente a trilha de aprendizagem e o conteúdo (formatos de estudos de caso baseados em inteligências múltiplas) de acordo com o perfil e o desempenho do aluno. |
| **TOTAL PONDERADO** | **10,0** | - | **10.00** | **Atingiu Corte: Sim** |

---

## 3. Passada 3: Extração de Dados Aprofundada

### 3.1 Inventário Detalhado de Métricas e Instrumentos

| Métrica / Variável | Descrição | Como foi Utilizada na Prática |
| :--- | :--- | :--- |
| **Multiple Intelligence Exam Score** | Mede o perfil de inteligências múltiplas dominante do estudante para categorizá-lo em grupos (Analítico, Introspectivo ou Interativo) | Questionário aplicado na primeira etapa para classificar o perfil dependente do aluno |
| **Learner Profile Variables (Sex, Age, Year of study, GPA)** | Variáveis demográficas e acadêmicas independentes do estudante | Coletado via questionário de perfil do aluno no login para mapeamento e criação da base de padrões |
| **Science Technology Test Score** | Mede o desempenho de aprendizagem e conhecimento adquirido em conteúdos de ciências e tecnologia | Teste pré e pós-intervenção de 25 questões aplicado aos grupos experimentais |
| **Prediction Precision Percentage** | Mede a acurácia dos algoritmos de mineração de dados na previsão da habilidade e tipo de aprendizagem do aluno | Avaliação comparativa dos algoritmos J48, ID3 e Naïve Bayes na base de padrões |

### 3.2 Tabela Q1: Relação das Métricas com as Inteligências Múltiplas (TIM)

| Métrica | Inteligências Múltiplas Mapeadas | Como se Relaciona com a TIM |
| :--- | :--- | :--- |
| **Multiple Intelligence Exam Score** | Lógico-Matemática, Musical, Naturalista, Espacial/Visual, Intrapessoal, Linguística, Interpessoal, Corporal-Cinestésica | O questionário mapeia as nove inteligências de Gardner, dividindo-as em três grupos (Analítico, Introspectivo e Interativo) para direcionar o aluno a conteúdos de estudo de caso adequados ao seu perfil. |

### 3.3 Tabela Q2: Como o Processo de Adaptação Usou as Métricas

| Métrica(s) de Entrada | Técnica Computacional / IA | Mecanismo de Adaptação no Ambiente |
| :--- | :--- | :--- |
| **Multiple Intelligence Exam Score, Learner Profile Variables (GPA, Sex, Age)** | Mineração de dados utilizando algoritmos de árvore de decisão e classificação (J48, ID3 e Naïve Bayes) | Recomendação e entrega de conteúdo de estudo de caso personalizado (Analítico, Introspectivo ou Interativo) e ajuste dinâmico do caminho de aprendizagem (encurtando e acelerando para notas altas, ou fornecendo conteúdo adicional/revisão para notas mais baixas). |

### 3.4 Melhores Adaptações Identificadas no Contexto do Artigo

- **Recomendação de conteúdos baseados em estudos de caso categorizados por Inteligências Múltiplas com ajuste de trilha de aprendizagem**: Estudantes que utilizaram o sistema móvel de previsão e adaptação obtiveram pontuações médias significativamente maiores do que aqueles no sistema e-learning normal, com significância estatística de p < 0.05 em todos os três grupos avaliados (t = 7.577, 3.684 e 15.190).

### 3.5 Síntese Pedagógica e Técnica

* **Benefícios Reportados:** Ganhos pedagógicos comprovados com aumento estatisticamente significativo no desempenho dos estudantes em testes de conhecimento, além de maior personalização alinhada aos perfis cognitivos individuais dos alunos.
* **Desafios e Limitações:** Dificuldade em identificar e mapear conteúdos de e-learning tradicionais de acordo com a análise de Múltiplas Inteligências devido à variedade de cursos e disciplinas.
* **Neurodivergência e Acessibilidade:** Não abordado
