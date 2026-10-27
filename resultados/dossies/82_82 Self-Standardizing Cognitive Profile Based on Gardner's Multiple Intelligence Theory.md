# Dossiê RSL: Artigo ID 82 - Self-Standardizing Cognitive Profile Based on Gardner's Multiple Intelligence Theory

* **Arquivo:** `82 Self-Standardizing Cognitive Profile Based on Gardner's Multiple Intelligence Theory.pdf`
* **Título Oficial:** Self-Standardizing Cognitive Profile Based on Gardner's Multiple Intelligence Theory
* **Autores:** Krisztián Pomázi, László Gazdi, Bertalan Radostyán, Máté Szabó, Luca Szegletes, Bertalan Forstner Ph.D.
* **Ano:** 2016
* **Data do Processamento:** 2026-10-26T13:55:51.342Z

---

## 1. Passada 1: Triagem de Inclusão e Exclusão

* **Veredito da Triagem:** **Aprovado**

### Critérios de Inclusão (I01 - I05)
- **I01** (✅ Sim): 7th IEEE International Conference on Cognitive Infocommunications (CogInfoCom 2016) • October 16-18, 2016 • Wrocław, Poland
- **I02** (✅ Sim): Artigo redigido em inglês.
- **I03** (✅ Sim): 7th IEEE International Conference on Cognitive Infocommunications (CogInfoCom 2016)
- **I04** (✅ Sim): In this paper we present an automatic cognitive profiling system with the help of smart devices and AdaptEd - an adaptive educational gaming framework.
- **I05** (✅ Sim): With the procession of the game results on the server side, we are able to generate numerical data characterizing the user’s intelligence in the given intelligence fields.

### Critérios de Exclusão (E01 - E04)
- **E01** (✅ Não): Trata-se de um estudo primário apresentando um sistema próprio de adaptação e perfil cognitivo baseado em jogos educacionais.
- **E02** (✅ Não): Artigo publicado em Anais de Conferência Internacional revisada por pares (7th IEEE International Conference on Cognitive Infocommunications).
- **E03** (✅ Não): O estudo apresenta a proposta e avaliação de um framework prático com jogos educacionais e sensores de biofeedback (AdaptEd).
- **E04** (✅ Não): Artigo formalmente publicado pelo IEEE Xplore, sem qualquer aviso ou marca d'água de retratação.

---

## 2. Passada 2: Critérios de Qualidade (Score: 8.25 / 10.0)

| Critério | Peso | Grau (0/0.5/1.0) | Nota Obtida | Justificativa e Evidência do Artigo |
| :--- | :---: | :---: | :---: | :--- |
| **CQ 1 – Implementação efetiva da TIM** | 2,5 | 1 | 2.50 | O estudo apresenta uma operacionalização concreta da Teoria das Inteligências Múltiplas por meio de jogos web adaptados a plataformas móveis, que foram desenvolvidos em colaboração com especialistas em psicologia para medir numericamente quatro campos de inteligência: lógico-matemática, verbal-linguística, visual-espacial e musical-rítmica, conforme descrito na seção IV ('For measuring multiple intelligence, we use web-based games adapted to mobile platform'). |
| **CQ 2 – Abrangência teórica** | 2,5 | 1 | 2.50 | O artigo possui fundamentação conceitual sólida baseada na literatura de Howard Gardner (referências [6] e [7]), conceituando claramente as modalidades de inteligência ('In his multiple intelligence theory, Gardner states that intelligence can be differentiated into many inter-correlated modalities... He separates nine fields of intelligence') e especificando quais foram modeladas e medidas no estudo. |
| **CQ 3 – Qualidade metodológica da avaliação** | 2,0 | 0.5 | 1.00 | Embora o estudo descreva detalhadamente a arquitetura técnica, os jogos, os parâmetros de entrada e saída (Tabelas 1 e 2) e o uso de algoritmos como SVM para classificar o esforço cognitivo, há uma limitação na descrição empírica formal de uma avaliação com participantes reais, testes estatísticos formais ou grupos experimentais, focando primariamente no design e na proposta técnica do sistema. |
| **CQ 4 – Aplicação em contexto educacional real (AVA)** | 1,5 | 0.5 | 0.75 | O sistema utiliza dispositivos inteligentes e um framework de jogos educacionais adaptativos ('AdaptEd') voltado para o contexto educacional (mencionando o uso por crianças e exemplos como um aluno de 8 anos), mas o artigo apresenta o desenvolvimento técnico e a arquitetura da ferramenta, sem relatar um estudo de caso prático completo ou aplicação a longo prazo em uma sala de aula real ou AVA tradicional (como Moodle). |
| **CQ 5 – Personalização ou adaptação ao aluno** | 1,5 | 1 | 1.50 | O ambiente demonstra alta capacidade de adaptação e personalização ao perfil do aluno por meio de um loop de feedback com sensores de biofeedback (EEG, frequência cardíaca, variabilidade da frequência cardíaca e tamanho da pupila). O framework calcula a dificuldade sugerida para os desafios e parametriza o jogo dinamicamente ('After the initial interaction, the framework calculates the suggested difficulty for the user for the next set of challenges'). |
| **TOTAL PONDERADO** | **10,0** | - | **8.25** | **Atingiu Corte: Sim** |

---

## 3. Passada 3: Extração de Dados Aprofundada

### 3.1 Inventário Detalhado de Métricas e Instrumentos

| Métrica / Variável | Descrição | Como foi Utilizada na Prática |
| :--- | :--- | :--- |
| **Heart Rate Variance (HRV)** | Variação na frequência cardíaca utilizada como indicador de esforço mental e carga cognitiva (o aumento da carga mental causa diminuição na banda de média frequência MF, 0.07-0.15 Hz). | Sensores de biofeedback integrados em dispositivos móveis durante a execução dos jogos educativos. |
| **EEG Signals (Alpha, Beta, Theta waves)** | Atividade elétrica cerebral; ondas alfa avaliam desempenho cognitivo, ondas beta baixas fornecem dados sobre atenção e ondas theta indicam fadiga no processamento cognitivo. | Sensores de biofeedback (EEG) acoplados ao usuário durante as sessões de jogos de inteligência múltipla. |
| **Pupil Size** | Medida do tamanho da pupila para monitoramento do estado cognitivo. | Coletada por meio de sensores de biofeedback durante a interação com o ambiente digital. |
| **Gameplay Performance Metrics (previousCorrect, correctAnswer, stepNumber, isGameEnded, disksWithCoords)** | Desempenho direto do usuário nas tarefas dos jogos (respostas corretas/incorretas, número do passo atual, estado do jogo e posicionamento em jogos espaciais). | Eventos dinâmicos capturados pelos componentes de software dos jogos e armazenados no servidor. |

### 3.2 Tabela Q1: Relação das Métricas com as Inteligências Múltiplas (TIM)

| Métrica | Inteligências Múltiplas Mapeadas | Como se Relaciona com a TIM |
| :--- | :--- | :--- |
| **Gameplay Performance em Jogos Lógico-Matemáticos (N-back numérico, Pin Code, Counting)** | Lógico-Matemática | Mede a habilidade com números, lógica, abstrações e pensamento crítico através de tarefas de sequenciamento e cálculo. |
| **Gameplay Performance em Jogos Verbal-Lingüísticos (N-back com caracteres, Master Mind, Cypher, Anagram)** | Linguística | Mede a facilidade com palavras, decodificação de textos e manipulação de caracteres e linguagem. |
| **Gameplay Performance em Jogos Espaciais/Visuais (N-back com formas, Picture Memory, Short-term 2D visual memory, Space Plane Relation)** | Espacial/Visual | Mede julgamento espacial, memória visual de curto prazo e capacidade de visualizar objetos tridimensionais em vistas bidimensionais. |
| **Gameplay Performance em Jogos Musical-Rítmicos (N-back com sons, Simon says)** | Musical | Mede a sensibilidade a sons, música e ritmo através da repetição de séries de tons e vozes. |

### 3.3 Tabela Q2: Como o Processo de Adaptação Usou as Métricas

| Métrica(s) de Entrada | Técnica Computacional / IA | Mecanismo de Adaptação no Ambiente |
| :--- | :--- | :--- |
| **EEG signals (ondas alpha, beta, theta), Heart Rate Variance (HRV), Desempenho de jogo anterior** | Classificador SVM linear (Support Vector Machine) e modelo de loop de feedback | Parametrização e ajuste dinâmico da dificuldade do jogo (ex: duração, número mínimo/máximo de elementos como discos, exibição de dicas) com base no esforço mental e desempenho. |

### 3.4 Melhores Adaptações Identificadas no Contexto do Artigo

- **Sistema de perfil cognitivo auto-estandardizado baseado em múltiplos domínios de inteligência e biofeedback**: Permite comparar o usuário com grupos de referência específicos (ex: comparar uma criança com discalculia com outras de habilidades semelhantes em vez da média geral), otimizando a experiência de aprendizagem em termos de desempenho e engajamento.

### 3.5 Síntese Pedagógica e Técnica

* **Benefícios Reportados:** Desenvolvimento de um sistema automatizado de perfil cognitivo que integra a Teoria das Inteligências Múltiplas com sensores de biofeedback móveis. Permite o monitoramento em tempo real por supervisores, personalização dinâmica de tarefas e a criação de uma base de dados auto-estandardizada que reduz o estresse e aumenta a eficiência da aprendizagem.
* **Desafios e Limitações:** A necessidade de lidar com a intercorrelação entre diferentes campos de inteligência em testes específicos e a dependência de calibração complexa dos algoritmos de classificação de esforço mental (SVM).
* **Neurodivergência e Acessibilidade:** Abordado explicitamente no contexto de personalização para perfis cognitivos específicos, exemplificando o uso do sistema para estandardizar o desempenho de uma criança de 8 anos com discalculia em comparação com pares de habilidades similares.
