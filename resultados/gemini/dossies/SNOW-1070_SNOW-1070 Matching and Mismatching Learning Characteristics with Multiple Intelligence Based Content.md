# Dossiê RSL: Artigo ID SNOW-1070 - Matching and Mismatching Learning Characteristics with Multiple Intelligence Based Content

* **Arquivo:** `SNOW-1070 Matching and Mismatching Learning Characteristics with Multiple Intelligence Based Content.pdf`
* **Título Oficial:** Matching and Mismatching Learning Characteristics with Multiple Intelligence Based Content
* **Autores:** Declan Kelly, Brendan Tangney
* **Ano:** 2004
* **Data do Processamento:** 2026-11-23T11:34:36.268Z

---

## 1. Passada 1: Triagem de Inclusão e Exclusão

* **Veredito da Triagem:** **Aprovado**

### Critérios de Inclusão (I01 - I05)
- **I01** (✅ Sim): Publicado em 2004 (conforme referências de publicações anteriores dos autores citadas no texto e padrão de anais de conferência AH'2004).
- **I02** (✅ Sim): Trabalho redigido em inglês.
- **I03** (✅ Sim): Publicado em anais de conferência (Proceedings of the 3’rd International Conference on Adaptive Hypermedia and Adaptive Web-based systems - AH’2004).
- **I04** (✅ Sim) [Nível: **Bom** - O estudo utiliza o EDUCE, um sistema tutor inteligente adaptativo customizado que apresenta conteúdos baseados na Teoria das Inteligências Múltiplas e oferece múltiplos recursos de aprendizagem e estratégias de apresentação.]: EDUCE is an adaptive intelligent educational system that addresses these challenges by using Gardner’s theory of Multiple Intelligences (MI) as the basis for dynamically modelling learning characteristics and for designing instructional material.
- **I05** (✅ Sim) [Nível: **Excelente** - O estudo extrai e analisa dados empíricos detalhados de interação, perfis dinâmicos de inteligências múltiplas (gerados por algoritmo Naïve Bayes a partir de logs e escolhas), histórico de navegação, ganho de aprendizagem por pré e pós-testes e atividade de aprendizagem.]: Other information also stored in the student model includes the navigation history, the time spent on each learning unit, answers to interactive questions and feedback given by the student on navigation choices... The dynamic student model is generated from a set of navigational and temporal features that act as behavioural indicators of the student’s learning characteristics.

### Critérios de Exclusão (E01 - E04)
- **E01** (✅ Não): Trata-se de um estudo primário apresentando um experimento empírico original ('This paper describes the results of an empirical study').
- **E02** (✅ Não): Artigo completo publicado em anais de conferência científica revisada por pares, não sendo relatório técnico ou artigo de opinião.
- **E03** (✅ Não): O estudo apresenta validação empírica e testes práticos com 47 estudantes em ambiente escolar ('47 boys from one mixed ability school participated in the study').
- **E04** (✅ Não): Artigo formal publicado em conferência acadêmica sem qualquer aviso ou marca d'água de retratação.

---

## 2. Passada 2: Critérios de Qualidade (Score: 10.00 / 10.0)

| Critério | Peso | Grau (0/0.5/1.0) | Nota Obtida | Justificativa e Evidência do Artigo |
| :--- | :---: | :---: | :---: | :--- |
| **CQ 1 – Implementação efetiva da TIM** | 2,5 | 1 | 2.50 | O estudo operacionaliza a Teoria das Inteligências Múltiplas (TIM) de forma concreta através do sistema EDUCE. O software utiliza quatro inteligências (Logical/Mathematical, Verbal/Linguistic, Visual/Spatial e Musical/Rhythmic) para criar conjuntos distintos de recursos de aprendizagem para cada unidade de ensino, validados por especialistas. |
| **CQ 2 – Abrangência teórica** | 2,5 | 1 | 2.50 | A fundamentação conceitual baseia-se solidamente na literatura de Gardner/TIM e no MIDAS MI inventory para determinar o perfil estático dos alunos. O artigo conceitua claramente as inteligências abordadas e detalha como foram modeladas no estudo e empregadas no design instrucional. |
| **CQ 3 – Qualidade metodológica da avaliação** | 2,0 | 1 | 2.00 | O rigor metodológico da avaliação empírica é explicitamente detalhado, envolvendo 47 estudantes, delineamento misto entre/dentro dos sujeitos, pré-testes e pós-testes para medir o ganho de aprendizagem relativo, além de análises estatísticas formais utilizando ANOVA mista bi-fatorial. |
| **CQ 4 – Aplicação em contexto educacional real (AVA)** | 1,5 | 1 | 1.50 | A aplicação prática ocorreu em contexto educacional real e autêntico com estudantes reais (47 meninos de 12 a 14 anos) integrados ao currículo e horário normal de aulas de uma escola, utilizando uma plataforma funcional de ensino baseada na web (EDUCE). |
| **CQ 5 – Personalização ou adaptação ao aluno** | 1,5 | 1 | 1.50 | O sistema EDUCE demonstra forte capacidade de adaptação e personalização ao perfil do aluno, ajustando ativamente a experiência por meio de estratégias de apresentação (mais preferidos vs. menos preferidos) e níveis de escolha (Single, Inventory, Dynamic), este último utilizando um modelo dinâmico baseado em interações e no algoritmo Naïve Bayes. |
| **TOTAL PONDERADO** | **10,0** | - | **10.00** | **Atingiu Corte: Sim** |

---

## 3. Passada 3: Extração de Dados Aprofundada

### 3.1 Tabela Unificada (Q1): Métricas, Uso Prático e Relação Explícita com a TIM

| Nome Original (Artigo) | Nome (PT) | Tipo | Descrição | Como foi Utilizada | RQs | Relação TIM Explícita? | Inteligências TIM | Como se Relaciona & Evidência |
| :--- | :--- | :--- | :--- | :--- | :---: | :---: | :--- | :--- |
| `Relative Learning Gain` | **Relative Learning Gain** | - | Ganho relativo de aprendizagem calculado pela diferença entre a pontuação do pós-teste e do pré-teste dividida pela pontuação do pré-teste. | Testes de conhecimento (pré-teste e pós-teste) compostos por 10 questões de múltipla escolha aplicados antes e depois da utilização dos tutoriais no sistema EDUCE. | Q1 | Legado (não classificado) | Linguística, Lógico-Matemática, Espacial/Visual, Musical | O ganho de aprendizagem foi mensurado em tutoriais de ciências que continham materiais instrucionais divididos com base nas quatro inteligências (verbal/linguística, lógico-matemática, visual/espacial e musical/rítmica). |
| `Learning Activity Level` | **Learning Activity Level** | - | Medida da atividade de aprendizagem baseada no perfil de navegação e na porcentagem de recursos disponíveis utilizados. | Logs de sistema contendo rastreamento de painéis visitados, número de recursos utilizados, reutilização de recursos específicos e direção da navegação. | Q1 | Legado (não classificado) | Linguística, Lógico-Matemática, Espacial/Visual, Musical | A atividade de navegação reflete como os estudantes interagem com os diferentes recursos baseados em inteligências múltiplas (seja acessando materiais preferidos ou não preferidos). |
| `MIDAS MI Inventory Score` | **MIDAS MI Inventory Score** | - | Perfil estático das inteligências múltiplas do estudante avaliando suas preferências dominantes. | Questionário psicométrico (MIDAS MI Inventory) respondido pelos alunos antes de iniciarem os tutoriais. | Q1 | Legado (não classificado) | Linguística, Lógico-Matemática, Espacial/Visual, Musical | Mapeia diretamente a inteligência dominante do aluno de acordo com a Teoria das Inteligências Múltiplas, categorizando o perfil estático para personalização de conteúdo. |
| `Prior Ability` | **Prior Ability** | - | Conhecimento prévio do aluno na disciplina. | Notas obtidas em testes de classe anteriores fornecidos pela escola. | Q1 | Legado (não classificado) | - | - |

### 3.2 Tabela Q2: Processo de Adaptação Orientado a Métricas

| Métrica(s) de Entrada (Nome Original) | Técnica Computacional / IA | Mecanismo de Adaptação no Ambiente |
| :--- | :--- | :--- |
| **MIDAS MI Inventory Score** | Regras de decisão baseadas no perfil estático de inteligências múltiplas | Apresentação inicial de um recurso de aprendizagem específico (correspondente ao mais ou menos preferido) em um sistema de escolha única ou com inventário de retorno. |
| **Navigational and temporal features (logs de interação)** | Algoritmo de Naive Bayes (motor preditivo do EDUCE) | Atualização dinâmica do modelo do aluno para determinar automaticamente os recursos mais e menos preferidos com base no comportamento online e direcionar a apresentação inicial do conteúdo. |

### 3.3 Melhores Adaptações / Resultados Identificados no Artigo

- **Estratégia de apresentação direcionando alunos para materiais menos preferidos (Least Preferred Presentation Strategy)**: O ganho relativo médio de aprendizagem na condição menos preferida (M=76.2) foi estatisticamente e significativamente maior do que na condição mais preferida (M=38.9), especialmente beneficiando alunos com baixos níveis de atividade de aprendizagem.

### 3.4 Q3 — Síntese Pedagógica e Técnica (Reportada pelo Artigo)

* **Benefícios Reportados pelos Autores:** O estudo demonstrou que sistemas adaptativos baseados em inteligências múltiplas podem influenciar positivamente o desempenho de alunos com baixos níveis de atividade acadêmica ao desafiá-los com conteúdos fora de sua zona de conforto (recursos não preferidos), promovendo maior ganho de aprendizagem.
* **Desafios e Limitações Reconhecidos pelos Autores:** O tamanho da amostra foi restrito a 47 meninos de uma única escola, com divisão desigual entre os grupos experimentais (especialmente no grupo dinâmico com 9 participantes), e os efeitos dos níveis de escolha (Single, Inventory, Dynamic) não apresentaram significância estatística conclusiva.

### 3.5 Avaliação Crítica do Avaliador (Problemas e Limitações Percebidos no Artigo)

_Nenhum problema verificável adicional identificado pelo avaliador._

### 3.6 Q4 — Neurodivergência e Acessibilidade Cognitiva

Não abordado
