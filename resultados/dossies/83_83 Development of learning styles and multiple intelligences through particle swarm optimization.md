# Dossiê RSL: Artigo ID 83 - Development of Learning Styles and Multiple Intelligences through Particle Swarm Optimization

* **Arquivo:** `83 Development of learning styles and multiple intelligences through particle swarm optimization.pdf`
* **Título Oficial:** Development of Learning Styles and Multiple Intelligences through Particle Swarm Optimization
* **Autores:** Fábio F. de Moura, Lucas M. Franco, Sara L. de Melo, Márcia A. Fernandes
* **Ano:** 2013
* **Data do Processamento:** 2026-10-23T15:05:21.149Z

---

## 1. Passada 1: Triagem de Inclusão e Exclusão

* **Veredito da Triagem:** **Aprovado**

### Critérios de Inclusão (I01 - I05)
- **I01** (✅ Sim): 2013 IEEE International Conference on Systems, Man, and Cybernetics
- **I02** (✅ Sim): Trabalho redigido em inglês.
- **I03** (✅ Sim): 2013 IEEE International Conference on Systems, Man, and Cybernetics
- **I04** (✅ Sim): Most computer based educational environments are founded on intelligent tutoring systems (ITS)...
- **I05** (✅ Sim): Four different student profiles were tested. In the first MI and LS values are set to minimum.

### Critérios de Exclusão (E01 - E04)
- **E01** (✅ Não): Trata-se de um estudo primário apresentando uma proposta metodológica e testes/experimentos próprios.
- **E02** (✅ Não): Artigo publicado em anais de conferência internacional do IEEE com processo de revisão por pares.
- **E03** (✅ Não): Four different student profiles were tested. In the first MI and LS values are set to minimum.
- **E04** (✅ Não): Artigo publicado formalmente nos anais da conferência IEEE com DOI atribuído (DOI 10.1109/SMC.2013.148).

---

## 2. Passada 2: Critérios de Qualidade (Score: 9.25 / 10.0)

| Critério | Peso | Grau (0/0.5/1.0) | Nota Obtida | Justificativa e Evidência do Artigo |
| :--- | :---: | :---: | :---: | :--- |
| **CQ 1 – Implementação efetiva da TIM** | 2,5 | 1 | 2.50 | O estudo operacionaliza a Teoria das Inteligências Múltiplas (TIM) associando os conteúdos de cursos a objetos de aprendizagem (LO) cujas características correspondem a quatro inteligências principais (Verbal/Linguistic, Logical/Mathematical, Visual/Spatial e Bodily/Kinesthetic), conforme descrito na Seção IV ('This proposal considers each course content as a learning object (LO), where the features can be associated to at least one of the four MI'). Além disso, o modelo utiliza algoritmos baseados em enxame de partículas (PSO) para selecionar e adaptar a sequência de objetos com base nas porcentagens de inteligência do aluno. |
| **CQ 2 – Abrangência teórica** | 2,5 | 1 | 2.50 | Há uma fundamentação conceitual sólida na literatura de Howard Gardner e na teoria de Kolb. A Seção III detalha as nove inteligências múltiplas definidas por Gardner ('Gardner [9] rejects the notion of intelligent quotient and defines nine multiple intelligences'), conceituando cada uma delas (Verbal, Musical, Lógica, Visual, Corporal, Interpessoal, Intrapessoal, Naturalista e Existencial), além de discutir a relação entre estilos de aprendizagem e inteligências múltiplas com base em referências teóricas. |
| **CQ 3 – Qualidade metodológica da avaliação** | 2,0 | 1 | 2.00 | A avaliação metodológica é rigorosa e baseada em simulações com quatro perfis de estudantes diferentes testados em múltiplos cenários (Seção IV.A - 'Four different student profiles were tested'). O estudo utiliza métricas quantitativas expressas em tabelas detalhadas (Tabelas I, II, III e IV) comparando o desempenho do método proposto (PSO e Modified PSO) com outras abordagens (como Gardner), além de empregar funções matemáticas formais como a distância Euclidiana (Equação 4) para medir a convergência. |
| **CQ 4 – Aplicação em contexto educacional real (AVA)** | 1,5 | 0.5 | 0.75 | Embora o estudo conceitue e proponha uma arquitetura computacional voltada para ambientes educacionais adaptativos utilizando objetos de aprendizagem, a validação empírica apresentada na Seção IV.A foi realizada por meio de simulações computacionais e testes teóricos de perfis (com enxames de 500 partículas simulando estudantes), e não com estudantes reais em uma sala de aula ou Ambiente Virtual de Aprendizagem (AVA) em larga escala. |
| **CQ 5 – Personalização ou adaptação ao aluno** | 1,5 | 1 | 1.50 | O ambiente proposto possui capacidade avançada de adaptação e personalização dinâmica por meio do algoritmo PSO e da função 'improve(MI, LS)' (Seção IV). O sistema ajusta ativamente a apresentação de objetos de aprendizagem com base nas avaliações do progresso do aluno, atualizando iterativamente os percentuais de inteligências múltiplas e estilos de aprendizagem para corrigir autoavaliações iniciais e otimizar a trajetória educacional. |
| **TOTAL PONDERADO** | **10,0** | - | **9.25** | **Atingiu Corte: Sim** |

---

## 3. Passada 3: Extração de Dados Aprofundada

### 3.1 Inventário Detalhado de Métricas e Instrumentos

| Métrica / Variável | Descrição | Como foi Utilizada na Prática |
| :--- | :--- | :--- |
| **Inventário Kolb LSI** | Mede as dimensões de preferência de aprendizagem divididas em quatro estágios: Experiência Concreta (CE), Observação Reflexiva (RO), Conceituação Abstrata (AC) e Experimentação Ativa (AE). | Questionários psicométricos respondidos pelos estudantes no início do curso para determinar o perfil de estilos de aprendizagem. |
| **Inventário de Inteligências Múltiplas (MI)** | Mede o percentual de afinidade e desenvolvimento do estudante em relação às inteligências múltiplas de Howard Gardner. | Questionários iniciais de autoavaliação para identificar as inteligências dominantes do estudante. |
| **Variável de Conhecimento (Knowledge)** | Métrica calculada que representa a soma dos parâmetros de avaliação ponderados por seus respectivos pesos durante a interação com objetos de aprendizagem. | Testes de conhecimento aplicados a cada objeto de aprendizagem em sequência, combinados com fatores de cooperação e avaliados por função lógica baseada em probabilidade. |

### 3.2 Tabela Q1: Relação das Métricas com as Inteligências Múltiplas (TIM)

| Métrica | Inteligências Múltiplas Mapeadas | Como se Relaciona com a TIM |
| :--- | :--- | :--- |
| **Inventário de Inteligências Múltiplas (MI) e Objetos de Aprendizagem por MI** | Linguística, Lógico-Matemática, Espacial/Visual, Corporal-Cinestésica | O sistema mapeia as características dos objetos de aprendizagem para quatro inteligências específicas (Verbal/Linguística, Lógico-Matemática, Visual/Spatial e Corporal/Cinestésica), ajustando os percentuais de inteligência do aluno à medida que o aprendizado é validado com sucesso. |

### 3.3 Tabela Q2: Como o Processo de Adaptação Usou as Métricas

| Métrica(s) de Entrada | Técnica Computacional / IA | Mecanismo de Adaptação no Ambiente |
| :--- | :--- | :--- |
| **Inventário Kolb LSI, Inventário de Inteligências Múltiplas (MI), Variável de Conhecimento** | Algoritmo de Otimização por Enxame de Partículas (PSO) e PSO Modificado com inércia decrescente e ajuste do fator gbest | Seleção dinâmica de uma sequência de quatro objetos de aprendizagem (LO list) alinhados às etapas do ciclo de Kolb e às inteligências múltiplas, atualizando progressivamente os percentuais de estilo e inteligência do aluno em caso de sucesso. |

### 3.4 Melhores Adaptações Identificadas no Contexto do Artigo

- **PSO Modificado com controle de inércia e decaimento do fator gbest**: Os experimentos mostraram que o PSO modificado gerou curvas de aprendizagem significativamente mais suaves (evitando longos períodos sem aprendizado) e obteve maior precisão na detecção e correção de autoavaliações iniciais imprecisas dos estudantes em comparação com o algoritmo PSO padrão e ordenações puramente baseadas em Gardner.

### 3.5 Síntese Pedagógica e Técnica

* **Benefícios Reportados:** Integração bem-sucedida de duas teorias educacionais (ciclo de Kolb e Inteligências Múltiplas) para apoiar a adaptatividade, capacidade de detectar e corrigir automaticamente erros de autoavaliação inicial dos alunos, e melhoria nos percentuais de inteligência e estilos de aprendizagem de forma cumulativa.
* **Desafios e Limitações:** A necessidade inicial de estimar valores empíricos para o incremento de estilos e inteligências, além do risco de convergência prematura em soluções polarizadas se o enxame não for devidamente regulado por adaptações no algoritmo PSO.
* **Neurodivergência e Acessibilidade:** Não abordado
