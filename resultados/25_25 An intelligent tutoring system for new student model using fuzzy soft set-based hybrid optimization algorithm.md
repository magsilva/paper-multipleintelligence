# Dossiê RSL: Artigo ID 25 - An intelligent tutoring system for new student model using fuzzy soft set-based hybrid optimization algorithm

* **Arquivo:** `25 An intelligent tutoring system for new student model using fuzzy soft set-based hybrid optimization algorithm.pdf`
* **Título Oficial:** An intelligent tutoring system for new student model using fuzzy soft set-based hybrid optimization algorithm
* **Autores:** N/A
* **Ano:** 2021
* **Data do Processamento:** 2026-10-22T14:10:54.842Z

---

## 1. Passada 1: Triagem de Inclusão e Exclusão

* **Veredito da Triagem:** **Aprovado**

### Critérios de Inclusão (I01 - I05)
- **I01** (✅ Sim): Accepted: 28 September 2021 / Published online: 23 October 2021
- **I02** (✅ Sim): Trabalho redigido em inglês.
- **I03** (✅ Sim): Soft Computing (2021) 25:14979–14992; https://doi.org/10.1007/s00500-021-06396-8
- **I04** (✅ Sim): The major aim of this research study is to design a 'Student Model' on the basis of the individual's 'bio-psychological potential'... in intelligent tutoring systems.
- **I05** (✅ Sim): The psychology dataset used in this work is gathered from 22 engineering colleges of South Indian states... The dataset comprises four thinking style attributes, eight multiple intelligences, and five big five personality attributes.

### Critérios de Exclusão (E01 - E04)
- **E01** (✅ Não): Trata-se de um estudo primário que propõe e valida um novo algoritmo aplicado a um conjunto de dados empíricos ('The proposed model using a fuzzy soft set-based hybrid optimization algorithm...').
- **E02** (✅ Não): Artigo de periódico científico revisado por pares ('Soft Computing', com registro de aceite e publicação oficial).
- **E03** (✅ Não): O estudo realiza validação empírica e testes práticos utilizando um conjunto de dados psicológicos de estudantes ('The psychology dataset used in this work is gathered from 22 engineering colleges...').
- **E04** (✅ Não): Artigo formalmente publicado em periódico com processo de revisão por pares ('Accepted: 28 September 2021 / Published online: 23 October 2021').

---

## 2. Passada 2: Critérios de Qualidade (Score: 4.25 / 10.0)

| Critério | Peso | Grau (0/0.5/1.0) | Nota Obtida | Justificativa e Evidência do Artigo |
| :--- | :---: | :---: | :---: | :--- |
| **CQ 1 – Implementação efetiva da TIM** | 2,5 | 0.5 | 1.25 | O estudo menciona a Teoria das Inteligências Múltiplas (TIM) de Howard Gardner juntamente com outras teorias psicológicas e inventários (como estilos de aprendizagem de Kolb e traços de personalidade Big Five), utilizando esses dados em um modelo de conjunto suave fuzzy (fuzzy soft set) para redução de parâmetros e ranqueamento de estudantes. Contudo, a TIM é tratada de forma estática como dados de entrada (questionários/inventários psicológicos) sem uma integração profunda, dinâmica ou funcional na arquitetura do software educacional. |
| **CQ 2 – Abrangência teórica** | 2,5 | 0.5 | 1.25 | O artigo cita brevemente o inventário de Múltiplas Inteligências de Howard Gardner e lista as oito inteligências identificadas por ele (Visual-Spatial, Bodily-Kinesthetic, Musical, Interpersonal, Intrapersonal, Linguistic, Logical-Mathematical, Naturalistic). No entanto, a fundamentação teórica é bastante limitada e superficial, servindo apenas para justificar os dados de entrada recolhidos, sem aprofundar a discussão conceitual da TIM. |
| **CQ 3 – Qualidade metodológica da avaliação** | 2,0 | 0.5 | 1.00 | A avaliação metodológica foca no desempenho computacional de um novo algoritmo de otimização híbrido (HFPSGWO) em conjuntos de dados (incluindo um dataset de psicologia de estudantes com 1145 instâncias e 3 datasets do UCI). Embora utilize métricas estatísticas de desempenho (precisão, tempo de computação, função de fitness), o estudo constitui essencialmente uma validação de algoritmo computacional/prova de conceito com dados secundários/históricos, sem um desenho experimental pedagógico com grupos controle/experimental. |
| **CQ 4 – Aplicação em contexto educacional real (AVA)** | 1,5 | 0 | 0.00 | O artigo utiliza um conjunto de dados secundário/histórico de psicologia coletado de estudantes de engenharia ('psychology dataset [...] gathered from 22 engineering colleges'). O modelo não foi implementado, testado ou aplicado em um ambiente educacional real ou em um Ambiente Virtual de Aprendizagem (AVA) com estudantes em situação real de aprendizagem. Inclusive, a seção de declarações afirma explicitamente: 'This article does not contain any studies with human participants or animals performed by any of the authors.' |
| **CQ 5 – Personalização ou adaptação ao aluno** | 1,5 | 0.5 | 0.75 | O modelo proposto tem o objetivo de analisar o potencial bio-psicológico do aluno para realizar o ranqueamento de estudantes e redução de atributos para sistemas tutores inteligentes (ITS). No entanto, o sistema apenas coleta dados de inventários, realiza fuzzificação, redução de parâmetros via otimização e gera um ranking, sem evidenciar a adaptação ou personalização ativa e dinâmica da experiência de aprendizagem do aluno (como trilhas ou recomendação de recursos pedagógicos em tempo de execução). |
| **TOTAL PONDERADO** | **10,0** | - | **4.25** | **Atingiu Corte: Não** |

---

