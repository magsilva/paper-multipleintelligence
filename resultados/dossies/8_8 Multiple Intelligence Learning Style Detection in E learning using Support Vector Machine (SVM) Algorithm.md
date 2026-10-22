# Dossiê RSL: Artigo ID 8 - Multiple Intelligence Learning Style Detection in E-learning using Support Vector Machine (SVM) Algorithm

* **Arquivo:** `8 Multiple Intelligence Learning Style Detection in E learning using Support Vector Machine (SVM) Algorithm.pdf`
* **Título Oficial:** Multiple Intelligence Learning Style Detection in E-learning using Support Vector Machine (SVM) Algorithm
* **Autores:** Gerzon Jokomen Maulany, Paulus Insap Santosa, Indriana Hidayah
* **Ano:** 2024
* **Data do Processamento:** 2026-10-22T16:26:15.608Z

---

## 1. Passada 1: Triagem de Inclusão e Exclusão

* **Veredito da Triagem:** **Aprovado**

### Critérios de Inclusão (I01 - I05)
- **I01** (✅ Sim): 2024 7th International Conference on Informatics and Computational Sciences (ICICoS)
- **I02** (✅ Sim): O artigo está redigido inteiramente em inglês.
- **I03** (✅ Sim): 2024 7th International Conference on Informatics and Computational Sciences (ICICoS)
- **I04** (✅ Sim): The data in this research is sourced from learners' interactions with an online learning platform, namely a module-based Learning Management System (LMS) owned by the Directorate General of Teachers and Education Personnel, Ministry of Education, Culture, Research and Technology, Republic of Indonesia.
- **I05** (✅ Sim): This research has produced the results of the Support Vector Machine (SVM) classification accuracy performance test, reaching 83.64% using the Radial kernel...

### Critérios de Exclusão (E01 - E04)
- **E01** (✅ Não): Trata-se de um estudo primário que coleta dados empíricos de interações em LMS e aplica algoritmos de machine learning.
- **E02** (✅ Não): Artigo publicado em Anais de Conferência internacional (ICICoS) revisado por pares, conforme indicam os metadados de copyright IEEE.
- **E03** (✅ Não): O estudo apresenta validação empírica e coleta de dados práticos a partir de 250.792 registros de log do Moodle LMS de 66 estudantes.
- **E04** (✅ Não): Artigo publicado formalmente nos anais da IEEE (2024 7th International Conference on Informatics and Computational Sciences).

---

## 2. Passada 2: Critérios de Qualidade (Score: 8.50 / 10.0)

| Critério | Peso | Grau (0/0.5/1.0) | Nota Obtida | Justificativa e Evidência do Artigo |
| :--- | :---: | :---: | :---: | :--- |
| **CQ 1 – Implementação efetiva da TIM** | 2,5 | 1 | 2.50 | O estudo operacionaliza explicitamente a Teoria das Inteligências Múltiplas (TIM) mapeando interações e atividades de estudantes em um LMS (Moodle) em variáveis e atributos específicos (como tempo gasto e número de acessos em assignments, fóruns, materiais, URLs, blogs) para classificar 5 classes de inteligências (lógico-matemática, verbal-linguística, visual-espacial, interpessoal e intrapessoal), detalhadas na Tabela II. |
| **CQ 2 – Abrangência teórica** | 2,5 | 1 | 2.50 | A fundamentação teórica baseia-se solidamente em Howard Gardner e na Teoria das Inteligências Múltiplas, conceituando detalhadamente as diferentes dimensões de inteligência e seus estilos de aprendizagem associados, conforme apresentado na Seção I e na Tabela I do artigo. |
| **CQ 3 – Qualidade metodológica da avaliação** | 2,0 | 1 | 2.00 | O rigor metodológico da avaliação empírica é elevado, descrevendo claramente a amostra (66 estudantes do programa PPG da Musamus University, 250.792 registros de log), o uso de técnica de balanceamento (Random Oversampling), validação cruzada de 10 folds, métricas de avaliação (acurácia, precisão, recall, F1-score) e testes estatísticos formais como o teste t pareado para comparar os diferentes kernels do SVM. |
| **CQ 4 – Aplicação em contexto educacional real (AVA)** | 1,5 | 1 | 1.50 | A pesquisa utilizou dados reais de estudantes em um contexto educacional formal (professores em formação continuada realizando palestras e atividades online por três meses) utilizando um ambiente virtual de aprendizagem real (Moodle LMS da Indonésia). |
| **CQ 5 – Personalização ou adaptação ao aluno** | 1,5 | 0 | 0.00 | O estudo foca estritamente na detecção e classificação do estilo de aprendizagem/inteligência dominante baseada em machine learning (SVM), não implementando nem avaliando mecanismos ativos de adaptação, recomendação de conteúdo ou personalização dinâmica da interface para o aluno dentro do ambiente. |
| **TOTAL PONDERADO** | **10,0** | - | **8.50** | **Atingiu Corte: Sim** |

---

## 3. Passada 3: Extração de Dados Aprofundada

### 3.1 Inventário Detalhado de Métricas e Instrumentos

| Métrica / Variável | Descrição | Como foi Utilizada na Prática |
| :--- | :--- | :--- |
| **Att01_t** | Time spent solving Problem-solving concepts and solutions | Coletado a partir dos logs de atividade do LMS Moodle (componente de Tarefa/Assignment) |
| **Att01_n** | Number of access resolves Problem-solving concepts and solutions | Coletado a partir dos logs de atividade do LMS Moodle (componente de Tarefa/Assignment) |
| **Att02_t** | Time spent interacting to develop problem-solving models and solutions | Coletado a partir dos logs de atividade do LMS Moodle (componente de Fórum) |
| **Att02_n** | Number of access interact to develop problem solving models and solutions | Coletado a partir dos logs de atividade do LMS Moodle (componente de Fórum) |
| **Att03_t** | Time spent studying material deepening | Coletado a partir dos logs de atividade do LMS Moodle (componente de Livro/Material) |
| **Att03_n** | Number of accesses in learning material deepening | Coletado a partir dos logs de atividade do LMS Moodle (componente de Livro/Material) |
| **Att04_t** | Time spent studying/reading the study guide and accessing audio files | Coletado a partir dos logs de atividade do LMS Moodle (componente de URL) |
| **Att04_n** | Number of accesses in studying/reading the learning guidelines and accessing audio files | Coletado a partir dos logs de atividade do LMS Moodle (componente de URL) |
| **Att05_t** | Time spent learning materials in ppt and pdf file formats | Coletado a partir dos logs de atividade do LMS Moodle (componente de Pasta/Material) |
| **Att05_n** | Number of accesses to learning materials in ppt and pdf file formats | Coletado a partir dos logs de atividade do LMS Moodle (componente de Pasta/Material) |
| **Att06_t** | Time spent interacting and engaging in learning simulation activities | Coletado a partir dos logs de atividade do LMS Moodle (Fórum, Blog OU, Questionário) |
| **Att06_n** | Number of access points interacting and engaging in learning simulation activities | Coletado a partir dos logs de atividade do LMS Moodle (Fórum, Blog OU, Questionário) |
| **Att07_t** | Time spent studying and accessing learning recordings | Coletado a partir dos logs de atividade do LMS Moodle (componente de URL) |
| **Att07_n** | Number of accesses to study and access learning recordings | Coletado a partir dos logs de atividade do LMS Moodle (componente de URL) |
| **Att08_t** | Time spent engaging in collaboration and discussion exploring the causes of the problem | Coletado a partir dos logs de atividade do LMS Moodle (componente de Fórum) |
| **Att08_n** | Amount of access to collaboration and discussion to explore the causes of the problem | Coletado a partir dos logs de atividade do LMS Moodle (componente de Fórum) |
| **Att09_t** | Time spent studying discussion results and reinforcement of learning | Coletado a partir dos logs de atividade do LMS Moodle (componente de URL) |
| **Att09_n** | The amount of access to learning from discussions and reinforcement of learning | Coletado a partir dos logs de atividade do LMS Moodle (componente de URL) |
| **Att10_t** | Time devoted to finishing tasks, making plans for action, and reflecting | Coletado a partir dos logs de atividade do LMS Moodle (componente de Tarefa/Assignment) |
| **Att10_n** | Number of access activities for completing assignments and creating action plans and reflections | Coletado a partir dos logs de atividade do LMS Moodle (componente de Tarefa/Assignment) |
| **Att11_t** | Time spent on self-assessment | Coletado a partir dos logs de atividade do LMS Moodle (componente de Blog OU) |
| **Att11_n** | Number of times doing self-assessment activities | Coletado a partir dos logs de atividade do LMS Moodle (componente de Blog OU) |

### 3.2 Tabela Q1: Relação das Métricas com as Inteligências Múltiplas (TIM)

| Métrica | Inteligências Múltiplas Mapeadas | Como se Relaciona com a TIM |
| :--- | :--- | :--- |
| **Att01_t, Att01_n, Att02_t, Att02_n** | Lógico-Matemática | Mede o tempo e a frequência de acesso a tarefas e fóruns voltados para resolução de problemas e raciocínio lógico, característicos de aprendizes com forte inteligência lógico-matemática. |
| **Att03_t, Att03_n, Att04_t, Att04_n** | Verbal-Linguística | Mede o engajamento com materiais textuais, guias de estudo e arquivos de áudio, alinhando-se com a preferência de aprendizado baseada em palavras faladas ou escritas. |
| **Att05_t, Att05_n, Att06_t, Att06_n, Att07_t, Att07_n** | Espacial/Visual | Mede o tempo de estudo em materiais visuais (PPT, PDF), simulações e gravações visuais, correspondendo ao aprendizado por imagens, diagramas e mídias visuais. |
| **Att08_t, Att08_n, Att09_t, Att09_n** | Interpessoal | Mede o envolvimento com colaboração, discussões em fóruns e interações grupais, refletindo a preferência de aprendizado social e em grupo. |
| **Att10_t, Att10_n, Att11_t, Att11_n** | Intrapersonal | Mede atividades individuais como planejamento de ações, reflexão sobre tarefas e autoavaliação, alinhando-se ao perfil que prefere solidude e reflexão interna. |

### 3.3 Tabela Q2: Como o Processo de Adaptação Usou as Métricas

| Métrica(s) de Entrada | Técnica Computacional / IA | Mecanismo de Adaptação no Ambiente |
| :--- | :--- | :--- |
| **Att01_t a Att11_n (22 atributos de tempo e frequência extraídos de logs do LMS)** | Algoritmo Support Vector Machine (SVM) com kernel Radial (RBF), precedido por balanceamento de dados por Random Oversampling e validação cruzada de 10 folds. | Detecção automática e classificação do estilo de aprendizagem baseado nas Inteligências Múltiplas do aluno no ambiente e-learning para posterior recomendação ou personalização de recursos. |

### 3.4 Melhores Adaptações Identificadas no Contexto do Artigo

- **Uso do classificador Support Vector Machine (SVM) com Kernel Radial (RBF)**: Atingiu uma acurácia de classificação de 83.64% na detecção dos estilos de inteligências múltiplas, superando significativamente outros kernels como Dot (40.83%), Polynomial (72.20%), Anova (64.70%) e Multiquadric (22.27%), além de superar médias históricas da literatura que costumavam ficar abaixo de 76%.

### 3.5 Síntese Pedagógica e Técnica

* **Benefícios Reportados:** O estudo demonstrou a viabilidade técnica de automatizar a detecção de estilos de aprendizagem baseados na Teoria das Inteligências Múltiplas utilizando dados comportamentais extraídos de logs do LMS Moodle (com 250.792 registros brutos processados), eliminando a dependência exclusiva de questionários e alcançando alta acurácia com o SVM com kernel RBF.
* **Desafios e Limitações:** O conjunto de dados inicial apresentou desbalanceamento severo entre as classes de inteligências múltiplas (exigindo a aplicação de técnicas de Random Oversampling) e o tamanho total da amostra (66 instâncias) ainda é considerado pequeno, necessitando de expansão para conjuntos de dados maiores e mais representativos no futuro.
* **Neurodivergência e Acessibilidade:** Não abordado
