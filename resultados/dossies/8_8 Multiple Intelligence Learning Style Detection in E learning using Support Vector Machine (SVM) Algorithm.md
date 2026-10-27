# Dossiê RSL: Artigo ID 8 - Multiple Intelligence Learning Style Detection in E-learning using Support Vector Machine (SVM) Algorithm

* **Arquivo:** `8 Multiple Intelligence Learning Style Detection in E learning using Support Vector Machine (SVM) Algorithm.pdf`
* **Título Oficial:** Multiple Intelligence Learning Style Detection in E-learning using Support Vector Machine (SVM) Algorithm
* **Autores:** Gerzon Jokomen Maulany, Paulus Insap Santosa, Indriana Hidayah
* **Ano:** 2024
* **Data do Processamento:** 2026-10-26T13:31:40.060Z

---

## 1. Passada 1: Triagem de Inclusão e Exclusão

* **Veredito da Triagem:** **Aprovado**

### Critérios de Inclusão (I01 - I05)
- **I01** (✅ Sim): 2024 7th International Conference on Informatics and Computational Sciences (ICICoS)
- **I02** (✅ Sim): Trabalho redigido inteiramente em língua inglesa.
- **I03** (✅ Sim): 2024 7th International Conference on Informatics and Computational Sciences (ICICoS)
- **I04** (✅ Sim): The data in this research is sourced from learners' interactions with an online learning platform, namely a module-based Learning Management System (LMS)
- **I05** (✅ Sim): This research has produced the results of the Support Vector Machine (SVM) classification accuracy performance test, reaching 83.64% using the Radial kernel

### Critérios de Exclusão (E01 - E04)
- **E01** (✅ Não): Trata-se de um estudo primário apresentando nova metodologia e testes práticos com machine learning e dados de LMS.
- **E02** (✅ Não): Publicado em anais de conferência internacional revisada por pares (IEEE).
- **E03** (✅ Não): The sample was obtained from 66 students from 69 students who attended online lectures... Data processing resulted in a dataset containing sixty-six instances with 22 attributes supporting five classes of multiple intelligences.
- **E04** (✅ Não): Artigo formalmente publicado pela IEEE sem avisos de retratação.

---

## 2. Passada 2: Critérios de Qualidade (Score: 9.25 / 10.0)

| Critério | Peso | Grau (0/0.5/1.0) | Nota Obtida | Justificativa e Evidência do Artigo |
| :--- | :---: | :---: | :---: | :--- |
| **CQ 1 – Implementação efetiva da TIM** | 2,5 | 1 | 2.50 | O estudo operacionaliza a Teoria das Inteligências Múltiplas (TIM) mapeando interações e logs de atividades em um LMS (Moodle) para modelar variáveis de 22 atributos divididos em classes de inteligência, como demonstrado na Tabela II: 'Information Used to Determine the Dominant Intelligence', que relaciona componentes educacionais (como tarefas, fóruns, materiais e blogs) a dimensões específicas da TIM. |
| **CQ 2 – Abrangência teórica** | 2,5 | 1 | 2.50 | A fundamentação teórica baseia-se explicitamente na Teoria das Inteligências Múltiplas de Howard Gardner. O artigo discute os conceitos das inteligências abordadas e detalha as características de aprendizagem associadas a cada uma, conforme a Tabela I ('Multiple Intelligences Theory and Learning Styles'). |
| **CQ 3 – Qualidade metodológica da avaliação** | 2,0 | 1 | 2.00 | A avaliação metodológica apresenta forte rigor empírico. O estudo descreve claramente a amostra (66 estudantes), o uso de técnicas de pré-processamento e balanceamento de dados (random oversampling), validação cruzada de 10-fold, testes estatísticos formais (como paired t-tests entre os kernels do SVM) e métricas quantitativas robustas (acurácia, precisão, revocação e F1-score). |
| **CQ 4 – Aplicação em contexto educacional real (AVA)** | 1,5 | 1 | 1.50 | A aplicação prática ocorreu com estudantes reais em um contexto educacional formal. O estudo utilizou dados de interação de 66 alunos da Musamus University Professional Teacher Education (PPG) Study Program em Merauke, Papua, obtidos através de logs de um ambiente virtual de aprendizagem real (Moodle LMS) durante três meses de aulas online. |
| **CQ 5 – Personalização ou adaptação ao aluno** | 1,5 | 0.5 | 0.75 | O estudo aborda a detecção preditiva do estilo de aprendizagem baseado nas inteligências múltiplas dos alunos utilizando algoritmos de machine learning (SVM). No entanto, o foco principal é a classificação e detecção de padrões no dataset, limitando-se a apresentar previsões de dominância (como na Tabela VII), sem implementar ativamente mecanismos dinâmicos de adaptação, recomendação de conteúdo ou personalização em tempo real dentro do sistema. |
| **TOTAL PONDERADO** | **10,0** | - | **9.25** | **Atingiu Corte: Sim** |

---

## 3. Passada 3: Extração de Dados Aprofundada

### 3.1 Inventário Detalhado de Métricas e Instrumentos

| Métrica / Variável | Descrição | Como foi Utilizada na Prática |
| :--- | :--- | :--- |
| **Time spent solving Problem-solving concepts and solutions (Att01_t)** | Tempo gasto resolvendo conceitos e soluções de resolução de problemas em tarefas. | Logs de atividades no Moodle (componente de Assinment/Tarefa). |
| **Number of access resolves Problem-solving concepts and solutions (Att01_n)** | Número de acessos para resolver conceitos e soluções de resolução de problemas. | Logs de atividades no Moodle (componente de Assignment/Tarefa). |
| **Time spent Interacting to develop problem-solving models and solutions (Att02_t)** | Tempo gasto interagindo para desenvolver modelos e soluções de resolução de problemas. | Logs de atividades no Moodle (componente de Fórum). |
| **Number of access Interact to develop problem solving models and solutions (Att02_n)** | Número de acessos para interagir no desenvolvimento de modelos e soluções. | Logs de atividades no Moodle (componente de Fórum). |
| **Time spent Studying material deepening (Att03_t)** | Tempo gasto estudando o aprofundamento do material. | Logs de atividades no Moodle (componente de Book/Material). |
| **Number of accesses in learning material deepening (Att03_n)** | Número de acessos no aprofundamento do material de aprendizagem. | Logs de atividades no Moodle (componente de Book/Material). |
| **Time spent studying/reading study guide and accessing audio files (Att04_t)** | Tempo gasto estudando/lendo o guia de estudo e acessando arquivos de áudio. | Logs de atividades no Moodle (componente de URL). |
| **Number of accesses studying guide and audio files (Att04_n)** | Número de acessos estudando o guia e arquivos de áudio. | Logs de atividades no Moodle (componente de URL). |
| **Time spent learning materials in ppt and pdf file formats (Att05_t)** | Tempo gasto aprendendo materiais em formatos ppt e pdf. | Logs de atividades no Moodle (componente de Folder/Material). |
| **Number of accesses to learning materials in ppt and pdf (Att05_n)** | Número de acessos a materiais de aprendizagem em ppt e pdf. | Logs de atividades no Moodle (componente de Folder/Material). |
| **Time spent interacting in learning simulation activities (Att06_t)** | Tempo gasto interagindo e engajando em atividades de simulação de aprendizagem. | Logs de atividades no Moodle (componentes Forum, OU Blog, Questionnaire). |
| **Number of access points in simulation activities (Att06_n)** | Número de pontos de acesso interagindo em simulações. | Logs de atividades no Moodle (componentes Forum, OU Blog, Questionnaire). |
| **Time spent studying and accessing learning recordings (Att07_t)** | Tempo gasto estudando e acessando gravações de aprendizagem. | Logs de atividades no Moodle (componente de URL). |
| **Number of accesses to study and access learning recordings (Att07_n)** | Número de acessos para estudar gravações de aprendizagem. | Logs de atividades no Moodle (componente de URL). |
| **Time spent engaging in collaboration and discussion (Att08_t)** | Tempo gasto engajando em colaboração e discussão explorando causas de problemas. | Logs de atividades no Moodle (componente de Fórum). |
| **Amount of access to collaboration and discussion (Att08_n)** | Quantidade de acessos à colaboração e discussão. | Logs de atividades no Moodle (componente de Fórum). |
| **Time spent studying discussion results and reinforcement (Att09_t)** | Tempo gasto estudando resultados de discussões e reforço da aprendizagem. | Logs de atividades no Moodle (componente de URL). |
| **Amount of access to learning from discussions (Att09_n)** | Quantidade de acessos ao aprendizado a partir de discussões. | Logs de atividades no Moodle (componente de URL). |
| **Time devoted to finishing tasks, plans, and reflecting (Att10_t)** | Tempo dedicado a concluir tarefas, criar planos de ação e refletir. | Logs de atividades no Moodle (componente de Assignment/Tarefa). |
| **Number of access activities for completing assignments/reflections (Att10_n)** | Número de acessos para concluir tarefas, planos de ação e reflexões. | Logs de atividades no Moodle (componente de Assignment/Tarefa). |
| **Time spent on self-assessment (Att11_t)** | Tempo gasto em autoavaliação. | Logs de atividades no Moodle (componente de UO Blog). |
| **Number of times doing self-assessment activities (Att11_n)** | Número de vezes realizando atividades de autoavaliação. | Logs de atividades no Moodle (componente de UO Blog). |

### 3.2 Tabela Q1: Relação das Métricas com as Inteligências Múltiplas (TIM)

| Métrica | Inteligências Múltiplas Mapeadas | Como se Relaciona com a TIM |
| :--- | :--- | :--- |
| **Att01_t, Att01_n, Att02_t, Att02_n** | Lógico-Matemática | Mapeia atividades focadas em resolução de problemas lógicos, raciocínio e construção de modelos matemáticos ou conceituais em tarefas e fóruns. |
| **Att03_t, Att03_n, Att04_t, Att04_n** | Verbal-Linguística | Mapeia o tempo e acessos dedicados à leitura de materiais extensos, guias de estudo e compreensão de arquivos textuais e de áudio. |
| **Att05_t, Att05_n, Att06_t, Att06_n, Att07_t, Att07_n** | Espacial/Visual | Mapeia interações com materiais visuais em formatos PPT/PDF, simulações de aprendizagem e gravações visuais/multimídia. |
| **Att08_t, Att08_n, Att09_t, Att09_n** | Interpessoal | Mapeia o engajamento em colaboração, discussões em fóruns e interações sociais para explorar problemas e reforçar o aprendizado em grupo. |
| **Att10_t, Att10_n, Att11_t, Att11_n** | Intrapersonal | Mapeia o tempo dedicado ao planejamento individual, reflexão, conclusão de tarefas pessoais e autoavaliação (blog). |

### 3.3 Tabela Q2: Como o Processo de Adaptação Usou as Métricas

| Métrica(s) de Entrada | Técnica Computacional / IA | Mecanismo de Adaptação no Ambiente |
| :--- | :--- | :--- |
| **Att01_t a Att11_n (dados comportamentais de interações no Moodle LMS)** | Support Vector Machine (SVM) com Kernel Radial (RBF) e técnica de balanceamento Random Oversampling | Detecção automática do estilo de aprendizagem baseado nas Inteligências Múltiplas do aluno (classes: lógica, verbal, visual, interpessoal, intrapersonal) a partir dos rastros de interação, alcançando 83.64% de acurácia. |

### 3.4 Melhores Adaptações Identificadas no Contexto do Artigo

- **Implementação do classificador SVM utilizando o Kernel Radial (RBF) combinado com Random Oversampling**: Atingiu uma acurácia de classificação de 83.64%, superando outros kernels como Dot (40.83%), Polynomial (72.20%), Anova (64.70%), Epachnenikov (82.65%) e Multiquadric (22.27%), resolvendo eficazmente o problema de conjuntos de dados desbalanceados.

### 3.5 Síntese Pedagógica e Técnica

* **Benefícios Reportados:** Identificação automatizada e de alta precisão (83.64%) dos estilos de aprendizagem baseados em Inteligências Múltiplas utilizando dados de interação em LMS (Moodle), mitigando a baixa acurácia histórica reportada na literatura (abaixo de 76%) e dispensando o uso exclusivo de questionários estáticos.
* **Desafios e Limitações:** Tamanho de amostra inicial reduzido (66 instâncias utilizáveis), presença de datasets altamente desbalanceados exigindo técnicas de reamostragem (Random Oversampling), e exclusão da inteligência corporal-kinestésica devido à dificuldade de detecção em ambientes online.
* **Neurodivergência e Acessibilidade:** Não abordado
