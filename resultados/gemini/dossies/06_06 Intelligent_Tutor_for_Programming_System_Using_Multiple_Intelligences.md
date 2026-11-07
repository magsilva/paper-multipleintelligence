# Dossiê RSL: Artigo ID 06 - Intelligent Tutor for Programming System Using Multiple Intelligences

* **Arquivo:** `06 Intelligent_Tutor_for_Programming_System_Using_Multiple_Intelligences.pdf`
* **Título Oficial:** Intelligent Tutor for Programming System Using Multiple Intelligences
* **Autores:** I. T. Machín
* **Ano:** 2018
* **Data do Processamento:** 2026-11-06T21:11:19.558Z

---

## 1. Passada 1: Triagem de Inclusão e Exclusão

* **Veredito da Triagem:** **Aprovado**

### Critérios de Inclusão (I01 - I05)
- **I01** (✅ Sim): IEEE LATIN AMERICA TRANSACTIONS, VOL. 16, NO. 2, FEB. 2018
- **I02** (✅ Sim): Trabalho redigido em espanhol
- **I03** (✅ Sim): IEEE Latin America Transactions
- **I04** (✅ Sim) [Nível: **Bom** - Desenvolvimento e teste de um sistema tutor inteligente (STI) personalizado para a aprendizagem de programação orientada a objetos.]: El experimento se realizó en los laboratorios de computación habilitados para la carrera Ingeniería Informática... Con el objetivo de evaluar la calidad del STI propuesto en la enseñanza de la POO
- **I05** (✅ Sim) [Nível: **Bom** - Utiliza cuestionarios de tipos de inteligencia y técnicas de minería de datos para evaluar interacciones e correlacionar com a melhoria no aprendizado.]: Además, obtiene las entradas básicas del cuestionario de estilos de aprendizaje y el cuestionario de tipos de inteligencia, que son la base para el trabajo en el STI, el que emplea técnicas de minería de datos.

### Critérios de Exclusão (E01 - E04)
- **E01** (✅ Não): Trata-se de um estudo primário apresentando um modelo proposto, experimento e coleta de dados com 115 estudantes.
- **E02** (✅ Não): Artigo publicado em periódico científico revisado por pares (IEEE Latin America Transactions).
- **E03** (✅ Não): Se realizó un experimento, sobre 115 estudiantes... para medir la variable cantidad de intentos incorrectos necesarios para resolver un problema
- **E04** (✅ Não): Artigo formal publicado em periódico revisado por pares, sem nenhum aviso de retratação.

---

## 2. Passada 2: Critérios de Qualidade (Score: 10.00 / 10.0)

| Critério | Peso | Grau (0/0.5/1.0) | Nota Obtida | Justificativa e Evidência do Artigo |
| :--- | :---: | :---: | :---: | :--- |
| **CQ 1 – Implementação efetiva da TIM** | 2,5 | 1 | 2.50 | O estudo operacionaliza de forma concreta a Teoria das Inteligências Múltiplas no sistema tutor inteligente, utilizando questionários de estilos de inteligência, técnicas de mineração de dados e um 'Mapa dinâmico de Inteligências Múltiplas en base a conceptos' para adaptar a rota de aprendizagem e a apresentação dos conteúdos. |
| **CQ 2 – Abrangência teórica** | 2,5 | 1 | 2.50 | A fundamentação teórica baseia-se explicitamente na Teoria das Inteligências Múltiplas de Gardner, destacando que 'Esta teoría propone la existencia de al menos ocho inteligencias básicas y amplía los alcances del potencial humano' e integrando esses conceitos no modelado do aluno e do tutor. |
| **CQ 3 – Qualidade metodológica da avaliação** | 2,0 | 1 | 2.00 | O rigor metodológico da avaliação empírica está claramente descritos através de um experimento com 115 estudantes divididos em grupo experimental (61) e grupo controle (54). O estudo utilizou métricas quantitativas (quantidade de intentos incorretos) e testes estatísticos formais, especificamente a prova não paramétrica U de Mann-Whitney após teste de normalidade de Kolmogorov-Smirnov. |
| **CQ 4 – Aplicação em contexto educacional real (AVA)** | 1,5 | 1 | 1.50 | A aplicação ocorreu em um contexto educacional real e formal, envolvendo 115 estudantes universitários da carrera de Ingeniería Informática de la Universidad José Martí Pérez de Sancti Spíritus, Cuba, utilizando laboratórios de computação e acompanhando os alunos ao longo de um semestre na disciplina de Programação. |
| **CQ 5 – Personalização ou adaptação ao aluno** | 1,5 | 1 | 1.50 | O ambiente possui mecanismos de adaptação e personalização ativa do aluno, onde o sistema híbrido de inteligência artificial interage com o modelo do tutor para 'establecer el método pedagógico de enseñanza adaptativo, los contenidos adecuados... y el modo de presentarlos' com base no perfil e modelo de aprendizagem do aluno. |
| **TOTAL PONDERADO** | **10,0** | - | **10.00** | **Atingiu Corte: Sim** |

---

## 3. Passada 3: Extração de Dados Aprofundada

### 3.1 Inventário Detalhado de Métricas e Instrumentos

| Métrica / Variável | Descrição | Como foi Utilizada na Prática |
| :--- | :--- | :--- |
| **Intentos incorrectos** | Número de tentativas errôneas necessárias para que o estudante consiga resolver um problema ou exercício proposto no sistema. | Monitoramento contínuo das soluções enviadas pelos alunos nas tarefas de programação ao longo de 10 dias de experimento, utilizado como critério de sucesso para medir a efetividade do sistema. |
| **Estilos de aprendizaje** | Preferências cognitivas e sensoriais dos alunos na recepção e processamento de informações. | Coletado através de questionários iniciais de estilos de aprendizaje integrados no modelo do aluno. |
| **Tipos de inteligencia** | Perfil das inteligências múltiplas predominantes em cada estudante segundo a teoria de Howard Gardner. | Coletado por meio de um questionário de tipos de inteligência aplicado no início e mapeado dinamicamente durante as sessões de trabalho baseadas em conceitos. |

### 3.2 Tabela Q1: Relação das Métricas com as Inteligências Múltiplas (TIM)

| Métrica | Inteligências Múltiplas Mapeadas | Como se Relaciona com a TIM |
| :--- | :--- | :--- |
| **Tipos de inteligencia** | Linguística, Lógico-Matemática, Espacial/Visual, Musical, Corporal-Cinestésica, Interpessoal, Intrapessoal, Naturalista | O sistema mapeia o perfil de inteligências múltiplas do aluno para adaptar a rota de aprendizagem, os tipos de recursos multimedia ou colaborativos e apresentar conteúdos adequados às particularidades cognitivas de cada estudante. |

### 3.3 Tabela Q2: Como o Processo de Adaptação Usou as Métricas

| Métrica(s) de Entrada | Técnica Computacional / IA | Mecanismo de Adaptação no Ambiente |
| :--- | :--- | :--- |
| **Tipos de inteligencia, Estilos de aprendizaje, Intentos incorrectos** | Técnicas de mineração de dados, redes neurais e teoria de decisão multicriterio discreta com ponderação linear | Seleção dinâmica do método pedagógico de ensino adaptativo, sequenciamento de recursos ou objetos de aprendizagem e escolha do modo de apresentação (recursos multimídia ou colaborativos) pelo modelo do tutor. |

### 3.4 Melhores Adaptações Identificadas no Contexto do Artigo

- **Seleção adaptativa do método pedagógico e sequenciamento de conteúdos baseados no modelo de inteligências múltiplas e mineração de dados**: O grupo experimental exposto ao sistema adaptativo necessitou, em média, de um menor número de intentos incorrectos para solucionar os problemas de programação em comparação com o grupo de controle, comprovado por testes estatísticos não paramétricos (U de Mann-Whitney).

### 3.5 Síntese Pedagógica e Técnica

* **Benefícios Reportados:** O STI desenvolvido proporcionou uma aprendizagem mais personalizada, flexibilidade e adaptação a novos dominios, favorecendo a resolução de problemas de programação orientada a objetos, diminuindo as tentativas incorretas dos alunos e potencializando as inteligências e a capacidade criativa.
* **Desafios e Limitações:** Taxa de abandono ou descontinuidade dos alunos durante o experimento longitudinal (de 115 estudantes iniciais, apenas 61 completaram os 10 exercícios propostos); deficiências prévias no trabalho colaborativo entre estudantes.
* **Neurodivergência e Acessibilidade:** Não abordado
