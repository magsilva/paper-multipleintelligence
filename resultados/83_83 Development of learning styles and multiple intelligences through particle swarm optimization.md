# Dossiê RSL: Artigo ID 83 - Development of Learning Styles and Multiple Intelligences through Particle Swarm Optimization

* **Arquivo:** `83 Development of learning styles and multiple intelligences through particle swarm optimization.pdf`
* **Título Oficial:** Development of Learning Styles and Multiple Intelligences through Particle Swarm Optimization
* **Autores:** Fábio F. de Moura, Lucas M. Franco, Sara L. de Melo, Márcia A. Fernandes
* **Ano:** 2013
* **Data do Processamento:** 2026-10-22T14:21:24.083Z

---

## 1. Passada 1: Triagem de Inclusão e Exclusão

* **Veredito da Triagem:** **Aprovado**

### Critérios de Inclusão (I01 - I05)
- **I01** (✅ Sim): 2013 IEEE International Conference on Systems, Man, and Cybernetics
- **I02** (✅ Sim): Trabalho redigido integralmente em inglês.
- **I03** (✅ Sim): 2013 IEEE International Conference on Systems, Man, and Cybernetics
- **I04** (✅ Sim): Most computer based educational environments are founded on intelligent tutoring systems (ITS), which are subdivided into four components: a student model, a content domain, pedagogical module and the user interface.
- **I05** (✅ Sim): Four different student profiles were tested. In the first MI and LS values are set to minimum. In the second, the dominant learning style is the assimilator and MI is Logical/Mathematical.

### Critérios de Exclusão (E01 - E04)
- **E01** (✅ Não): This paper proposes a method for producing adaptivity that considers the Kolb learning process and multiple intelligences theory.
- **E02** (✅ Não): 2013 IEEE International Conference on Systems, Man, and Cybernetics (artigo publicado em anais com revisão por pares)
- **E03** (✅ Não): Four different student profiles were tested. In the first MI and LS values are set to minimum. In the second, the dominant learning style is the assimilator...
- **E04** (✅ Não): Authorized licensed use limited to: Universidade Tecnologica Federal do Parana. Downloaded on October 13,2026 at 13:34:36 UTC from IEEE Xplore.

---

## 2. Passada 2: Critérios de Qualidade (Score: 7.50 / 10.0)

| Critério | Peso | Grau (0/0.5/1.0) | Nota Obtida | Justificativa e Evidência do Artigo |
| :--- | :---: | :---: | :---: | :--- |
| **CQ 1 – Implementação efetiva da TIM** | 2,5 | 1 | 2.50 | O estudo operacionaliza concretamente a Teoria das Inteligências Múltiplas (junto ao ciclo de Kolb) utilizando um algoritmo de Otimização por Enxame de Partículas (PSO) para selecionar e ordenar objetos de aprendizagem com base nas dimensões da TIM (como Verbal/Linguistic, Logical/Mathematical, Visual/Spatial e Bodily/Kinesthetic). |
| **CQ 2 – Abrangência teórica** | 2,5 | 1 | 2.50 | A fundamentação teórica é sólida, baseando-se explicitamente na teoria de Howard Gardner sobre as inteligências múltiplas, definindo detalhadamente as inteligências analisadas, além de discuti-la em conjunto com a teoria de estilos de aprendizagem de Kolb. |
| **CQ 3 – Qualidade metodológica da avaliação** | 2,0 | 0.5 | 1.00 | A avaliação metodológica é estritamente computacional e baseada em simulações com perfis teóricos de estudantes e enxames gerados (500 partículas em 1000 iterações), sem envolver uma validação empírica com participantes humanos reais em sala de aula. |
| **CQ 4 – Aplicação em contexto educacional real (AVA)** | 1,5 | 0 | 0.00 | O método proposto foi testado exclusivamente por meio de simulações computacionais utilizando perfis de estudantes artificiais, sem aplicação prática em um ambiente educacional real ou em um Ambiente Virtual de Aprendizagem (AVA) com estudantes reais. |
| **CQ 5 – Personalização ou adaptação ao aluno** | 1,5 | 1 | 1.50 | O modelo proposto personaliza ativamente a experiência de aprendizagem ao selecionar e adaptar a sequência de objetos de aprendizagem (LO_list) com base no perfil e na evolução dinâmica dos percentuais de inteligências múltiplas e estilos de aprendizagem do aluno simulado. |
| **TOTAL PONDERADO** | **10,0** | - | **7.50** | **Atingiu Corte: Sim** |

---

## 3. Passada 3: Extração de Dados Aprofundada

### 3.1 Inventário Detalhado de Métricas e Instrumentos

| Métrica / Variável | Descrição | Como foi Utilizada na Prática |
| :--- | :--- | :--- |
| **Kolb Learning Style Inventory (LSI)** | Mede as diferenças de habilidades e preferências de aprendizagem com base no ciclo experimental de Kolb (CE, RO, AC, AE). | - |
| **Inventário de Múltiplas Inteligências (MI)** | Mede os percentuais de afinidade do estudante com as inteligências múltiplas de Gardner. | - |
| **Score de Conhecimento (Knowledge)** | Mede o sucesso do aluno em cada objeto de aprendizagem apresentado na sequência. | - |

### 3.2 Tabela Q1: Relação das Métricas com as Inteligências Múltiplas (TIM)

| Métrica | Inteligências Múltiplas Mapeadas | Como se Relaciona com a TIM |
| :--- | :--- | :--- |
| **Inventário de Múltiplas Inteligências (MI)** | Verbal/Linguistic, Logical/Mathematical, Visual/Spatial, Bodily/Kinesthetic | Mapeia diretamente as preferências e potenciais cognitivos do estudante em quatro dimensões principais das inteligências múltiplas para alinhar os recursos de mídia dos objetos de aprendizagem. |

### 3.3 Tabela Q2: Como o Processo de Adaptação Usou as Métricas

| Métrica(s) de Entrada | Técnica Computacional / IA | Mecanismo de Adaptação no Ambiente |
| :--- | :--- | :--- |
| **Kolb Learning Style Inventory (LSI), Inventário de Múltiplas Inteligências (MI), Score de Conhecimento** | Particle Swarm Optimization (PSO) e uma versão modificada do PSO com inércia decrescente e fator de aceleração global ponderado. | O sistema seleciona e ordena dinamicamente sequências de objetos de aprendizagem (LO list) correspondentes aos estilos de aprendizagem e às inteligências múltiplas dominantes do aluno, além de atualizar e corrigir automaticamente os percentuais de inteligência e estilos com base no sucesso do aluno. |

### 3.4 Melhores Adaptações Identificadas no Contexto do Artigo

- **Algoritmo PSO Modificado com inércia e aceleração global decrescente**: Os experimentos mostraram que o PSO modificado gerou curvas de aprendizagem mais suaves, evitou a convergência prematurada para soluções polarizadas, confirmou estilos dominantes corretamente e foi capaz de detectar e corrigir autoavaliações iniciais imprecisas dos alunos de forma mais eficaz que o PSO tradicional e ordenações puramente baseadas em Gardner.

### 3.5 Síntese Pedagógica e Técnica

* **Benefícios Reportados:** Integração viável de duas teorias educacionais (Estilos de Aprendizagem de Kolb e Teoria das Inteligências Múltiplas) para prover adaptabilidade automatizada, capacidade de corrigir autoavaliações incorretas dos estudantes e melhoria contínua dos percentuais de inteligência e estilos ao longo do tempo.
* **Desafios e Limitações:** A necessidade de inicialização precisa dos inventários, complexidade no ajuste de parâmetros do algoritmo de enxame (como inércia e fatores de aceleração) para evitar convergência prematura, e a restrição inicial do estudo a quatro das inteligências múltiplas para facilitar a atribuição de mídias.
* **Neurodivergência e Acessibilidade:** Não abordado
