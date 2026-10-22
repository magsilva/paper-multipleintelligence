# Dossiê RSL: Artigo ID 82 - Self-Standardizing Cognitive Profile Based on Gardner's Multiple Intelligence Theory

* **Arquivo:** `82 Self-Standardizing Cognitive Profile Based on Gardner's Multiple Intelligence Theory.pdf`
* **Título Oficial:** Self-Standardizing Cognitive Profile Based on Gardner's Multiple Intelligence Theory
* **Autores:** Krisztián Pomázi, László Gazdi, Bertalan Radostyán, Máté Szabó, Luca Szegletes, Bertalan Forstner Ph.D.
* **Ano:** 2016
* **Data do Processamento:** 2026-10-22T16:50:28.122Z

---

## 1. Passada 1: Triagem de Inclusão e Exclusão

* **Veredito da Triagem:** **Aprovado**

### Critérios de Inclusão (I01 - I05)
- **I01** (✅ Sim): 7th IEEE International Conference on Cognitive Infocommunications (CogInfoCom 2016) • October 16-18, 2016
- **I02** (✅ Sim): Trabalho redigido em inglês.
- **I03** (✅ Sim): 7th IEEE International Conference on Cognitive Infocommunications (CogInfoCom 2016)
- **I04** (✅ Sim): In this paper we present an automatic cognitive profiling system with the help of smart devices and AdaptEd - an adaptive educational gaming framework.
- **I05** (✅ Sim): For measuring multiple intelligence, we use web-based games adapted to mobile platform. These games were developed in collaboration with psychology experts, and are designed to numerically measure the intelligence fields.

### Critérios de Exclusão (E01 - E04)
- **E01** (✅ Não): Trata-se de um estudo primário apresentando uma solução e arcabouço próprios ('In this paper we present an automatic cognitive profiling system').
- **E02** (✅ Não): Artigo publicado em anais de conferência internacional revisada por pares (IEEE).
- **E03** (✅ Não): O estudo apresenta implementação prática e testes de um sistema de jogos educacionais adaptativos com sensores de biofeedback.
- **E04** (✅ Não): Artigo publicado formalmente nos anais da IEEE com direitos autorais e processo de conferência.

---

## 2. Passada 2: Critérios de Qualidade (Score: 8.25 / 10.0)

| Critério | Peso | Grau (0/0.5/1.0) | Nota Obtida | Justificativa e Evidência do Artigo |
| :--- | :---: | :---: | :---: | :--- |
| **CQ 1 – Implementação efetiva da TIM** | 2,5 | 1 | 2.50 | O estudo apresenta uma operacionalização concreta da Teoria das Inteligências Múltiplas por meio de jogos web adaptados a plataformas móveis, cobrindo quatro áreas de inteligência (lógico-matemática, verbal-linguística, visual-espacial e musical-rítmica) com tarefas específicas detalhadas nas seções de avaliação (ex: 'N-back com números', 'Master Mind', 'Picture Memory', 'Simon says'). |
| **CQ 2 – Abrangência teórica** | 2,5 | 1 | 2.50 | Fundamentação conceitual sólida baseada na literatura de Howard Gardner, conceituando claramente as modalidades de inteligência ('In his multiple intelligence theory, Gardner states that intelligence can be differentiated into many inter-correlated modalities... He separates nine fields of intelligence'). O estudo detalha quais campos foram modelados e medidos. |
| **CQ 3 – Qualidade metodológica da avaliação** | 2,0 | 0.5 | 1.00 | O artigo descreve a arquitetura do sistema, o uso de sensores de biofeedback (EEG, frequência cardíaca) e algoritmos de classificação (SVM), além de parâmetros de entrada e saída dos jogos. No entanto, há limitações na descrição rigorosa de uma avaliação empírica formal com amostragem estatística detalhada de estudantes, focando primariamente na apresentação da estrutura técnica do sistema. |
| **CQ 4 – Aplicação em contexto educacional real (AVA)** | 1,5 | 0.5 | 0.75 | Embora o sistema seja projetado com foco educacional e voltado para crianças e ambientes escolares (mencionando o uso de smartphones/tablets e exemplos práticos como crianças com discalculia), o estudo apresenta a arquitetura e a proposta de solução tecnológica (framework AdaptEd), sem evidenciar uma aplicação empírica de campo extensiva e validada com turmas reais em ambiente escolar formal. |
| **CQ 5 – Personalização ou adaptação ao aluno** | 1,5 | 1 | 1.50 | O ambiente demonstra alta capacidade de adaptação e personalização ao perfil do aluno. O sistema utiliza biofeedback (sinais de EEG, frequência cardíaca, variabilidade da frequência cardíaca e tamanho da pupila) combinados com o desempenho nos jogos para calcular e ajustar dinamicamente a dificuldade das tarefas ('Our system measures both physiological signals and the performance of the user, and uses these as an input to calculate and change the difficulty of the games'). |
| **TOTAL PONDERADO** | **10,0** | - | **8.25** | **Atingiu Corte: Sim** |

---

## 3. Passada 3: Extração de Dados Aprofundada

### 3.1 Inventário Detalhado de Métricas e Instrumentos

| Métrica / Variável | Descrição | Como foi Utilizada na Prática |
| :--- | :--- | :--- |
| **Heart Rate Variability (HRV)** | Métrica baseada na variação da frequência cardíaca, onde o aumento da carga mental causa diminuição na banda de média frequência (MF, 0.07-0.15 Hz). | Sensores de biofeedback para monitorar o esforço mental durante a interação com os jogos. |
| **Sinais de EEG (Eletroencefalografia)** | Ondas cerebrais que fornecem informações diretas sobre a carga de trabalho mental, desempenho cognitivo e atenção (ondas alfa, beta e teta). | Sensores de biofeedback para medir o desempenho cognitivo (alfas), atenção (beta baixo) e fadiga/processamento cognitivo (teta). |
| **Tamanho da Pupila** | Dilatação ou constrição pupilar indicativa de esforço e resposta autonômica. | Coleta por meio de sensores integrados de biofeedback durante a sessão de jogo. |
| **Desempenho no Jogo (Game Performance / Dynamic Events)** | Métricas de sucesso ou erro nas tarefas dos jogos (respostas corretas, número de passos, eventos de toque/swipe). | Registros de eventos dinâmicos armazenados e enviados ao servidor durante a execução dos jogos educativos. |

### 3.2 Tabela Q1: Relação das Métricas com as Inteligências Múltiplas (TIM)

| Métrica | Inteligências Múltiplas Mapeadas | Como se Relaciona com a TIM |
| :--- | :--- | :--- |
| **Desempenho em jogos de Lógica-Matemática (N-back numérico, Pin Code, Counting)** | Lógico-Matemática | Mede a habilidade com números, lógica, abstrações e raciocínio crítico através de tarefas de sequenciamento e cálculo. |
| **Desempenho em jogos de Verbal-Linguística (N-back com caracteres, Master Mind, Cypher, Anagram)** | Linguística | Mede a facilidade com palavras, decodificação de textos e formação de vocabulário. |
| **Desempenho em jogos de Visual-Espacial (N-back com formas, Picture Memory, Space Plane Relation)** | Espacial/Visual | Avalia o julgamento espacial, memória visual de curto prazo e capacidade de visualizar objetos em 2D e 3D. |
| **Desempenho em jogos de Musical-Rítmica (N-back com sons, Simon says)** | Musical | Mede a sensibilidade a sons, música e ritmo por meio da repetição e reconhecimento de sequências auditivas. |

### 3.3 Tabela Q2: Como o Processo de Adaptação Usou as Métricas

| Métrica(s) de Entrada | Técnica Computacional / IA | Mecanismo de Adaptação no Ambiente |
| :--- | :--- | :--- |
| **Sinais de EEG, HRV, Desempenho de jogo** | Classificador SVM linear (Support Vector Machine) e regras de decisão baseadas em perfis cognitivos | Parametrização dinâmica da dificuldade do jogo (ex: duração, número de elementos, intervalo N-back) com base no esforço mental e desempenho do usuário. |

### 3.4 Melhores Adaptações Identificadas no Contexto do Artigo

- **Auto-estandardização de perfis cognitivos e personalização baseada em múltiplos domínios de inteligência combinados com biofeedback**: Permite comparar o usuário com subgrupos específicos (ex: crianças com discalculia) em vez de uma média global, tornando o aprendizado mais eficiente, menos estressante e ajustado ao talento individual.

### 3.5 Síntese Pedagógica e Técnica

* **Benefícios Reportados:** Automatização do processo de avaliação de inteligências múltiplas, integração de sensores de biofeedback para monitorar o esforço cognitivo em tempo real, redução de comportamentos de trapaça através da mensuração fisiológica, e criação de um ambiente de aprendizagem personalizado que se adapta ao perfil do aluno.
* **Desafios e Limitações:** A intercorrelação entre diferentes campos de inteligência dependendo dos testes, a necessidade de validação aprofundada dos modelos de classificação de esforço mental, e o escopo restrito a quatro dos nove campos de Gardner no estágio atual.
* **Neurodivergência e Acessibilidade:** O estudo menciona explicitamente a aplicabilidade da auto-estandardização para comparar perfis específicos, citando o exemplo de uma criança com discalculia avaliada em relação a pares com habilidades semelhantes, demonstrando potencial para atendimento a necessidades educacionais especiais.
