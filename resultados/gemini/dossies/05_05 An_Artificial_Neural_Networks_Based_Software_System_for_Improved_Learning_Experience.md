# Dossiê RSL: Artigo ID 05 - An Artificial Neural Networks based Software System for Improved Learning Experience

* **Arquivo:** `05 An_Artificial_Neural_Networks_Based_Software_System_for_Improved_Learning_Experience.pdf`
* **Título Oficial:** An Artificial Neural Networks based Software System for Improved Learning Experience
* **Autores:** Utku Kose
* **Ano:** 2013
* **Data do Processamento:** 2026-11-06T21:10:56.513Z

---

## 1. Passada 1: Triagem de Inclusão e Exclusão

* **Veredito da Triagem:** **Aprovado**

### Critérios de Inclusão (I01 - I05)
- **I01** (✅ Sim): 2013 12th International Conference on Machine Learning and Applications
- **I02** (✅ Sim): Trabalho redigido em inglês.
- **I03** (✅ Sim): 2013 12th International Conference on Machine Learning and Applications
- **I04** (✅ Sim) [Nível: **Bom** - O estudo desenvolveu um software educacional próprio baseado em web (Learner's Platform e Expert's Platform) com funcionalidades pedagógicas e adaptativas.]: The application used by students is some kind of Web application, which has been developed via ASP.Net MVC 4 technology whereas the one used by teacher(s) is a Windows-Form based application...
- **I05** (✅ Sim) [Nível: **Bom** - O sistema coleta dados de testes de Inteligências Múltiplas (RIMI) e métricas de desempenho para alimentar uma rede neural artificial e ajustar o processo de aprendizagem, além de avaliar empiricamente os resultados.]: The Artificial Neural Networks structure is mainly fed with answers that were given for a specially designed Multiple Intelligences test and this data is also combined with some other ones like examination grades, or points given by the course teacher for each student.

### Critérios de Exclusão (E01 - E04)
- **E01** (✅ Não): Trata-se de um estudo primário apresentando o desenvolvimento de um novo sistema de software e sua avaliação experimental com 100 estudantes.
- **E02** (✅ Não): Artigo publicado em anais de conferência internacional (IEEE) com processo formal de revisão por pares.
- **E03** (✅ Não): O estudo apresenta validação empírica e testes práticos: 'The software system has been used along one academic term to obtain findings regarding to an experimental evaluation approach. In this context, a total of 100 students... have formed experimental and control groups'.
- **E04** (✅ Não): Artigo publicado formalmente pelo IEEE sem qualquer aviso ou marca d'água de retratação.

---

## 2. Passada 2: Critérios de Qualidade (Score: 10.00 / 10.0)

| Critério | Peso | Grau (0/0.5/1.0) | Nota Obtida | Justificativa e Evidência do Artigo |
| :--- | :---: | :---: | :---: | :--- |
| **CQ 1 – Implementação efetiva da TIM** | 2,5 | 1 | 2.50 | O estudo implementa de forma concreta e robusta a Teoria das Inteligências Múltiplas (TIM) através de um sistema de software com infraestrutura baseada em Redes Neurais Artificiais (RNA). As respostas dos alunos a um teste de inteligências múltiplas (RIMI) alimentam o sistema para determinar o status de aprendizagem e filtrar os conteúdos de curso adequados, conforme descrito: 'The Artificial Neural Networks structure is mainly fed with answers that were given for a specially designed Multiple Intelligences test'. |
| **CQ 2 – Abrangência teórica** | 2,5 | 1 | 2.50 | A fundamentação conceitual é sólida na literatura de Howard Gardner, conceituando claramente as oito inteligências distintas (Linguística, Musical, Lógico-matemática, Espacial, Cinestésico-corporal, Intrapessoal, Interpessoal e Naturalista) e explicando como essas dimensões foram modeladas e avaliadas por meio de testes e redes neurais no sistema. |
| **CQ 3 – Qualidade metodológica da avaliação** | 2,0 | 1 | 2.00 | O rigor metodológico da avaliação empírica é detalhado, descrevendo uma amostra de 100 estudantes divididos igualmente em grupo experimental (utilizando o software) e grupo controle (ensino tradicional). O estudo apresenta métricas estatísticas formais, incluindo média, mediana e desvio padrão das notas de aprovação, conforme demonstrado na Tabela I. |
| **CQ 4 – Aplicação em contexto educacional real (AVA)** | 1,5 | 1 | 1.50 | O sistema foi aplicado em um contexto educacional real e autêntico ao longo de um termo acadêmico completo com estudantes universitários reais da Universidade de Usak, Turquia, matriculados na disciplina de 'Visual Programming', utilizando uma plataforma web funcional desenvolvida em ASP.Net MVC 4. |
| **CQ 5 – Personalização ou adaptação ao aluno** | 1,5 | 1 | 1.50 | O ambiente demonstra capacidade de personalização ativa da experiência de aprendizagem. O sistema avalia os níveis de inteligência múltipla e as atividades do aluno para recomendar e exibir os conteúdos de curso apropriados ao seu perfil e status de aprendizagem determinados pelo mecanismo inteligente: 'stored course contents are then viewed to the active student, according to his / her learning status determined by the system'. |
| **TOTAL PONDERADO** | **10,0** | - | **10.00** | **Atingiu Corte: Sim** |

---

## 3. Passada 3: Extração de Dados Aprofundada

### 3.1 Inventário Detalhado de Métricas e Instrumentos

| Métrica / Variável | Descrição | Como foi Utilizada na Prática |
| :--- | :--- | :--- |
| **Níveis de Inteligências Múltiplas (RIMI)** | Pontuações obtidas nas 8 dimensões da Teoria das Inteligências Múltiplas com base no teste The Rogers Indicator of Multiple Intelligences (RIMI). | Questionário psicométrico aplicado periodicamente aos alunos na plataforma, cujas respostas (escala Likert de 5 pontos para 56 declarações) servem de entrada para a rede neural. |
| **Notas de Exames e Avaliações** | Desempenho acadêmico quantitativo dos alunos em exames (provas parciais/visa e exames finais) ou testes especiais. | Registros acadêmicos e notas inseridas pelos professores para compor a avaliação e os limites de desempenho no sistema. |
| **Contagem de Visualizações (View Count)** | Número de vezes que o aluno acessou ou visualizou um determinado conteúdo de curso. | Logs de sistema coletados automaticamente pela plataforma para rastrear a atividade e o engajamento do aluno. |
| **Tempo Gasto (Spend Time)** | Quantidade de tempo gasta pelo aluno em cada conteúdo de curso ou durante toda a sessão de estudo. | Logs de sistema coletados pela plataforma para monitorar o progresso e o envolvimento temporal do estudante. |

### 3.2 Tabela Q1: Relação das Métricas com as Inteligências Múltiplas (TIM)

| Métrica | Inteligências Múltiplas Mapeadas | Como se Relaciona com a TIM |
| :--- | :--- | :--- |
| **Níveis de Inteligências Múltiplas (RIMI)** | Linguística, Lógico-Matemática, Espacial/Visual, Musical, Corporal-Cinestésica, Interpessoal, Intrapessoal, Naturalista | A métrica avalia diretamente o perfil de dominância de cada uma das oito inteligências de Gardner, permitindo que o sistema classifique o status de aprendizagem do aluno para adequar os conteúdos. |

### 3.3 Tabela Q2: Como o Processo de Adaptação Usou as Métricas

| Métrica(s) de Entrada | Técnica Computacional / IA | Mecanismo de Adaptação no Ambiente |
| :--- | :--- | :--- |
| **Níveis de Inteligências Múltiplas (RIMI), Notas de Exames e Avaliações** | Rede Neural Artificial baseada no modelo Multilayer Perceptron (MLP) com aprendizado supervisionado | O sistema processa as respostas do teste de inteligências múltiplas e notas de exames para determinar o status de aprendizagem do aluno e filtrar/fornecer os conteúdos de curso mais adequados ao seu perfil. |

### 3.4 Melhores Adaptações Identificadas no Contexto do Artigo

- **Filtragem e exibição de conteúdos alinhados aos perfis de inteligências múltiplas dos alunos**: O grupo experimental que utilizou o sistema baseado em Inteligências Múltiplas obteve uma taxa de aprovação de 80% (comparado a 48% do grupo controle) e uma média de notas superior (78,13 contra 53,20).

### 3.5 Síntese Pedagógica e Técnica

* **Benefícios Reportados:** Melhoria significativa no desempenho acadêmico e na taxa de aprovação dos alunos, além de maior engajamento e percepção positiva de que os conteúdos eram adequados aos seus interesses e preferências de aprendizagem.
* **Desafios e Limitações:** A necessidade de conhecimento técnico avançado por parte dos professores para criar ou ajustar estruturas de redes sociais/neurais e definir parâmetros complexos caso decidan alterar o modelo padrão.
* **Neurodivergência e Acessibilidade:** Não abordado
