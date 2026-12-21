# Comparação Lado a Lado: Extração Manual vs. Gemini vs. Anthropic

Gerado em: 2026-12-14T14:38:30.072Z

## Resumo de Cobertura dos Artigos de Referência

- **Total de artigos com extração manual:** 10
- **Extração disponível em ambas as IAs (Gemini + Anthropic):** 0
- **Extração disponível apenas no Gemini:** 0
- **Extração disponível apenas na Anthropic:** 0
- **Sem extração em nenhuma IA (rejeitados antes da Passada 3):** 10

| ID | Manual | Gemini | Anthropic |
| :---: | :---: | :--- | :--- |
| 4 | ✅ | ❌ Indisponível (Aprovado) | ❌ Indisponível (Aprovado) |
| 11 | ✅ | ❌ Indisponível (Aprovado) | ❌ Indisponível (Rejeitado) |
| 16 | ✅ | ❌ Indisponível (Aprovado) | ❌ Indisponível (Aprovado) |
| 25 | ✅ | ❌ Indisponível (Rejeitado) | ❌ Indisponível (Rejeitado) |
| 27 | ✅ | ❌ Indisponível (Aprovado) | ❌ Indisponível (Rejeitado) |
| 34 | ✅ | ❌ Indisponível (Aprovado) | ❌ Indisponível (Rejeitado) |
| 39 | ✅ | ❌ Indisponível (Aprovado) | ❌ Indisponível (Aprovado) |
| 43 | ✅ | ❌ Indisponível (Aprovado) | ❌ Indisponível (Aprovado) |
| 65 | ✅ | ❌ Indisponível (Aprovado) | ❌ Indisponível (Rejeitado) |
| 88 | ✅ | ❌ Indisponível (Aprovado) | ❌ Indisponível (Aprovado) |

---

## Artigo 4 — Boosting Performance Classification of Multiple Intelligence Learning Styles in Learning Management System Using Feature Extraction Technique

* **Referência Manual:** `referencia/extracoes_manuais/artigo_04.md`
* **Gemini:** Não chegou à Passada 3 (Triagem: Aprovado, Qualidade: 9.25/10).
* **Anthropic:** Não chegou à Passada 3 (Triagem: Aprovado, Qualidade: 7.00/10).

### Q1 — Métricas, logs, dados de interação e relação com a TIM

#### 📘 Extração Manual
* **Origem dos dados:** Logs brutos do Moodle de 66 estudantes universitarios ao longo de 3 meses de curso online.
* **Campos brutos de log:** Horario (time), contexto do evento (event context), componente (component), nome do evento (event name), descricao (description) e endereco IP.
* **Metricas comportamentais (22 atributos consolidados):**
  1. Tempo de permanencia (Time spent - sufixo `_T`): Duracao gasta em cada tipo de atividade.
  2. Frequencia de interacao (Number of accesses - sufixo `_N`): Quantidade de cliques e acessos executados.
* **Mapeamento para as 5 inteligencias da TIM analisadas:**
  - Logico-Matematica: Tempo e acessos na resolucao de tarefas com formulacao de problemas (Att01_T, Att01_N) e foruns sobre modelos logicos (Att02_T, Att02_N).
  - Verbal-Linguistica: Tempo e acessos a livros e textos virtuais (Att03_T, Att03_N) e arquivos de audio/guias via URL (Att04_T, Att04_N).
  - Visual-Espacial: Tempo e acessos a apresentacoes PPT e PDFs (Att05_T, Att05_N), simulacoes em foruns/blogs/quizzes (Att06_T, Att06_N) e gravacoes de aulas (Att07_T, Att07_N).
  - Interpessoal: Tempo e acessos em foruns colaborativos de discussao de problemas (Att08_T, Att08_N) e conclusoes de debates via URL (Att09_T, Att09_N).
  - Intrapessoal: Tempo e acessos em tarefas individuais de reflexao/ planejamento (Att10_T, Att10_N) e introspeccao no blog (Att11_T, Att11_N).
* **Rotulacao (Ground Truth):** Inventario de inteligencias multiplas de Walter McKenzie respondido pelos alunos.

#### 🔷 Gemini
_Indisponível (Não chegou à Passada 3 (Triagem: Aprovado, Qualidade: 9.25/10).)_

#### 🟠 Anthropic
_Indisponível (Não chegou à Passada 3 (Triagem: Aprovado, Qualidade: 7.00/10).)_

### Q2 — Processamento dos dados para personalização e adaptação

#### 📘 Extração Manual
* **Etapas do processamento:**
  1. Pre-processamento: Limpeza, transformacao, integracao e reducao dos logs.
  2. Tratamento de desbalanceamento: Aplicacao de SMOTE-Tomek nos dados de treino (gera sinteticos para classes raras e elimina ruidos na fronteira de decisao).
  3. Reducao de dimensionalidade: Uso de SVD (Decomposicao em Valores Singulares) e ICA (Analise de Componentes Independentes) para reduzir a complexidade dos 22 atributos.
  4. Classificacao: Modelos de Machine Learning (SVM, Random Forest e K-NN) com validacao cruzada estratificada em 10 dobras (10-fold cross-validation).
* **Limitacao de adaptacao:** O estudo foca estritamente na deteccao e classificacao do perfil cognitivo. Nao implementa nem avalia a entrega adaptativa de conteudos ou mudanca de trilhas em tempo real no Moodle.

#### 🔷 Gemini
_Indisponível (Não chegou à Passada 3 (Triagem: Aprovado, Qualidade: 9.25/10).)_

#### 🟠 Anthropic
_Indisponível (Não chegou à Passada 3 (Triagem: Aprovado, Qualidade: 7.00/10).)_

### Q3 — Principais desafios e benefícios (pedagogia e engenharia)

#### 📘 Extração Manual
* **Beneficios:**
  - Engenharia/ML: Elevou a acuracia historica da TIM em e-learning. O SVM com SVD atingiu 83,33% de acuracia, 83% de precisao, 83% de recall e 83% de F1-Score (ganho de 10,30% em relacao a literatura previa), enquanto o Random Forest com SVD alcancou 80,11% de acuracia.
  - Pedagogica: Permite diagnosticar estilos de aprendizagem de forma passiva e automatica pelo comportamento real, sem sobrecarregar o aluno apenas com questionarios.
* **Desafios:**
  - Desbalanceamento de classes: Discrepancia real no volume de dados entre inteligencias (ex.: 21 intrapessoais vs. 6 visuais na base inicial).
  - Alta dimensionalidade: Grande numero de atributos correlacionados, exigindo tecnicas de extracao de caracteristicas (SVD/ICA).
  - Dados nao normais: Os atributos comportamentais falharam no teste de normalidade de Shapiro-Wilk, exigindo testes estatisticos nao parametricos (Wilcoxon signed-rank).
  - Dificuldade de captura online: Inteligencias como corporal-cinestesica e musical foram excluidas por serem inviaveis de rastrear em logs de LMS comum.

#### 🔷 Gemini
_Indisponível (Não chegou à Passada 3 (Triagem: Aprovado, Qualidade: 9.25/10).)_

#### 🟠 Anthropic
_Indisponível (Não chegou à Passada 3 (Triagem: Aprovado, Qualidade: 7.00/10).)_

### Q4 — Contemplação de estudantes neurodivergentes

#### 📘 Extração Manual
_Vazio_

#### 🔷 Gemini
_Indisponível (Não chegou à Passada 3 (Triagem: Aprovado, Qualidade: 9.25/10).)_

#### 🟠 Anthropic
_Indisponível (Não chegou à Passada 3 (Triagem: Aprovado, Qualidade: 7.00/10).)_

---

## Artigo 11 — 11 Identification of the Learning Behavior of the Students for Education Personalization.pdf

* **Referência Manual:** `referencia/extracoes_manuais/artigo_11.md`
* **Gemini:** Não chegou à Passada 3 (Triagem: Aprovado, Qualidade: 5.00/10).
* **Anthropic:** Não atendeu ao critério inclusivo I05 (Nível: Ruim)

### Q1 — Métricas, logs, dados de interação e relação com a TIM

#### 📘 Extração Manual
Frequência e média de participação,
a ordem (precedência) de acesso às atividades,
o tempo gasto em cada tarefa,
o número de vezes que uma atividade foi ignorada,
monitora logs como a quantidade de logins no LMS, postagens em fóruns, notas obtidas nas avaliações e as contribuições do aluno em trabalhos em grupo,
rastreados através das interações em tipos específicos de atividades: fóruns, tarefas curriculares (assignments), aulas práticas, questionários (quizzes), anotações de aula e acesso a recursos da web.

#### 🔷 Gemini
_Indisponível (Não chegou à Passada 3 (Triagem: Aprovado, Qualidade: 5.00/10).)_

#### 🟠 Anthropic
_Indisponível (Não atendeu ao critério inclusivo I05 (Nível: Ruim))_

### Q2 — Processamento dos dados para personalização e adaptação

#### 📘 Extração Manual
Conjunto de regras lógicas baseadas em limites (thresholds) predefinidos para determinar o interesse e o nível de engajamento do estudante em atividades específicas,
após identificar a afinidade com a atividade, esse dado de interesse é multiplicado por valores de classificação (ratings) associados aos diferentes estilos e preferências de aprendizagem,
o sistema soma as taxas obtidas e seleciona o estilo de aprendizagem atrelado à pontuação máxima calculada (Max),
os fatores de sobreposição são comparados para determinar o estilo final baseado no valor mais alto,
conclui-se que, com base nesse perfil processado, o ambiente virtual de aprendizagem (VLE) fará a adaptação sugerindo tipos variados de atividades para customizar o objeto de aprendizagem, entregando o conteúdo de maneira interativa e moldada aos interesses do estudante.

#### 🔷 Gemini
_Indisponível (Não chegou à Passada 3 (Triagem: Aprovado, Qualidade: 5.00/10).)_

#### 🟠 Anthropic
_Indisponível (Não atendeu ao critério inclusivo I05 (Nível: Ruim))_

### Q3 — Principais desafios e benefícios (pedagogia e engenharia)

#### 📘 Extração Manual
Os autores expõem um desafio voltado ao desenvolvimento de software, reconhecendo a incapacidade técnica de extrair preferências de certos modelos de forma puramente algorítmica pelos logs do sistema e-learning, exigindo uma integração forçada com metodologias de coleta estática (questionários),
enfatiza que o principal benefício de focar no estilo de aprendizagem individual e customizar a plataforma é a expectativa de atingir o ganho máximo de conhecimento por cada aluno de maneira igualitária,
benefício prático de aumentar a motivação do aluno na resolução de atividades.

#### 🔷 Gemini
_Indisponível (Não chegou à Passada 3 (Triagem: Aprovado, Qualidade: 5.00/10).)_

#### 🟠 Anthropic
_Indisponível (Não atendeu ao critério inclusivo I05 (Nível: Ruim))_

### Q4 — Contemplação de estudantes neurodivergentes

#### 📘 Extração Manual
_Vazio_

#### 🔷 Gemini
_Indisponível (Não chegou à Passada 3 (Triagem: Aprovado, Qualidade: 5.00/10).)_

#### 🟠 Anthropic
_Indisponível (Não atendeu ao critério inclusivo I05 (Nível: Ruim))_

---

## Artigo 16 — Practical Teaching of Music Curriculum in Colleges and Universities Based on Multiple Intelligences Theory

* **Referência Manual:** `referencia/extracoes_manuais/artigo_16.md`
* **Gemini:** Não chegou à Passada 3 (Triagem: Aprovado, Qualidade: 10.00/10).
* **Anthropic:** Não chegou à Passada 3 (Triagem: Aprovado, Qualidade: 5.00/10).

### Q1 — Métricas, logs, dados de interação e relação com a TIM

#### 📘 Extração Manual
* **Origem dos dados:** Plataforma informatizada de ensino em nuvem (smart classroom/cloud web application) integrada ao modelo de sala de aula invertida (modo 8+8) em curso de piano universitario.
* **Metricas e logs de interacao extraidos:**
  - Respostas e pontuacoes em testes/quizzes formativos (R_ji).
  - Parametros de resolucao modelados probabilisticamente: fator de descuido/desatencao (s_i) e fator de acerto ao acaso/adivinhacao (g_i).
  - Dificuldade (lambda_0k) e discriminacao (lambda_1k) dos pontos de conhecimento musical avaliados.
  - Feedback de pre-leitura, conclusao de tarefas e envio de gravacoes/ atividades na plataforma.
* **Avaliacao multidimensional de habilidades musicais (pre e pos-teste):**
  - Harmonia de teclado (A), arranjo de cancoes (B), combinacao de tocar e cantar (C), teoria musical (D), percepcao auditiva (E), memoria ritmica (F), memoria melodica (G) e capacidade de reconhecimento de notas.
  - Dimensoes de necessidades de conteudo: dificuldade, amplitude, profundidade do conhecimento e atividades de aprendizagem.
* **Relacao com a TIM:** A teoria de Gardner (focando nas inteligencias musical, linguistica, corporal-cinestesica e espacial) atua como fundamento pedagogico para desenhar as atividades praticas e multimodais, enquanto o sistema digital extrai o desempenho nos testes para diagnosticar o nivel cognitivo do estudante.

#### 🔷 Gemini
_Indisponível (Não chegou à Passada 3 (Triagem: Aprovado, Qualidade: 10.00/10).)_

#### 🟠 Anthropic
_Indisponível (Não chegou à Passada 3 (Triagem: Aprovado, Qualidade: 5.00/10).)_

### Q2 — Processamento dos dados para personalização e adaptação

#### 📘 Extração Manual
* **Pipeline de processamento e recomendacao inteligente:**
  1. Diagnostico cognitivo (Modelo Fuzzy-CDF): Utiliza modelo de diagnostico cognitivo baseado em Teoria de Resposta ao Item e logica fuzzy para calcular o grau de pertencimento (alpha_ij) do aluno a cada ponto de conhecimento k e estimar seu nivel de dominio real (eta_ji).
  2. Deteccao de lacunas: Define um limiar (mu) para filtrar e isolar o conjunto de pontos de conhecimento nao dominados (ng).
  3. Sequenciamento de conteudo (Algoritmo Apriori): Minera regras de associacao (A => B) e conjuntos de itens frequentes entre os pontos nao dominados, estruturando a sequencia logica ideal de aprendizagem.
  4. Recomendacao personalizada (Otimizacao por Enxame de Particulas - PSO): Aplica algoritmo de inteligencia coletiva com estrategia de perturbacao global (Nbest) e atualizacao da pior particula para buscar e recomendar os recursos instrucionais mais adequados no repositorio.
* **Adaptacao do percurso:**
  - Ocorre em tres momentos: pre-aula (push personalizado de microaulas e leituras), durante a aula (resolucao direcionada de duvidas e tarefas colaborativas) e pos-aula (tarefas e aconselhamento estratificados por nivel de proficiencia).

#### 🔷 Gemini
_Indisponível (Não chegou à Passada 3 (Triagem: Aprovado, Qualidade: 10.00/10).)_

#### 🟠 Anthropic
_Indisponível (Não chegou à Passada 3 (Triagem: Aprovado, Qualidade: 5.00/10).)_

### Q3 — Principais desafios e benefícios (pedagogia e engenharia)

#### 📘 Extração Manual
* **Beneficios:**
  - Pedagogico: Ganhos estatisticamente significativos em relacao ao ensino tradicional (media final de 92,33 vs. 82,12 pontos; ganho de 10,21 pontos). Melhora substancial em arranjo de cancoes (+9,74 pts), tocar e cantar (+11,10 pts) e reconhecimento de notas (diferenca media de 8,4 no grupo experimental vs. 2,6 no controle). Estimula a sensibilidade ao timbre, altura e compasso.
  - Engenharia/Sistemas: Integracao bem-sucedida entre diagnostico cognitivo probabilistico/fuzzy (Fuzzy-CDF), mineracao de regras de associacao (Apriori) e busca heuristica (PSO) para recomendacao automatizada.
* **Desafios:**
  - Pedagogico: O modelo tradicional de sala de aula invertida costuma gerar descompasso entre o ensino do professor e a aprendizagem autônoma do aluno caso nao haja um suporte adaptativo preciso; o ensino de piano exige coordenacao motora fina e percepcao auditiva dificeis de isolar digitalmente.
  - Engenharia/Sistemas: Tratamento da incerteza e ruido nas respostas dos alunos (chute e descuido); convergencia prematura em minimos locais no algoritmo de enxame de particulas (resolvida pela adicao de perturbacoes estocasticas); complexidade computacional para associar grafos de conhecimento musical a perfis individuais em tempo util.

#### 🔷 Gemini
_Indisponível (Não chegou à Passada 3 (Triagem: Aprovado, Qualidade: 10.00/10).)_

#### 🟠 Anthropic
_Indisponível (Não chegou à Passada 3 (Triagem: Aprovado, Qualidade: 5.00/10).)_

### Q4 — Contemplação de estudantes neurodivergentes

#### 📘 Extração Manual
_Vazio_

#### 🔷 Gemini
_Indisponível (Não chegou à Passada 3 (Triagem: Aprovado, Qualidade: 10.00/10).)_

#### 🟠 Anthropic
_Indisponível (Não chegou à Passada 3 (Triagem: Aprovado, Qualidade: 5.00/10).)_

---

## Artigo 25 — 25 An intelligent tutoring system for new student model using fuzzy soft set-based hybrid optimization algorithm.pdf

* **Referência Manual:** `referencia/extracoes_manuais/artigo_25.md`
* **Gemini:** Não atendeu ao critério inclusivo I04 (Nível: Ruim); Não atendeu ao critério inclusivo I05 (Nível: Ruim)
* **Anthropic:** Não atendeu ao critério inclusivo I04 (Nível: Ruim)

### Q1 — Métricas, logs, dados de interação e relação com a TIM

#### 📘 Extração Manual
Não faz extração de métricas,
usa um dataset constituido por um conjunto de dados composto por 17 atributos (estilos de pensamento, inteligências múltiplas e traços de personalidade),
não existindo qualquer rastreio de cliques, tempo de acesso ou interação num ambiente virtual de aprendizagem para este modelo em particular.

#### 🔷 Gemini
_Indisponível (Não atendeu ao critério inclusivo I04 (Nível: Ruim); Não atendeu ao critério inclusivo I05 (Nível: Ruim))_

#### 🟠 Anthropic
_Indisponível (Não atendeu ao critério inclusivo I04 (Nível: Ruim))_

### Q2 — Processamento dos dados para personalização e adaptação

#### 📘 Extração Manual
Na fase de Fuzzificação, os valores brutos ou precisos (crisp) dos dados psicológicos de entrada são convertidos em variáveis linguísticas ou graus de pertinência, dando origem a conjuntos fuzzy,
seguidamente, o modelo utiliza estes conjuntos fuzzy para formular os chamados conjuntos fuzzy soft,
na fase de redução de atributos, o sistema submete os dados a um algoritmo de otimização híbrido denominado HFPSGWO (que funde a Otimização por Enxame de Partículas com a Otimização por Alcateia de Lobos Cinzentos) para detetar interdependências complexas e eliminar parâmetros redundantes sem perder os traços vitais,
por fim, com base no conjunto de atributos reduzidos, o modelo calcula o "rank" (classificação) dos estudantes para avaliar as suas capacidades de pensamento e potencial bio-psicológico antes da aprendizagem, permitindo que o Sistema de Tutoria Inteligente (ITS) consiga efetuar as decisões adequadas em torno dos percursos educativos.

#### 🔷 Gemini
_Indisponível (Não atendeu ao critério inclusivo I04 (Nível: Ruim); Não atendeu ao critério inclusivo I05 (Nível: Ruim))_

#### 🟠 Anthropic
_Indisponível (Não atendeu ao critério inclusivo I04 (Nível: Ruim))_

### Q3 — Principais desafios e benefícios (pedagogia e engenharia)

#### 📘 Extração Manual
Gerar um "rank" de alunos a partir de dados comportamentais é uma tarefa altamente complexa devido à abundância de atributos psicológicos,
se a redução destes dados for feita sem considerar a elevada interdependência e a incerteza das variáveis psicométricas, ocorre a perda de informações cruciais que afetam a exatidão da classificação final,
o próprio volume da geração maciça de dados em plataformas educacionais constitui um obstáculo exigente,
correlacionar a teoria das Inteligências Múltiplas com estilos de aprendizagem permite que os estudantes expandam a sua base cognitiva, conectando novas informações com mais eficácia.

#### 🔷 Gemini
_Indisponível (Não atendeu ao critério inclusivo I04 (Nível: Ruim); Não atendeu ao critério inclusivo I05 (Nível: Ruim))_

#### 🟠 Anthropic
_Indisponível (Não atendeu ao critério inclusivo I04 (Nível: Ruim))_

### Q4 — Contemplação de estudantes neurodivergentes

#### 📘 Extração Manual
_Vazio_

#### 🔷 Gemini
_Indisponível (Não atendeu ao critério inclusivo I04 (Nível: Ruim); Não atendeu ao critério inclusivo I05 (Nível: Ruim))_

#### 🟠 Anthropic
_Indisponível (Não atendeu ao critério inclusivo I04 (Nível: Ruim))_

---

## Artigo 27 — 27 Serious_Games_and_Their_Effect_Improving_Attention.pdf

* **Referência Manual:** `referencia/extracoes_manuais/artigo_27.md`
* **Gemini:** Não chegou à Passada 3 (Triagem: Aprovado, Qualidade: 9.25/10).
* **Anthropic:** Não atendeu ao critério inclusivo I05 (Nível: Ruim)

### Q1 — Métricas, logs, dados de interação e relação com a TIM

#### 📘 Extração Manual
Número de respostas corretas,
o tempo de jogo,
a precisão do usuário nos diferentes minijogos,
o método Tree of Intelligences (ToI) capta essas interações em tempo real para alimentar um algoritmo capaz de medir o desempenho e modelar o perfil de inteligências do indivíduo.

#### 🔷 Gemini
_Indisponível (Não chegou à Passada 3 (Triagem: Aprovado, Qualidade: 9.25/10).)_

#### 🟠 Anthropic
_Indisponível (Não atendeu ao critério inclusivo I05 (Nível: Ruim))_

### Q2 — Processamento dos dados para personalização e adaptação

#### 📘 Extração Manual
Processados por um algoritmo que traça o perfil de inteligências do jogador,
utiliza esses dados para fornecer informações contínuas sobre o perfil do aluno e oferecer pistas ("clues" ou "advice") que ajudam a fortalecer as áreas em que o aluno tem facilidade,
utilizando essas habilidades como base para compensar e melhorar as áreas mais fracas de forma simultânea.

#### 🔷 Gemini
_Indisponível (Não chegou à Passada 3 (Triagem: Aprovado, Qualidade: 9.25/10).)_

#### 🟠 Anthropic
_Indisponível (Não atendeu ao critério inclusivo I05 (Nível: Ruim))_

### Q3 — Principais desafios e benefícios (pedagogia e engenharia)

#### 📘 Extração Manual
Permite a criação de um design instrucional de videogames comerciais com objetivos pedagógicos bem definidos sem sacrificar o entretenimento,
o uso de narrativas atrativas aumenta o nível de engajamento do aluno, o que garante a imersão, melhora o esforço motivacional, as emoções positivas e o desempenho atencional,
o principal desafio teórico e de campo reportado é que ainda há poucas pesquisas estabelecendo a relação entre videogames, inteligências múltiplas e processos de aprendizagem,
a avaliação da eficácia apresenta divergências, pois encontrou-se uma baixa correspondência entre os ganhos medidos por testes de desempenho e as melhorias comportamentais relatadas no cotidiano pelos pais.

#### 🔷 Gemini
_Indisponível (Não chegou à Passada 3 (Triagem: Aprovado, Qualidade: 9.25/10).)_

#### 🟠 Anthropic
_Indisponível (Não atendeu ao critério inclusivo I05 (Nível: Ruim))_

### Q4 — Contemplação de estudantes neurodivergentes

#### 📘 Extração Manual
_Vazio_

#### 🔷 Gemini
_Indisponível (Não chegou à Passada 3 (Triagem: Aprovado, Qualidade: 9.25/10).)_

#### 🟠 Anthropic
_Indisponível (Não atendeu ao critério inclusivo I05 (Nível: Ruim))_

---

## Artigo 34 — 34 Multiple intelligences and video games Assessment and intervention with TOI software.pdf

* **Referência Manual:** `referencia/extracoes_manuais/artigo_34.md`
* **Gemini:** Não chegou à Passada 3 (Triagem: Aprovado, Qualidade: 10.00/10).
* **Anthropic:** Não atendeu ao critério inclusivo I05 (Nível: Ruim)

### Q1 — Métricas, logs, dados de interação e relação com a TIM

#### 📘 Extração Manual
Extrai e analisa dados no final de cada sessão,
incluindo o número de sucessos (acertos) e erros,
o tempo total de jogo,
a precisão do jogador,
os elementos de gamificação ("gamma elements", como troféus e moedas virtuais recolhidos).

#### 🔷 Gemini
_Indisponível (Não chegou à Passada 3 (Triagem: Aprovado, Qualidade: 10.00/10).)_

#### 🟠 Anthropic
_Indisponível (Não atendeu ao critério inclusivo I05 (Nível: Ruim))_

### Q2 — Processamento dos dados para personalização e adaptação

#### 📘 Extração Manual
O sistema processa os dados estabelecendo uma pontuação ponderada que depende de o jogo mobilizar uma dada inteligência de forma primária ou secundária,
a pontuação é comparada em tempo real com o registo de outros utilizadores, originando percentis e um gráfico que mostra as inteligências mais e menos desenvolvidas,
a partir deste perfil, o software fornece feedback com conselhos e recomendações para potenciar as áreas fortes e melhorar as fracas, sugerindo o uso de atividades complementares (analógicas e digitais).

#### 🔷 Gemini
_Indisponível (Não chegou à Passada 3 (Triagem: Aprovado, Qualidade: 10.00/10).)_

#### 🟠 Anthropic
_Indisponível (Não atendeu ao critério inclusivo I05 (Nível: Ruim))_

### Q3 — Principais desafios e benefícios (pedagogia e engenharia)

#### 📘 Extração Manual
Videojogos e técnicas de gamificação proporciona um ambiente de aprendizagem natural e motivador, onde a avaliação ocorre sem que os alunos tenham a perceção de estarem a ser testados,
permite também introduzir objetivos educativos sem sacrificar o entretenimento,
revelou-se o desafio de ajustar a dificuldade mecânica de certos jogos (como o "Electric colours" e o "Mathlon") para garantir uma distribuição normal dos resultados e evitar enviesamentos de género,
os autores relatam uma grande dificuldade em avaliar as inteligências intra e interpessoal através do software,
o desafio de validar as métricas psicometricamente (através de testes test-retest) e a necessidade de criar programas analógicos complementares para assegurar uma intervenção fiável.

#### 🔷 Gemini
_Indisponível (Não chegou à Passada 3 (Triagem: Aprovado, Qualidade: 10.00/10).)_

#### 🟠 Anthropic
_Indisponível (Não atendeu ao critério inclusivo I05 (Nível: Ruim))_

### Q4 — Contemplação de estudantes neurodivergentes

#### 📘 Extração Manual
_Vazio_

#### 🔷 Gemini
_Indisponível (Não chegou à Passada 3 (Triagem: Aprovado, Qualidade: 10.00/10).)_

#### 🟠 Anthropic
_Indisponível (Não atendeu ao critério inclusivo I05 (Nível: Ruim))_

---

## Artigo 39 — Optimization of Self-Learning in Computer Engineering Courses: An Intelligent Software System Supported by Artificial Neural Network and Vortex Optimization Algorithm

* **Referência Manual:** `referencia/extracoes_manuais/artigo_39.md`
* **Gemini:** Não chegou à Passada 3 (Triagem: Aprovado, Qualidade: 10.00/10).
* **Anthropic:** Não chegou à Passada 3 (Triagem: Aprovado, Qualidade: 7.75/10).

### Q1 — Métricas, logs, dados de interação e relação com a TIM

#### 📘 Extração Manual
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

#### 🔷 Gemini
_Indisponível (Não chegou à Passada 3 (Triagem: Aprovado, Qualidade: 10.00/10).)_

#### 🟠 Anthropic
_Indisponível (Não chegou à Passada 3 (Triagem: Aprovado, Qualidade: 7.75/10).)_

### Q2 — Processamento dos dados para personalização e adaptação

#### 📘 Extração Manual
* **Arquitetura de Inteligencia Artificial Hibrida (ANN + VOA):**
  1. Modelo de Rede Neural Artificial (ANN): A topologia padrao conta com 56 neuronios na camada de entrada (um para cada questao do RIMI), 2 camadas ocultas com 30 neuronios cada (funcao de ativacao sigmoidal) e 8 neuronios na camada de saida, que geram escores de 0 a 100 para cada tipo de inteligencia.
  2. Treinamento pelo Algoritmo de Otimizacao de Vortice (VOA): Em vez da retropropagacao tradicional (Back-Propagation), o VOA (algoritmo bio-inspirado de enxame) e utilizado para ajustar os pesos e bias da rede neural. Ele minimiza o Erro Quadratico Medio (MSE) com alta velocidade computacional e evita minimos locais por meio da eliminacao de particulas fracas e convergencia dinamica de vortice.
  3. Mecanismo Inteligente de Correspondencia (Material-Student Matching): O sistema compara o vetor dos niveis de inteligencia do aluno gerado pela ANN com os valores atribuidos aos materiais didaticos cadastrados.
  4. Calculo da porcentagem de escolha: Considera a similaridade dos niveis de inteligencia, diferencas entre os mesmos tipos de inteligencia, frequencia de visualizacoes previas e singularidade do formato do conteudo para recomendar e exibir o material mais adequado ao aluno.

#### 🔷 Gemini
_Indisponível (Não chegou à Passada 3 (Triagem: Aprovado, Qualidade: 10.00/10).)_

#### 🟠 Anthropic
_Indisponível (Não chegou à Passada 3 (Triagem: Aprovado, Qualidade: 7.75/10).)_

### Q3 — Principais desafios e benefícios (pedagogia e engenharia)

#### 📘 Extração Manual
* **Beneficios:**
  - Pedagogico: Otimizacao comprovada do autoestudo em disciplinas tecnicas abstratas e complexas. O grupo experimental superou significativamente o grupo controle em media final e taxa de aprovacao nas 3 materias testadas: Programacao Orientada a Objetos (media 74,49 vs. 52,41; 49/65 aprovados vs. 30/65), Estruturas de Dados e Modelos (media 61,96 vs. 49,52; 39/65 vs. 27/65) e Redes de Computadores (media 76,17 vs. 58,49; 53/65 vs. 37/65). Melhora expressiva da autoconfianca e satisfacao dos estudantes.
  - Engenharia de Software / IA: O VOA demonstrou convergencia e taxas de erro (MSE) substancialmente menores no treinamento e validacao da rede neural quando comparado a outros algoritmos consagrados (PSO, Algoritmo Genetico, Cuckoo Search, Firefly Algorithm e Bat Algorithm). Arquitetura em C#/ASP.NET MVC modular, veloz e responsiva a dispositivos moveis.
* **Desafios:**
  - Engenharia: Necessidade de calibrar a quantidade de neuronios e camadas ocultas para manter a estabilidade do sistema sem elevar o tempo de processamento; dependencia do cadastro e classificacao manual previa dos perfis de inteligencia dos materiais pelos professores.
  - Pedagogico: Dependencia de um teste psicometrico longo inicial (56 itens do RIMI), demandando esforco explicito do estudante em vez de uma identificacao passiva invisivel por logs de cliques; ausencia de recursos de interacao social e comunicacao entre os alunos, apontada como uma das principais demandas na pesquisa de feedback.

#### 🔷 Gemini
_Indisponível (Não chegou à Passada 3 (Triagem: Aprovado, Qualidade: 10.00/10).)_

#### 🟠 Anthropic
_Indisponível (Não chegou à Passada 3 (Triagem: Aprovado, Qualidade: 7.75/10).)_

### Q4 — Contemplação de estudantes neurodivergentes

#### 📘 Extração Manual
_Vazio_

#### 🔷 Gemini
_Indisponível (Não chegou à Passada 3 (Triagem: Aprovado, Qualidade: 10.00/10).)_

#### 🟠 Anthropic
_Indisponível (Não chegou à Passada 3 (Triagem: Aprovado, Qualidade: 7.75/10).)_

---

## Artigo 43 — Videogames: Multisensory Incentives Boosting Multiple Intelligences in Primary Education

* **Referência Manual:** `referencia/extracoes_manuais/artigo_43.md`
* **Gemini:** Não chegou à Passada 3 (Triagem: Aprovado, Qualidade: 9.25/10).
* **Anthropic:** Não chegou à Passada 3 (Triagem: Aprovado, Qualidade: 7.25/10).

### Q1 — Métricas, logs, dados de interação e relação com a TIM

#### 📘 Extração Manual
* **Origem dos dados:** Jogo serio/videogame educativo 3D "Naraba World" (Micronet) implementado no 1º ciclo do Ensino Primario (1º e 2º anos) ao longo de 7 meses (25 sessoes semanais de 1 hora).
* **Instrumento de avaliacao da TIM (Pre e Pos-teste):**
  - Questionario de Avaliacao das Inteligencias Multiplas de Prieto e Ferrándiz (2001), composto por 80 itens (10 itens para cada uma das 8 inteligencias de Gardner) avaliados em escala de 4 niveis: 1 (Muito baixo), 2 (Baixo), 3 (Alto) e 4 (Muito alto).
* **Metricas qualitativas e dados de interacao no jogo:**
  - Grade de analise de conteudo do jogo (Del Moral, 2004) mapeando 40 missoes lúdicas distribuidas em tres areas curriculares: Conhecimento do Meio (19), Matematica (12) e Educacao Artistica (9).
  - Interacoes fisicas e motoras registradas por observacao participante: destreza e precisao motora com perifericos (teclado e mouse), personalizacao e manipulacao de avatar 3D (cabelo, pele, roupas), resolucao de quebra-cabecas rotativos, labirintos e calculos mentais.
  - Coleta de dados complementares via observacao participante em sala de aula e entrevistas semiestruturadas com as professoras/tutoras.
* **Ausencia de telemetria digital:** O videogame nao registra logs automaticos nem armazena telemetria de cliques em banco de dados; a avaliacao da TIM baseia-se no instrumento psicometrico externo e na observacao.

#### 🔷 Gemini
_Indisponível (Não chegou à Passada 3 (Triagem: Aprovado, Qualidade: 9.25/10).)_

#### 🟠 Anthropic
_Indisponível (Não chegou à Passada 3 (Triagem: Aprovado, Qualidade: 7.25/10).)_

### Q2 — Processamento dos dados para personalização e adaptação

#### 📘 Extração Manual
* **Processamento dos dados:**
  - Analise estatistica multivariada descritiva e inferencial realizada no software SPSS v.18, aplicando o teste t de Student para amostras independentes e pareadas comparando as medicoes de Fase I (Outubro - Pre-teste) e Fase II (Maio - Pos-teste).
* **Mecanismo de adaptacao do percurso:**
  - Ausencia de adaptacao algoritmica/dinamica: O software "Naraba World" nao possui modelo de estudante (Student Model) nem algoritmos de IA/ML para alterar ou recomendar percursos em tempo real.
  - Adaptacao pedagogica curricular externa: As professoras utilizaram um guia ad hoc que articulava cada missao do jogo aos conteudos curriculares oficiais e as inteligencias correspondentes. O jogo contempla niveis de dificuldade predefinidos de acordo com faixas etarias, mas a progressao e estatica e orientada pela estrutura das ilhas virtuais.

#### 🔷 Gemini
_Indisponível (Não chegou à Passada 3 (Triagem: Aprovado, Qualidade: 9.25/10).)_

#### 🟠 Anthropic
_Indisponível (Não chegou à Passada 3 (Triagem: Aprovado, Qualidade: 7.25/10).)_

### Q3 — Principais desafios e benefícios (pedagogia e engenharia)

#### 📘 Extração Manual
* **Beneficios:**
  - Pedagogico: Aumento generalizado nos escores de todas as 8 inteligencias, com ganhos estatisticamente significativos em tres delas: Logico-Matematica (calculo mental, quebra-cabecas, sequencias logicas, pensamento abstrato; p < 0.05), Viso-Espacial (labirintos, mapas, graficos, visualizacao mental; p < 0.05) e Corporal-Cinestesica (precisao motora no mouse/teclado e simulacao de movimentos do avatar; p < 0.05).
  - Diferencas de genero: As alunas do sexo feminino apresentaram ganhos significativamente maiores que os meninos nas inteligencias Viso-Espacial (p < 0.039) e Logico-Matematica (p < 0.003).
  - Clima social e colaborativo: Observou-se aumento expressivo da empatia e da ajuda mutua (p < 0.007). Alunos com frequente comportamento disperso ou desatento nas aulas tradicionais destacaram-se como os mais habeis no jogo, ganhando reconhecimento dos pares e assumindo papel de lideranca.
* **Desafios:**
  - Pedagogico: Exigencia de analise previa minuciosa de alinhamento curricular; ausencia de missoes especificas voltadas a Lingua Espanhola (a inteligencia linguistica foi estimulada apenas de forma transversal pela leitura de instrucoes); necessidade de capacitacao previa das professoras.
  - Engenharia de Software / Sistemas: Por ser um jogo comercial fechado (COTS serious game), carece de arquitetura de dados aberta, modulos de analytics para exportacao de logs ou motores de inferencia adaptativa.

#### 🔷 Gemini
_Indisponível (Não chegou à Passada 3 (Triagem: Aprovado, Qualidade: 9.25/10).)_

#### 🟠 Anthropic
_Indisponível (Não chegou à Passada 3 (Triagem: Aprovado, Qualidade: 7.25/10).)_

### Q4 — Contemplação de estudantes neurodivergentes

#### 📘 Extração Manual
_Vazio_

#### 🔷 Gemini
_Indisponível (Não chegou à Passada 3 (Triagem: Aprovado, Qualidade: 9.25/10).)_

#### 🟠 Anthropic
_Indisponível (Não chegou à Passada 3 (Triagem: Aprovado, Qualidade: 7.25/10).)_

---

## Artigo 65 — 65 A Multiple Intelligences Theory-based 3D Virtual Lab Environment for Digital Systems Teaching.pdf

* **Referência Manual:** `referencia/extracoes_manuais/artigo_65.md`
* **Gemini:** Não chegou à Passada 3 (Triagem: Aprovado, Qualidade: 8.25/10).
* **Anthropic:** Não atendeu ao critério inclusivo I05 (Nível: Ruim)

### Q1 — Métricas, logs, dados de interação e relação com a TIM

#### 📘 Extração Manual
Detalha as ferramentas utilizadas pelo sistema (Moodle integrado com o plugin Sloodle) para extrair e registar as ações e métricas dos alunos no ambiente 3D,
incluem o registo das conversas nos chats através da funcionalidade Web-intercom,
respostas a perguntas de escolha múltipla através da ferramenta QuizChair,
ficheiros e objetos 3D construídos pelos alunos no ambiente virtual, transferindo-os para o Moodle de forma semelhante ao upload de um ficheiro, utilizando a Quiz tool e a 3D Drop Box,
estas atividades, são desenhadas para estimular inteligências específicas (por exemplo, os fóruns e chats visam a inteligência linguística; a construção de circuitos visa a inteligência lógico-matemática e a corporal-cinestésica).

#### 🔷 Gemini
_Indisponível (Não chegou à Passada 3 (Triagem: Aprovado, Qualidade: 8.25/10).)_

#### 🟠 Anthropic
_Indisponível (Não atendeu ao critério inclusivo I05 (Nível: Ruim))_

### Q2 — Processamento dos dados para personalização e adaptação

#### 📘 Extração Manual
No laboratório virtual proposto (Labvirsd), o percurso do aluno é gerido através da associação das atividades predefinidas às sete inteligências de Gardner,
o sistema utiliza a função Registration booth, que emparelha os avatares dos alunos (que frequentemente utilizam nomes diferentes no ambiente 3D) com as suas contas reais no Moodle,
o documento descreve também soluções de personalização em trabalhos relacionados, referindo que num laboratório desenvolvido por Rico et al., a execução das tarefas é coordenada por um "tutor guia",
esse "tutor guia" processa as ações prévias do utilizador e aciona instruções predefinidas consoante o seu nível de conhecimento, impedindo a progressão se uma condição anterior não for cumprida (como tentar encher um copo com água sem o ter na mão),

#### 🔷 Gemini
_Indisponível (Não chegou à Passada 3 (Triagem: Aprovado, Qualidade: 8.25/10).)_

#### 🟠 Anthropic
_Indisponível (Não atendeu ao critério inclusivo I05 (Nível: Ruim))_

### Q3 — Principais desafios e benefícios (pedagogia e engenharia)

#### 📘 Extração Manual
A integração destas tecnologias com a teoria de Gardner resulta numa excelente forma de apoiar as atividades previamente desenvolvidas na sala de aula,
a utilização da ferramenta gera entusiasmo nos estudantes pela possibilidade de usar o laboratório como se fosse um jogo,
a utilização de ferramentas como o OpenSim (código aberto) não impõe limites à criação de objetos e regiões no ambiente 3D,
facilitando a adoção para fins educacionais em comparação com alternativas comerciais que restringem essas ações,
o rastreio confiável dos dados de aprendizagem exige mecanismos específicos (como a supracitada Registration booth) para resolver conflitos de identificação gerados pelos nomes dos avatares,
durante os testes, os alunos demonstraram opiniões divididas em relação à facilidade de aprendizagem através do ambiente 3D,
os autores relatam isto como um desafio decorrente da fase inicial do desenvolvimento, em que nem todas as ferramentas pedagógicas estavam ainda implementadas de forma robusta.

#### 🔷 Gemini
_Indisponível (Não chegou à Passada 3 (Triagem: Aprovado, Qualidade: 8.25/10).)_

#### 🟠 Anthropic
_Indisponível (Não atendeu ao critério inclusivo I05 (Nível: Ruim))_

### Q4 — Contemplação de estudantes neurodivergentes

#### 📘 Extração Manual
_Vazio_

#### 🔷 Gemini
_Indisponível (Não chegou à Passada 3 (Triagem: Aprovado, Qualidade: 8.25/10).)_

#### 🟠 Anthropic
_Indisponível (Não atendeu ao critério inclusivo I05 (Nível: Ruim))_

---

## Artigo 88 — Use of Multiple Intelligences and Instructional Technologies in Learning Theory of Computation: An Experimental Case Study

* **Referência Manual:** `referencia/extracoes_manuais/artigo_88.md`
* **Gemini:** Não chegou à Passada 3 (Triagem: Aprovado, Qualidade: 9.25/10).
* **Anthropic:** Não chegou à Passada 3 (Triagem: Aprovado, Qualidade: 5.00/10).

### Q1 — Métricas, logs, dados de interação e relação com a TIM

#### 📘 Extração Manual
* **Origem dos dados:** Plataforma MOODLE customizada como ferramenta de Gestao do Conhecimento (Knowledge Management - KM) na disciplina de Teoria da Computacao (TOC) para o 3º ano de Engenharia da Computacao.
* **Instrumento de avaliacao da TIM:**
  - Teste psicometrico padronizado de Inteligencias Multiplas de Gardner composto por 80 questoes para identificar as inteligencias inatas dos alunos (I1 a I8).
* **Metricas comportamentais e logs de interacao no MOODLE:**
  - Relatorios de uso e engajamento: "Activity Report", "Participation Report" e "Daily Progress Report" para rastrear o nivel de interacao, uso e participacao do aluno no LMS/CMS.
  - Frequencia/contagem de acessos a 8 categorias de recursos didaticos: Notas de aula em Word (1), Banco de questoes (2), Apresentacoes PPT (3), Foruns de discussao (4), Animacoes (5), Arquivos de audio (6), Videos (7) e Arquivos PDF (8).
  - Acessos obrigatorios a recursos de fixacao: Tutoriais (20), Quizzes (40) e ferramenta de simulacao visual de automatos (JFLAP).
* **Metricas de desempenho academico:**
  - Avaliacao formativa: Desempenho e taxa de acertos em quizzes semanais importados via formato GIFT.
  - Avaliacao somativa: Notas das avaliacoes internas formais (Internal Assessment - IA) tradicionais.

#### 🔷 Gemini
_Indisponível (Não chegou à Passada 3 (Triagem: Aprovado, Qualidade: 9.25/10).)_

#### 🟠 Anthropic
_Indisponível (Não chegou à Passada 3 (Triagem: Aprovado, Qualidade: 5.00/10).)_

### Q2 — Processamento dos dados para personalização e adaptação

#### 📘 Extração Manual
* **Etapas de processamento e analise de dados:**
  1. Tabulacao e modelagem estatistica: Executadas via formulacoes no software Microsoft Excel sobre os relatorios de logs do MOODLE e as respostas do questionario da TIM.
  2. Mapeamento de preferencias: Cruzamento da frequencia de acessos com cada uma das 8 inteligencias (ex.: alunos verbais-linguisticos e logico-matematicos concentraram acessos em foruns de discussao; alunos visuais-espaciais concentraram-se em animacoes e PPTs; alunos musicais em audios e PPTs).
  3. Matriz de Quadrantes (Quadrant Analysis): Segmentacao dos alunos em quatro quadrantes com ponto de corte de 0,5, cruzando o desempenho formativo (Quizzes) com o somativo (IA) para identificar: "Above Average" (Q1), "Poor Performer" (Q2), "Poor Quiz / Good IA" (Q3) e "Good Quiz / Poor IA" (Q4).
* **Mecanismo de adaptacao do percurso:**
  - Nao utiliza algoritmos adaptativos de IA/ML em tempo real.
  - A adaptacao ocorre no modelo pedagogico de sala de aula invertida (Flipped Classroom) e ensino hibrido (Blended Learning): o MOODLE disponibiliza uma matriz multimodal de recursos 24x7 baseada nos modelos ADDIE, Bloom, Dale e Gagné, permitindo que cada estudante trace seu proprio ritmo e selecione os formatos compativeis com seu perfil. Alunos identificados em quadrantes inferiores recebem aconselhamento e orientacao pedagogica direcionada.

#### 🔷 Gemini
_Indisponível (Não chegou à Passada 3 (Triagem: Aprovado, Qualidade: 9.25/10).)_

#### 🟠 Anthropic
_Indisponível (Não chegou à Passada 3 (Triagem: Aprovado, Qualidade: 5.00/10).)_

### Q3 — Principais desafios e benefícios (pedagogia e engenharia)

#### 📘 Extração Manual
* **Beneficios:**
  - Pedagogico: Elevou o engajamento e o interesse em uma disciplina altamente abstrata e complexa (Teoria da Computacao / Automatos). 69% dos alunos (66/95) atingiram o Quadrante 1 (acima da media em quizzes e avaliacoes somativas), enquanto apenas 5,2% (5/95) ficaram como "poor performers". Os recursos mais acessados foram Foruns de Discussao (1.063 acessos) e Animacoes (645 acessos), catalisando a troca de conhecimento.
  - Engenharia de Software / Infraestrutura: Customizacao ampla e estavel do MOODLE com diversos plugins (Kaltura Video Package, Blogs/Foruns, LMS Visual Map), suportando mais de 2.000 usuarios ativos e 275 bancos de dados MySQL com rotinas diarias de backup (300MB a 500MB).
* **Desafios:**
  - Pedagogico: Elevado esforco docente na preparacao previa e curadoria de dezenas de materiais multimodais estruturados para atender a todas as inteligencias de Gardner; a Teoria da Computacao impoe barreiras cognitivas severas que exigem constante monitoramento de evasao.
  - Engenharia de Software: Ausencia de automacao inteligente — o processamento dos logs dependeu de exportacoes e formulas no Excel; alta demanda de gestao de papeis, permissoes e manutencao da infraestrutura de servidores (LDAP, Web, DB e Mail servers).

#### 🔷 Gemini
_Indisponível (Não chegou à Passada 3 (Triagem: Aprovado, Qualidade: 9.25/10).)_

#### 🟠 Anthropic
_Indisponível (Não chegou à Passada 3 (Triagem: Aprovado, Qualidade: 5.00/10).)_

### Q4 — Contemplação de estudantes neurodivergentes

#### 📘 Extração Manual
_Vazio_

#### 🔷 Gemini
_Indisponível (Não chegou à Passada 3 (Triagem: Aprovado, Qualidade: 9.25/10).)_

#### 🟠 Anthropic
_Indisponível (Não chegou à Passada 3 (Triagem: Aprovado, Qualidade: 5.00/10).)_

---
