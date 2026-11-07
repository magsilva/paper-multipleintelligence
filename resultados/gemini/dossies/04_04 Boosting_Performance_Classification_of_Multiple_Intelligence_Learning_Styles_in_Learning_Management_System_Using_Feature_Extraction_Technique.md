# Dossiê RSL: Artigo ID 04 - Boosting performance classification of Multiple Intelligence Learning Styles in Learning Management System using Feature Extraction Technique

* **Arquivo:** `04 Boosting_Performance_Classification_of_Multiple_Intelligence_Learning_Styles_in_Learning_Management_System_Using_Feature_Extraction_Technique.pdf`
* **Título Oficial:** Boosting performance classification of Multiple Intelligence Learning Styles in Learning Management System using Feature Extraction Technique
* **Autores:** Gerzon Jokomen Maulany, Paulus Insap Santosa, Indriana Hidayah
* **Ano:** 2024
* **Data do Processamento:** 2026-11-06T21:10:32.180Z

---

## 1. Passada 1: Triagem de Inclusão e Exclusão

* **Veredito da Triagem:** **Aprovado**

### Critérios de Inclusão (I01 - I05)
- **I01** (✅ Sim): 979-8-3503-8965-4/24/$31.00 © 2024 IEEE
- **I02** (✅ Sim): Abstract— The demand for personalized and adaptive learning according to learner needs...
- **I03** (✅ Sim): 2024 International Conference on ICT for Smart Society (ICISS)
- **I04** (✅ Sim) [Nível: **Excelente** - O estudo utiliza um ambiente virtual de aprendizagem formal (Moodle) implementado em contexto real de ensino com estudantes de pós-graduação.]: The Learning Management System (LMS) is the part that collects student interaction data in this study. The LMS is used by students of the Professional Teacher Education Study Programme (PPG) at Musamus University in Merauke, Papua.
- **I05** (✅ Sim) [Nível: **Bom** - Analisa dados práticos de desempenho e interação (logs, tempo, acessos) extraídos do LMS correlacionando-os empiricamente às dimensões da Teoria das Inteligências Múltiplas.]: This research uses data analysis methods, including data collection from learning interactions with the module-based Learning Management System (LMS)... using the Multiple Intelligences Inventory to obtain the dominant intelligence class value

### Critérios de Exclusão (E01 - E04)
- **E01** (✅ Não): This research aims to improve the classification performance of multiple intelligence learning styles detection in online learning by applying feature extraction techniques to the dataset.
- **E02** (✅ Não): 2024 International Conference on ICT for Smart Society (ICISS) | Authorized licensed use limited to: Universidade Tecnologica Federal do Parana.
- **E03** (✅ Não): The experimental results show that the SVM classification performance accuracy reaches 83.33% on the dataset using SVD...
- **E04** (✅ Não): Authorized licensed use limited to: Universidade Tecnologica Federal do Parana. Downloaded on November 06,2026 at 12:59:25 UTC from IEEE Xplore.

---

## 2. Passada 2: Critérios de Qualidade (Score: 8.50 / 10.0)

| Critério | Peso | Grau (0/0.5/1.0) | Nota Obtida | Justificativa e Evidência do Artigo |
| :--- | :---: | :---: | :---: | :--- |
| **CQ 1 – Implementação efetiva da TIM** | 2,5 | 1 | 2.50 | O estudo operacionaliza a Teoria das Inteligências Múltiplas (TIM) mapeando interações e atividades de estudantes em um ambiente Moodle LMS para 22 atributos divididos em 5 categorias de inteligência (lógico-matemática, verbal-linguística, visual-espacial, interpessoal e intrapessoal), conforme detalhado na Tabela I e na seção de materiais e métodos. |
| **CQ 2 – Abrangência teórica** | 2,5 | 1 | 2.50 | A fundamentação teórica é baseada nos conceitos de Howard Gardner e no inventário de Múltiplas Inteligências de Walter McKenzie, conceituando claramente as dimensões e os estilos de aprendizagem associados, como explicitado na introdução e na seção de aparatos. |
| **CQ 3 – Qualidade metodológica da avaliação** | 2,0 | 1 | 2.00 | A avaliação empírica apresenta rigor metodológico robusto, descrevendo a amostra (66 estudantes), divisão de conjuntos de treino/teste (80/20), uso de técnicas de balanceamento (SMOTE-Tomek), redução de dimensionalidade (ICA e SVD), validação cruzada de 10 pastas (10-fold cross-validation), além de métricas de avaliação (precisão, revocação, f1-score) e testes estatísticos formais (Wilcoxon signed-rank). |
| **CQ 4 – Aplicação em contexto educacional real (AVA)** | 1,5 | 1 | 1.50 | A aplicação ocorreu com estudantes reais de um contexto educacional formal (programa de educação de professores na Universidade Musamus em Merauke, Papua) utilizando dados de interação em um Ambiente Virtual de Aprendizagem (Moodle LMS) coletados ao longo de três meses. |
| **CQ 5 – Personalização ou adaptação ao aluno** | 1,5 | 0 | 0.00 | O artigo foca exclusivamente na detecção e classificação preditiva dos estilos de aprendizagem baseados na TIM usando machine learning, sem implementar mecanismos de adaptação ou personalização ativa em tempo real para o aluno dentro do ambiente. |
| **TOTAL PONDERADO** | **10,0** | - | **8.50** | **Atingiu Corte: Sim** |

---

## 3. Passada 3: Extração de Dados Aprofundada

### 3.1 Inventário Detalhado de Métricas e Instrumentos

| Métrica / Variável | Descrição | Como foi Utilizada na Prática |
| :--- | :--- | :--- |
| **Att01_T** | Tempo alocado para formulação de conceitos e estratégias de resolução de problemas em tarefas (Assignment). | Coletado a partir dos arquivos de log de interação do Moodle no componente de Tarefas. |
| **Att01_N** | Quantidade de acessos a conceitos e soluções para resolução de problemas em tarefas. | Coletado a partir dos arquivos de log de interação do Moodle no componente de Tarefas. |
| **Att02_T** | Duração do tempo colaborando para criar modelos e respostas para resolução de problemas em fóruns. | Coletado a partir dos arquivos de log de interação do Moodle no componente de Fórum. |
| **Att02_N** | Número de acessos e interações para desenvolver modelos e soluções de problemas em fóruns. | Coletado a partir dos arquivos de log de interação do Moodle no componente de Fórum. |
| **Att03_T** | Duração do tempo dedicado ao aprofundamento do material de estudo (Book/Material). | Coletado a partir dos arquivos de log de interação do Moodle em Livros e Materiais. |
| **Att03_N** | Número de acessos para aprofundamento do material de aprendizagem. | Coletado a partir dos arquivos de log de interação do Moodle em Livros e Materiais. |
| **Att04_T** | Tempo despendido estudando/lendo o guia de estudo e acessando arquivos de áudio via URL. | Coletado a partir dos arquivos de log de interação do Moodle em URLs. |
| **Att04_N** | Quantidade de acessos a arquivos de áudio e leitura de instruções de aprendizagem via URL. | Coletado a partir dos arquivos de log de interação do Moodle em URLs. |
| **Att05_T** | Tempo despendido aprendendo materiais em formatos PPT e PDF (Folder/Material). | Coletado a partir dos arquivos de log de interação do Moodle em Pastas e Materiais. |
| **Att05_N** | Número de acessos a materiais de aprendizagem em formatos PPT e PDF. | Coletado a partir dos arquivos de log de interação do Moodle em Pastas e Materiais. |
| **Att06_T** | Duração do tempo gasto interagindo e engajando-se em atividades de aprendizagem simulada (Fórum, OU Blog, Questionário). | Coletado a partir dos logs de interação do Moodle em Fóruns, Blogs e Questionários. |
| **Att06_N** | Número de acessos para interagir e engajar-se em atividades de simulação de aprendizagem. | Coletado a partir dos logs de interação do Moodle em Fóruns, Blogs e Questionários. |
| **Att07_T** | Tempo despendido estudando e acessando gravações de aulas via URL. | Coletado a partir dos arquivos de log de interação do Moodle em URLs. |
| **Att07_N** | Quantidade de acessos para estudar e acessar gravações de aulas. | Coletado a partir dos arquivos de log de interação do Moodle em URLs. |
| **Att08_T** | Tempo gasto engajando-se na colaboração e discussão explorando as causas do problema em fóruns. | Coletado a partir dos arquivos de log de interação do Moodle no componente de Fórum. |
| **Att08_N** | Quantidade de acessos à colaboração e discussão para explorar as causas do problema. | Coletado a partir dos arquivos de log de interação do Moodle no componente de Fórum. |
| **Att09_T** | Tempo gasto estudando resultados de discussões e reforço da aprendizagem via URL. | Coletado a partir dos arquivos de log de interação do Moodle em URLs. |
| **Att09_N** | Quantidade de acessos para aprender a partir de discussões e reforço da aprendizagem. | Coletado a partir dos arquivos de log de interação do Moodle em URLs. |
| **Att10_T** | Tempo dedicado a concluir tarefas, elaborar planos de ação e refletir (Assignment). | Coletado a partir dos arquivos de log de interação do Moodle no componente de Tarefas. |
| **Att10_N** | Quantidade de acesso a atividades para conclusão de lição de casa, planos de ação e reflexão. | Coletado a partir dos arquivos de log de interação do Moodle no componente de Tarefas. |
| **Att11_T** | Tempo gasto com introspecção e autoavaliação (UO Blog). | Coletado a partir dos arquivos de log de interação do Moodle no componente UO Blog. |
| **Att11_N** | Frequência de engajamento em atividades de autoavaliação. | Coletado a partir dos arquivos de log de interação do Moodle no componente UO Blog. |

### 3.2 Tabela Q1: Relação das Métricas com as Inteligências Múltiplas (TIM)

| Métrica | Inteligências Múltiplas Mapeadas | Como se Relaciona com a TIM |
| :--- | :--- | :--- |
| **Att01_T e Att01_N** | Lógico-Matemática | Mede o tempo e o acesso dedicados a estratégias de resolução de problemas e conceitos lógicos em tarefas e fóruns. |
| **Att03_T, Att03_N, Att04_T e Att04_N** | Verbal-Linguística | Avalia o tempo e a frequência de leitura de materiais aprofundados, guias de estudo e arquivos de áudio textuais. |
| **Att05_T, Att05_N, Att06_T, Att06_N, Att07_T e Att07_N** | Espacial/Visual | Mede o engajamento com apresentações visuais (PPT/PDF), simulações e gravações de aulas. |
| **Att08_T, Att08_N, Att09_T e Att09_N** | Interpessoal | Captura o tempo e os acessos em interações sociais colaborativas, discussões em grupo e reforço coletivo. |
| **Att10_T, Att10_N, Att11_T e Att11_N** | Intrapersonal | Monitora atividades individuais voltadas para planejamento pessoal, reflexão, introspecção e autoavaliação. |

### 3.3 Tabela Q2: Como o Processo de Adaptação Usou as Métricas

| Métrica(s) de Entrada | Técnica Computacional / IA | Mecanismo de Adaptação no Ambiente |
| :--- | :--- | :--- |
| **Att01_T a Att11_N (22 atributos de interação do LMS)** | Técnicas de extração de características (Independent Component Analysis - ICA e Singular Value Decomposition - SVD), combinadas com SMOTE-Tomek para balanceamento e classificadores de Machine Learning (K-NN, Random Forest e Support Vector Machine) | Detecção automatizada e baseada em dados do estilo de aprendizagem dominante baseado na Teoria das Inteligências Múltiplas a partir dos rastros de interação no LMS Moodle |

### 3.4 Melhores Adaptações Identificadas no Contexto do Artigo

- **Uso do classificador SVM combinado com a técnica de extração de características SVD (DS_SMOTE_Tomek+SVD)**: Alcançou a maior acurácia de classificação de 83,33%, com 83% de precisão, 83% de revocação e 83% de F1-score.
- **Uso do classificador SVM combinado com a técnica de extração de características ICA (DS_SMOTE_Tomek+ICA)**: Atingiu uma acurácia de 80,56%, com 81% de precisão, 81% de revocação e 80% de F1-score.
- **Uso do classificador Random Forest combinado com SVD (DS_SMOTE_Tomek+SVD)**: Alcançou uma acurácia de 80,11%, com 84% de precisão, 80% de revocação e 81% de F1-score.

### 3.5 Síntese Pedagógica e Técnica

* **Benefícios Reportados:** O estudo demonstrou que a aplicação de técnicas de extração de características (ICA e SVD) e de balanceamento de dados (SMOTE-Tomek) melhora significativamente o desempenho de classificação dos estilos de aprendizagem baseados em inteligências múltiplas em ambientes e-learning, superando pesquisas anteriores (aumentos de acurácia de até 10,30% com SVD+SVM).
* **Desafios e Limitações:** O conjunto de dados inicial era pequeno (66 instâncias) e altamente desbalanceado entre as classes de inteligências múltiplas. Os autores apontam que ainda são necessárias mais características de suporte para melhorar a detecção em datasets multidimensionais.
* **Neurodivergência e Acessibilidade:** Não abordado
