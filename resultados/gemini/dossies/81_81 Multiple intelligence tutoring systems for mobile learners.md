# Dossiê RSL: Artigo ID 81 - Multiple Intelligence Tutoring Systems for Mobile Learners

* **Arquivo:** `81 Multiple intelligence tutoring systems for mobile learners.pdf`
* **Título Oficial:** Multiple Intelligence Tutoring Systems for Mobile Learners
* **Autores:** Ramón Zatarain Cabada, María Lucía Barrón Estrada, Eduardo Urías Barrientos, Moisés Osorio Velásquez, Carlos Alberto Reyes García
* **Ano:** 2008
* **Data do Processamento:** 2026-11-09T21:13:59.525Z

---

## 1. Passada 1: Triagem de Inclusão e Exclusão

* **Veredito da Triagem:** **Aprovado**

### Critérios de Inclusão (I01 - I05)
- **I01** (✅ Sim): 978-0-7695-3167-0/08 $25.00 © 2008 IEEE
- **I02** (✅ Sim): Artigo redigido em inglês.
- **I03** (✅ Sim): Eighth IEEE International Conference on Advanced Learning Technologies
- **I04** (✅ Sim) [Nível: **Bom** - O estudo apresenta o desenvolvimento de uma ferramenta autoral (MLTutor) para criar sistemas tutores inteligentes adaptados para dispositivos móveis, funcionando como um ambiente digital educacional interativo.]: In this context, we have designed and implemented a tool used by course authors to create intelligent tutoring systems for mobile devices like PDAs, cell and smart phones, applying Gardner’s Multiple Intelligence concepts.
- **I05** (✅ Sim) [Nível: **Médio** - O sistema utiliza inferência fuzzy mapeando variáveis como ordem de seleção de respostas, respostas corretas e tempo gasto no quiz para definir os estilos de aprendizagem baseados na Teoria das Inteligências Múltiplas, embora o foco principal seja na arquitetura da ferramenta autoral.]: Some Fuzzy Inputs are answer selection order, correct answers, and quiz spent time. The Fuzzy Output is Learning Styles and the corresponding linguistic values are four learning styles previously defined.

### Critérios de Exclusão (E01 - E04)
- **E01** (✅ Não): In this paper, we present an author tool to facilitate the creation of adaptive learning material to be used in handheld devices.
- **E02** (✅ Não): Artigo publicado em anais de conferência internacional com revisão por pares da IEEE.
- **E03** (✅ Não): We conducted a test of our tool by working with a group of different kinds of authors. They created diverse applications like a course for English/Spanish Learning.
- **E04** (✅ Não): Artigo publicado formalmente nos anais da IEEE sem aviso de retratação.

---

## 2. Passada 2: Critérios de Qualidade (Score: 6.00 / 10.0)

| Critério | Peso | Grau (0/0.5/1.0) | Nota Obtida | Justificativa e Evidência do Artigo |
| :--- | :---: | :---: | :---: | :--- |
| **CQ 1 – Implementação efetiva da TIM** | 2,5 | 1 | 2.50 | O estudo apresenta uma ferramenta de autoria (MLTutor) que operacionaliza concretamente a Teoria das Inteligências Múltiplas, permitindo que os autores criem instâncias para quatro estilos de aprendizagem baseados na TIM: 'Visual/Spatial, Logical/Mathematical, Verbal/Linguistic, and Musical/Rhythmic'. |
| **CQ 2 – Abrangência teórica** | 2,5 | 0.5 | 1.25 | O artigo cita a fundamentação conceitual em Gardner ('Gardner’s Multiple Intelligence theory [4]'), mas a descrição teórica é superficial, focando primordialmente na arquitetura técnica baseada em lógica fuzzy e ferramentas de autoria, sem aprofundar a conceituação detalhada de cada inteligência modelada. |
| **CQ 3 – Qualidade metodológica da avaliação** | 2,0 | 0 | 0.00 | O estudo carece de rigor metodológico de avaliação empírica formal. A seção 'Test and Results' menciona apenas que testaram a ferramenta com um grupo de autores que criaram aplicações, sem descrever amostra, grupo controle, métricas quantitativas ou testes estatísticos. |
| **CQ 4 – Aplicação em contexto educacional real (AVA)** | 1,5 | 0.5 | 0.75 | O artigo aborda o desenvolvimento de sistemas tutores inteligentes para dispositivos móveis (PDAs, celulares e smartphones), porém a aplicação prática com estudantes reais em um ambiente educacional formal não é demonstrada, limitando-se a testes de criação de cursos por autores. |
| **CQ 5 – Personalização ou adaptação ao aluno** | 1,5 | 1 | 1.50 | O ambiente possui mecanismos explícitos de adaptação e inferência utilizando Lógica Fuzzy para mapear entradas (como ordem de seleção de respostas, acertos e tempo) em estilos de inteligência/aprendizagem correspondentes, ajustando o material apresentado no dispositivo móvel. |
| **TOTAL PONDERADO** | **10,0** | - | **6.00** | **Atingiu Corte: Sim** |

---

## 3. Passada 3: Extração de Dados Aprofundada

### 3.1 Tabela Unificada (Q1): Métricas, Uso Prático e Relação Explícita com a TIM

| Nome Original (Artigo) | Nome (PT) | Tipo | Descrição | Como foi Utilizada | RQs | Relação TIM Explícita? | Inteligências TIM | Como se Relaciona & Evidência |
| :--- | :--- | :--- | :--- | :--- | :---: | :---: | :--- | :--- |
| `Answer selection order` | **Answer selection order** | - | A ordem em que o aluno seleciona as respostas durante as avaliações. | Utilizada como variável de entrada (Fuzzy Input) no módulo inteligente para inferência do estilo de aprendizagem. | Q1 | Legado (não classificado) | - | - |
| `Correct answers` | **Correct answers** | - | Número ou proporção de respostas corretas obtidas pelo aluno nos testes. | Utilizada como variável de entrada (Fuzzy Input) para avaliar o desempenho e ajustar o perfil de inteligência do estudante. | Q1 | Legado (não classificado) | - | - |
| `Quiz spent time` | **Quiz spent time** | - | O tempo total gasto pelo aluno para responder aos questionários. | Utilizada como variável de entrada (Fuzzy Input) para mensurar o comportamento temporal do aluno no ambiente móvel. | Q1 | Legado (não classificado) | - | - |

### 3.2 Tabela Q2: Processo de Adaptação Orientado a Métricas

| Métrica(s) de Entrada (Nome Original) | Técnica Computacional / IA | Mecanismo de Adaptação no Ambiente |
| :--- | :--- | :--- |
| **Answer selection order, Correct answers, Quiz spent time** | Teoria da Lógica Fuzzy (Fuzzy Logic Theory) com funções de pertinência e regras de inferência | O sistema processa as variáveis de entrada para mapear o estilo de aprendizagem predominante do aluno e exibe materiais de curso personalizados em dispositivos móveis (PDAs, celulares e smartphones) correspondentes a quatro instâncias de inteligências múltiplas. |

### 3.3 Melhores Adaptações / Resultados Identificados no Artigo

- **Criação de múltiplos conteúdos baseados em instâncias de estilos de inteligência (Visual/Espacial, Lógico-Matemática, Verbal/Lingüística e Musical/Rítmica) para dispositivos móveis**: Os autores testaram com sucesso a ferramenta criando diferentes sistemas de tutoria, permitindo a autores de cursos desenvolver aplicações adaptativas para m-learning de forma gráfica e visual.

### 3.4 Q3 — Síntese Pedagógica e Técnica (Reportada pelo Artigo)

* **Benefícios Reportados pelos Autores:** Desenvolvimento de uma ferramenta de autoria gráfica (MLTutor) que facilita a criação de sistemas tutores inteligentes adaptados à Teoria das Inteligências Múltiplas e compatíveis com dispositivos móveis e padrões como SCORM, garantindo portabilidade de plataforma.
* **Desafios e Limitações Reconhecidos pelos Autores:** O artigo aponta como trabalho futuro a necessidade de incorporar uma rede neural para ajustar dinamicamente o estilo de aprendizagem do aluno.

### 3.5 Avaliação Crítica do Avaliador (Problemas e Limitações Percebidos no Artigo)

_Nenhum problema verificável adicional identificado pelo avaliador._

### 3.6 Q4 — Neurodivergência e Acessibilidade Cognitiva

Não abordado
