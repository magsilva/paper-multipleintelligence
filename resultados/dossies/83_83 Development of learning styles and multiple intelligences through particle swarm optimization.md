# Dossiê RSL: Artigo ID 83 - Development of Learning Styles and Multiple Intelligences through Particle Swarm Optimization

* **Arquivo:** `83 Development of learning styles and multiple intelligences through particle swarm optimization.pdf`
* **Título Oficial:** Development of Learning Styles and Multiple Intelligences through Particle Swarm Optimization
* **Autores:** Fábio F. de Moura, Lucas M. Franco, Sara L. de Melo, Márcia A. Fernandes
* **Ano:** 2013
* **Data do Processamento:** 2026-10-26T13:57:39.417Z

---

## 1. Passada 1: Triagem de Inclusão e Exclusão

* **Veredito da Triagem:** **Aprovado**

### Critérios de Inclusão (I01 - I05)
- **I01** (✅ Sim): 2013 IEEE International Conference on Systems, Man, and Cybernetics
- **I02** (✅ Sim): Trabalho redigido em inglês.
- **I03** (✅ Sim): 2013 IEEE International Conference on Systems, Man, and Cybernetics
- **I04** (✅ Sim): Most computer based educational environments are founded on intelligent tutoring systems (ITS)...
- **I05** (✅ Sim): Four different student profiles were tested... Table I shows the results of the first experiment.

### Critérios de Exclusão (E01 - E04)
- **E01** (✅ Não): O estudo apresenta uma proposta metodológica própria e conduz experimentos práticos com perfis de estudantes, não sendo um estudo secundário de revisão.
- **E02** (✅ Não): Publicado nos anais de conferência oficial da IEEE com processo de revisão por pares.
- **E03** (✅ Não): Four different student profiles were tested. In the first MI and LS values are set to minimum...
- **E04** (✅ Não): Artigo publicado formalmente pela IEEE sem avisos de retratação.

---

## 2. Passada 2: Critérios de Qualidade (Score: 9.25 / 10.0)

| Critério | Peso | Grau (0/0.5/1.0) | Nota Obtida | Justificativa e Evidência do Artigo |
| :--- | :---: | :---: | :---: | :--- |
| **CQ 1 – Implementação efetiva da TIM** | 2,5 | 1 | 2.50 | O estudo operacionaliza a Teoria das Inteligências Múltiplas (TIM) associando características de objetos de aprendizagem (LO) a quatro dimensões da TIM (Verbal/Linguistic, Logical/Mathematical, Visual/Spatial e Bodily/Kinesthetic), conforme descrito na seção IV: 'This proposal considers each course content as a learning object (LO), where the features can be associated to at least one of the four MI.' |
| **CQ 2 – Abrangência teórica** | 2,5 | 1 | 2.50 | Há uma fundamentação conceitual sólida baseada em Gardner e na teoria de Kolb. A seção III detalha as nove inteligências de Gardner e discute criticamente a relação entre estilos de aprendizagem e a TIM, referenciando a literatura clássica e debates conceituais. |
| **CQ 3 – Qualidade metodológica da avaliação** | 2,0 | 1 | 2.00 | O rigor metodológico da avaliação empírica é demonstrado por meio de simulações com quatro perfis de estudantes diferentes usando enxames de 500 partículas em 1000 iterações, comparando o método proposto com outras abordagens (Gardner e PSO padrão) através de tabelas detalhadas de resultados. |
| **CQ 4 – Aplicação em contexto educacional real (AVA)** | 1,5 | 0.5 | 0.75 | Embora o estudo proponha um modelo computacional voltado para ambientes educacionais baseados em sistemas inteligentes de tutoria (ITS), a validação apresentada é baseada em simulações algorítmicas e testes computacionais com perfis modelados, sem uma implementação prática com estudantes reais em uma sala de aula ou AVA real. |
| **CQ 5 – Personalização ou adaptação ao aluno** | 1,5 | 1 | 1.50 | O ambiente proposto possui forte capacidade de adaptação e personalização ativa por meio de um algoritmo de Otimização por Enxame de Partículas (PSO), que seleciona sequências de objetos de aprendizagem alinhadas ao perfil dinâmico de inteligências múltiplas e estilos de aprendizagem do aluno. |
| **TOTAL PONDERADO** | **10,0** | - | **9.25** | **Atingiu Corte: Sim** |

---

## 3. Passada 3: Extração de Dados Aprofundada

### 3.1 Inventário Detalhado de Métricas e Instrumentos

| Métrica / Variável | Descrição | Como foi Utilizada na Prática |
| :--- | :--- | :--- |
| **Kolb Learning Style Inventory (LSI)** | Mede as preferências e habilidades de aprendizagem em quatro dimensões: Experiência Concreta (CE), Observação Reflexiva (RO), Conceitualização Abstrata (AC) e Experimentação Ativa (AE). | Questionário inicial respondido pelo estudante para classificar o perfil em Convergente, Divergente, Assimilador ou Acomodador. |
| **Inventário de Múltiplas Inteligências (MI)** | Mede as porcentagens de afinidade do aluno com diferentes inteligências múltiplas de Gardner (focado nas 4 principais no estudo: Verbal/Linguística, Lógico-Matemática, Espacial/Visual e Corporal-Cinestésica). | Questionário inicial respondido pelo estudante e atualizado de forma cumulativa durante o processo de aprendizagem. |
| **Avaliação de Conhecimento (Knowledge Evaluation)** | Métrica que avalia se o aluno obteve sucesso ou conhecimento suficiente após a apresentação de um objeto de aprendizagem. | Testes de conhecimento aplicados após cada objeto de aprendizagem, combinados com fatores de cooperação e um valor estocástico (variável de pontuação com base em limiar). |

### 3.2 Tabela Q1: Relação das Métricas com as Inteligências Múltiplas (TIM)

| Métrica | Inteligências Múltiplas Mapeadas | Como se Relaciona com a TIM |
| :--- | :--- | :--- |
| **Inventário de Múltiplas Inteligências (MI)** | Linguística, Lógico-Matemática, Espacial/Visual, Corporal-Cinestésica | As porcentagens de inteligência mapeiam diretamente as preferências de mídia e conteúdo dos objetos de aprendizagem (LOs), permitindo ao sistema ajustar os percentuais de inteligência do aluno conforme seu desempenho. |

### 3.3 Tabela Q2: Como o Processo de Adaptação Usou as Métricas

| Métrica(s) de Entrada | Técnica Computacional / IA | Mecanismo de Adaptação no Ambiente |
| :--- | :--- | :--- |
| **Kolb Learning Style Inventory (LSI), Inventário de Múltiplas Inteligências (MI)** | Particle Swarm Optimization (PSO) e Particle Swarm Optimization Modificado com peso de inércia adaptativo e ajuste do fator global (gbest). | Seleção automática de uma sequência de objetos de aprendizagem (LO list) alinhada às quatro fases do ciclo de Kolb e às inteligências múltiplas dominantes do aluno, com incremento progressivo dos valores de MI e estilo de aprendizagem em caso de sucesso. |

### 3.4 Melhores Adaptações Identificadas no Contexto do Artigo

- **Uso do algoritmo Particle Swarm Optimization Modificado (Modified PSO)**: Gera curvas de aprendizagem muito mais suaves em comparação com métodos puramente aleatórios ou baseados estritamente na ordenação decrescente de Gardner, evitando convergência prematurada e corrigindo com precisão a autoavaliação inicial dos alunos.

### 3.5 Síntese Pedagógica e Técnica

* **Benefícios Reportados:** Integração bem-sucedida de duas teorias educacionais (Kolb e Múltiplas Inteligências) em um ambiente adaptativo inteligente; capacidade de detectar e corrigir automaticamente a autoavaliação inicial do estudante; simulação de cooperação em sala de aula através do enxame de partículas.
* **Desafios e Limitações:** A necessidade de inicialização precisa dos perfis de inventário e o fato de que a avaliação prática do conhecimento em andamento utilizou valores estocásticos simplificados, necessitando de refinamentos futuros para abranger totalmente fatores sociais e cognitivos complexos.
* **Neurodivergência e Acessibilidade:** Não abordado
