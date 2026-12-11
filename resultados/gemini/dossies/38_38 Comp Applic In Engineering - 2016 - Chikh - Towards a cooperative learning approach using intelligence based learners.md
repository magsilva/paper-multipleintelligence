# Dossiê RSL: Artigo ID 38 - Towards a Cooperative Learning Approach Using Intelligence Based Learners Grouping

* **Arquivo:** `38 Comp Applic In Engineering - 2016 - Chikh - Towards a cooperative learning approach using intelligence based learners.pdf`
* **Título Oficial:** Towards a Cooperative Learning Approach Using Intelligence Based Learners Grouping
* **Autores:** Azeddine Chikh, Saida Hank
* **Ano:** 2016
* **Data do Processamento:** 2026-11-06T21:23:42.576Z

---

## 1. Passada 1: Triagem de Inclusão e Exclusão

* **Veredito da Triagem:** **Aprovado**

### Critérios de Inclusão (I01 - I05)
- **I01** (✅ Sim): Received 7 July 2015; accepted 21 March 2016 ... © 2016 Wiley Periodicals, Inc. Comput Appl Eng Educ 24:639–650, 2016
- **I02** (✅ Sim): Trabalho redigido em inglês.
- **I03** (✅ Sim): Computers Applications in Engineering Education (Comput Appl Eng Educ)
- **I04** (✅ Sim) [Nível: **Bom** - O artigo apresenta o desenvolvimento de um protótipo de framework (IF4CL) com interface gráfica e funcionalidades de suporte ao aprendizado cooperativo e gestão baseada em inteligências múltiplas.]: A first prototype of the IF4CL framework has been developed. The graphical user interface is split into four spaces: Learner’s space; Instructor’s space, Tutor’s space and Administrator’s space.
- **I05** (✅ Sim) [Nível: **Médio** - Utiliza dados de questionários psicométricos (MIDAS) para avaliar as inteligências múltiplas dos estudantes e realizar matrizes de incidência e alocação, sem dados dinâmicos de interação em tempo real validados com turmas reais.]: For a simplicity reason, we used in this research work the direct mode where the learners (engineering students from a computer science department) were asked to complete the MIDAS questionnaire proposed by Shearer [33] and recommended by Gardner [4].

### Critérios de Exclusão (E01 - E04)
- **E01** (✅ Não): This paper aims to propose a novel cooperative learning approach using a multiple-intelligence based learners grouping technique.
- **E02** (✅ Não): Artigo publicado em periódico científico revisado por pares (Computers Applications in Engineering Education).
- **E03** (✅ Não): O estudo apresenta simulações numéricas e matrizes de dados de exemplo (ex: tabelas de 1 a 8 com dados de alunos e algoritmos genéticos e programação linear).
- **E04** (✅ Não): Received 7 July 2015; accepted 21 March 2016, sem avisos de retratação.

---

## 2. Passada 2: Critérios de Qualidade (Score: 8.25 / 10.0)

| Critério | Peso | Grau (0/0.5/1.0) | Nota Obtida | Justificativa e Evidência do Artigo |
| :--- | :---: | :---: | :---: | :--- |
| **CQ 1 – Implementação efetiva da TIM** | 2,5 | 1 | 2.50 | O estudo operacionaliza a Teoria das Inteligências Múltiplas (TIM) de forma concreta por meio de um modelo conceitual, decompondo unidades de aprendizagem e tarefas com base nas dimensões da TIM e cruzando-os com objetivos de Bloom, utilizando matrizes de incidência e algoritmos genéticos para formação de grupos. |
| **CQ 2 – Abrangência teórica** | 2,5 | 1 | 2.50 | Há sólida fundamentação na literatura de Howard Gardner, conceituando explicitamente as oito inteligências (linguística, lógico-matemática, musical, espacial/visual, cinestésica, interpersonal, intrapersonal e naturalística) e detalhando como foram modeladas e mapeadas em tarefas de aprendizagem. |
| **CQ 3 – Qualidade metodológica da avaliação** | 2,0 | 0.5 | 1.00 | O artigo detalha rigorosamente a modelagem matemática (programação linear e algoritmos genéticos) e a arquitetura do sistema, porém a avaliação empírica propriamente dita é limitada nesta fase, focando-se predominantemente na demonstração de viabilidade conceitual e pré-processamento (dados de amostra simulados/estudantes de ciência da computação). |
| **CQ 4 – Aplicação em contexto educacional real (AVA)** | 1,5 | 0.5 | 0.75 | A proposta é voltada para ambientes de e-learning e apresenta um arcabouço tecnológico (IF4CL) com protótipo funcional e interface gráfica para suporte a o aprendizado cooperativo. No entanto, o texto restringe-se a descrever a arquitetura e a fase de pré-aprendizagem, sem evidenciar um estudo de campo completo em um ambiente educacional real em larga escala. |
| **CQ 5 – Personalização ou adaptação ao aluno** | 1,5 | 1 | 1.50 | O ambiente proposto (IF4CL) realiza adaptação ativa e personalizada dos alunos ao propor a aquisição de perfis de inteligência via questionários MIDAS, mapeando os perfis individuais às demandas de tarefas específicas e utilizando otimização por algoritmos genéticos para construir dinamicamente grupos balanceados e alocações personalizadas. |
| **TOTAL PONDERADO** | **10,0** | - | **8.25** | **Atingiu Corte: Sim** |

---

## 3. Passada 3: Extração de Dados Aprofundada

### 3.1 Tabela Unificada (Q1): Métricas, Uso Prático e Relação Explícita com a TIM

| Nome Original (Artigo) | Nome (PT) | Tipo | Descrição | Como foi Utilizada | RQs | Relação TIM Explícita? | Inteligências TIM | Como se Relaciona & Evidência |
| :--- | :--- | :--- | :--- | :--- | :---: | :---: | :--- | :--- |
| `Perfil de Inteligências Múltiplas (MIDAS)` | **Perfil de Inteligências Múltiplas (MIDAS)** | - | Avaliação das oito inteligências múltiplas de Howard Gardner (Linguística, Lógico-Matemática, Espacial, Musical, Cinestésica, Interpessoal, Intrapessoal e Naturalista). | Questionário psicométrico (MIDAS) com 119 questões de múltipla escolha respondidas diretamente pelos alunos. | Q1 | Legado (não classificado) | Linguística, Lógico-Matemática, Espacial/Visual, Musical, Corporal-Cinestésica, Interpessoal, Intrapersonal, Naturalista | Mapeia diretamente as pontuações dos alunos em cada um dos 8 domínios da teoria de Gardner, servindo de base para a criação de grupos heterogêneos equilibrados. |
| `Taxonomia de Bloom para Objetivos de Aprendizagem` | **Taxonomia de Bloom para Objetivos de Aprendizagem** | - | Classificação dos níveis cognitivos das tarefas de aprendizagem (Conhecimento, Compreensão, Aplicação, Análise, Síntese e Avaliação). | Combinada com a teoria das inteligências múltiplas para definir verbos de ação e classificar tarefas de aprendizagem. | Q1 | Legado (não classificado) | - | - |
| `Matriz de Incidência Aluno-Tarefa (LT)` | **Matriz de Incidência Aluno-Tarefa (LT)** | - | Métrica binária indicando se um aluno possui a capacidade mínima exigida para realizar uma determinada tarefa de aprendizagem. | Derivada da combinação da matriz de inteligência do aluno e da matriz de requisitos da tarefa (valor 1 se apto, 0 caso contrário). | Q1 | Legado (não classificado) | - | - |
| `Matriz de Inteligência Aluno-Tarefa (LTI)` | **Matriz de Inteligência Aluno-Tarefa (LTI)** | - | Pontuação exata da inteligência utilizada por um aluno específico para concluir uma tarefa de aprendizagem específica. | Calculada com base nas pontuações normalizadas do MIDAS e utilizada na função objetivo de alocação. | Q1 | Legado (não classificado) | - | - |
| `Função de Aptidão (Fitness Function)` | **Função de Aptidão (Fitness Function)** | - | Avaliação da taxa de contribuição dos alunos do mesmo grupo para uma tarefa em comparação com outros grupos. | Utilizada no algoritmo genético para equilibrar a inteligência entre diferentes grupos realizando a mesma atividade de aprendizagem. | Q1 | Legado (não classificado) | - | - |

### 3.2 Tabela Q2: Processo de Adaptação Orientado a Métricas

| Métrica(s) de Entrada (Nome Original) | Técnica Computacional / IA | Mecanismo de Adaptação no Ambiente |
| :--- | :--- | :--- |
| **Perfil de Inteligências Múltiplas (MIDAS), Requisitos de Inteligência da Tarefa** | Programação Linear (para resolver o Problema de Atribuição Generalizada - GAP) combinada com Algoritmo Genético (para otimização e balanceamento dos grupos) | Alocação dinâmica de alunos em grupos de aprendizagem cooperativa heterogêneos e designação de papéis específicos (como coordenador baseado na inteligência interpessoal e relator na linguística). |

### 3.3 Melhores Adaptações / Resultados Identificados no Artigo

- **Agrupamento Heterogêneo Baseado em Inteligências Múltiplas com Alinhamento de Tarefas**: O modelo proposto maximiza a inteligência necessária para a conclusão das atividades, promove a diversidade intra-grupo e o equilíbrio inter-grupo, garantindo que cada aluno execute tarefas adequadas ao seu perfil e desenvolvendo um sentimento de sucesso e realização.

### 3.4 Q3 — Síntese Pedagógica e Técnica (Reportada pelo Artigo)

* **Benefícios Reportados pelos Autores:** Do ponto de vista pedagógico, a abordagem promove a aprendizagem cooperativa estruturada (método Jigsaw), valoriza as diferenças individuais e assegura que os grupos sejam heterogêneos e equilibrados em termos de competências. Do ponto de vista técnico, o uso de Programação Linear e Algoritmos Genéticos automatiza eficientemente o processo complexo de formação de equipes e alocação de tarefas.
* **Desafios e Limitações Reconhecidos pelos Autores:** O artigo foca estritamente na fase pré-aprendizagem (aquisição de conhecimento e agrupamento), deixando a implementação prática completa das fases de aprendizagem e pós-aprendizagem para trabalhos futuros. Além disso, a validação experimental exaustiva em ambientes reais de e-learning em larga escala ainda precisa ser expandida.

### 3.5 Avaliação Crítica do Avaliador (Problemas e Limitações Percebidos no Artigo)

_Nenhum problema verificável adicional identificado pelo avaliador._

### 3.6 Q4 — Neurodivergência e Acessibilidade Cognitiva

Não abordado
