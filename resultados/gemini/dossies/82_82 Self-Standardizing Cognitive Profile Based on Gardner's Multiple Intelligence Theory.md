# Dossiê RSL: Artigo ID 82 - Self-Standardizing Cognitive Profile Based on Gardner's Multiple Intelligence Theory

* **Arquivo:** `82 Self-Standardizing Cognitive Profile Based on Gardner's Multiple Intelligence Theory.pdf`
* **Título Oficial:** Self-Standardizing Cognitive Profile Based on Gardner's Multiple Intelligence Theory
* **Autores:** Krisztián Pomázi, László Gazdi, Bertalan Radostyán, Máté Szabó, Luca Szegletes, Bertalan Forstner Ph.D.
* **Ano:** 2016
* **Data do Processamento:** 2026-11-02T22:41:52.692Z

---

## 1. Passada 1: Triagem de Inclusão e Exclusão

* **Veredito da Triagem:** **Aprovado**

### Critérios de Inclusão (I01 - I05)
- **I01** (✅ Sim): 7th IEEE International Conference on Cognitive Infocommunications (CogInfoCom 2016) • October 16-18, 2016 • Wrocław, Poland
- **I02** (✅ Sim): Trabalho redigido em inglês.
- **I03** (✅ Sim): 7th IEEE International Conference on Cognitive Infocommunications (CogInfoCom 2016)
- **I04** (✅ Sim) [Nível: **Bom** - O estudo apresenta jogos educacionais customizados e um framework de jogos educacionais adaptativos baseado em dispositivos móveis.]: For measuring multiple intelligence, we use web-based games adapted to mobile platform. These games were developed in collaboration with psychology experts, and are designed to numerically measure the intelligence fields.
- **I05** (✅ Sim) [Nível: **Bom** - O estudo analisa dados práticos de desempenho, eventos dinâmicos e sinais biológicos durante a interação nos jogos educacionais correlacionando-os às dimensões da Teoria das Inteligências Múltiplas.]: The dynamic events cover the signals collected by the biofeedback sensors, as well as events in the games, like touch or swipe events, or a start of a game session. These events are uploaded via the framework during the gameplay in the background. The collected data is stored and visualized on the server side of the framework.

### Critérios de Exclusão (E01 - E04)
- **E01** (✅ Não): In this paper we present an automatic cognitive profiling system with the help of smart devices and AdaptEd - an adaptive educational gaming framework.
- **E02** (✅ Não): Trabalho publicado em anais de conferência internacional do IEEE com revisão por pares.
- **E03** (✅ Não): We can measure four areas of intelligence with cognitive games. The games measured fall into the following areas of intelligence...
- **E04** (✅ Não): Artigo publicado formalmente nos anais da conferência IEEE sem aviso de retratação.

---

## 2. Passada 2: Critérios de Qualidade (Score: 8.25 / 10.0)

| Critério | Peso | Grau (0/0.5/1.0) | Nota Obtida | Justificativa e Evidência do Artigo |
| :--- | :---: | :---: | :---: | :--- |
| **CQ 1 – Implementação efetiva da TIM** | 2,5 | 1 | 2.50 | O estudo apresenta uma operacionalização concreta da Teoria das Inteligências Múltiplas (TIM) por meio de jogos educacionais adaptados para plataformas móveis, cobrindo quatro campos de inteligência: lógico-matemático, verbal-linguístico, visual-espacial e musical-rítmico. Conforme descrito: 'For measuring multiple intelligence, we use web-based games adapted to mobile platform. These games were developed in collaboration with psychology experts, and are designed to numerically measure the intelligence fields.' |
| **CQ 2 – Abrangência teórica** | 2,5 | 1 | 2.50 | A fundamentação teórica é sólida, baseada na literatura de Howard Gardner. O artigo discute explicitamente o modelo de Gardner e as diferentes modalidades de inteligência: 'In his multiple intelligence theory, Gardner states that intelligence can be differentiated into many inter-correlated modalities, rather than one single overlaying construct... He separates nine fields of intelligence: musical-rhythmic, visual-spatial, verbal-linguistic, logical-mathematical, bodily-kinesthetic, interpersonal, intrapersonal, naturalistic and existential.' |
| **CQ 3 – Qualidade metodológica da avaliação** | 2,0 | 0.5 | 1.00 | O estudo descreve a arquitetura do sistema, o uso de sensores de biofeedback e algoritmos de classificação baseados em SVM para medir o esforço cognitivo, além de detalhar parâmetros de entrada e saída dos jogos. No entanto, falta uma avaliação empírica robusta com uma amostra formal de estudantes, testes estatísticos de validação e grupos de controle ou pré/pós-teste estruturados. |
| **CQ 4 – Aplicação em contexto educacional real (AVA)** | 1,5 | 0.5 | 0.75 | Embora o sistema proposto seja voltado para ambientes educacionais e utilize tecnologias móveis com sensores de biofeedback, o artigo descreve o desenvolvimento conceitual, a arquitetura e a proposta de testes ('the framework gathers data from the biofeedback sensors...'), sem relatar uma aplicação prática conclusiva com estudantes reais em uma sala de aula formal ou AVA estabelecido. |
| **CQ 5 – Personalização ou adaptação ao aluno** | 1,5 | 1 | 1.50 | O ambiente demonstra forte capacidade de adaptação e personalização ao perfil do aluno. O sistema utiliza biofeedback (sinais EEG, frequência cardíaca, variabilidade da frequência cardíaca e tamanho da pupila) juntamente com o desempenho nos jogos para calcular e ajustar dinamicamente a dificuldade das tarefas: 'Our system measures both physiological signals and the performance of the user, and uses these as an input to calculate and change the difficulty of the games... After the initial interaction, the framework calculates the suggested difficulty for the user for the next set of challenges.' |
| **TOTAL PONDERADO** | **10,0** | - | **8.25** | **Atingiu Corte: Sim** |

---

## 3. Passada 3: Extração de Dados Aprofundada

### 3.1 Inventário Detalhado de Métricas e Instrumentos

| Métrica / Variável | Descrição | Como foi Utilizada na Prática |
| :--- | :--- | :--- |
| **Heart Rate Variability (HRV)** | Métrica baseada na variação dos batimentos cardíacos que reflete o esforço mental e a carga de trabalho cognitiva. | Coletada via sensores biofeedback integrados a dispositivos móveis, onde um aumento da carga mental reduz a potência da faixa de frequência média (MF, 0.07-0.15 Hz). |
| **EEG Signals (Ondas Alfa, Beta e Theta)** | Registro da atividade elétrica cerebral que fornece dados diretos sobre desempenho cognitivo, atenção e fadiga. | Coletado por sensores EEG; ondas alfa indicam desempenho cognitivo, ondas beta baixas fornecem informações de atenção e ondas theta marcam mudanças no processamento devido à fadiga. |
| **Pupil Size** | Medida do diâmetro da pupila utilizada para monitorar o estado de ativação e carga cognitiva durante a tarefa. | Coletada via sensores biofeedback em conjunto com sinais dinâmicos da sessão de jogo. |
| **Desempenho em Jogos de Inteligências Múltiplas (Eventos de Jogo)** | Métricas de acertos, erros, tempo de resposta, toques e gestos de deslize (touch/swipe) realizados durante os jogos educacionais adaptativos. | Coletadas como parâmetros de saída (ex: stepNumber, previousCorrect, correctAnswer) enviados ao servidor em tempo real para compor o perfil cognitivo. |

### 3.2 Tabela Q1: Relação das Métricas com as Inteligências Múltiplas (TIM)

| Métrica | Inteligências Múltiplas Mapeadas | Como se Relaciona com a TIM |
| :--- | :--- | :--- |
| **Desempenho em Jogos Lógico-Matemáticos (N-back com números, Pin Code, Counting)** | Lógico-Matemática | Mede diretamente a habilidade com números, lógica, abstrações e pensamento crítico através de tarefas numéricas sequenciais e de cálculo. |
| **Desempenho em Jogos Verbal-Linguísticos (N-back com caracteres, Master Mind, Cypher, Anagram)** | Linguística | Mede a facilidade com palavras, códigos de caracteres, formação de palavras e decodificação linguística. |
| **Desempenho em Jogos Visual-Espaciais (N-back com formas, Picture Memory, Short-term 2D visual memory, Space Plane Relation)** | Espacial/Visual | Mede o julgamento espacial, a capacidade de visualizar objetos em 3D a partir de visões 2D e a memória visual de curto prazo. |
| **Desempenho em Jogos Musical-Rítmicos (N-back com sons, Simon says)** | Musical | Mede a sensibilidade a sons, música e ritmo por meio da repetição de séries de vozes e sons. |
| **Heart Rate Variability e EEG (Carga Mental)** | Lógico-Matemática, Linguística, Espacial/Visual, Musical | Monitoram transversalmente o esforço mental e a atenção do usuário independentemente da modalidade da inteligência em teste, ajudando a calibrar a dificuldade. |

### 3.3 Tabela Q2: Como o Processo de Adaptação Usou as Métricas

| Métrica(s) de Entrada | Técnica Computacional / IA | Mecanismo de Adaptação no Ambiente |
| :--- | :--- | :--- |
| **Sinais de EEG, Heart Rate Variability (HRV), Desempenho anterior no jogo** | Classificador SVM linear (Support Vector Machine) e regras de decisão baseadas em parâmetros de entrada/saída do framework AdaptEd. | Ajuste dinâmico da dificuldade do jogo, parametrização dos níveis de desafio (como número de discos, duração, exibição de dicas) e fine-tuning em tempo real via aplicação do supervisor. |

### 3.4 Melhores Adaptações Identificadas no Contexto do Artigo

- **Sistema de perfil cognitivo auto-estandardizado acoplado ao framework AdaptEd com biofeedback**: Permite comparar um indivíduo com um grupo de referência com características semelhantes (por exemplo, comparar uma criança com discalculia apenas com outras que possuem habilidades semelhantes, em vez da média geral), otimizando a experiência de aprendizagem e reduzindo o estresse.

### 3.5 Síntese Pedagógica e Técnica

* **Benefícios Reportados:** Automatização da avaliação das inteligências múltiplas por meio de jogos educacionais móveis; integração de dados fisiológicos (EEG, HRV) para eliminar fraudes e mensurar com precisão a carga de trabalho mental; criação de perfis cognitivos detalhados para personalização do ensino.
* **Desafios e Limitações:** A intercorrelação entre diferentes campos de inteligência dependendo do teste; a necessidade de treinamento individualizado dos modelos de classificação de esforço mental; o treinamento do modelo SVM para cada usuário é citado como escopo de pesquisa concorrente e não totalmente detalhado no artigo.
* **Neurodivergência e Acessibilidade:** Abordado de forma pontual no estudo através da menção ao uso do sistema para contextualizar resultados de crianças com necessidades específicas, como um caso de estudo citado envolvendo um estudante de 8 anos com discalculia comparado a pares com habilidades semelhantes.
