# Dossiê RSL: Artigo ID 44 - DESIGN OF A MOBILE E-LEARNING FORECASTING SYSTEM BASED ON A CASE STUDY USING MULTIPLE INTELLIGENCE ANALYSIS

* **Arquivo:** `44 Design of a mobile e-learning forecasting system based on a case study using multiple intelligence analysis.pdf`
* **Título Oficial:** DESIGN OF A MOBILE E-LEARNING FORECASTING SYSTEM BASED ON A CASE STUDY USING MULTIPLE INTELLIGENCE ANALYSIS
* **Autores:** Thongchai Kaewkiriya
* **Ano:** 2016
* **Data do Processamento:** 2026-11-02T22:15:14.685Z

---

## 1. Passada 1: Triagem de Inclusão e Exclusão

* **Veredito da Triagem:** **Aprovado**

### Critérios de Inclusão (I01 - I05)
- **I01** (✅ Sim): International Journal of Electronic Commerce Studies Vol. 7, No. 2, pp. 189-200, 2016
- **I02** (✅ Sim): Abstract: "This research aimed to design a mobile e-Learning forecasting system based on case studies using Multiple Intelligence analysis." (texto integralmente em inglês)
- **I03** (✅ Sim): Cabeçalho: "International Journal of Electronic Commerce Studies Vol. 7, No. 2, pp. 189-200, 2016 doi: 10.7903/ijecs.1413"
- **I04** (✅ Sim) [Nível: **Bom** - Sistema de e-learning móvel customizado pelos autores, com portal de aprendizagem, módulo adaptativo e conteúdo de estudos de caso, implementado para uso por alunos. Não é um AVA formal consolidado (ex.: Moodle) nem uma plataforma adaptativa completa em uso contínuo, pois o próprio texto descreve o trabalho como protótipo.]: "This paper presented part of a conceptual framework and the development of a prototype for a mobile e-Learning forecasting system based on case studies using Multiple Intelligence analysis." e "Deploys mobile learning forecasting system to a sample of 150 students"
- **I05** (✅ Sim) [Nível: **Médio** - Os dados de TIM são coletados por questionário prévio (exame de Múltiplas Inteligências e perfil do aluno) e analisados por algoritmos de mineração (J48, ID3, Naïve Bayes) para previsão de padrões. Não há menção a logs dinâmicos de interação no software como base da análise de TIM; o mapeamento ocorre com perfil cadastrado no login.]: "(1) a Multiple Intelligence exam that we define as the dependent variable; and (2) the learner profile"; "we conducted a survey of 2,000 students from Thai Nichi Institute of Technology"; "We compared three algorithms: 1) J48 algorithm, 2) ID3 algorithm, and the 3) Naïve Bayes algorithm. The J48 algorithm had the highest value at 88.286%."

### Critérios de Exclusão (E01 - E04)
- **E01** (✅ Não): Trata-se de estudo primário: "we conducted a survey of 2,000 students" e "Deploys mobile learning forecasting system to a sample of 150 students"; não é revisão sistemática, mapeamento ou levantamento bibliográfico.
- **E02** (✅ Não): Não é relatório técnico, artigo de opinião ou trabalho de workshop: o texto apresenta design, método experimental e resultados estatísticos ("Statistical significance was at a 0.05 level") publicados em periódico (Vol. 7, No. 2, 2016). O texto não contém declaração explícita de revisão por pares.
- **E03** (✅ Não): Trecho descrevendo testes práticos e coleta empírica: "Deploys mobile learning forecasting system to a sample of 150 students, consisting of three sample groups"; "they will be tested with 25 questions from science subjects".
- **E04** (✅ Não): Não há aviso de retratação ou marca 'RETRACTED' no PDF. Publicação formal em periódico com DOI (doi: 10.7903/ijecs.1413). O texto não contém informação explícita sobre revisão por pares.

---

## 2. Passada 2: Critérios de Qualidade (Score: 7.75 / 10.0)

| Critério | Peso | Grau (0/0.5/1.0) | Nota Obtida | Justificativa e Evidência do Artigo |
| :--- | :---: | :---: | :---: | :--- |
| **CQ 1 – Implementação efetiva da TIM** | 2,5 | 1 | 2.50 | O artigo operacionaliza a TIM em componentes concretos do sistema. O Módulo de Padrões (PBM) cria uma 'Pattern base' a partir de um questionário com um exame de Inteligências Múltiplas, tratado como variável dependente, e um perfil do aluno, tratado como variável independente (seção 4.1). O Módulo de Previsão (FM) associa o perfil do aluno à base de padrões para determinar a inteligência dominante (seção 4.3). O Módulo de Conteúdo Baseado em Estudos de Caso (LCCS) organiza o material em três formatos: analítico, introspectivo e interativo (seção 4.6). A classificação é feita com algoritmos J48, ID3 e Naïve Bayes (seção 5.2.2). A modelagem das nove inteligências em três grupos é uma simplificação, mas a implementação no sistema é explícita. |
| **CQ 2 – Abrangência teórica** | 2,5 | 0.5 | 1.25 | A fundamentação teórica (seção 3.1) enumera as nove inteligências de Gardner (verbal/linguística, lógico-matemática, musical, corporal-cinestésica, visual-espacial, interpessoal, intrapessoal, naturalista e existencial) e cita Gardner & Korth (1998) e Thomas (2009). Porém, a discussão é breve e a citação de Gardner & Korth trata de aprendizagem em equipes, não da obra fundadora de Gardner. A reorganização das nove inteligências em três grupos (Analítico, Introspectivo e Interativo) é apresentada sem justificativa teórica aprofundada, e o artigo não explica com clareza como cada inteligência foi modelada no estudo. |
| **CQ 3 – Qualidade metodológica da avaliação** | 2,0 | 0.5 | 1.00 | A avaliação empírica tem elementos formais: três grupos amostrais (total de 150 alunos), comparação com um grupo de e-Learning convencional, prova de 25 questões validada por especialista, médias, desvios-padrão, t e p (seção 5.1 e Tabelas 1 a 3). Há, porém, falhas de rigor. O texto afirma que a amostra não é independente e usa teste t pareado, o que é inconsistente com grupos distintos. Não há descrição do perfil demográfico, do tamanho de cada grupo, de randomização nem de controle de variáveis. O questionário inicial de 2.000 alunos não é relacionado claramente à amostra de 150. Na avaliação dos algoritmos (Tabela 4), não são descritos o protocolo de validação nem as métricas além do percentual de acerto. |
| **CQ 4 – Aplicação em contexto educacional real (AVA)** | 1,5 | 1 | 1.50 | A aplicação ocorre com estudantes reais em contexto educacional formal. O experimento foi conduzido com 150 alunos do Thai-Nichi Institute of Technology, em disciplinas de ciência e tecnologia (seções 4.1 e 5.1). O estudo compara o sistema proposto com um sistema de e-Learning convencional, descrito com componentes de LMS, CMS, DMS e TMS (seção 5.2.1). A plataforma específica não é nomeada, mas o contexto é de AVA funcional em instituição de ensino superior. |
| **CQ 5 – Personalização ou adaptação ao aluno** | 1,5 | 1 | 1.50 | O artigo descreve mecanismos explícitos de personalização. O Módulo Adaptativo (AM) ajusta a trilha de aprendizagem conforme o desempenho: alunos com maiores notas avançam mais rápido e alunos com notas menores recebem conteúdo adicional ou revisão (seção 4.5). O Módulo de Previsão (FM) fornece conteúdos de estudo de caso compatíveis com o perfil de inteligência do aluno (seções 4.3 e 4.7). O Portal de Aprendizagem orienta o aluno de forma automática com base no perfil identificado (seção 4.4). Esses mecanismos cobrem recomendação de conteúdo e alteração de rotas, embora seu efeito isolado não seja avaliado separadamente. |
| **TOTAL PONDERADO** | **10,0** | - | **7.75** | **Atingiu Corte: Sim** |

---

## 3. Passada 3: Extração de Dados Aprofundada

### 3.1 Inventário Detalhado de Métricas e Instrumentos

| Métrica / Variável | Descrição | Como foi Utilizada na Prática |
| :--- | :--- | :--- |
| **Perfil do aprendiz (learner profile)** | Conjunto de atributos demográficos e acadêmicos do estudante (sexo, idade, ano de estudo e GPA), usados como variáveis independentes para caracterizar o aluno. | Registrada no momento do login do estudante no sistema; os dados são comparados com a base de padrões (Pattern base) pelo módulo de Mapeamento (Mapping module) para estimar a aptidão inicial. Também foi coletada por questionário na etapa de criação da base de padrões, com 2.000 estudantes do Thai-Nichi Institute of Technology. |
| **Exame de Inteligências Múltiplas (variável dependente)** | Instrumento que identifica a predominância das inteligências múltiplas do aluno, definido pelo autor como variável dependente na construção da base de padrões. | Aplicado por meio de questionário na fase de criação da Pattern base (survey de 2.000 estudantes); os resultados foram analisados por mineração de dados para classificar os padrões de aprendizagem em três grupos (analítico, introspectivo e interativo). |
| **Fatores afetados pela atitude em Inteligências Múltiplas (variáveis independentes adicionais)** | Fatores complementares associados às atitudes de MI, extraídos de pesquisas anteriores e validados por entrevistas com cinco especialistas. | Incluídos no questionário de coleta da base de padrões e usados como variáveis preditoras nos algoritmos de classificação. O artigo não detalha quais fatores foram utilizados. |
| **Pontuação em teste de conhecimento (desempenho em Ciência e Tecnologia)** | Medida do aprendizado obtida por meio de teste objetivo de 25 questões de ciências, validado por especialista da área. | Aplicado antes e depois da intervención nos três grupos amostrais (150 estudantes no total), com as mesmas questões do sistema e-learning normal, porém com alternativas trocadas. As médias foram comparadas por teste t pareado. |
| **Escore de teste para adaptação de trilha (avaliação diagnóstica durante o curso)** | Avaliação do estudante durante o curso para verificar se a trilha de aprendizagem deve ser adaptada. | Usada pelo Módulo Adaptativo (Adaptive module): estudantes com maiores escores têm trilha encurtada e avançam mais rápido; estudantes com escores baixos recebem conteúdo adicional ou revisão. |
| **Precisão de predição (% de predição)** | Percentual de acerto dos algoritmos de classificação na previsão da aptidão (perfil de MI) do estudante a partir dos dados do perfil. | Calculada para comparar os algoritmos J48, ID3 e Naïve Bayes na construção da base de padrões. O J48 obteve 88,286%, o ID3 78,217% e o Naïve Bayes 71,824%. |
| **Nível de satisfação com o sistema** | Percepção do estudante sobre o uso do sistema de m-learning. | O artigo menciona que o desvio padrão determinaria o nível de satisfação, mas não apresenta dados de questionário de satisfação nem resultados específicos sobre isso. |

### 3.2 Tabela Q1: Relação das Métricas com as Inteligências Múltiplas (TIM)

| Métrica | Inteligências Múltiplas Mapeadas | Como se Relaciona com a TIM |
| :--- | :--- | :--- |
| **Perfil do aprendiz (sexo, idade, ano de estudo, GPA)** | Lógico-Matemática | O GPA funciona como indicador de desempenho acadêmico, que o artigo associa ao grupo analítico (lógico-matemática). Sexo, idade e ano de estudo não são associados a inteligências específicas no texto, por isso a relação é inferida e não explicitada pelos autores. |
| **Exame de Inteligências Múltiplas (variável dependente)** | Lógico-Matemática, Musical, Naturalista, Intrapessoal, Espacial/Visual, Existencial, Linguística, Interpessoal, Corporal-Cinestésica | Instrumento central que mede a predominância das inteligências. Segundo o artigo, as nove inteligências são agrupadas em três grupos: Analítico (lógico-matemática, musical, naturalista), Introspectivo (intrapessoal, espacial, existencial) e Interativo (linguística, interpessoal, cinestésica). Cada grupo gera um tipo de conteúdo de estudo de caso. |
| **Fatores afetados pela atitude em MI (variáveis independentes)** | Intrapessoal, Interpessoal, Existencial | Os fatores de atitude remetem a dimensões de autoconsciência, motivação e relação com o outro. Essa associação é inferida, pois o artigo não especifica os fatores nem os vincula diretamente às inteligências. |
| **Pontuação em teste de conhecimento (Ciência e Tecnologia)** | Lógico-Matemática | O teste de ciências exige raciocínio analítico e lógico, que corresponde à inteligência lógico-matemática. O artigo não faz essa associação de forma explícita; ela é inferida pelo tipo de conteúdo avaliado. |
| **Escore de teste para adaptação de trilha** | Lógico-Matemática | Usado para decidir se a trilha deve ser encurtada ou reforçada, sem vínculo direto com uma inteligência específica no texto. A associação com a lógico-matemática é uma inferência baseada na natureza avaliativa do teste. |
| **Precisão de predição (% de predição dos algoritmos)** | - | Métrica técnica de desempenho do modelo de classificação. Não se relaciona diretamente a uma inteligência, mas valida a capacidade de inferir a predominância de MI a partir dos dados do perfil. |
| **Nível de satisfação com o sistema** | Interpessoal, Intrapessoal | A satisfação com a experiência pode refletir a dimensão afetiva e social do aprendizado. A relação é inferida, pois o artigo não apresenta dados de satisfação. |

### 3.3 Tabela Q2: Como o Processo de Adaptação Usou as Métricas

| Métrica(s) de Entrada | Técnica Computacional / IA | Mecanismo de Adaptação no Ambiente |
| :--- | :--- | :--- |
| **Perfil do aprendiz (sexo, idade, ano de estudo, GPA), Exame de Inteligências Múltiplas (variável dependente), Fatores afetados pela atitude em MI** | Mineração de dados com algoritmos de classificação (J48, ID3 e Naïve Bayes) para construir a base de padrões (Pattern base), com classificação em três grupos de MI (analítico, introspectivo e interativo). | Ao fazer login, o Módulo de Mapeamento compara o perfil do estudante com a Pattern base. O Módulo de Previsão (Forecasting module) determina o tipo de estudo de caso (analítico, introspectivo ou interativo) e entrega o conteúdo correspondente pelo Portal de Aprendizagem. |
| **Escore de teste para adaptação de trilha** | Regra de decisão baseada em escore: escores altos acionam encurtamento da trilha; escores baixos acionam conteúdo complementar ou revisão. | O Módulo Adaptativo ajusta a trilha de aprendizagem durante o curso, com envio automático de instruções e conteúdos de reforço para estudantes que precisam de assistência. |
| **Perfil do aprendiz, Exame de Inteligências Múltiplas** | Regra de correspondência (matching) entre o perfil do aprendiz e o conteúdo de estudo de caso categorizado por MI, executada pelo Módulo de Previsão. | Seleção dinâmica de estudos de caso (Learning content based on case study module) adequados à aptidão predominante do estudante, em vez de conteúdo único para todos. |

### 3.4 Melhores Adaptações Identificadas no Contexto do Artigo

- **Entrega de estudos de caso alinhados à aptidão predominante de MI (sistema de m-learning com previsão e mapeamento de perfil), em comparação com o e-learning normal, que oferece o mesmo conteúdo a todos.**: Grupo 1: média de 19,02 (e-learning normal) vs. 20,98 (sistema proposto), t = 7,577, p < 0,05. Grupo 2: 18,96 vs. 20,16, t = 3,684, p < 0,05. Grupo 3: 15,18 vs. 19,28, t = 15,190, p < 0,05. O maior ganho foi no Grupo 3, com cerca de 4,1 pontos.
- **Classificação do perfil de aprendizagem por algoritmo J48 (árvore de decisão) para determinar a aptidão e o conteúdo correspondente.**: O J48 obteve a maior precisão de predição, 88,286%, superior ao ID3 (78,217%) e ao Naïve Bayes (71,824%).
- **Adaptação da trilha de aprendizagem pelo Módulo Adaptativo, com encurtamento para alunos de alto desempenho e reforço para alunos de baixo desempenho.**: O artigo descreve a estratégia, mas não apresenta dados empíricos específicos sobre seu impacto isolado.

### 3.5 Síntese Pedagógica e Técnica

* **Benefícios Reportados:** Pedagógicos: maior média de desempenho em testes de conhecimento com o sistema adaptativo em relação ao e-learning normal, nos três grupos amostrais; conteúdo de estudo de caso alinhado às aptidões de MI; trilha ajustada ao desempenho; orientação automática ao estudante. Técnicos: arquitetura modular de seis componentes (padrões, mapeamento, previsão, portal, adaptação e conteúdo); uso de mineração de dados para construir a base de padrões; protótipo de m-learning com integração entre módulos.
* **Desafios e Limitações:** O artigo apresenta apenas parte da estrutura conceitual e um protótipo. A avaliação de conhecimento restringe-se a 25 questões de ciências em amostra de 150 estudantes divididos em três grupos. Há inconsistência metodológica: o texto afirma que as amostras são independentes, mas usa teste t pareado. A satisfação é mencionada, porém sem dados apresentados. A validação dos fatores de atitude se baseou em entrevistas com cinco especialistas. Os autores indicam que a investigação futura focará na precisão de predição com base na habilidade do estudante. Não há discussão explícita de limitações nem de generalização para outros contextos.
* **Neurodivergência e Acessibilidade:** Não abordado
