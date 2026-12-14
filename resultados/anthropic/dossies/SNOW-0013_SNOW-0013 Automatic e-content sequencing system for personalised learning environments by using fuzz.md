# Dossiê RSL: Artigo ID SNOW-0013 - Automatic e-content sequencing system for personalised learning environments by using fuzzy AHP based on multiple intelligences

* **Arquivo:** `SNOW-0013 Automatic e-content sequencing system for personalised learning environments by using fuzz.pdf`
* **Título Oficial:** Automatic e-content sequencing system for personalised learning environments by using fuzzy AHP based on multiple intelligences
* **Autores:** -
* **Ano:** 2021
* **Data do Processamento:** 2026-11-23T12:25:12.947Z

---

## 1. Passada 1: Triagem de Inclusão e Exclusão

* **Veredito da Triagem:** **Aprovado**

### Critérios de Inclusão (I01 - I05)
- **I01** (✅ Sim): Journal of Information Science 2021, Vol. 47(6) 821–837
- **I02** (✅ Sim): Texto integralmente redigido em inglês (ex.: "The use of personalised learning environments (PLEs) and adaptive learning environments (ALEs) in education has increased during the COVID-2019 pandemic.")
- **I03** (✅ Sim): Cabeçalho: "Journal of Information Science 2021, Vol. 47(6) 821–837 ... SAGE" (DOI: 10.1177/01655515211041333)
- **I04** (✅ Sim) [Nível: **Bom** - O sistema é um módulo de sequenciamento de e-conteúdos (API/plug-in) integrado a um LMS (Moodle), com visualizador de conteúdo sequenciado e cursos com atividades pedagógicas usados por estudantes em ensino a distância. Não se trata de AVA formal consolidado nem de plataforma adaptativa completa descrita como implementação integral, o que impede a classificação como 'Excelente'.]: "The developed personalised and adaptable e-content sequencing method can be used as an Application Programming Interface (API; plug-in) in open source LMS such as Moodle." e "Sequenced Content Viewer API (Figure 4), proposed e-content sequencing system can be integrated to the LMSs such as Moodle (Figure 5)."
- **I05** (✅ Sim) [Nível: **Médio** - Os dados de inteligências múltiplas foram coletados por inventário psicométrico estático autodeclarado (escala Likert de 1 a 5, adaptado de Harms). O texto descreve que interações dos estudantes com e-conteúdos são usadas para recalcular preferências, mas o artigo não apresenta análise empírica desses logs de interação correlacionada às dimensões da TIM; as análises reportadas (FAHP vs. AHP, questionário de satisfação) não tratam de dados dinâmicos de TIM. Assim, enquadra-se em 'Médio'.]: "The Multiple Intelligence Inventory was adapted from Gardner’s work on multiple intelligences theory and redeveloped by Harms [57]." e "students’ interaction counts with e-contents, which have 11 types (Table 3), were processed by the help of equation (9) and e-content type preferences of the students were recalculated in a dynamic way."

### Critérios de Exclusão (E01 - E04)
- **E01** (✅ Não): Trata-se de estudo primário com proposta de sistema, questionários aplicados a estudantes e estudo de caso ("Application and evaluation of proposed personalised e-content sequencing system on a case study"), não de revisão ou mapeamento.
- **E02** (✅ Não): Publicação identificada como "Article" em periódico científico (Journal of Information Science). Não é relatório técnico, artigo de opinião nem publicação de workshop. O texto não declara explicitamente o processo de revisão por pares, mas não há indício de natureza não revisada.
- **E03** (✅ Não): "The performance of the proposed FAHP method was compared to that of AHP ... These algorithms were investigated by statistical methods" e "In this study, the participants were a total of 82 students ... the sample was divided into two groups for AHP (n = 41) and FAHP (n = 41)".
- **E04** (✅ Não): Nenhum aviso de retratação ou marca 'RETRACTED' identificado no PDF. O texto não traz declaração explícita de revisão por pares, mas o artigo consta como publicação formal de periódico SAGE com DOI.

---

## 2. Passada 2: Critérios de Qualidade (Score: 7.75 / 10.0)

| Critério | Peso | Grau (0/0.5/1.0) | Nota Obtida | Justificativa e Evidência do Artigo |
| :--- | :---: | :---: | :---: | :--- |
| **CQ 1 – Implementação efetiva da TIM** | 2,5 | 1 | 2.50 | O estudo operacionaliza concretamente a Teoria das Inteligências Múltiplas no sistema. As oito inteligências de Gardner são definidas como critérios principais do problema de sequenciamento (Tabela 2: 'Bodily kinesthetic (C1)', 'Interpersonal (C2)', 'Intrapersonal (C3)', 'Logical/mathematical (C4)', 'Musical (C5)', 'Linguistic (C6)', 'Spatial-visual (C7)', 'Natural intelligences (C8)'). Essas dimensões são medidas por meio do Multiple Intelligence Inventory (80 itens, 10 por inteligência), convertidas em escala de 1 a 5 (Tabela 5) e usadas como pesos no módulo FAHP. Os valores dos critérios são recalculados dinamicamente a partir das interações do aluno com os conteúdos (Figura 2: 'recalculated e-content type preferences'). A modelagem aparece em variáveis, matrizes de comparação (Tabelas 9 e 14-21) e na dinâmica do ambiente, com implementação em C#.NET, SQL Server e API de visualização (Figura 4). |
| **CQ 2 – Abrangência teórica** | 2,5 | 0.5 | 1.25 | A fundamentação na TIM é apresentada de forma preliminar. Gardner é citado como base ('Gardner's theory of Multiple Intelligences as used in Kelly's study'), e as oito inteligências são listadas com descrições breves na Tabela 2 (ex.: 'Body movement control', 'Self-awareness'). Porém, não há discussão conceitual da teoria original de Gardner, das críticas a ela, nem da literatura sobre validade das inteligências. A maior parte da fundamentação recai sobre trabalhos de terceiros (Kelly [31], Harms [57], Oral [58]), e a justificativa para a modelagem é pouco aprofundada. A conceituação existe, mas é incompleta para um sustento teórico sólido. |
| **CQ 3 – Qualidade metodológica da avaliação** | 2,0 | 0.5 | 1.00 | A avaliação empírica tem rigor parcial. Há descrição básica da amostra (82 estudantes do Departamento de Ciência da Computação, 44 homens e 38 mulheres; divisão em dois grupos de 41, AHP e FAHP), confiabilidade do inventário de 0,79, questionário Likert de cinco itens e uso de média, desvio padrão e correlação de Pearson (0,647). Entretanto, não há descrição de idade ou perfil acadêmico detalhado, nem randomização explícita dos grupos, nem pré/pós-teste ou medida de desempenho de aprendizagem. Não são reportados testes estatísticos inferenciais formais (ex.: t-test, ANOVA) para comparar AHP e FAHP. As análises são predominantemente descritivas, com a autoavaliação de satisfação como principal métrica de resultado. |
| **CQ 4 – Aplicação em contexto educacional real (AVA)** | 1,5 | 1 | 1.50 | A aplicação ocorre com estudantes reais em contexto de ensino superior formal (Isparta University of Applied Sciences, Departamento de Programação de Computadores), durante o semestre da primavera de 2020-2021, no período da pandemia. O sistema é apresentado integrado a um AVA: a Figura 5 mostra o conteúdo sequenciado dentro do Moodle, no curso 'Introduction to Algorithm and Programming', e o artigo afirma que o sistema pode ser integrado a LMSs como o Moodle. O estudo menciona explicitamente que foi conduzido em educação a distância. A aplicação é prática e autêntica, com avaliação de satisfação dos alunos (Tabela 12). |
| **CQ 5 – Personalização ou adaptação ao aluno** | 1,5 | 1 | 1.50 | O ambiente adapta ativamente a experiência do aluno. O sistema gera sequências de e-conteúdos diferentes para cada estudante conforme seu perfil de inteligências e preferências (Tabela 11: sequências distintas para 10 alunos). Os critérios são atualizados dinamicamente conforme as interações do aluno com os conteúdos durante o processo educacional ('criteria values change according to the student interaction with e-contents'), e as preferências são recalculadas (Figura 2). O artigo afirma que cada aluno é exposto a conteúdos diferentes com base em suas inteligências, caracterizando um ambiente personalizado e adaptativo. A recomendação e o reordenamento de conteúdos correspondem ao mecanismo de personalização descrito no critério. |
| **TOTAL PONDERADO** | **10,0** | - | **7.75** | **Atingiu Corte: Sim** |

---

