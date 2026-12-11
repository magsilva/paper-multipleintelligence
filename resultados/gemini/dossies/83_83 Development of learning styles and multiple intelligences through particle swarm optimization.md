# Dossiê RSL: Artigo ID 83 - Development of Learning Styles and Multiple Intelligences through Particle Swarm Optimization

* **Arquivo:** `83 Development of learning styles and multiple intelligences through particle swarm optimization.pdf`
* **Título Oficial:** Development of Learning Styles and Multiple Intelligences through Particle Swarm Optimization
* **Autores:** Fábio F. de Moura, Lucas M. Franco, Sara L. de Melo, Márcia A. Fernandes
* **Ano:** 2013
* **Data do Processamento:** 2026-11-02T22:42:49.940Z

---

## 1. Passada 1: Triagem de Inclusão e Exclusão

* **Veredito da Triagem:** **Aprovado**

### Critérios de Inclusão (I01 - I05)
- **I01** (✅ Sim): 2013 IEEE International Conference on Systems, Man, and Cybernetics
- **I02** (✅ Sim): Trabalho redigido inteiramente em inglês.
- **I03** (✅ Sim): 2013 IEEE International Conference on Systems, Man, and Cybernetics
- **I04** (✅ Sim) [Nível: **Bom** - O estudo propõe e implementa um método computacional adaptativo baseado em objetos de aprendizagem associados a múltiplas inteligências e estilos de aprendizagem, atuando como um ambiente assistivo/adaptativo funcional.]: This proposal considers each course content as a learning object (LO), where the features can be associated to at least one of the four MI. It is also supposed that the student has answered both inventories... As described in Algorithm 1, in each Kolb cycle stage, a sequence (LO_list) of four learning objects is determined and presented to the student.
- **I05** (✅ Sim) [Nível: **Bom** - O estudo realiza simulações e experimentos computacionais testando perfis de estudantes e analisando o desempenho e a evolução das dimensões de inteligências múltiplas e estilos de aprendizagem por meio de algoritmos de otimização.]: Four different student profiles were tested. In the first MI and LS values are set to minimum. In the second, the dominant learning style is the assimilator and MI is Logical/Mathematical... Table I shows the results of the first experiment.

### Critérios de Exclusão (E01 - E04)
- **E01** (✅ Não): This paper proposes an innovative method that is driven by the Kolb learning process in order to improve the intelligence percentages...
- **E02** (✅ Não): Artigo publicado em anais de conferência internacional com revisão por pares da IEEE (2013 IEEE International Conference on Systems, Man, and Cybernetics).
- **E03** (✅ Não): Four different student profiles were tested... Table I shows the results of the first experiment.
- **E04** (✅ Não): Artigo formalmente publicado nos anais da IEEE com DOI (10.1109/SMC.2013.148), sem qualquer aviso de retratação.

---

## 2. Passada 2: Critérios de Qualidade (Score: 9.25 / 10.0)

| Critério | Peso | Grau (0/0.5/1.0) | Nota Obtida | Justificativa e Evidência do Artigo |
| :--- | :---: | :---: | :---: | :--- |
| **CQ 1 – Implementação efetiva da TIM** | 2,5 | 1 | 2.50 | O estudo operacionaliza a Teoria das Inteligências Múltiplas (TIM) de forma concreta por meio de objetos de aprendizagem cujas características são associadas a quatro inteligências (Verbal/Linguistic, Logical/Mathematical, Visual/Spatial e Bodily/Kinesthetic), utilizando um algoritmo de Otimização por Enxame de Partículas (PSO) para selecionar a ordem ideal desses objetos para cada aluno. |
| **CQ 2 – Abrangência teórica** | 2,5 | 1 | 2.50 | A fundamentação conceitual é sólida, baseando-se na teoria de Howard Gardner e no ciclo de aprendizagem de Kolb. O artigo conceitua claramente as inteligências múltiplas e os estilos de aprendizagem, além de discutir a relação entre ambos com base na literatura e em visões teóricas (como as reflexões de Gardner sobre mitos e a distinção entre inteligências e estilos). |
| **CQ 3 – Qualidade metodológica da avaliação** | 2,0 | 1 | 2.00 | O artigo apresenta rigor metodológico na avaliação empírica ao testar a abordagem proposta com quatro perfis de estudantes diferentes em simulações baseadas em enxames (500 partículas), comparando o método proposto com outras abordagens (Gardner e PSO tradicional) por meio de métricas quantitativas e análise detalhada dos resultados expressos em tabelas e curvas. |
| **CQ 4 – Aplicação em contexto educacional real (AVA)** | 1,5 | 0.5 | 0.75 | Embora o sistema proposto seja direcionado a ambientes educacionais computadorizados e simule o comportamento de estudantes e o uso de objetos de aprendizagem, o estudo conduz experimentos baseados em simulações computacionais de perfis de estudantes em vez de realizar uma aplicação prática de campo com turmas de estudantes reais em uma escola, universidade ou AVA funcional. |
| **CQ 5 – Personalização ou adaptação ao aluno** | 1,5 | 1 | 1.50 | O ambiente demonstra alta capacidade de adaptação e personalização ativa ao utilizar o algoritmo PSO para selecionar dinamicamente sequências de objetos de aprendizagem ajustadas ao perfil individual do aluno, além de contar com funções de melhoria que atualizam continuamente os percentuais de inteligências e estilos de aprendizagem com base no desempenho e na avaliação do estudante. |
| **TOTAL PONDERADO** | **10,0** | - | **9.25** | **Atingiu Corte: Sim** |

---

## 3. Passada 3: Extração de Dados Aprofundada

### 3.1 Tabela Unificada (Q1): Métricas, Uso Prático e Relação Explícita com a TIM

| Nome Original (Artigo) | Nome (PT) | Tipo | Descrição | Como foi Utilizada | RQs | Relação TIM Explícita? | Inteligências TIM | Como se Relaciona & Evidência |
| :--- | :--- | :--- | :--- | :--- | :---: | :---: | :--- | :--- |
| `Kolb Learning Style Inventory (LSI)` | **Kolb Learning Style Inventory (LSI)** | - | Mede as preferências e habilidades de aprendizagem divididas em quatro dimensões: Experiência Concreta (CE), Observação Reflexiva (RO), Conceituação Abstrata (AC) e Experimentação Ativa (AE). | Questionário psicométrico aplicado no início e avaliado dinamicamente durante o ciclo de aprendizagem do aluno. | Q1 | Legado (não classificado) | - | - |
| `Múltiplas Inteligências (MI)` | **Múltiplas Inteligências (MI)** | - | Mede percentuais de afinidade em inteligências específicas (Verbal/Linguística, Lógico-Matemática, Espacial/Visual e Corporal-Cinestésica). | Questionário psicométrico inicial complementado por rastreamento de uso de Objetos de Aprendizagem (LO). | Q1 | Legado (não classificado) | - | - |
| `Variável de Conhecimento (Knowledge)` | **Variável de Conhecimento (Knowledge)** | - | Valor que representa o desempenho do estudante e o progresso em relação aos objetos de aprendizagem. | Testes de conhecimento avaliados em conjunto com a cooperação entre os estudantes utilizando uma função probabilística. | Q1 | Legado (não classificado) | - | - |

### 3.2 Tabela Q2: Processo de Adaptação Orientado a Métricas

| Métrica(s) de Entrada (Nome Original) | Técnica Computacional / IA | Mecanismo de Adaptação no Ambiente |
| :--- | :--- | :--- |
| **Kolb LSI, Múltiplas Inteligências (MI), Variável de Conhecimento** | Particle Swarm Optimization (PSO) e versão modificada com decrescimento de gbest | Seleção automatizada e sequenciamento de Objetos de Aprendizagem (LO list) alinhados às dimensões de Kolb e inteligências múltiplas, atualizando dinamicamente os perfis de MI e estilos de aprendizagem. |

### 3.3 Melhores Adaptações / Resultados Identificados no Artigo

- **Algoritmo PSO Modificado com ponderação do gbest**: Gerou curvas de aprendizagem muito mais suaves em comparação com abordagens aleatórias ou baseadas apenas em ordenação estática, demonstrando maior eficácia na detecção correta e correção da auto-avaliação inicial do estudante.

### 3.4 Q3 — Síntese Pedagógica e Técnica (Reportada pelo Artigo)

* **Benefícios Reportados pelos Autores:** Integração bem-sucedida de duas teorias educacionais (Estilos de Aprendizagem de Kolb e Teoria das Inteligências Múltiplas) com otimização por enxame de partículas (PSO), permitindo a detecção e correção automática da auto-avaliação inicial do aluno e a melhoria progressiva das porcentagens de inteligência.
* **Desafios e Limitações Reconhecidos pelos Autores:** A necessidade de lidar com perfis de estudantes heterogêneos onde partículas individuais precisam encontrar suas próprias soluções sem convergência prematura para uma solução tendenciosa.

### 3.5 Avaliação Crítica do Avaliador (Problemas e Limitações Percebidos no Artigo)

_Nenhum problema verificável adicional identificado pelo avaliador._

### 3.6 Q4 — Neurodivergência e Acessibilidade Cognitiva

Não abordado
