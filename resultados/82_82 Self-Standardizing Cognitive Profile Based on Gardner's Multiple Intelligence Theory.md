# Dossiê RSL: Artigo ID 82 - Self-Standardizing Cognitive Profile Based on Gardner's Multiple Intelligence Theory

* **Arquivo:** `82 Self-Standardizing Cognitive Profile Based on Gardner's Multiple Intelligence Theory.pdf`
* **Título Oficial:** Self-Standardizing Cognitive Profile Based on Gardner's Multiple Intelligence Theory
* **Autores:** Krisztián Pomázi, László Gazdi, Bertalan Radostyán, Máté Szabó, Luca Szegletes, Bertalan Forstner
* **Ano:** 2016
* **Data do Processamento:** 2026-10-22T14:20:12.709Z

---

## 1. Passada 1: Triagem de Inclusão e Exclusão

* **Veredito da Triagem:** **Aprovado**

### Critérios de Inclusão (I01 - I05)
- **I01** (✅ Sim): 7th IEEE International Conference on Cognitive Infocommunications (CogInfoCom 2016) • October 16-18, 2016
- **I02** (✅ Sim): Trabalho redigido inteiramente em inglês.
- **I03** (✅ Sim): 7th IEEE International Conference on Cognitive Infocommunications (CogInfoCom 2016)
- **I04** (✅ Sim): In this paper we present an automatic cognitive profiling system with the help of smart devices and AdaptEd - an adaptive educational gaming framework.
- **I05** (✅ Sim): For measuring multiple intelligence, we use web-based games adapted to mobile platform. These games were developed in collaboration with psychology experts, and are designed to numerically measure the intelligence fields.

### Critérios de Exclusão (E01 - E04)
- **E01** (✅ Não): O artigo apresenta uma proposta original de sistema e framework próprio (AdaptEd), não sendo uma revisão sistemática ou levantamento bibliográfico.
- **E02** (✅ Não): Trata-se de um artigo completo publicado em anais de conferência internacional com revisão por pares da IEEE.
- **E03** (✅ Não): O estudo detalha a implementação de um sistema prático com jogos educacionais e sensores de biofeedback para mensuração de inteligências múltiplas (AdaptEd).
- **E04** (✅ Não): Artigo publicado formalmente nos anais da IEEE (Authorized licensed use limited to: Universidade Tecnologica Federal do Parana).

---

## 2. Passada 2: Critérios de Qualidade (Score: 8.25 / 10.0)

| Critério | Peso | Grau (0/0.5/1.0) | Nota Obtida | Justificativa e Evidência do Artigo |
| :--- | :---: | :---: | :---: | :--- |
| **CQ 1 – Implementação efetiva da TIM** | 2,5 | 1 | 2.50 | O estudo operacionaliza concretamente a Teoria das Inteligências Múltiplas (TIM) por meio de um framework adaptativo de jogos educativos móveis (AdaptEd) integrando sensores de biofeedback. Ele mede e mapeia quatro dimensões específicas da TIM (lógico-matemática, verbal-linguística, visual-espacial e musical-rhythmic) em parâmetros funcionais e tarefas de software. |
| **CQ 2 – Abrangência teórica** | 2,5 | 1 | 2.50 | A fundamentação teórica baseia-se solidamente na literatura de Howard Gardner sobre Inteligências Múltiplas. O artigo define claramente as inteligências analisadas, discute a diferenciação em modalidades inter-correlacionadas e aborda a modelagem da carga mental e do esforço cognitivo através de métricas fisiológicas (EEG, HRV). |
| **CQ 3 – Qualidade metodológica da avaliação** | 2,0 | 0.5 | 1.00 | O artigo apresenta a arquitetura do sistema, os jogos desenvolvidos e os parâmetros de entrada e saída, mas carece de uma avaliação empírica formal com participantes reais, testes estatísticos de validação e descrição detalhada de uma amostra experimental, configurando-se primordialmente como uma proposta arquitetural e prova de conceito. |
| **CQ 4 – Aplicação em contexto educacional real (AVA)** | 1,5 | 0.5 | 0.75 | Embora o sistema utilize jogos educacionais móveis em plataforma web projetados para o contexto de ensino, o artigo não relata a condução de um experimento prático ou teste de campo com estudantes reais em uma sala de aula ou ambiente educacional autêntico. |
| **CQ 5 – Personalização ou adaptação ao aluno** | 1,5 | 1 | 1.50 | O sistema proposto realiza personalização ativa da experiência por meio de um loop de feedback com sensores de biofeedback. A dificuldade do jogo e os parâmetros de entrada são ajustados dinamicamente com base no perfil cognitivo do aluno e em seu esforço mental em tempo real. |
| **TOTAL PONDERADO** | **10,0** | - | **8.25** | **Atingiu Corte: Sim** |

---

## 3. Passada 3: Extração de Dados Aprofundada

### 3.1 Inventário Detalhado de Métricas e Instrumentos

| Métrica / Variável | Descrição | Como foi Utilizada na Prática |
| :--- | :--- | :--- |
| **Sinais EEG** | Mede ondas cerebrais (alfa, beta e teta) para fornecer informações diretas sobre a carga de trabalho mental, desempenho cognitivo e atenção. | Coletado via sensores de biofeedback integrados ao framework AdaptEd durante a execução dos jogos educativos. |
| **Variabilidade da Frequência Cardíaca (HRV)** | Mede o esforço mental e a carga de trabalho através da flutuação na banda de média frequência (MF, 0.07-0.15 Hz), onde o aumento da carga causa diminuição na potência. | Monitoramento contínuo por sensores de biofeedback conectados ao sistema móvel durante a resolução de tarefas. |
| **Tamanho da Pupila** | Utilizado para capturar reações fisiológicas associadas ao esforço cognitivo e engajamento. | Monitorado por sensores de biofeedback integrados na plataforma. |
| **Eventos de Jogo (Toques, Deslizes, Respostas)** | Registra ações do usuário na interface, exatidão das respostas e progresso nos problemas propostos. | Coletado em tempo real por meio de eventos dinâmicos gerados pelos componentes de jogos educativos adaptados. |

### 3.2 Tabela Q1: Relação das Métricas com as Inteligências Múltiplas (TIM)

| Métrica | Inteligências Múltiplas Mapeadas | Como se Relaciona com a TIM |
| :--- | :--- | :--- |
| **Eventos de Jogo em N-back com números, Pin Code e Counting** | Lógico-Matemática | Mede a habilidade com números, abstrações, lógica e pensamento crítico por meio de tarefas de memorização numérica e resolução de problemas aritméticos. |
| **Eventos de Jogo em N-back com caracteres, Master Mind, Cypher e Anagram** | Linguística | Avalia a facilidade com palavras, decodificação de símbolos textuais e manipulação de caracteres e linguagem. |
| **Eventos de Jogo em N-back com formas, Picture Memory, Short-term 2D visual memory e Space Plane Relation** | Espacial/Visual | Mensura o julgamento espacial, a capacidade de visualizar objetos tridimensionais e a memória visual de curto prazo por meio de formas e posições espaciais. |
| **Eventos de Jogo em N-back com sons e Simon says** | Musical-Rhythmic | Avalia a sensibilidade a sons, tons e ritmos através da repetição e reconhecimento de sequências auditivas. |

### 3.3 Tabela Q2: Como o Processo de Adaptação Usou as Métricas

| Métrica(s) de Entrada | Técnica Computacional / IA | Mecanismo de Adaptação no Ambiente |
| :--- | :--- | :--- |
| **Sinais EEG, Variabilidade da Frequência Cardíaca (HRV), Tamanho da Pupila, Desempenho em Jogos** | SVM linear (Support Vector Machine) e loops de feedback baseados em regras e parâmetros de entrada/saída. | O framework ajusta dinamicamente a dificuldade e o nível dos jogos educativos, parametrizando elementos como duração, número de elementos exibidos e dicas visuais com base no esforço cognitivo e desempenho do aluno. |

### 3.4 Melhores Adaptações Identificadas no Contexto do Artigo

- **Perfil Cognitivo Auto-estatizante (Self-Standardizing Cognitive Profile)**: Permite comparar o desempenho de um aluno (por exemplo, uma criança com discalculia) com pares de características semelhantes em vez da média geral, contextualizando adequadamente as habilidades nas inteligências múltiplas.

### 3.5 Síntese Pedagógica e Técnica

* **Benefícios Reportados:** Automatização da avaliação de inteligências múltiplas em ambientes móveis; eliminação de fatores subjetivos ou trapaças por meio do monitoramento fisiológico (biofeedback); personalização da experiência de aprendizagem alinhada aos talentos individuais.
* **Desafios e Limitações:** A necessidade de validação e calibração de modelos complexos de aprendizado de máquina para cada usuário individual; dependência de sensores de biofeedback que podem ser intrusivos em ambientes de sala de aula tradicionais.
* **Neurodivergência e Acessibilidade:** O sistema contempla explicitamente NEE e condições específicas ao permitir a criação de perfis e padrões customizados para subgrupos de usuários, exemplificado no texto pela comparação de um aluno de 8 anos com discalculia com outros com habilidades similares.
