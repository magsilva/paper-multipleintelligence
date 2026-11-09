# Dossiê RSL: Artigo ID 4 - Boosting performance classification of Multiple Intelligence Learning Styles in Learning Management System using Feature Extraction Technique

* **Arquivo:** `4 Boosting_Performance_Classification_of_Multiple_Intelligence_Learning_Styles_in_Learning_Management_System_Using_Feature_Extraction_Technique.pdf`
* **Título Oficial:** Boosting performance classification of Multiple Intelligence Learning Styles in Learning Management System using Feature Extraction Technique
* **Autores:** Gerzon Jokomen Maulany, Paulus Insap Santosa, Indriana Hidayah
* **Ano:** 2024
* **Data do Processamento:** 2026-11-09T21:05:26.512Z

---

## 1. Passada 1: Triagem de Inclusão e Exclusão

* **Veredito da Triagem:** **Aprovado**

### Critérios de Inclusão (I01 - I05)
- **I01** (✅ Sim): 979-8-3503-8965-4/24/$31.00 © 2024 IEEE
- **I02** (✅ Sim): Trabalho redigido em inglês.
- **I03** (✅ Sim): 2024 International Conference on ICT for Smart Society (ICISS)
- **I04** (✅ Sim) [Nível: **Excelente** - O estudo utiliza um ambiente virtual de aprendizagem formal (LMS baseado em Moodle) implementado em contexto real de ensino com estudantes.]: The Learning Management System (LMS) is the part that collects student interaction data in this study. The LMS is used by students of the Professional Teacher Education Study Programme (PPG) at Musamus University in Merauke, Papua.
- **I05** (✅ Sim) [Nível: **Bom** - O estudo extrai e analisa dados práticos de interação e desempenho (logs do LMS, tempo gasto, número de acessos) correlacionando-os empiricamente às dimensões da Teoria das Inteligências Múltiplas.]: The first step was to create a multiple intelligence dataset based on identifying students' activities in e-learning (activity log files in Moodle), labeling intelligence classes based on Multiple Intelligence Inventory (MII) results.

### Critérios de Exclusão (E01 - E04)
- **E01** (✅ Não): Trata-se de um estudo primário que conduz coleta de dados empíricos, pré-processamento, aplicação de técnicas de extração de características e classificação por aprendizado de máquina.
- **E02** (✅ Não): Artigo publicado em anais de conferência internacional revisada por pares com DOI oficial (10.1109/ICISS62896.2024.10751454).
- **E03** (✅ Não): O estudo apresenta validação empírica e testes práticos utilizando dados reais de estudantes em um ambiente LMS, além de avaliação de modelos de machine learning.
- **E04** (✅ Não): Artigo formalmente publicado e licenciado pela IEEE sem nenhum aviso ou marca d'água de retratação.

---

## 2. Passada 2: Critérios de Qualidade (Score: 9.25 / 10.0)

| Critério | Peso | Grau (0/0.5/1.0) | Nota Obtida | Justificativa e Evidência do Artigo |
| :--- | :---: | :---: | :---: | :--- |
| **CQ 1 – Implementação efetiva da TIM** | 2,5 | 1 | 2.50 | O estudo operacionaliza de forma concreta a Teoria das Inteligências Múltiplas (TIM) mapeando interações em um LMS (Moodle) para cinco categorias de inteligência (logical-mathematical, verbal-linguistic, visual-spatial, interpersonal e intrapersonal) através de 22 atributos específicos de tempo e acesso (Tabelas I). |
| **CQ 2 – Abrangência teórica** | 2,5 | 1 | 2.50 | A fundamentação teórica baseia-se explicitamente em Howard Gardner e Walter Mckenzie, definindo as tipologias das inteligências múltiplas e estruturando os estilos de aprendizagem associados para a modelagem no ambiente digital. |
| **CQ 3 – Qualidade metodológica da avaliação** | 2,0 | 1 | 2.00 | O rigor metodológico da avaliação é alto, descrevendo detalhadamente a amostra, o tratamento de desbalanceamento por SMOTE-Tomek, técnicas de extração de características (ICA e SVD), validação cruzada de 10-fold e testes estatísticos formais (Wilcoxon signed-rank e post-hoc com correção de Bonferroni). |
| **CQ 4 – Aplicação em contexto educacional real (AVA)** | 1,5 | 1 | 1.50 | A aplicação prática ocorreu com estudantes reais de um contexto educacional formal (estudantes do Professional Teacher Education Study Programme da Musamus University) utilizando dados reais de interação em um Learning Management System (LMS Moodle) durante três meses. |
| **CQ 5 – Personalização ou adaptação ao aluno** | 1,5 | 0.5 | 0.75 | O estudo foca na detecção e classificação preditiva dos estilos de aprendizagem baseados na TIM utilizando machine learning e técnicas de redução de dimensionalidade, mas não implementa ou avalia ativamente mecanismos de adaptação em tempo real ou personalização de rotas para o aluno dentro do AVA. |
| **TOTAL PONDERADO** | **10,0** | - | **9.25** | **Atingiu Corte: Sim** |

---

## 3. Passada 3: Extração de Dados Aprofundada

### 3.1 Inventário Detalhado de Métricas e Instrumentos

| Métrica / Variável | Descrição | Como foi Utilizada na Prática |
| :--- | :--- | :--- |
| **Att01_T** | The time that is allocated for formulating concepts and problem-solving strategies. | Coletado a partir dos registros de interação (logs) no componente de Tarefas (Assignment) do Moodle. |
| **Att01_N** | Quantity of access resolves Concepts and solutions for solving problems. | Coletado a partir da quantidade de acessos nos registros de interação (logs) no componente de Tarefas (Assignment) do Moodle. |
| **Att02_T** | Duration of time collaborating to create models and answers for problem-solving. | Coletado a partir dos registros de interação (logs) no componente de Fórum (Forum) do Moodle. |
| **Att02_N** | Number of access Interact to develop problem-solving models and solutions. | Coletado a partir dos registros de interação (logs) no componente de Fórum (Forum) do Moodle. |
| **Att03_T** | Duration of time spent Studying material deepening. | Coletado a partir dos registros de interação (logs) no componente de Livro/Material (Book/Material) do Moodle. |
| **Att03_N** | Number of accesses to learning material deepening. | Coletado a partir dos registros de interação (logs) no componente de Livro/Material (Book/Material) do Moodle. |
| **Att04_T** | Time spent studying/reading the study guide and accessing audio files. | Coletado a partir dos registros de interação (logs) no componente de URL do Moodle. |
| **Att04_N** | Quantity of access to the audio files and study/read the learning instructions. | Coletado a partir dos registros de interação (logs) no componente de URL do Moodle. |
| **Att05_T** | Time spent learning materials in PPT and PDF file formats. | Coletado a partir dos registros de interação (logs) no componente de Pasta/Material (Folder/Material) do Moodle. |
| **Att05_N** | Number of accesses to learning materials in PPT and PDF file formats. | Coletado a partir dos registros de interação (logs) no componente de Pasta/Material (Folder/Material) do Moodle. |
| **Att06_T** | Length of time spent interacting and engaging in simulated learning activities. | Coletado a partir dos registros de interação (logs) nos componentes de Fórum, OU Blog e Questionário do Moodle. |
| **Att06_N** | Number of access to interacting and engaging in learning simulation activities. | Coletado a partir dos registros de interação (logs) nos componentes de Fórum, OU Blog e Questionário do Moodle. |
| **Att07_T** | Time spent studying and accessing learning recordings. | Coletado a partir dos registros de interação (logs) no componente de URL do Moodle. |
| **Att07_N** | Quantity of accesses to study and access learning recordings. | Coletado a partir dos registros de interação (logs) no componente de URL do Moodle. |
| **Att08_T** | Time spent engaging in collaboration and discussion exploring the causes of the problem. | Coletado a partir dos registros de interação (logs) no componente de Fórum (Forum) do Moodle. |
| **Att08_N** | Amount of access to collaboration and discussion to explore the causes of the problem. | Coletado a partir dos registros de interação (logs) no componente de Fórum (Forum) do Moodle. |
| **Att09_T** | Time spent studying discussion results and reinforcement of learning. | Coletado a partir dos registros de interação (logs) no componente de URL do Moodle. |
| **Att09_N** | The amount of access to learning from discussions and reinforcement of learning. | Coletado a partir dos registros de interação (logs) no componente de URL do Moodle. |
| **Att10_T** | Time devoted to finishing tasks, making plans for action, and reflecting. | Coletado a partir dos registros de interação (logs) no componente de Tarefa (Assignment) do Moodle. |
| **Att10_N** | Quantity of access activities for finishing homework, making plans of action, and reflecting. | Coletado a partir dos registros de interação (logs) no componente de Tarefa (Assignment) do Moodle. |
| **Att11_T** | Time spent to introspection and self-assessment. | Coletado a partir dos registros de interação (logs) no componente de UO Blog do Moodle. |
| **Att11_N** | How often you engage in self-assessment activities. | Coletado a partir dos registros de interação (logs) no componente de UO Blog do Moodle. |

### 3.2 Tabela Q1: Relação das Métricas com as Inteligências Múltiplas (TIM)

| Métrica | Inteligências Múltiplas Mapeadas | Como se Relaciona com a TIM |
| :--- | :--- | :--- |
| **Att01_T e Att01_N (Assignment/Forum)** | Lógico-Matemática | Mapeada para a inteligência Lógico-Matemática pois envolve a alocação de tempo e acesso a estratégias de resolução de problemas, conceitos baseados em lógica, raciocínio e quantidade. |
| **Att03_T, Att03_N, Att04_T e Att04_N (Book/Material/URL)** | Verbal-Linguística | Mapeada para a inteligência Verbal-Linguística por focar no aprofundamento de materiais textuais, leitura de guias de estudo e acesso a arquivos de áudio e instruções escritas. |
| **Att05_T, Att05_N, Att06_T, Att06_N, Att07_T e Att07_N (Folder/Material/Forum/Blog/Questionnaire/URL)** | Espacial/Visual | Mapeada para a inteligência Visual-Espacial através do tempo de estudo em materiais em formatos visuais como PPT e PDF, além de simulações e gravações de aprendizado. |
| **Att08_T, Att08_N, Att09_T e Att09_N (Forum/URL)** | Interpessoal | Mapeada para a inteligência Interpessoal mensurando a colaboração, discussões em fóruns para explorar problemas e o estudo de resultados de discussões grupais. |
| **Att10_T, Att10_N, Att11_T e Att11_N (Assignment/UO Blog)** | Intrapessoal | Mapeada para a inteligência Intrapessoal avaliando o tempo dedicado à reflexão individual, planejamento de ações, finalização de tarefas próprias e atividades de autoavaliação (introspection). |

### 3.3 Tabela Q2: Como o Processo de Adaptação Usou as Métricas

| Métrica(s) de Entrada | Técnica Computacional / IA | Mecanismo de Adaptação no Ambiente |
| :--- | :--- | :--- |
| **Att01_T a Att11_N (Atributos de interação no Moodle)** | Técnica de reamostragem SMOTE-Tomek combinada com Extração de Características por Independent Component Analysis (ICA) e Singular Value Decomposition (SVD), utilizando classificadores de aprendizado de máquina (K-NN, Random Forest e SVM). | Detecção automática do estilo de aprendizagem baseado em Inteligências Múltiplas do aluno (Lógica, Verbal, Visual, Interpessoal e Intrapessoal) a partir dos logs de comportamento no LMS para subsidiar sistemas adaptativos orientados a dados. |

### 3.4 Melhores Adaptações Identificadas no Contexto do Artigo

- **Utilização do modelo Support Vector Machine (SVM) combinado com a técnica de extração de características Singular Value Decomposition (SVD) sobre o dataset tratado por SMOTE-Tomek.**: Atingiu a maior acurácia de classificação de estilos de aprendizagem por inteligências múltiplas, alcançando 83,33% de acurácia, precisão de 83%, revocação de 83% e f1-score de 83%, superando abordagens anteriores.
- **Utilização do modelo Support Vector Machine (SVM) combinado com Independent Component Analysis (ICA).**: Alcançou uma acurácia de 80,56%, precisão de 81%, revocação de 81% e f1-score de 80%.
- **Utilização do modelo Random Forest (RF) combinado com Singular Value Decomposition (SVD).**: Alcançou uma acurácia de 80,11%, precisão de 84%, revocação de 80% e f1-score de 81%.

### 3.5 Síntese Pedagógica e Técnica

* **Benefícios Reportados:** Os principais benefícios técnicos incluem a superação de problemas de desbalanceamento de dados em ambientes educacionais através do método híbrido SMOTE-Tomek e a melhoria significativa na performance de classificação de estilos de aprendizagem baseados em Inteligências Múltiplas por meio de técnicas de redução de dimensionalidade (ICA e SVD), com aumentos de desempenho de até 10,30% em relação a pesquisas anteriores. Pedagogicamente, o modelo automatiza a identificação do perfil cognitivo dos alunos no LMS para viabilizar o aprendizado personalizado.
* **Desafios e Limitações:** O estudo aponta como limitações a baixa performance inicial de detecção de inteligências múltiplas no e-learning devido à alta dimensionalidade e complexidade dos dados educacionais, além do fato de que o dataset inicial apresentava forte desbalanceamento entre as classes. Os autores também destacam que ainda são necessárias muitas características de suporte adicionais para otimizar a detecção de múltiplos perfis de inteligência.
* **Neurodivergência e Acessibilidade:** Não abordado
