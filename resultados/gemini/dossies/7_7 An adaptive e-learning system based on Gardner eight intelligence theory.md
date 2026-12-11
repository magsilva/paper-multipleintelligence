# Dossiê RSL: Artigo ID 7 - An adaptive e-learning system based on Gardner's eight intelligence theory

* **Arquivo:** `7 An adaptive e-learning system based on Gardner eight intelligence theory.pdf`
* **Título Oficial:** An adaptive e-learning system based on Gardner's eight intelligence theory
* **Autores:** Sara Mazaheri, Omid Fatemi
* **Ano:** 2014
* **Data do Processamento:** 2026-11-06T21:12:00.100Z

---

## 1. Passada 1: Triagem de Inclusão e Exclusão

* **Veredito da Triagem:** **Aprovado**

### Critérios de Inclusão (I01 - I05)
- **I01** (✅ Sim): 6th Conference on Information and Knowledge Technology (IKT 2014), May 28-30, 2014, Shahrood University of Technology, Tehran, Iran
- **I02** (✅ Sim): Trabalho redigido em inglês.
- **I03** (✅ Sim): 6th Conference on Information and Knowledge Technology (IKT 2014)
- **I04** (✅ Sim) [Nível: **Excelente** - O estudo desenvolveu e implementou uma plataforma adaptativa baseada em um Sistema de Gerenciamento de Aprendizagem (LMS/Moodle) com múltiplos cenários de conteúdo educacional aplicado em contexto real de ensino.]: The experiment group students using a learning management system is presented in this paper and starting with their first priority of their intelligence and the students in control group using the Moodle system trained same learning subjects without specifying their intelligences.
- **I05** (✅ Sim) [Nível: **Excelente** - O estudo realizou coleta de dados empíricos por meio de questionário de inteligências múltiplas, avaliações progressivas associadas a logs de interação/acertos no ambiente e análise estatística avançada (ANCOVA e MANCOVA) correlacionando o desempenho dos alunos com as dimensões da TIM.]: In order to analyze the survey data was used descriptive statistics indicators (frequency, mean and standard deviation and ...) and to test inferential hypotheses used of ANCOVA and MANCOVA analysis.

### Critérios de Exclusão (E01 - E04)
- **E01** (✅ Não): Trata-se de um estudo primário com intervenção empírica própria envolvendo 82 alunos divididos em grupo experimental e controle.
- **E02** (✅ Não): Artigo publicado em anais de conferência internacional (IEEE) com processo formal de revisão por pares.
- **E03** (✅ Não): O estudo apresenta validação empírica e testes práticos com 82 estudantes do ensino fundamental em grupos experimental e controle.
- **E04** (✅ Não): Artigo publicado formalmente pelo IEEE sem qualquer aviso ou marca d'água de retratação.

---

## 2. Passada 2: Critérios de Qualidade (Score: 10.00 / 10.0)

| Critério | Peso | Grau (0/0.5/1.0) | Nota Obtida | Justificativa e Evidência do Artigo |
| :--- | :---: | :---: | :---: | :--- |
| **CQ 1 – Implementação efetiva da TIM** | 2,5 | 1 | 2.50 | O estudo apresenta uma operacionalização concreta da Teoria das Inteligências Múltiplas (TIM) em um ambiente e-learning integrado ao Moodle. Foram desenvolvidos mais de 100 tipos de conteúdos específicos para as oito inteligências de Gardner (ex: arquivos de áudio para musical, animações para visual, jogos para lingual, arrastar e soltar para cinestésica, etc.) e cenários de aprendizagem distintos conforme descrito na seção III. |
| **CQ 2 – Abrangência teórica** | 2,5 | 1 | 2.50 | A fundamentação teórica é sólida na literatura de Howard Gardner ('Frames of Mind' e 'Multiple Intelligences: The Theory in Practice'). O artigo conceitua claramente cada uma das oito inteligências (lingual, matemática, visual, cinestésica, musical, interpersonal, intrapessoal e naturalística) e detalha como foram mapeadas para modelagem no sistema. |
| **CQ 3 – Qualidade metodológica da avaliação** | 2,0 | 1 | 2.00 | A avaliação empírica apresenta alto rigor metodológico. O estudo utilizou 82 alunos do 5º ano divididos em grupo experimental (41) e grupo controle (41) por atribuição aleatória. Utilizou-se questionários de aproveitamento baseados nos domínios cognitivos de Bloom e análise estatística formal por meio de ANCOVA (análise de covariância) e MANCOVA, além de estatísticas descritivas (média e desvio padrão). |
| **CQ 4 – Aplicação em contexto educacional real (AVA)** | 1,5 | 1 | 1.50 | O estudo foi aplicado em um contexto educacional real e autêntico: alunos do 5º ano do ensino fundamental na Shafaat School em Teerã durante o ano letivo de 2013-2014. A intervenção utilizou o ambiente virtual de aprendizagem Moodle modificado com o sistema adaptativo proposto. |
| **CQ 5 – Personalização ou adaptação ao aluno** | 1,5 | 1 | 1.50 | O ambiente possui forte capacidade de personalização e adaptação ativa. O sistema determina três prioridades de inteligência para cada usuário através de um questionário de 80 perguntas com pesos baseados em testes de QI, apresenta conteúdos adaptados à primeira prioridade, realiza avaliações progressivas de 10 questões e atualiza dinamicamente o modelo do aluno, redirecionando-o para novas rotas ou prioridades caso o limiar de sucesso não seja atingido. |
| **TOTAL PONDERADO** | **10,0** | - | **10.00** | **Atingiu Corte: Sim** |

---

## 3. Passada 3: Extração de Dados Aprofundada

### 3.1 Tabela Unificada (Q1): Métricas, Uso Prático e Relação Explícita com a TIM

| Nome Original (Artigo) | Nome (PT) | Tipo | Descrição | Como foi Utilizada | RQs | Relação TIM Explícita? | Inteligências TIM | Como se Relaciona & Evidência |
| :--- | :--- | :--- | :--- | :--- | :---: | :---: | :--- | :--- |
| `Multiple Intelligence Questionnaire` | **Multiple Intelligence Questionnaire** | - | Questionário de 80 perguntas baseado na escala Likert (muito baixo, baixo, médio, alto e muito alto), dividido em 8 componentes com 10 questões cada, utilizado para determinar as três inteligências prioritárias de cada usuário com base em pesos inspirados em testes de QI. | Questionário psicométrico aplicado no início do sistema para modelagem inicial do perfil do usuário. | Q1 | Legado (não classificado) | Linguística, Lógico-Matemática, Espacial/Visual, Musical, Corporal-Cinestésica, Interpessoal, Intrapessoal, Naturalista | Mapeia diretamente o perfil do aluno nas oito dimensões da Teoria das Inteligências Múltiplas para definir três prioridades de aprendizagem. |
| `Achievement Test in Science (Testes Formativos)` | **Achievement Test in Science (Testes Formativos)** | - | Testes de 10 perguntas divididos em três seções (progressivamente de fácil a difícil) aplicados após cada bloco de conteúdo correspondente a uma prioridade de inteligência. | Testes de conhecimento aplicados no LMS para avaliar o aprendizado, fornecer feedback e validar ou atualizar as prioridades de inteligência do aluno. | Q1 | Legado (não classificado) | - | - |
| `Achievement Post-test in Science` | **Achievement Post-test in Science** | - | Questionário final de 30 questões formulado de acordo com os níveis do domínio cognitivo de Bloom (Conhecimento, Compreensão, Uso, Análise, Combinação e Avaliação). | Teste de conhecimento aplicado após todas as fases de treinamento para comparar o desempenho dos grupos experimental e controle. | Q1 | Legado (não classificado) | - | - |

### 3.2 Tabela Q2: Processo de Adaptação Orientado a Métricas

| Métrica(s) de Entrada (Nome Original) | Técnica Computacional / IA | Mecanismo de Adaptação no Ambiente |
| :--- | :--- | :--- |
| **Multiple Intelligence Questionnaire** | Atribuição de pesos ponderados às respostas do questionário (estilo teste de QI) para determinar as três prioridades de inteligência do aluno e construir o modelo de usuário. | Apresentação inicial de conteúdos e cenários educacionais (mais de 100 tipos de conteúdos diferenciados) alinhados à primeira prioridade de inteligência do aluno. |
| **Achievement Test in Science (Testes Formativos)** | Regra de decisão baseada em limiar de pontuação média obtida em três testes progressivos (30 questões no total por prioridade). | Se o limiar for atingido, o sistema confirma o diagnóstico da inteligência; caso contrário, atualiza o modelo do aluno migrando para a próxima prioridade ou selecionando novamente conteúdo da pontuação máxima anterior. |

### 3.3 Melhores Adaptações / Resultados Identificados no Artigo

- **Cenários de aprendizagem diversificados (mais de 100 tipos de conteúdo) adaptados às 8 inteligências (ex: músicas para inteligência musical, animações para visual, arrastar e soltar para cinestésica, fóruns e chats para interpessoal).**: Os estudantes treinados com a estratégia baseada na TIM obtiveram notas significativamente superiores no pós-teste em comparação ao grupo controle (média de 24.45 contra 19 no grupo controle).

### 3.4 Q3 — Síntese Pedagógica e Técnica (Reportada pelo Artigo)

* **Benefícios Reportados pelos Autores:** Melhoria estatisticamente significativa no desempenho educacional e no progresso dos alunos no ensino de ciências, além do aumento das atitudes positivas em relação à aprendizagem, permitindo que os alunos processem dados por meio de suas capacidades dominantes.
* **Desafios e Limitações Reconhecidos pelos Autores:** Possibilidade de fadiga do usuário, baixa concentração ou falta de familiaridade com computadores ao responder questionários longos, o que pode incorrer em falhas na identificação inicial da inteligência exigindo rotinas de retestagem.

### 3.5 Avaliação Crítica do Avaliador (Problemas e Limitações Percebidos no Artigo)

_Nenhum problema verificável adicional identificado pelo avaliador._

### 3.6 Q4 — Neurodivergência e Acessibilidade Cognitiva

Não abordado
