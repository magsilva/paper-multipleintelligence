# Dossiê RSL: Artigo ID 4 - Boosting performance classification of Multiple Intelligence Learning Styles in Learning Management System using Feature Extraction Technique

* **Arquivo:** `4 Boosting_Performance_Classification_of_Multiple_Intelligence_Learning_Styles_in_Learning_Management_System_Using_Feature_Extraction_Technique.pdf`
* **Título Oficial:** Boosting performance classification of Multiple Intelligence Learning Styles in Learning Management System using Feature Extraction Technique
* **Autores:** -
* **Ano:** 2024
* **Data do Processamento:** 2026-12-14T13:01:01.615Z

---

## 1. Passada 1: Triagem de Inclusão e Exclusão

* **Veredito da Triagem:** **Aprovado**

### Critérios de Inclusão (I01 - I05)
- **I01** (✅ Sim): "2024 International Conference on ICT for Smart Society (ICISS) | 979-8-3503-8965-4/24/$31.00 ©2024 IEEE | DOI: 10.1109/ICISS62896.2024.10751454"
- **I02** (✅ Sim): O texto integral está redigido em inglês (ex.: "The demand for personalized and adaptive learning according to learner needs and preferences is based on the learner model").
- **I03** (✅ Sim): Cabeçalho lateral: "2024 International Conference on ICT for Smart Society (ICISS)", com DOI 10.1109/ICISS62896.2024.10751454 e publicação IEEE.
- **I04** (✅ Sim) [Nível: **Excelente** - O ambiente é um AVA formal e consolidado (Moodle) utilizado em contexto real de ensino (Programa de Formação de Professores, PPG, na Universidade Musamus, com 66 estudantes em curso online de três meses). Os dados são extraídos de logs de interação no Moodle.]: "The LMS is used by students of the Professional Teacher Education Study Programme (PPG) at Musamus University in Merauke, Papua. The learning was conducted over three months." e "The first step was to create a multiple intelligence dataset based on identifying students' activities in e-learning (activity log files in Moodle)."
- **I05** (✅ Sim) [Nível: **Excelente** - Os logs de interação no Moodle (tempo e quantidade de acessos por atividade) são correlacionados às classes de inteligência múltipla obtidas pelo Multiple Intelligences Inventory, com mineração/classificação por algoritmos de aprendizado de máquina (K-NN, RF, SVM), validação por 10-fold cross-validation e testes estatísticos formais (Wilcoxon signed-rank com correção de Bonferroni). Ressalva: os logs são agregados em período de três meses, não em tempo real.]: "Table I shows that the data processing dataset contains sixty-six instances with twenty-two attributes supporting five classes of multiple intelligences." e "Significance testing uses non-parametric tests, namely Wilcoxon signed-rank and posthoc tests with Bonferroni correction."

### Critérios de Exclusão (E01 - E04)
- **E01** (✅ Não): Trata-se de estudo primário: "This research uses data analysis methods, including data collection from learning interactions with the module-based Learning Management System (LMS)". Não é revisão sistemática, mapeamento ou levantamento bibliográfico.
- **E02** (✅ Não): Trabalho de pesquisa com estrutura completa (introdução, trabalhos relacionados, método, resultados e conclusão), publicado em anais de conferência IEEE com DOI, não sendo relatório técnico, artigo de opinião nem publicação de workshop.
- **E03** (✅ Não): Estudo com validação empírica e coleta de dados: "Of the 69 students who attended the online course, 66 formed the sample." e "The experimental results show that the SVM classification performance accuracy reaches 83.33% on the dataset using SVD".
- **E04** (✅ Não): Não há aviso de retratação ou marca 'RETRACTED' no documento; o cabeçalho indica publicação em conferência IEEE com DOI (10.1109/ICISS62896.2024.10751454). O texto não descreve explicitamente o processo de revisão por pares, apenas a publicação formal em anais.

---

## 2. Passada 2: Critérios de Qualidade (Score: 7.00 / 10.0)

| Critério | Peso | Grau (0/0.5/1.0) | Nota Obtida | Justificativa e Evidência do Artigo |
| :--- | :---: | :---: | :---: | :--- |
| **CQ 1 – Implementação efetiva da TIM** | 2,5 | 1 | 2.50 | O estudo operacionaliza explicitamente a TIM em variáveis do ambiente. A Tabela I associa cada classe de inteligência a componentes do LMS Moodle (Assignment, Forum, Book/Material, URL, Folder, OU Blog, Questionnaire) e a 22 atributos de tempo (_T) e quantidade de acessos (_N), como 'Att01_T: The time that is allocated for formulating concepts and problem-solving strategies' e 'Att06_N: Number of access to interacting and engaging in learning simulation activities'. Os registros de logs do Moodle são transformados nessas dimensões de inteligência. Ressalva: a modelagem cobre cinco inteligências (lógico-matemática, verbal-linguística, visual-espacial, interpessoal e intrapessoal), e o mapeamento atividade-inteligência não é validado empiricamente de forma independente. |
| **CQ 2 – Abrangência teórica** | 2,5 | 0.5 | 1.25 | A fundamentação cita Gardner [15] e apresenta as nove inteligências com seus estilos de aprendizagem associados (Introdução: 'Visual-spatial, Individuals tend to learn best by looking at drawings...'), com apoio de Armstrong [16]. Porém, o estudo reduz o modelo para cinco classes sem justificativa teórica robusta para excluir musical, corporal-cinestésica, naturalista e existencial, e a discussão sobre a classe cinestésica é confusa ('This sets it apart from previous research in terms of the implementation of kinesthetic classes'). Há também imprecisões de atribuição, como 'Harward Gardner' e a atribuição do inventário a Walter Mckenzie, além de citações inconsistentes (por exemplo, o modelo VARK atribuído à referência [13]). |
| **CQ 3 – Qualidade metodológica da avaliação** | 2,0 | 0.5 | 1.00 | A avaliação empírica é quantitativa e apresenta descrição da amostra ('Of the 69 students who attended the online course, 66 formed the sample'), validação cruzada de 10 dobras com amostragem estratificada, métricas de acurácia, precisão, recall e F1, e testes estatísticos formais (Shapiro-Wilk, Wilcoxon signed-rank e pós-teste com correção de Bonferroni, Tabela VI). Contudo, não há grupo controle, pré/pós-teste nem comparação com intervenção educacional, e existem ambiguidades, como a divisão 80/20 combinada com validação de 10 dobras e a descrição de 'Att01_N' como a única variável normal, sem detalhamento suficiente do teste aplicado. |
| **CQ 4 – Aplicação em contexto educacional real (AVA)** | 1,5 | 1 | 1.50 | A aplicação ocorre em contexto educacional formal e real: 'The LMS is used by students of the Professional Teacher Education Study Programme (PPG) at Musamus University in Merauke, Papua. The learning was conducted over three months.' O LMS é baseado em módulos, pertencente à Direktorat Jenderal GTK, e os dados são logs de interação de estudantes reais com o Moodle, um AVA funcional. |
| **CQ 5 – Personalização ou adaptação ao aluno** | 1,5 | 0.5 | 0.75 | O estudo declara como motivação a personalização e a adaptação ao aluno ('The concept of Personalised/Adaptive Learning arises due to the needs and different characteristics of the learners' e 'Teaching methods and learning materials are customized to the learner's learning style'). Entretanto, o trabalho se restringe à detecção (classificação) do estilo de aprendizagem. Não há implementação de recomendação de conteúdos, alteração de interfaces, ajuste de dificuldade ou tutoria personalizada, sendo a adaptação abordada apenas como motivação e possível aplicação futura. |
| **TOTAL PONDERADO** | **10,0** | - | **7.00** | **Atingiu Corte: Sim** |

---

