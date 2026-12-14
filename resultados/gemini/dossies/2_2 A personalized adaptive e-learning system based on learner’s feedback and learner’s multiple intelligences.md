# Dossiê RSL: Artigo ID 2 - A personalized adaptive e-learning system based on learner’s feedback and learner’s multiple intelligences

* **Arquivo:** `2 A personalized adaptive e-learning system based on learner’s feedback and learner’s multiple intelligences.pdf`
* **Título Oficial:** A personalized adaptive e-learning system based on learner’s feedback and learner’s multiple intelligences
* **Autores:** Mohamed Hafidi, Mahnane Lamia
* **Ano:** 2017
* **Data do Processamento:** 2026-12-14T13:03:46.495Z

---

## 1. Passada 1: Triagem de Inclusão e Exclusão

* **Veredito da Triagem:** **Aprovado**

### Critérios de Inclusão (I01 - I05)
- **I01** (✅ Sim): Authorized licensed use limited to: Universidade Tecnologica Federal do Parana. Downloaded on October 13,2026 at 13:31:51 UTC from IEEE Xplore. Restrictions apply.
- **I02** (✅ Sim): Trabalho redigido em inglês.
- **I03** (✅ Sim): IEEE Xplore / IEEE Transactions or related journal format indicators present in header/footer.
- **I04** (✅ Sim) [Nível: **Bom** - O estudo desenvolve um sistema adaptativo de e-learning personalizado funcional que recomenda atividades com base na teoria da resposta ao item difusa e inteligências múltiplas.]: Our paper seeks to contribute to this area by presenting AES based on the fuzzy Item Response Theory and learners’ multiple intelligences. Proposed AES estimates learner ability by gathering learner feedback responses after studying the recommended courseware.
- **I05** (✅ Sim) [Nível: **Médio** - O estudo classifica os participantes em grupos de inteligências múltiplas e coleta dados através de questionários de feedback e testes pré/pós, mas sem mineração complexa de logs dinâmicos em tempo real.]: In order to facilitate more precise personalized activities recommendation, learner must provide feedback responses by replying to three simple questions, i.e. the difficulty level, the comprehension percentage for the recommended activity and learners’ multiple intelligences, as shown in figure 2.

### Critérios de Exclusão (E01 - E04)
- **E01** (✅ Não): An experimental study was focused on the bachelor degree program that is offered in all Algerian public universities, where the studied subject was 'algorithmic'.
- **E02** (✅ Não): Artigo completo publicado em formato de periódico/conferência com processo formal de avaliação por pares (IEEE).
- **E03** (✅ Não): There were 79 participants selected who were willing to join in testing this system. Pre- and post-tests were written to assess the learners’ ability...
- **E04** (✅ Não): Artigo publicado formalmente sem qualquer aviso de retratação.

---

## 2. Passada 2: Critérios de Qualidade (Score: 6.75 / 10.0)

| Critério | Peso | Grau (0/0.5/1.0) | Nota Obtida | Justificativa e Evidência do Artigo |
| :--- | :---: | :---: | :---: | :--- |
| **CQ 1 – Implementação efetiva da TIM** | 2,5 | 0.5 | 1.25 | O estudo menciona a Teoria das Inteligências Múltiplas (TIM) e divide os alunos em três grupos com base nela (Analítico, Introspectivo e Interativo), além de incluir a coleta da TIM no feedback interface (Figura 2). No entanto, há pouca evidência de uma modelagem profunda ou operacionalização concreta das dimensões individuais da TIM no sistema adaptativo em si, focando a adaptação principalmente na Teoria de Resposta ao Item (IRT) fuzzy. |
| **CQ 2 – Abrangência teórica** | 2,5 | 0.5 | 1.25 | O artigo cita Howard Gardner e lista as nove inteligências da TIM na seção II.A, dividindo-as em três grupos (Analítico, Introspectivo e Interativo). Contudo, a fundamentação conceitual permanece superficial em relação a como cada inteligência específica foi modelada ou utilizada pedagogicamente para além da categorização dos grupos no experimento. |
| **CQ 3 – Qualidade metodológica da avaliação** | 2,0 | 1 | 2.00 | O estudo apresenta rigor metodológico robusto na avaliação empírica. Descreve claramente a amostra (79 participantes de universidades públicas argelinas), utiliza pré-testes e pós-testes com itens equivalentes (com alfas de Cronbach de 0.76 e 0.89, respectivamente), e emprega testes estatísticos formais adequados, como testes t pareados e análises de variância (ANOVA). |
| **CQ 4 – Aplicação em contexto educacional real (AVA)** | 1,5 | 0.5 | 0.75 | A aplicação ocorreu em um contexto educacional real com estudantes universitários cursando 'algoritmo'. Contudo, o texto não detalha o uso de um Ambiente Virtual de Aprendizagem (AVA) consolidado (como Moodle ou Canvas), referindo-se apenas de forma genérica ao 'sistema proposto'. |
| **CQ 5 – Personalização ou adaptação ao aluno** | 1,5 | 1 | 1.50 | O ambiente demonstra alta capacidade de adaptação e personalização ao perfil do aluno. O sistema utiliza a Fuzzy Item Response Theory (FIRT) combinada com o feedback do aluno (incluindo nível de dificuldade e porcentagem de compreensão) para estimar a habilidade do aprendiz e recomendar atividades adequadas por meio de estratégias de informação máxima. |
| **TOTAL PONDERADO** | **10,0** | - | **6.75** | **Atingiu Corte: Sim** |

---

## 3. Passada 3: Extração de Dados Aprofundada

### 3.1 Tabela Unificada (Q1): Métricas, Uso Prático e Relação Explícita com a TIM

| Nome Original (Artigo) | Nome (PT) | Tipo | Descrição | Como foi Utilizada | RQs | Relação TIM Explícita? | Inteligências TIM | Como se Relaciona & Evidência |
| :--- | :--- | :--- | :--- | :--- | :---: | :---: | :--- | :--- |
| `difficulty level` | **Nível de dificuldade** | Questionário de percepção/satisfação | Avaliação feita pelo aluno sobre o nível de dificuldade da atividade recomendada. | Coletada através da interface de feedback para estimar a habilidade do aluno e adaptar a recomendação de atividades. | Q1, Q2 | Não | - | Não relacionada explicitamente à TIM pelo artigo. |
| `comprehension percentage` | **Percentual de compreensão** | Questionário de percepção/satisfação | Percentual estimado pelo aluno referente ao seu entendimento do conteúdo da atividade aprendida. | Coletada via feedback e convertida em grau de compreensão fuzzy para recalcular a habilidade do aluno. | Q1, Q2 | Não | - | Não relacionada explicitamente à TIM pelo artigo. |
| `learners' multiple intelligences` | **Inteligências múltiplas dos alunos** | Questionário psicométrico | Identificação do estilo de inteligência múltipla predominante do aluno (agrupados em analítico, introspectivo e interativo). | Coletada na interface de feedback para classificar os alunos em grupos e analisar os resultados do aprendizado. | Q1, Q2 | Sim (Explícita no artigo) | Lógico-Matemática, Musical, Naturalista, Intrapessoal, Espacial/Visual, Linguística, Interpessoal, Corporal-Cinestésica | O artigo classifica os alunos com base nas inteligências múltiplas divididas em três grupos (Analítico, Introspectivo e Interativo). *(Evidência: Seção II.A e Seção III, Passo 1)* |
| `Pre-test scores` | **Pontuações do pré-teste** | Teste de conhecimento | Avaliação objetiva com 25 questões de múltipla escolha para medir o conhecimento prévio dos alunos sobre algoritmos. | Aplicada antes da intervenção para avaliar o conhecimento prévio e assegurar que os grupos tinham habilidades semelhantes. | Q1, Q2 | Não | - | Não relacionada explicitamente à TIM pelo artigo. |
| `Post-test scores` | **Pontuações do pós-teste** | Teste de conhecimento | Avaliação com 25 questões de múltipla escolha para medir a capacidade dos alunos após o uso do sistema. | Aplicada após a intervenção e comparada com o pré-teste via testes t pareados para avaliar a melhoria dos alunos. | Q1, Q2 | Não | - | Não relacionada explicitamente à TIM pelo artigo. |
| `Students' satisfaction` | **Satisfação dos estudantes** | Questionário de percepção/satisfação | Questionário aplicado para medir a satisfação dos alunos com o sistema adaptativo proposto. | Analisada por meio de média, desvio padrão e ANOVA unidirecional para comparar a satisfação entre os três grupos de inteligências. | Q1, Q3 | Não | - | Não relacionada explicitamente à TIM pelo artigo. |

### 3.2 Tabela Q2: Processo de Adaptação Orientado a Métricas

| Métrica(s) de Entrada (Nome Original) | Técnica Computacional / IA | Mecanismo de Adaptação no Ambiente |
| :--- | :--- | :--- |
| **difficulty level, comprehension percentage, learners' multiple intelligences** | Fuzzy Item Response Theory (Fuzzy IRT) combinada com funções de pertinência fuzzy, estimação bayesiana via quadratura de Hermite-Gauss e estratégia de máxima informação. | O sistema atualiza a habilidade estimada do aluno com base nas respostas em formato fuzzy e recomenda atividades de aprendizagem subsequentes com base na ordenação do valor da função de informação. |

### 3.3 Melhores Adaptações / Resultados Identificados no Artigo

- **Recomendação de atividades baseada na Teoria de Resposta ao Item Fuzzy e Inteligências Múltiplas**: Os estudantes de todos os grupos melhoraram significativamente após o experimento (p < 0,05), com médias de pós-teste subindo para o grupo analítico (M = 21,00), introspectivo (M = 21,05) e interativo (M = 21,21).

### 3.4 Q3 — Síntese Pedagógica e Técnica (Reportada pelo Artigo)

* **Benefícios Reportados pelos Autores:** Os autores relatam que o sistema proposto estima com precisão as habilidades dos alunos, acelera a eficiência e eficácia da aprendizagem, exige que os alunos respondam apenas a três perguntas simples para personalização e promove melhorias significativas nas notas dos testes de todos os grupos de inteligências.
* **Desafios e Limitações Reconhecidos pelos Autores:** O artigo não discute explicitamente limitações técnicas ou metodológicas profundas na seção de conclusão, focando nos resultados positivos obtidos.

### 3.5 Avaliação Crítica do Avaliador (Problemas e Limitações Percebidos no Artigo)

_Nenhum problema verificável adicional identificado pelo avaliador._

### 3.6 Q4 — Neurodivergência e Acessibilidade Cognitiva

Não abordado
