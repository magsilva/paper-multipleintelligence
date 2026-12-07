# Extração Manual — Artigo 39

* **ID do Artigo:** 39
* **Arquivo PDF:** `39 Optimization of self‐learning in Computer Engineering courses  An intelligent.pdf`
* **Título:** Optimization of Self-Learning in Computer Engineering Courses: An Intelligent Software System Supported by Artificial Neural Network and Vortex Optimization Algorithm
* **Autores:** Utku Kose e Ahmet Arslan (2017) - Computer Applications in Engineering Education (Wiley)

---

## Q1 — Métricas, Logs e Dados de Interação Educacional

* **Origem dos dados:** Sistema de software educacional inteligente em nuvem desenvolvido em ASP.NET MVC e C#, voltado ao autoestudo (self-learning) em cursos de Engenharia de Computacao.
* **Instrumento de avaliacao da TIM:**
  - Utiliza o teste psicometrico padronizado RIMI (The Rogers Indicator of Multiple Intelligences) composto por 56 afirmacoes (7 afirmacoes para cada uma das 8 inteligencias de Gardner), respondidas em escala Likert de 5 pontos: 1 (Raramente), 2 (Ocasionalmente), 3 (As vezes), 4 (Geralmente) e 5 (Quase sempre).
  - Permite a insercao de novas afirmacoes e dados de treino complementares pela interface do professor.
* **Metricas de interacao e logs extraidos pelo sistema:**
  - Respostas pontuais e pontuacoes obtidas no teste RIMI.
  - Tempo decorrido (elapsed time) na visualizacao dos materiais de estudo.
  - Frequencia/numero de visualizacoes de cada material pelo aluno.
  - Feedback de pertinencia em tempo real: o aluno registra a adequacao do material ao seu perfil por meio de 3 botoes na interface ("I Approve", "No Idea" e "Disapprove") antes de avancar.
  - Desempenho academico formal: notas obtidas nos exames intermediarios (visa - peso 40%) e finais (final - peso 60%).
* **Metadados dos materiais:**
  - Os professores associam a cada recurso educacional cadastrado (textos, imagens, ferramentas interativas/animacoes, videos e audios) valores de 0 a 100 para cada uma das 8 inteligencias da TIM.

## Q2 — Processamento para Personalização e Adaptação

* **Arquitetura de Inteligencia Artificial Hibrida (ANN + VOA):**
  1. Modelo de Rede Neural Artificial (ANN): A topologia padrao conta com 56 neuronios na camada de entrada (um para cada questao do RIMI), 2 camadas ocultas com 30 neuronios cada (funcao de ativacao sigmoidal) e 8 neuronios na camada de saida, que geram escores de 0 a 100 para cada tipo de inteligencia.
  2. Treinamento pelo Algoritmo de Otimizacao de Vortice (VOA): Em vez da retropropagacao tradicional (Back-Propagation), o VOA (algoritmo bio-inspirado de enxame) e utilizado para ajustar os pesos e bias da rede neural. Ele minimiza o Erro Quadratico Medio (MSE) com alta velocidade computacional e evita minimos locais por meio da eliminacao de particulas fracas e convergencia dinamica de vortice.
  3. Mecanismo Inteligente de Correspondencia (Material-Student Matching): O sistema compara o vetor dos niveis de inteligencia do aluno gerado pela ANN com os valores atribuidos aos materiais didaticos cadastrados.
  4. Calculo da porcentagem de escolha: Considera a similaridade dos niveis de inteligencia, diferencas entre os mesmos tipos de inteligencia, frequencia de visualizacoes previas e singularidade do formato do conteudo para recomendar e exibir o material mais adequado ao aluno.

## Q3 — Principais Desafios e Benefícios (Pedagogia e Engenharia)

* **Beneficios:**
  - Pedagogico: Otimizacao comprovada do autoestudo em disciplinas tecnicas abstratas e complexas. O grupo experimental superou significativamente o grupo controle em media final e taxa de aprovacao nas 3 materias testadas: Programacao Orientada a Objetos (media 74,49 vs. 52,41; 49/65 aprovados vs. 30/65), Estruturas de Dados e Modelos (media 61,96 vs. 49,52; 39/65 vs. 27/65) e Redes de Computadores (media 76,17 vs. 58,49; 53/65 vs. 37/65). Melhora expressiva da autoconfianca e satisfacao dos estudantes.
  - Engenharia de Software / IA: O VOA demonstrou convergencia e taxas de erro (MSE) substancialmente menores no treinamento e validacao da rede neural quando comparado a outros algoritmos consagrados (PSO, Algoritmo Genetico, Cuckoo Search, Firefly Algorithm e Bat Algorithm). Arquitetura em C#/ASP.NET MVC modular, veloz e responsiva a dispositivos moveis.
* **Desafios:**
  - Engenharia: Necessidade de calibrar a quantidade de neuronios e camadas ocultas para manter a estabilidade do sistema sem elevar o tempo de processamento; dependencia do cadastro e classificacao manual previa dos perfis de inteligencia dos materiais pelos professores.
  - Pedagogico: Dependencia de um teste psicometrico longo inicial (56 itens do RIMI), demandando esforco explicito do estudante em vez de uma identificacao passiva invisivel por logs de cliques; ausencia de recursos de interacao social e comunicacao entre os alunos, apontada como uma das principais demandas na pesquisa de feedback.

## Q4 — Contemplação de Estudantes Neurodivergentes

* **Nao atende:** O artigo nao menciona nem aborda requisitos de estudantes com perfis neurodivergentes (como Autismo, TDAH ou Dislexia).
* A validacao experimental foi conduzida com 130 alunos regulares do 2º ano de cursos de Engenharia de Computacao (65 no grupo experimental e 65 no grupo controle), selecionados intencionalmente com desempenhos academicos previos equivalentes para isolar interferencias externas.
