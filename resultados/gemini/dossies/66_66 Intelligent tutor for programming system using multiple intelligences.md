# Dossiê RSL: Artigo ID 66 - Intelligent Tutor for Programming System Using Multiple Intelligences

* **Arquivo:** `66 Intelligent tutor for programming system using multiple intelligences.pdf`
* **Título Oficial:** Intelligent Tutor for Programming System Using Multiple Intelligences
* **Autores:** I. T. Machín
* **Ano:** 2018
* **Data do Processamento:** 2026-11-09T21:11:41.843Z

---

## 1. Passada 1: Triagem de Inclusão e Exclusão

* **Veredito da Triagem:** **Aprovado**

### Critérios de Inclusão (I01 - I05)
- **I01** (✅ Sim): IEEE LATIN AMERICA TRANSACTIONS, VOL. 16, NO. 2, FEB. 2018
- **I02** (✅ Sim): Artigo redigido em inglês.
- **I03** (✅ Sim): IEEE Latin America Transactions
- **I04** (✅ Sim) [Nível: **Bom** - O estudo desenvolve um sistema tutor inteligente customizado (STI) implementado em laboratórios de computação para o ensino de programação orientada a objetos.]: The experiment was realized in the laboratories of computer science enabled for the career Computer Engineering.
- **I05** (✅ Sim) [Nível: **Bom** - O sistema utiliza questionários de tipos de inteligência e mineração de dados para correlacionar o desempenho prático (intentos incorrectos) com as dimensões da TIM.]: El Modelo del alumno se fundamenta en una base de conocimiento expresada en reglas y una herramienta para la realización de diagnósticos... obtiene las entradas básicas del cuestionario de estilos de aprendizaje y el cuestionario de tipos de inteligencia, que son la base para el trabajo en el STI, el que emplea técnicas de minería de datos.

### Critérios de Exclusão (E01 - E04)
- **E01** (✅ Não): Trata-se de um estudo primário com aplicação de experimento prático sobre 115 estudantes.
- **E02** (✅ Não): Publicação em periódico científico formal com revisão por pares.
- **E03** (✅ Não): O estudo apresenta validação empírica por meio de um experimento com 115 estudantes divididos em grupo experimental e grupo de controle.
- **E04** (✅ Não): Artigo publicado formalmente em periódico IEEE sem aviso ou marca d'água de retratação.

---

## 2. Passada 2: Critérios de Qualidade (Score: 10.00 / 10.0)

| Critério | Peso | Grau (0/0.5/1.0) | Nota Obtida | Justificativa e Evidência do Artigo |
| :--- | :---: | :---: | :---: | :--- |
| **CQ 1 – Implementação efetiva da TIM** | 2,5 | 1 | 2.50 | O estudo operacionaliza explicitamente a Teoria das Inteligências Múltiplas (TIM) no sistema tutor inteligente desenvolvido, integrando questionários de tipos de inteligência no modelo do aluno e utilizando mapas dinâmicos de Inteligências Múltiplas por conceitos para avaliar e orientar a aprendizagem ('El Modelo del alumno se fundamenta en [...] el cuestionario de estilos de aprendizaje y el cuestionario de tipos de inteligencia, que son la base para el trabajo en el STI'). |
| **CQ 2 – Abrangência teórica** | 2,5 | 1 | 2.50 | A fundamentação conceitual na literatura de Gardner e da TIM é sólida, mencionando a existência de pelo menos oito inteligências básicas e como elas são empregadas para alcançar a personalização e a definição de perfis no modelado de STI ('La Teoría de las Inteligencias Múltiples ha sido estudiada... para lograr personalización y alcanzar una mejora en la definición de perfiles dentro del modelado de STI'). |
| **CQ 3 – Qualidade metodológica da avaliação** | 2,0 | 1 | 2.00 | A avaliação empírica apresenta alto rigor metodológico, descrevendo detalhadamente a amostra (115 estudantes de Engenharia Informática), a divisão em grupos experimental (61) e de controle (54), o período de intervenção, as métricas quantitativas e a aplicação de testes estatísticos formais não paramétricos como a prova U de Mann-Whitney ('Se realizó un experimento, sobre 115 estudiantes... Se conformaron 2 grupos, un grupo experimental de 61 estudiantes y un grupo control de 54... se aplicó la prueba U de Mann-Whitney'). |
| **CQ 4 – Aplicação em contexto educacional real (AVA)** | 1,5 | 1 | 1.50 | O sistema foi aplicado em um contexto educacional real e autêntico com estudantes universitários reais da carrera de Ingeniería Informática da Universidad José Martí Pérez utilizando laboratorios de computación habilitados ('El experimento se realizó en los laboratorios de computación habilitados para la carrera Ingeniería Informática'). |
| **CQ 5 – Personalização ou adaptação ao aluno** | 1,5 | 1 | 1.50 | O ambiente demonstra forte capacidade de adaptação e personalização ao perfil do aluno, integrando o modelo do aluno e da inteligência artificial para estabelecer métodos pedagógicos adaptativos, secuenciación de recursos y rutas de aprendizaje óptimas basadas en las características individuales ('contribuye a establecer el método pedagógico de enseñanza adaptativo, los contenidos adecuados... y el modo de presentarlos... con el fin de planificar la ruta de aprendizaje óptima para el alumno'). |
| **TOTAL PONDERADO** | **10,0** | - | **10.00** | **Atingiu Corte: Sim** |

---

## 3. Passada 3: Extração de Dados Aprofundada

### 3.1 Inventário Detalhado de Métricas e Instrumentos

| Métrica / Variável | Descrição | Como foi Utilizada na Prática |
| :--- | :--- | :--- |
| **Cantidad de intentos incorrectos** | Número de tentativas errôneas realizadas pelo estudante para resolver um problema ou exercício de programação. | Utilizada como critério de sucesso e métrica de desempenho, coletada através dos registros (logs) das interações do aluno com o sistema tutor durante a resolução de 10 exercícios práticos. |
| **Tipos de inteligencia** | Predominância dos tipos de inteligência de acordo com a Teoria das Inteligências Múltiplas de Howard Gardner em cada aluno. | Coletada através de um questionário inicial de tipos de inteligência aplicado no modelo do aluno. |
| **Estilos de aprendizaje** | Preferências de aprendizagem dos alunos que caracterizam sua individualidade. | Coletada através de um questionário de estilos de aprendizaje integrado nas entradas básicas do modelo do aluno. |
| **Interacciones en la plataforma (traza de uso)** | Registro de atividades como leitura de documentação, realização de tarefas, descarga de arquivos, realização de testes, participação em fóruns/chats/redes sociais e comunicação com o professor. | Coletada por meio de logs de sistema para alimentar o modelo do aluno e o mapa dinâmico de inteligências múltiplas. |

### 3.2 Tabela Q1: Relação das Métricas com as Inteligências Múltiplas (TIM)

| Métrica | Inteligências Múltiplas Mapeadas | Como se Relaciona com a TIM |
| :--- | :--- | :--- |
| **Tipos de inteligencia** | Linguística, Lógico-Matemática, Espacial/Visual, Musical, Corporal-Cinestésica, Interpessoal, Intrapessoal, Naturalista | O sistema mapeia o perfil do estudante com base nas oito inteligências de Gardner por meio de um questionário e de um mapa dinâmico baseado em conceitos, permitindo direcionar os recursos educacionais adequados ao perfil predominante de cada aluno. |

### 3.3 Tabela Q2: Como o Processo de Adaptação Usou as Métricas

| Métrica(s) de Entrada | Técnica Computacional / IA | Mecanismo de Adaptação no Ambiente |
| :--- | :--- | :--- |
| **Tipos de inteligencia, Estilos de aprendizaje, Cantidad de intentos incorrectos** | Sistema híbrido de Inteligencia Artificial combinando minería de datos, reglas de producción y redes neuronales/algoritmos genéticos | Seleção do método pedagógico de ensino adaptativo, sequenciamento de recursos ou objetos de aprendizagem, e escolha do modo de apresentação (recursos multimídia ou colaborativos) para planejar a rota de aprendizagem ideal. |

### 3.4 Melhores Adaptações Identificadas no Contexto do Artigo

- **Seleção automatizada do método pedagógico e sequenciamento de conteúdos orientados ao perfil de inteligências múltiplas e ao desempenho do aluno**: O grupo experimental exposto ao STI adaptativo necessitou de um número significativamente menor de tentativas incorretas para solucionar os problemas de programação em comparação ao grupo controle (validado estatisticamente pela prova U de Mann-Whitney).

### 3.5 Síntese Pedagógica e Técnica

* **Benefícios Reportados:** O sistema tutor inteligente proporcionou ensino personalizado, flexibilidade, adaptação a novos domínios, diminuição de tentativas incorretas na resolução de problemas de programação orientada a objetos, e apoio para potenciar as inteligências e a capacidade criativa dos estudantes.
* **Desafios e Limitações:** Identificou-se que a participação colaborativa entre os estudantes é deficiente na prática, além de barreiras institucionais e de desconhecimento ou resistência por parte de alguns professores em relação ao uso de STI.
* **Neurodivergência e Acessibilidade:** Não abordado
