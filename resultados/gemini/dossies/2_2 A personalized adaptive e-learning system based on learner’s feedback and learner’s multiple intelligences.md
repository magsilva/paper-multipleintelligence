# Dossiê RSL: Artigo ID 2 - A personalized adaptive e-learning system based on learner’s feedback and learner’s multiple intelligences

* **Arquivo:** `2 A personalized adaptive e-learning system based on learner’s feedback and learner’s multiple intelligences.pdf`
* **Título Oficial:** A personalized adaptive e-learning system based on learner’s feedback and learner’s multiple intelligences
* **Autores:** Mohamed Hafidi, Mahnane Lamia
* **Ano:** 2022
* **Data do Processamento:** 2026-11-02T22:32:33.668Z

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
| `Dificuldade da atividade` | **Dificuldade da atividade** | - | Nível de dificuldade percebido ou parametrizado da atividade de aprendizagem recomendada. | Questionário explícito de feedback respondido pelo aluno após estudar a atividade. | Q1 | Legado (não classificado) | - | - |
| `Percentual de compreensão` | **Percentual de compreensão** | - | Grau de entendimento do aluno sobre o conteúdo da atividade de aprendizagem realizada. | Questionário explícito de feedback (escala de porcentagem/fuzzy) respondido pelo aluno. | Q1 | Legado (não classificado) | - | - |
| `Múltiplas Inteligências do Aprendiz` | **Múltiplas Inteligências do Aprendiz** | - | Classificação do perfil cognitivo do aluno com base na Teoria das Inteligências Múltiplas de Gardner (dividido em grupos Analítico, Introspectivo e Interativo). | Questionário explícito de feedback para identificar o estilo/preferência de aprendizagem. | Q1 | Legado (não classificado) | Lógico-Matemática, Musical, Naturalista, Intrapessoal, Espacial/Visual, Existencial, Linguística, Interpessoal, Corporal-Cinestésica | O estudo agrupa as nove inteligências de Gardner em três categorias (Analítica, Introspectiva e Interativa) para estimular o desenvolvimento de diferentes partes intelectuais e mapear os perfis dos alunos na interação com o sistema. |
| `Notas de Pré-teste e Pós-teste` | **Notas de Pré-teste e Pós-teste** | - | Avaliação objetiva do conhecimento prévio e do desempenho final dos alunos cobrindo o conteúdo do curso de algoritmos. | Testes com 25 questões de múltipla escolha aplicados antes e depois da intervenção. | Q1 | Legado (não classificado) | - | - |
| `Satisfação do Aprendiz` | **Satisfação do Aprendiz** | - | Medida da atitude, engajamento e percepção dos alunos em relação ao sistema adaptativo. | Questionário de satisfação baseado em escala Likert aplicado ao término da intervenção. | Q1 | Legado (não classificado) | - | - |

### 3.2 Tabela Q2: Processo de Adaptação Orientado a Métricas

| Métrica(s) de Entrada (Nome Original) | Técnica Computacional / IA | Mecanismo de Adaptação no Ambiente |
| :--- | :--- | :--- |
| **Percentual de compreensão, Dificuldade da atividade** | Teoria de Resposta ao Item Fuzzy (Fuzzy IRT) e Funções de Pertinência Fuzzy | Fuzzificação do percentual de compreensão do aluno em graus de entendimento (baixo, moderado, alto) para atualizar a estimativa de habilidade do aprendiz e recomendar atividades com níveis de dificuldade adequados. |
| **Habilidade estimada do aluno, Parâmetro de dificuldade da atividade** | Estratégia de Máxima Informação (Maximum Information Strategy) | Cálculo do valor de informação de cada atividade com base na habilidade atual do aluno para selecionar e recomendar a sequência de atividades ideal com maior prioridade. |

### 3.3 Melhores Adaptações / Resultados Identificados no Artigo

- **Recomendação de atividades baseada em Fuzzy IRT combinada com perfis de Inteligências Múltiplas e Estratégia de Máxima Informação**: Os estudantes de todos os três grupos (Analítico, Introspectivo e Interativo) melhoraram suas habilidades significativamente (p < 0,05) do pré-teste para o pós-teste, com altas médias de desempenho (passando de cerca de 13-14 para acima de 21 pontos) e alta satisfação geral.

### 3.4 Q3 — Síntese Pedagógica e Técnica (Reportada pelo Artigo)

* **Benefícios Reportados pelos Autores:** Os principais benefícios reportados incluem a melhoria significativa no desempenho e habilidade dos alunos em todos os grupos de inteligências múltiplas, aceleração da eficiência de aprendizagem, alta satisfação dos estudantes (especialmente do grupo Interativo/refletores) e a facilidade de uso do sistema, exigindo apenas respostas a três perguntas simples.
* **Desafios e Limitações Reconhecidos pelos Autores:** O artigo não enfatiza limitações profundas no texto principal, mas foca na validação empírica com 79 estudantes de algoritmos em universidades argelinas, deixando a implementação de ferramentas mais complexas de diagnóstico e análise de trilhas para trabalhos futuros.

### 3.5 Avaliação Crítica do Avaliador (Problemas e Limitações Percebidos no Artigo)

_Nenhum problema verificável adicional identificado pelo avaliador._

### 3.6 Q4 — Neurodivergência e Acessibilidade Cognitiva

Não abordado
