# Dossiê RSL: Artigo ID 40 - Developing Adaptive and Intelligent Tutoring Systems (AITS): A General Framework and Its Implementations

* **Arquivo:** `40 Developing Adaptive and Intelligent Tutoring Systems (AITS) A General Framework and Its Implementations.pdf`
* **Título Oficial:** Developing Adaptive and Intelligent Tutoring Systems (AITS): A General Framework and Its Implementations
* **Autores:** Mohamed Hafidi, Tahar Bensebaa
* **Ano:** 2014
* **Data do Processamento:** 2026-11-16T21:45:56.623Z

---

## 1. Passada 1: Triagem de Inclusão e Exclusão

* **Veredito da Triagem:** **Aprovado**

### Critérios de Inclusão (I01 - I05)
- **I01** (✅ Sim): International Journal of Information and Communication Technology Education, 10(4), 70-85, October-December 2014
- **I02** (✅ Sim): Trabalho redigido em língua inglesa.
- **I03** (✅ Sim): International Journal of Information and Communication Technology Education
- **I04** (✅ Sim) [Nível: **Excelente** - O estudo desenvolveu e implementou um Ambiente Virtual de Aprendizagem adaptativo e inteligente (AITS/P-AITS) testado em contexto real de ensino universitário.]: An experimental study was focused on the bachelor degree program that is offered in all Algerian public universities, where the studied subject was 'algorithmic'.
- **I05** (✅ Sim) [Nível: **Médio** - Coleta dados de inteligências múltiplas através de questionário psicométrico (escala Likert) e realiza análises estatísticas relacionando-as aos grupos e domínios de estudo.]: This study adopted a descriptive survey method where a set of questionnaire was used for the purpose of data collection. [...] Part B of the questionnaire determines the Intelligence profile of the respondents. All items are assessed using the 5-point likert-scale

### Critérios de Exclusão (E01 - E04)
- **E01** (✅ Não): An experimental study was focused on the bachelor degree program that is offered in all Algerian public universities... Among 80 university learners, 40 learners were served as the control group... while the rest, 40 learners, were served as the experimental group
- **E02** (✅ Não): Artigo publicado em periódico científico revisado por pares (International Journal of Information and Communication Technology Education).
- **E03** (✅ Não): An experimental study was focused on the bachelor degree program that is offered in all Algerian public universities... Among 80 university learners, 40 learners were served as the control group... while the rest, 40 learners, were served as the experimental group
- **E04** (✅ Não): Copyright © 2014, IGI Global. Copying or distributing in print or electronic forms without written permission of IGI Global is prohibited. Ausência de aviso de retratação.

---

## 2. Passada 2: Critérios de Qualidade (Score: 10.00 / 10.0)

| Critério | Peso | Grau (0/0.5/1.0) | Nota Obtida | Justificativa e Evidência do Artigo |
| :--- | :---: | :---: | :---: | :--- |
| **CQ 1 – Implementação efetiva da TIM** | 2,5 | 1 | 2.50 | O estudo operacionaliza explicitamente a Teoria das Inteligências Múltiplas (TIM) no sistema P-AITS, definindo que 'These activities have been developed using the principles of Multiple Intelligences. Each activity uses dominantly the one intelligence and is used to explain or introduce several concepts in a different way'. |
| **CQ 2 – Abrangência teórica** | 2,5 | 1 | 2.50 | O artigo apresenta fundamentação conceitual sólida na literatura de Gardner e da TIM, conceituando claramente as oito inteligências reconhecidas ('linguistic intelligence, logic-mathematic intelligence, spatial-visual intelligence, musical intelligence, bodily kinesthetic intelligence, interpersonal intelligence, intrapersonal intelligence and existential intelligent') e integrando-as no modelo do aprendiz. |
| **CQ 3 – Qualidade metodológica da avaliação** | 2,0 | 1 | 2.00 | A avaliação empírica possui alto rigor metodológico, descrevendo detalhadamente a amostra (80 universitários divididos igualmente entre grupo controle e experimental), aplicação de pré-teste e pós-teste com confiabilidade aceitável (alfa de Cronbach de 0.76 e 0.89), além de testes estatísticos formais (independent t-tests via Matlab). |
| **CQ 4 – Aplicação em contexto educacional real (AVA)** | 1,5 | 1 | 1.50 | A aplicação prática ocorreu em contexto educacional real e formal ('An experimental study was focused on the bachelor degree program that is offered in all Algerian public universities'), onde os estudantes utilizaram o sistema funcional através da rede intranet da universidade. |
| **CQ 5 – Personalização ou adaptação ao aluno** | 1,5 | 1 | 1.50 | O ambiente demonstra capacidade avançada de adaptação e personalização ativa do aluno, gerando rotas de aprendizagem personalizadas ('personalized remedial learning path') com base no perfil de inteligências múltiplas, nível de habilidade pré-avaliado e no desempenho contínuo durante o processo de aprendizagem. |
| **TOTAL PONDERADO** | **10,0** | - | **10.00** | **Atingiu Corte: Sim** |

---

## 3. Passada 3: Extração de Dados Aprofundada

### 3.1 Inventário Detalhado de Métricas e Instrumentos

| Métrica / Variável | Descrição | Como foi Utilizada na Prática |
| :--- | :--- | :--- |
| **Nível de Habilidade do Conceito (Alpha - α)** | Representa o domínio de um conceito específico do domínio de conhecimento, variando de 0 (não adquirido) a 1 (totalmente adquirido). | Coletada inicialmente por meio de testes pré-avaliação (pre-test) e atualizada continuamente após cada atividade de aprendizagem. |
| **Ganho de Aprendizagem (Sigma - σ)** | Métrica que quantifica a evolução do conhecimento em um conceito após a realização de uma atividade. | Calculada por meio da análise de desempenho nas atividades interativas e testes de avaliação. |
| **Controle de Lacuna (Gap Control - GC)** | Diferença entre o nível de habilidade obtido após a realização da atividade e o nível de habilidade inicial. | Utilizada para mensurar o progresso real do aluno e reavaliar seu modelo de conhecimento. |
| **Controle Potencial (PC)** | O nível máximo de habilidade que o aluno pode atingir ao realizar uma atividade corretamente. | Utilizado para normalizar e dimensionar o potencial de aprendizagem do aluno. |
| **Taxa de Sucesso de Aprendizagem (Learning Success Rate - LSR)** | Quantifica a magnitude do que foi aprendido considerando o potencial de aprendizagem do aluno na atividade. | Computada a partir dos resultados de testes de avaliação para verificar se o aluno atingiu o limiar mínimo de 50% para avançar. |

### 3.2 Tabela Q1: Relação das Métricas com as Inteligências Múltiplas (TIM)

| Métrica | Inteligências Múltiplas Mapeadas | Como se Relaciona com a TIM |
| :--- | :--- | :--- |
| **Nível de Habilidade do Conceito e Taxa de Sucesso** | Linguística, Lógico-Matemática, Espacial/Visual, Musical, Corporal-Cinestésica, Interpessoal, Intrapersonal | O sistema mapeia o perfil de inteligências múltiplas dos alunos por meio de um questionário (MI-Test) e disponibiliza atividades interativas desenvolvidas para dominar conceitos usando primariamente perfis específicos de inteligência, avaliando o sucesso de aprendizagem em cada modalidade. |

### 3.3 Tabela Q2: Como o Processo de Adaptação Usou as Métricas

| Métrica(s) de Entrada | Técnica Computacional / IA | Mecanismo de Adaptação no Ambiente |
| :--- | :--- | :--- |
| **Nível de Habilidade Inicial (Pre-test), Perfil de Inteligências Múltiplas (MI-Test), Taxa de Sucesso de Aprendizagem (LSR)** | Algoritmo de sequenciamento baseado em regras de precedência e suficiência de conceitos, combinado com teste de itens e votação colaborativa. | Geração de um caminho de aprendizagem remedial personalizado (P-AITS) e modificação dinâmica do nível de dificuldade e apresentação da atividade. |

### 3.4 Melhores Adaptações Identificadas no Contexto do Artigo

- **Sequenciamento personalizado de caminhos de aprendizagem remedial (P-AITS)**: O grupo experimental (P-AITS) obteve média significativamente maior no pós-teste (85.71) em comparação ao grupo controle O-AITS (80.00), além de relatar maior facilidade para encontrar rotas de estudo e menor sensação de desorientação.

### 3.5 Síntese Pedagógica e Técnica

* **Benefícios Reportados:** Melhoria estatisticamente comprovada no desempenho pós-teste dos alunos, redução da sensação de desorientação ('getting lost'), maior engajamento e personalização eficaz baseada em múltiplos traços e inteligências.
* **Desafios e Limitações:** Alguns alunos do sistema P-AITS apontaram que o conteúdo foi considerado um pouco detalhado em excesso, e o escopo do estudo focou em um domínio específico (algoritmos) em universidades argelinas.
* **Neurodivergência e Acessibilidade:** Não abordado
