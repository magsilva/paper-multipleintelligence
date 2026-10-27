# Dossiê RSL: Artigo ID 25 - An intelligent tutoring system for new student model using fuzzy soft set-based hybrid optimization algorithm

* **Arquivo:** `25 An intelligent tutoring system for new student model using fuzzy soft set-based hybrid optimization algorithm.pdf`
* **Título Oficial:** An intelligent tutoring system for new student model using fuzzy soft set-based hybrid optimization algorithm
* **Autores:** N/A
* **Ano:** 2021
* **Data do Processamento:** 2026-10-26T13:40:05.378Z

---

## 1. Passada 1: Triagem de Inclusão e Exclusão

* **Veredito da Triagem:** **Aprovado**

### Critérios de Inclusão (I01 - I05)
- **I01** (✅ Sim): Published online: 23 October 2021
- **I02** (✅ Sim): Trabalho redigido em inglês.
- **I03** (✅ Sim): Soft Computing (2021) 25:14979–14992
- **I04** (✅ Sim): The major aim of this research study is to design a ‘Student Model’ on the basis of the individual’s ‘bio-psychological potential’... in the virtual learning environment (VLE).
- **I05** (✅ Sim): In this work, the student’s cognitive and personality traits are identified through psychometric inventories such as Benziger thinking style assessment (BTSA)... Kolb’s learning style inventory (LSI)... Howard Gardner’s MI inventory for multiple intelligence identification...

### Critérios de Exclusão (E01 - E04)
- **E01** (✅ Não): Trata-se de um estudo primário propondo um novo algoritmo (HFPSGWO) e aplicando-o a um conjunto de dados de psicologia de estudantes.
- **E02** (✅ Não): Artigo publicado em periódico científico revisado por pares (Soft Computing).
- **E03** (✅ Não): O estudo apresenta validação empírica e testes com conjuntos de dados (Student psychology dataset e benchmarks da UCI).
- **E04** (✅ Não): Artigo formalmente publicado, aceito em 28 September 2021 / Published online: 23 October 2021, sem avisos de retratação.

---

## 2. Passada 2: Critérios de Qualidade (Score: 4.00 / 10.0)

| Critério | Peso | Grau (0/0.5/1.0) | Nota Obtida | Justificativa e Evidência do Artigo |
| :--- | :---: | :---: | :---: | :--- |
| **CQ 1 – Implementação efetiva da TIM** | 2,5 | 0 | 0.00 | O estudo menciona superficialmente a Teoria das Inteligências Múltiplas (TIM) de Howard Gardner no resumo e na seção de descrição do conjunto de dados ('Howard Gardner's MI inventory for multiple intelligence identification'), mas a operacionalização concreta ou modelagem matemática no software/sistema se restringe a outras variáveis (como estilo de aprendizagem de Kolb, traços de personalidade Big Five e inventário Benziger), sem implementação efetiva da TIM nas regras, variáveis ou dinâmica do ambiente proposto. |
| **CQ 2 – Abrangência teórica** | 2,5 | 0.5 | 1.25 | Embora o artigo cite Howard Gardner e liste as oito inteligências múltiplas na Seção 3.2 ('Following are the eight kinds of intelligence identified by A.J. Gardner'), a fundamentação conceitual é puramente citacional. O artigo não aprofunda a literatura da TIM nem conceitua como essas inteligências específicas foram modeladas ou utilizadas no algoritmo de otimização e redução de atributos, focando exclusivamente nas teorias de conjuntos difusos (fuzzy soft sets) e algoritmos metaheurísticos. |
| **CQ 3 – Qualidade metodológica da avaliação** | 2,0 | 1 | 2.00 | O artigo apresenta rigor metodológico robusto na avaliação empírica, detalhando a coleta de dados de 22 engenharias (amostra de 1145 instâncias e 17 atributos), pré-processamento, formulação matemática detalhada do modelo híbrido de otimização (HFPSGWO), métricas estatísticas formais (acurácia média, fitness médio, melhor/pior fitness, tempo computacional) e comparação extensiva com outros algoritmos (FGWO e FPSO) através de tabelas e testes estatísticos. |
| **CQ 4 – Aplicação em contexto educacional real (AVA)** | 1,5 | 0.5 | 0.75 | O estudo utiliza um conjunto de dados real coletado de estudantes de 22 faculdades de engenharia ('gathered from 22 engineering colleges of South Indian states') para a modelagem do estudante. No entanto, a aplicação não ocorre em um Ambiente Virtual de Aprendizagem (AVA) funcional ou plataforma real de ensino em execução, mas sim como um modelo computacional offline de mineração de dados e otimização executado em ambiente Python. |
| **CQ 5 – Personalização ou adaptação ao aluno** | 1,5 | 0 | 0.00 | O foco do artigo é estritamente a redução de atributos e o ranqueamento de estudantes ('student ranking model for ITS using psychology datasets attributes reduction') utilizando algoritmos de otimização. O sistema não demonstra capacidades de adaptação ou personalização ativa da experiência de aprendizagem do aluno (como recomendação dinâmica de conteúdos, alteração de rotas ou tutoria personalizada). |
| **TOTAL PONDERADO** | **10,0** | - | **4.00** | **Atingiu Corte: Não** |

---

