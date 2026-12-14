# Dossiê RSL: Artigo ID 39 - Optimization of Self-Learning in Computer Engineering Courses: An Intelligent Software System Supported by Artificial Neural Network and Vortex Optimization Algorithm

* **Arquivo:** `39 Optimization of self‐learning in Computer Engineering courses  An intelligent.pdf`
* **Título Oficial:** Optimization of Self-Learning in Computer Engineering Courses: An Intelligent Software System Supported by Artificial Neural Network and Vortex Optimization Algorithm
* **Autores:** Utku Kose, Ahmet Arslan
* **Ano:** 2017
* **Data do Processamento:** 2026-11-06T21:24:19.232Z

---

## 1. Passada 1: Triagem de Inclusão e Exclusão

* **Veredito da Triagem:** **Aprovado**

### Critérios de Inclusão (I01 - I05)
- **I01** (✅ Sim): Comput Appl Eng Educ 25:142–156, 2017
- **I02** (✅ Sim): Trabalho redigido em inglês.
- **I03** (✅ Sim): Computers Applications in Education
- **I04** (✅ Sim) [Nível: **Bom** - O estudo desenvolveu e utilizou um software web interativo customizado com múltiplos ambientes para professores, alunos e administradores, oferecendo trilhas e materiais pedagógicos adaptativos.]: The system has been developed as an ASP.Net MVC Web application, which has a responsive interface. In this way, it can be run easily on even different mobile devices. As general, it employs three types of environments designed separately for admins, teachers, and students.
- **I05** (✅ Sim) [Nível: **Excelente** - O estudo implementou mineração de dados educacionais, avaliações contínuas de aprendizado e modelagem baseada em redes neurais artificiais validadas estatisticamente e correlacionadas com as inteligências múltiplas de Gardner.]: In order to evaluate the success of the software system and effectiveness of the self-learning process done with it, a general evaluation has been performed along one term, with the contribution by students from computer engineering departments/programs. At this point, a total of 130 students from 2nd class have enrolled in the related process.

### Critérios de Exclusão (E01 - E04)
- **E01** (✅ Não): Trata-se de um estudo primário apresentando o desenvolvimento de um sistema de software original e avaliação experimental própria com estudantes.
- **E02** (✅ Não): Artigo publicado em periódico científico revisado por pares ('Received 14 August 2016; accepted 5 December 2016').
- **E03** (✅ Não): O estudo apresenta validação empírica com testes práticos e coleta de dados com 130 alunos divididos em grupos experimental e de controle.
- **E04** (✅ Não): Artigo formalmente publicado em periódico científico revisado por pares, sem qualquer aviso ou marca d'água de retratação.

---

## 2. Passada 2: Critérios de Qualidade (Score: 10.00 / 10.0)

| Critério | Peso | Grau (0/0.5/1.0) | Nota Obtida | Justificativa e Evidência do Artigo |
| :--- | :---: | :---: | :---: | :--- |
| **CQ 1 – Implementação efetiva da TIM** | 2,5 | 1 | 2.50 | O estudo operacionaliza de forma explícita e robusta a Teoria das Inteligências Múltiplas (TIM) por meio de um sistema de software inteligente. Os professores definem estados de múltiplos níveis de inteligência para cada material didático enviado. O sistema avalia os níveis de inteligência dos alunos utilizando um teste baseado no 'Rogers Indicator of Multiple Intelligences (RIMI)' e um modelo híbrido de Inteligência Artificial composto por uma Rede Neural Artificial (RNA) e o Algoritmo de Otimização de Vórtice (VOA) para direcionar os materiais mais adequados. |
| **CQ 2 – Abrangência teórica** | 2,5 | 1 | 2.50 | A fundamentação conceitual é sólida e baseada na literatura clássica de Howard Gardner (1983). O artigo conceitua claramente as oito inteligências distintas abordadas (linguística, musical, lógico-matemática, espacial, corporal-cinestésica, intrapessoal, interpersonal e natural) e explica detalhadamente como elas foram modeladas no estudo por meio de pesos, pontuações em escala de 0 a 100 e correspondência entre os perfis dos alunos e os materiais. |
| **CQ 3 – Qualidade metodológica da avaliação** | 2,0 | 1 | 2.00 | O rigor metodológico da avaliação empírica está plenamente descrito. O estudo envolveu uma amostra de 130 alunos do 2º ano divididos igualmente entre grupo experimental (65 alunos usando o software) e grupo controle (65 alunos com aulas presenciais tradicionais) em três cursos diferentes ('Object-Oriented Programming', 'Data Structures and Models', e 'Computer Networks'). Foram aplicadas métricas quantitativas de notas (com base em exames parciais e finais), além de avaliações de pertinência e questionários baseados na Escala Likert, analisados empiricamente. |
| **CQ 4 – Aplicação em contexto educacional real (AVA)** | 1,5 | 1 | 1.50 | O sistema foi aplicado em um contexto educacional real e formal, envolvendo estudantes universitários reais do departamento de engenharia da computação ao longo de um termo acadêmico completo. Foi desenvolvido como uma aplicação web ASP.Net MVC responsiva, funcionando como uma plataforma funcional de ensino e aprendizagem integrada às atividades acadêmicas. |
| **CQ 5 – Personalização ou adaptação ao aluno** | 1,5 | 1 | 1.50 | O ambiente demonstra capacidade de personalização ativa ao perfil do aluno. Através da infraestrutura de IA (RNA e VOA), o sistema cruza os níveis de inteligência instantâneos identificados do aluno com os níveis de inteligência associados aos materiais didáticos cadastrados pelos professores, calculando uma porcentagem de escolha para determinar e recomendar dinamicamente qual material deve ser exibido na interface. |
| **TOTAL PONDERADO** | **10,0** | - | **10.00** | **Atingiu Corte: Sim** |

---

## 3. Passada 3: Extração de Dados Aprofundada

### 3.1 Tabela Unificada (Q1): Métricas, Uso Prático e Relação Explícita com a TIM

| Nome Original (Artigo) | Nome (PT) | Tipo | Descrição | Como foi Utilizada | RQs | Relação TIM Explícita? | Inteligências TIM | Como se Relaciona & Evidência |
| :--- | :--- | :--- | :--- | :--- | :---: | :---: | :--- | :--- |
| `Níveis de Inteligências Múltiplas (RIMI Test)` | **Níveis de Inteligências Múltiplas (RIMI Test)** | - | Avaliação dos perfis e pontuações do estudante nas 8 inteligências múltiplas de Gardner (Linguística, Musical, Lógico-Matemática, Espacial, Corporal-Cinestésica, Intrapessoal, Interpessoal, Naturalista) em uma escala numérica de 0 a 100. | Coletado por meio de questionário psicométrico (The Rogers Indicator of Multiple Intelligences - RIMI) contendo 56 declarações respondidas em escala Likert de 5 pontos. | Q1 | Legado (não classificado) | Linguística, Musical, Lógico-Matemática, Espacial/Visual, Corporal-Cinestésica, Intrapessoal, Interpessoal, Naturalista | O questionário RIMI mapeia diretamente os escores dos estudantes nas 8 inteligências múltiplas de Gardner, que são utilizados pelo sistema inteligente para correlacionar o perfil do aluno com as tags de inteligência associadas a cada material didático pelos professores. |
| `Feedback de Pertinência de Material` | **Feedback de Pertinência de Material** | - | Avaliação subjetiva do aluno sobre o grau de adequação do material didático fornecido em relação aos seus interesses e dominância de inteligência. | Coletado por meio de botões na interface do software ('I Approve', 'No Idea', 'Disapprove') exibidos após a visualização de cada material de estudo. | Q1 | Legado (não classificado) | - | - |
| `Notas de Desempenho Acadêmico (Sucesso Escolar)` | **Notas de Desempenho Acadêmico (Sucesso Escolar)** | - | Mensuração do rendimento acadêmico dos estudantes nas disciplinas técnicas avaliadas (Programação Orientada a Objetos, Estruturas de Dados e Modelos, Redes de Computadores). | Calculado através de avaliações institucionais formais (somatório de 40% da nota da prova parcial/visa e 60% da nota do exame final), considerando aprovados os alunos com média igual ou superior a 60. | Q1 | Legado (não classificado) | - | - |
| `Erro Quadrático Médio (MSE) para Treinamento de IA` | **Erro Quadrático Médio (MSE) para Treinamento de IA** | - | Métrica de desempenho técnico utilizada para avaliar a precisão do modelo de inteligência artificial durante o treinamento e validação. | Calculada estatisticamente comparando os valores de saída obtidos pela rede neural artificial em relação aos valores de saída desejados/esperados no conjunto de dados. | Q1 | Legado (não classificado) | - | - |

### 3.2 Tabela Q2: Processo de Adaptação Orientado a Métricas

| Métrica(s) de Entrada (Nome Original) | Técnica Computacional / IA | Mecanismo de Adaptação no Ambiente |
| :--- | :--- | :--- |
| **Níveis de Inteligências Múltiplas (RIMI Test), Tags de Inteligência Múltipla dos Materiais** | Rede Neural Artificial (ANN) treinada pelo Algoritmo de Otimização por Vórtice (Vortex Optimization Algorithm - VOA) | O sistema compara os escores instantâneos de inteligência múltipla do aluno com os níveis exigidos e definidos pelos professores para cada material didático, selecionando e exibindo na interface os materiais mais ótimos e compatíveis com o perfil do estudante. |

### 3.3 Melhores Adaptações / Resultados Identificados no Artigo

- **Personalização dinâmica de materiais didáticos baseada na correspondência entre o perfil de inteligências múltiplas do estudante (via ANN-VOA) e os metadados dos conteúdos (textos, vídeos, animações, ferramentas interativas e áudios).**: O grupo experimental que utilizou o sistema inteligente obteve melhor desempenho em todas as três disciplinas técnicas avaliadas em comparação ao grupo de controle (ex: média de 74.49 vs 52.41 em Programação Orientada a Objetos; 76.17 vs 58.49 em Redes de Computadores), além de altas taxas de aprovação e aprovação majoritária dos materiais na avaliação de pertinência.

### 3.4 Q3 — Síntese Pedagógica e Técnica (Reportada pelo Artigo)

* **Benefícios Reportados pelos Autores:** Os principais benefícios reportados incluem a otimização significativa do processo de autoaprendizagem em disciplinas técnicas e abstratas difíceis de engenharia da computação, melhora expressiva no desempenho acadêmico e nas notas dos alunos, aumento da autoconfiança, engajamento e satisfação geral dos estudantes, além de validação técnica superior do algoritmo VOA em comparação com outros algoritmos bioinspirados (PSO, GA, CS, FA, BA).
* **Desafios e Limitações Reconhecidos pelos Autores:** O estudo aponta a necessidade de interfaces mais sociais (integração com ferramentas de redes sociais para comunicação entre usuários e professores) e o cuidado metodológico necessário para controlar fatores ambientais externos durante a avaliação experimental de longo prazo.

### 3.5 Avaliação Crítica do Avaliador (Problemas e Limitações Percebidos no Artigo)

_Nenhum problema verificável adicional identificado pelo avaliador._

### 3.6 Q4 — Neurodivergência e Acessibilidade Cognitiva

Não abordado
