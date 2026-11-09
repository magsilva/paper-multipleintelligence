# Dossiê RSL: Artigo ID 5 - An Artificial Neural Networks based Software System for Improved Learning Experience

* **Arquivo:** `5 An_Artificial_Neural_Networks_Based_Software_System_for_Improved_Learning_Experience.pdf`
* **Título Oficial:** An Artificial Neural Networks based Software System for Improved Learning Experience
* **Autores:** Utku Kose
* **Ano:** 2013
* **Data do Processamento:** 2026-11-09T21:05:51.185Z

---

## 1. Passada 1: Triagem de Inclusão e Exclusão

* **Veredito da Triagem:** **Aprovado**

### Critérios de Inclusão (I01 - I05)
- **I01** (✅ Sim): 2013 12th International Conference on Machine Learning and Applications
- **I02** (✅ Sim): Trabalho redigido inteiramente em inglês.
- **I03** (✅ Sim): 2013 12th International Conference on Machine Learning and Applications
- **I04** (✅ Sim) [Nível: **Bom** - O sistema consiste em uma aplicação web desenvolvida via tecnologia ASP.Net MVC 4 combinada com plataforma baseada em inteligência artificial para o processo de aprendizagem.]: The application used by students is some kind of Web application, which has been developed via ASP.Net MVC 4 technology whereas the one used by teacher(s) is a Windows-Form based application
- **I05** (✅ Sim) [Nível: **Bom** - O estudo extrai e analisa dados práticos de desempenho e interação (como notas e níveis de inteligências múltiplas avaliados por redes neurais) correlacionando-os empiricamente no ambiente digital.]: The Artificial Neural Networks structure is mainly fed with answers that were given for a specially designed Multiple Intelligences test and this data is also combined with some other ones like examination grades, or points given by the course teacher for each student.

### Critérios de Exclusão (E01 - E04)
- **E01** (✅ Não): O estudo apresenta uma pesquisa primária com desenvolvimento de software próprio e avaliação empírica com grupos experimental e de controle.
- **E02** (✅ Não): Artigo publicado em anais de conferência internacional com revisão por pares (IEEE).
- **E03** (✅ Não): O estudo apresenta validação empírica e testes práticos com 100 alunos divididos em grupo experimental e controle.
- **E04** (✅ Não): Artigo publicado formalmente nos anais da IEEE sem aviso de retratação.

---

## 2. Passada 2: Critérios de Qualidade (Score: 10.00 / 10.0)

| Critério | Peso | Grau (0/0.5/1.0) | Nota Obtida | Justificativa e Evidência do Artigo |
| :--- | :---: | :---: | :---: | :--- |
| **CQ 1 – Implementação efetiva da TIM** | 2,5 | 1 | 2.50 | O estudo descreve detalhadamente a operacionalização da Teoria das Inteligências Múltiplas (TIM) através de um sistema baseado em Redes Neurais Artificiais. O sistema utiliza dados de um teste de inteligências múltiplas (RIMI) combinados com notas e avaliações de professores para determinar o status de aprendizagem do aluno e alimentar a interface com conteúdos apropriados. |
| **CQ 2 – Abrangência teórica** | 2,5 | 1 | 2.50 | A fundamentação teórica é sólida, baseando-se nos conceitos de Howard Gardner sobre as Inteligências Múltiplas (mencionando explicitamente as 8 inteligências distintas: linguística, musical, lógico-matemática, espacial, corporal-cinestésica, intrapessoal, interpersonal e naturalística) e na literatura de Redes Neurais Artificiais. |
| **CQ 3 – Qualidade metodológica da avaliação** | 2,0 | 1 | 2.00 | A avaliação empírica possui alto rigor metodológico, envolvendo uma amostra total de 100 estudantes divididos igualmente em grupo experimental (utilizando o software) e grupo controle (ensino tradicional face a face). O estudo utilizou métricas quantitativas (notas de exames, porcentagem de aprovação, média, mediana e desvio padrão) e apresentou resultados comparativos claros. |
| **CQ 4 – Aplicação em contexto educacional real (AVA)** | 1,5 | 1 | 1.50 | O sistema foi aplicado em um contexto educacional real durante um ano letivo completo na Universidade de Usak, Turquia, com estudantes reais de graduação cursando a disciplina de 'Programação Visual'. A aplicação ocorreu em paralelo com as aulas presenciais utilizando uma plataforma web desenvolvida em ASP.Net MVC 4. |
| **CQ 5 – Personalização ou adaptação ao aluno** | 1,5 | 1 | 1.50 | O ambiente demonstra capacidade de adaptação e personalização ao perfil do aluno por meio de sua infraestrutura inteligente de Redes Neurais Artificiais. O sistema avalia os níveis de inteligências múltiplas e o desempenho nas atividades para ajustar e exibir os conteúdos de curso mais adequados ao status e às preferências de aprendizagem de cada estudante. |
| **TOTAL PONDERADO** | **10,0** | - | **10.00** | **Atingiu Corte: Sim** |

---

## 3. Passada 3: Extração de Dados Aprofundada

### 3.1 Inventário Detalhado de Métricas e Instrumentos

| Métrica / Variável | Descrição | Como foi Utilizada na Prática |
| :--- | :--- | :--- |
| **Níveis de Inteligências Múltiplas (RIMI)** | Avaliação dos perfis dos alunos com base na Teoria das Inteligências Múltiplas de Howard Gardner, medindo 8 tipos de inteligência através de 56 declarações. | Questionário psicométrico (The Rogers Indicator of Multiple Intelligences – RIMI) respondido pelos alunos em escala Likert de 5 pontos. |
| **Notas de exames (Visa e Final)** | Desempenho acadêmico quantitativo do estudante nas avaliações formais da disciplina. | Testes de conhecimento e exames tradicionais (compostos por 40% de exames de visto e 60% de exames finais). |
| **Pontos atribuídos pelo professor** | Avaliação qualitativa/quantitativa adicional fornecida pelo instrutor para cada estudante. | Atribuição direta pelo professor no sistema com base no acompanhamento pedagógico. |
| **Contagem de visualizações (View count)** | Métrica de engajamento que registra o número de acessos aos conteúdos de curso. | Logs de sistema coletados automaticamente pelo ambiente web. |
| **Tempo gasto no conteúdo (Spend time values)** | Métrica de engajamento que mede a duração da interação do aluno com cada material de estudo. | Logs de sistema coletados automaticamente pelo ambiente web. |

### 3.2 Tabela Q1: Relação das Métricas com as Inteligências Múltiplas (TIM)

| Métrica | Inteligências Múltiplas Mapeadas | Como se Relaciona com a TIM |
| :--- | :--- | :--- |
| **Níveis de Inteligências Múltiplas (RIMI)** | Linguística, Lógico-Matemática, Espacial/Visual, Musical, Corporal-Cinestésica, Interpessoal, Intrapessoal, Naturalista | O questionário RIMI mapeia diretamente as oito inteligências de Gardner. Os valores obtidos alimentam a rede neural para determinar o status de aprendizagem e filtrar os conteúdos de acordo com as afinidades e pontos fortes cognitivos dos alunos, especialmente adaptados para cursos voltados ao visual programming. |

### 3.3 Tabela Q2: Como o Processo de Adaptação Usou as Métricas

| Métrica(s) de Entrada | Técnica Computacional / IA | Mecanismo de Adaptação no Ambiente |
| :--- | :--- | :--- |
| **Níveis de Inteligências Múltiplas (RIMI), Notas de exames, Pontos do professor** | Redes Neuronais Artificiais (RNA) usando o modelo Multilayer Perceptron com aprendizagem supervisionada | Ajuste automático do fluxo de conteúdos de aprendizagem exibidos na interface do aluno, entregando materiais compatíveis com o status de inteligência e desempenho determinados pela rede neural. |

### 3.4 Melhores Adaptações Identificadas no Contexto do Artigo

- **Filtragem e recomendação de conteúdos baseados nos perfis de Inteligências Múltiplas combinados com o desempenho acadêmico via Redes Neurais Artificiais.**: O grupo experimental que utilizou o sistema obteve uma taxa de aprovação de 80% em comparação com 48% do grupo controle, além de uma média de notas superior (78,13 contra 53,20).

### 3.5 Síntese Pedagógica e Técnica

* **Benefícios Reportados:** Melhoria significativa no desempenho acadêmico dos alunos, aumento na taxa de aprovação na disciplina de Programação Visual, maior engajamento e percepção positiva dos estudantes em relação à adequação dos conteúdos aos seus interesses.
* **Desafios e Limitações:** A necessidade de conhecimento técnico avançado em Redes Neurais Artificiais por parte dos professores caso desejem reconfigurar ou criar novas estruturas de avaliação do zero.
* **Neurodivergência e Acessibilidade:** Não abordado
