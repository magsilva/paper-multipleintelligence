# Extração Consolidada (Pós-Veredito) — Artigo 82

* **ID:** 82
* **Arquivo PDF:** `82 Self-Standardizing Cognitive Profile Based on Gardner's Multiple Intelligence Theory.pdf`
* **Título:** Self-Standardizing Cognitive Profile Based on Gardner's Multiple Intelligence Theory
* **Autores:** Krisztián Pomázi, László Gazdi, Bertalan Radostyán, Máté Szabó, Luca Szegletes, Bertalan Forstner Ph.D.
* **Ano:** 2016
* **Origem Anthropic:** FALHA | **Origem Gemini:** CACHE_PASSADA3
* **Complementado pelo Gemini:** Sim — Utilizada extração integral do Gemini (Anthropic indisponível).

---

## Q1 — Métricas, Logs e Relação com a TIM

### Inventário de Métricas
- **Heart Rate Variability (HRV):** Métrica baseada na variação dos batimentos cardíacos que reflete o esforço mental e a carga de trabalho cognitiva. *(Uso: Coletada via sensores biofeedback integrados a dispositivos móveis, onde um aumento da carga mental reduz a potência da faixa de frequência média (MF, 0.07-0.15 Hz).)*
- **EEG Signals (Ondas Alfa, Beta e Theta):** Registro da atividade elétrica cerebral que fornece dados diretos sobre desempenho cognitivo, atenção e fadiga. *(Uso: Coletado por sensores EEG; ondas alfa indicam desempenho cognitivo, ondas beta baixas fornecem informações de atenção e ondas theta marcam mudanças no processamento devido à fadiga.)*
- **Pupil Size:** Medida do diâmetro da pupila utilizada para monitorar o estado de ativação e carga cognitiva durante a tarefa. *(Uso: Coletada via sensores biofeedback em conjunto com sinais dinâmicos da sessão de jogo.)*
- **Desempenho em Jogos de Inteligências Múltiplas (Eventos de Jogo):** Métricas de acertos, erros, tempo de resposta, toques e gestos de deslize (touch/swipe) realizados durante os jogos educacionais adaptativos. *(Uso: Coletadas como parâmetros de saída (ex: stepNumber, previousCorrect, correctAnswer) enviados ao servidor em tempo real para compor o perfil cognitivo.)*

### Relação com as Inteligências Múltiplas (TIM)
- **Desempenho em Jogos Lógico-Matemáticos (N-back com números, Pin Code, Counting)** → *Lógico-Matemática*: Mede diretamente a habilidade com números, lógica, abstrações e pensamento crítico através de tarefas numéricas sequenciais e de cálculo.
- **Desempenho em Jogos Verbal-Linguísticos (N-back com caracteres, Master Mind, Cypher, Anagram)** → *Linguística*: Mede a facilidade com palavras, códigos de caracteres, formação de palavras e decodificação linguística.
- **Desempenho em Jogos Visual-Espaciais (N-back com formas, Picture Memory, Short-term 2D visual memory, Space Plane Relation)** → *Espacial/Visual*: Mede o julgamento espacial, a capacidade de visualizar objetos em 3D a partir de visões 2D e a memória visual de curto prazo.
- **Desempenho em Jogos Musical-Rítmicos (N-back com sons, Simon says)** → *Musical*: Mede a sensibilidade a sons, música e ritmo por meio da repetição de séries de vozes e sons.
- **Heart Rate Variability e EEG (Carga Mental)** → *Lógico-Matemática, Linguística, Espacial/Visual, Musical*: Monitoram transversalmente o esforço mental e a atenção do usuário independentemente da modalidade da inteligência em teste, ajudando a calibrar a dificuldade.

## Q2 — Processamento para Personalização e Adaptação

- **[Classificador SVM linear (Support Vector Machine) e regras de decisão baseadas em parâmetros de entrada/saída do framework AdaptEd.]** *(Métricas: Sinais de EEG, Heart Rate Variability (HRV), Desempenho anterior no jogo)*: Ajuste dinâmico da dificuldade do jogo, parametrização dos níveis de desafio (como número de discos, duração, exibição de dicas) e fine-tuning em tempo real via aplicação do supervisor.

### Melhores Adaptações e Resultados
- **Sistema de perfil cognitivo auto-estandardizado acoplado ao framework AdaptEd com biofeedback:** Permite comparar um indivíduo com um grupo de referência com características semelhantes (por exemplo, comparar uma criança com discalculia apenas com outras que possuem habilidades semelhantes, em vez da média geral), otimizando a experiência de aprendizagem e reduzindo o estresse.

## Q3 — Benefícios, Desafios e Limitações

* **Benefícios:** Automatização da avaliação das inteligências múltiplas por meio de jogos educacionais móveis; integração de dados fisiológicos (EEG, HRV) para eliminar fraudes e mensurar com precisão a carga de trabalho mental; criação de perfis cognitivos detalhados para personalização do ensino.
* **Desafios e Limitações:** A intercorrelação entre diferentes campos de inteligência dependendo do teste; a necessidade de treinamento individualizado dos modelos de classificação de esforço mental; o treinamento do modelo SVM para cada usuário é citado como escopo de pesquisa concorrente e não totalmente detalhado no artigo.

## Q4 — Neurodivergência e Acessibilidade

Abordado de forma pontual no estudo através da menção ao uso do sistema para contextualizar resultados de crianças com necessidades específicas, como um caso de estudo citado envolvendo um estudante de 8 anos com discalculia comparado a pares com habilidades semelhantes.
