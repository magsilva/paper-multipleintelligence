# Dossiê RSL: Artigo ID 1 - Adapting to intelligence profile in an adaptive educational system

* **Arquivo:** `1 Adapting to intelligence profile in an adaptive.pdf`
* **Título Oficial:** Adapting to intelligence profile in an adaptive educational system
* **Autores:** -
* **Ano:** 2006
* **Data do Processamento:** 2026-11-02T22:04:06.399Z

---

## 1. Passada 1: Triagem de Inclusão e Exclusão

* **Veredito da Triagem:** **Aprovado**

### Critérios de Inclusão (I01 - I05)
- **I01** (✅ Sim): 'Available online 20 January 2006' e 'Interacting with Computers 18 (2006) 385–409'
- **I02** (✅ Sim): Texto integralmente em inglês, por exemplo: 'Educational research tells us that one size does not fit all' (Introdução).
- **I03** (✅ Sim): Cabeçalho: 'Interacting with Computers 18 (2006) 385–409' e 'www.elsevier.com/locate/intcom'.
- **I04** (✅ Sim) [Nível: **Bom** - O estudo utiliza o EDUCE, um sistema educacional adaptativo web funcional, com conteúdo de Ciências, fluxo de aprendizagem (Awaken, Explain, Reinforce, Transfer), atividades pedagógicas e questões interativas. Não há evidência de implantação como AVA formal consolidado (ex.: Moodle/Canvas), e a aplicação ocorreu em sessões de aula de um único colégio, o que não configura plataforma consolidada em larga escala. Por isso, classifica-se como 'Bom' e não 'Excelente'.]: 'EDUCE is an adaptive intelligent educational system...' e 'EDUCE is implemented as a web based adaptive intelligent educational system using Java servlet and XML technology.' Também: 'The study was conducted as part of normal class time and integrated into the daily school curriculum.'
- **I05** (✅ Sim) [Nível: **Bom** - O estudo coleta dados de MI por inventário estático (MIDAS) e registra dados de interação no software (tempo em recursos, primeiro recurso selecionado, reutilização, questões tentadas), que alimentam um perfil dinâmico de MI por classificador Naive Bayes. Esses dados de navegação são analisados em relação ao ganho de aprendizagem e ao perfil MI (ANOVA, correlações). Não há relato de acurácia ou validação formal do classificador preditivo, o que impede classificação como 'Excelente'.]: 'The model describes how a student uses different resources using the following criteria: ... Which resource did the student use first?' e 'The predictive engine employs an Artificial Intelligence based classification algorithm, Naïve Bayes...'. Também: 'For the 47 students in the study, the highest-ranking intelligence was Verbal/Linguistic for 15 students, Logical/Mathematical for 22, Visual/Spatial for eight and Musical/Rhythmic for two students.'

### Critérios de Exclusão (E01 - E04)
- **E01** (✅ Não): 'This paper describes a research study, using EDUCE, that explores the following research questions.' Trata-se de estudo primário com experimento próprio.
- **E02** (✅ Não): Publicação em periódico científico (Interacting with Computers, Elsevier), não sendo relatório técnico, artigo de opinião ou material de workshop. O texto não contém declaração explícita de processo de peer-review.
- **E03** (✅ Não): 'Using EDUCE, an experiment was designed to explore the effect of different adaptive presentation strategies...' e 'Forty-seven boys from one mixed ability school participated in the study'.
- **E04** (✅ Não): Publicação formal em periódico Elsevier com DOI 'doi:10.1016/j.intcom.2005.11.009'. Não há aviso de retratação ou marca 'RETRACTED' no documento.

---

## 2. Passada 2: Critérios de Qualidade (Score: 10.00 / 10.0)

| Critério | Peso | Grau (0/0.5/1.0) | Nota Obtida | Justificativa e Evidência do Artigo |
| :--- | :---: | :---: | :---: | :--- |
| **CQ 1 – Implementação efetiva da TIM** | 2,5 | 1 | 2.50 | O EDUCE operacionaliza a TIM de forma concreta no software. A seção 4 descreve quatro inteligências modeladas (Lógico/matemática, Verbal/linguística, Visual/espacial e Musical/rítmica) e a estrutura do domínio do conhecimento é organizada segundo os princípios da TIM: 'The principles of Multiple Intelligences are used to structure the domain model and develop different versions of the same content'. Cada recurso 'uses dominantly the one intelligence'. A taxonomia pedagógica (Fig. 2) orienta a criação dos materiais, e a Fig. 3 mostra um exemplo de conteúdo baseado na inteligência visual/espacial. O modelo do aluno é construído a partir da interação com o material diferenciado por inteligência, e o preditor identifica a preferência por recurso MI. A TIM aparece, portanto, como variável do modelo do aluno, como conteúdo e como dinâmica de apresentação (variantes de página por inteligência). |
| **CQ 2 – Abrangência teórica** | 2,5 | 1 | 2.50 | A seção 2 fundamenta a TIM na obra de Gardner (1983, 1993, 2000), definindo inteligência como 'the biopsychological potential to process information that can be activated in a cultural setting' e enumerando as oito inteligências. O texto diferencia inteligências de estilos de aprendizagem ('Intelligences are concerned with how much, styles with how') e justifica a escolha teórica do modelo. A seção 4 conceitua cada uma das quatro inteligências modeladas e justifica a exclusão das demais, indicando que LM, VL e VS foram escolhidas por refletirem 'abilities that are historically designated as intelligences' e MR pela potência emotiva da música. A fundamentação é explícita, embora o estudo utilize apenas quatro das oito inteligências, o que é declarado e justificado. |
| **CQ 3 – Qualidade metodológica da avaliação** | 2,0 | 1 | 2.00 | A avaliação empírica é rigorosa e explicitada. A amostra é descrita: 47 meninos de 13 anos de uma escola de capacidade mista, com distribuição por grupo (20 single, 18 inventory, 9 dynamic). O delineamento é misto entre/intra-sujeitos com contrabalanceamento, e há pré-teste e pós-teste de 10 questões de múltipla escolha. As métricas são quantitativas (ganho relativo, nível de atividade, engajamento, conhecimento prévio, perfil MIDAS) e as análises incluem ANOVA mista (Wilks Lambda, F, p e eta quadrado), correlações de Pearson e ANOVAs one-way. Há limitações não discutidas em profundidade: amostra composta apenas por meninos de uma única escola, grupos desiguais (n=9 no dinâmico), efeito de aprendizagem entre pré e pós-teste com as mesmas questões, e um resultado marginal (p=.077) interpretado com cautela. Ainda assim, os critérios de descrição de amostra, pré/pós-teste, métricas e testes estatísticos formais são atendidos. |
| **CQ 4 – Aplicação em contexto educacional real (AVA)** | 1,5 | 1 | 1.50 | A aplicação ocorre com estudantes reais em contexto escolar formal. O experimento foi realizado 'as part of normal class time and integrated into the daily school curriculum', com alunos de 12 a 14 anos da escola St. Benildus College (agradecimento a professores e alunos). O EDUCE é uma plataforma web funcional, implementada com Java servlets, XML e MySQL, com sessões de cerca de 25 minutos por tutorial em três dias. Não se trata de um AVA comercial como Moodle ou Canvas, mas o critério admite plataforma funcional de ensino, que é o caso. |
| **CQ 5 – Personalização ou adaptação ao aluno** | 1,5 | 1 | 1.50 | O ambiente adapta ativamente a experiência do aluno em vários níveis. A adaptação de apresentação ocorre por meio de variantes de página ('Page variants... There is a variant for each possible multiple intelligence'), e a adaptação de navegação por orientação direta e ocultação de links ('Link hiding restricts the navigation space'). Um motor preditivo baseado em Naïve Bayes, que atualiza o perfil dinâmico do aluno, define qual recurso é apresentado primeiro. Os três níveis de escolha (single, inventory e dynamic) e as estratégias most preferred e least preferred mostram adaptação explícita à preferência do estudante. Há também tutoria personalizada, com a sequência de recursos dependente do perfil e do comportamento do aluno. |
| **TOTAL PONDERADO** | **10,0** | - | **10.00** | **Atingiu Corte: Sim** |

---

