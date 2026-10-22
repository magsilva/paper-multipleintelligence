# Dossiê RSL: Artigo ID 25 - An intelligent tutoring system for new student model using fuzzy soft set-based hybrid optimization algorithm

* **Arquivo:** `25 An intelligent tutoring system for new student model using fuzzy soft set-based hybrid optimization algorithm.pdf`
* **Título Oficial:** An intelligent tutoring system for new student model using fuzzy soft set-based hybrid optimization algorithm
* **Autores:** N/A
* **Ano:** 2021
* **Data do Processamento:** 2026-10-22T16:37:36.876Z

---

## 1. Passada 1: Triagem de Inclusão e Exclusão

* **Veredito da Triagem:** **Aprovado**

### Critérios de Inclusão (I01 - I05)
- **I01** (✅ Sim): Published online: 23 October 2021
- **I02** (✅ Sim): Trabalho redigido integralmente em inglês.
- **I03** (✅ Sim): Soft Computing (2021) 25:14979–14992
- **I04** (✅ Sim): The major aim of this research study is to design a 'Student Model' on the basis of the individual's 'bio-psychological potential' [...] in the virtual learning environment (VLE).
- **I05** (✅ Sim): The psychology dataset used in this work is gathered from 22 engineering colleges of South Indian states [...] The dataset comprises four thinking style attributes, eight multiple intelligences, and five big five personality attributes.

### Critérios de Exclusão (E01 - E04)
- **E01** (✅ Não): Trabalho apresenta proposta metodológica própria e validação experimental baseada em dataset primário de psicologia, não se tratando de revisão sistemática.
- **E02** (✅ Não): Artigo publicado em periódico científico formal (Soft Computing) sujeito a revisão por pares (Accepted: 28 September 2021 / Published online: 23 October 2021).
- **E03** (✅ Não): The implementation of the proposed work is accomplished in the python platform and outcomes are validated via student psychology dataset and 3 benchmark datasets.
- **E04** (✅ Não): Artigo formalmente publicado por editora acadêmica (Springer Nature) com datas claras de submissão, aceitação e publicação.

---

## 2. Passada 2: Critérios de Qualidade (Score: 4.50 / 10.0)

| Critério | Peso | Grau (0/0.5/1.0) | Nota Obtida | Justificativa e Evidência do Artigo |
| :--- | :---: | :---: | :---: | :--- |
| **CQ 1 – Implementação efetiva da TIM** | 2,5 | 0.5 | 1.25 | O estudo menciona 'Howard Gardner's MI inventory for multiple intelligence identification' no resumo e listagem teórica, incorporando as 8 inteligências no conjunto de dados de psicologia, mas o modelo computacional desenvolvido foca na otimização genérica por conjuntos suaves fuzzy (fuzzy soft sets) e algoritmos híbridos (HFPSGWO) para redução de atributos e ranqueamento de estudantes, sem detalhar uma operacionalização pedagógica ou dinâmica específica de conteúdo para cada dimensão da TIM no sistema. |
| **CQ 2 – Abrangência teórica** | 2,5 | 0.5 | 1.25 | A fundamentação conceitual menciona brevemente as 'eight kinds of intelligence identified by A.J. Gardner' e inclui inventários psicométricos, mas o foco principal e aprofundado da fundamentação teórica e desenvolvimento matemático recai sobre a Teoria de Conjuntos Suaves Fuzzy (Fuzzy Soft Set Theory), Otimização por Enxame de Partículas (PSO) e Otimização por Lobo Cinzento (GWO), com pouca discussão conceitual aprofundada sobre a aplicação psicológica ou pedagógica da TIM. |
| **CQ 3 – Qualidade metodológica da avaliação** | 2,0 | 1 | 2.00 | O estudo apresenta rigor metodológico robusto na avaliação do algoritmo proposto, descrevendo detalhadamente a base de dados (1145 instâncias e 17 a 40 atributos), divisão em treinamento e teste, métricas estatísticas formais (acurácia média, função de fitness, número de features selecionadas e tempo computacional), além de comparações extensas com outros algoritmos (FGWO e FPSO) validadas por tabelas e gráficos de convergência. |
| **CQ 4 – Aplicação em contexto educacional real (AVA)** | 1,5 | 0 | 0.00 | Embora utilize um 'student psychology dataset' coletado de 22 faculdades de engenharia, o trabalho consiste puramente em uma proposta de modelagem matemática e algoritmo de otimização/redução de dimensionalidade (machine learning/soft computing), sem realizar qualquer aplicação prática, intervenção com estudantes reais em sala de aula ou integração em um Ambiente Virtual de Aprendizagem (AVA) funcional. |
| **CQ 5 – Personalização ou adaptação ao aluno** | 1,5 | 0 | 0.00 | O foco do artigo é o desenvolvimento de um modelo de 'Student Ranking' baseado em redução de atributos para sistemas tutores inteligentes, operando na ranqueamento estático e seleção de características, sem implementar mecanismos dinâmicos de personalização ou adaptação ativa da experiência de aprendizagem (como recomendação de conteúdos ou ajuste de rotas pedagógicas). |
| **TOTAL PONDERADO** | **10,0** | - | **4.50** | **Atingiu Corte: Não** |

---

