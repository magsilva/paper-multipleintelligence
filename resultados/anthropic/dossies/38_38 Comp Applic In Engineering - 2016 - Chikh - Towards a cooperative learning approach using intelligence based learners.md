# Dossiê RSL: Artigo ID 38 - Towards a Cooperative Learning Approach Using Intelligence Based Learners Grouping

* **Arquivo:** `38 Comp Applic In Engineering - 2016 - Chikh - Towards a cooperative learning approach using intelligence based learners.pdf`
* **Título Oficial:** Towards a Cooperative Learning Approach Using Intelligence Based Learners Grouping
* **Autores:** -
* **Ano:** 2016
* **Data do Processamento:** 2026-11-06T21:40:08.970Z

---

## 1. Passada 1: Triagem de Inclusão e Exclusão

* **Veredito da Triagem:** **Aprovado**

### Critérios de Inclusão (I01 - I05)
- **I01** (✅ Sim): Comput Appl Eng Educ 24:639–650, 2016; Received 7 July 2015; accepted 21 March 2016
- **I02** (✅ Sim): Texto integral redigido em inglês (ex.: 'Grouping learners in cooperative learning can help interaction and discussion among learners.')
- **I03** (✅ Sim): Cabeçalho: 'Comput Appl Eng Educ 24:639–650, 2016' (Wiley Periodicals, Inc.)
- **I04** (✅ Sim) [Nível: **Médio** - Há um framework web (IF4CL) com interface de Learner's Space, cadastro, questionário MIDAS e comunicação; porém o próprio artigo declara que apenas a 'first prototype' foi desenvolvida e que os processos de aprendizagem (learning) e pós-aprendizagem ainda são trabalhos futuros, sem fluxo de aprendizagem contínuo implementado em contexto real.]: 'A first prototype of the IF4CL framework has been developed.' e 'Future work will handle first the two remaining processes: learning and post-learning.'
- **I05** (✅ Sim) [Nível: **Médio** - Os dados de TIM são coletados por questionário psicométrico estático (MIDAS, 119 questões de múltipla escolha, autoaplicado), usado para classificar e agrupar aprendizes; não há logs ou dados dinâmicos de interação no software. As tabelas de dados são apresentadas como amostras ilustrativas, sem validação estatística reportada.]: 'the learners (engineering students from a computer science department) were asked to complete the MIDAS questionnaire proposed by Shearer [33] and recommended by Gardner [4]... It contains 119 multiple choice questions classified by type of intelligence.'

### Critérios de Exclusão (E01 - E04)
- **E01** (✅ Não): Trata-se de estudo primário que propõe uma abordagem, um modelo conceitual e um protótipo: 'We propose in this paper a novel cooperative learning approach using multiple-intelligence based learners grouping.'
- **E02** (✅ Não): Publicação em periódico científico com processo de submissão e aceite formal ('Received 7 July 2015; accepted 21 March 2016'), não se tratando de relatório técnico, artigo de opinião ou trabalho de workshop.
- **E03** (✅ Não): Há coleta de dados e validação prática: 'the learners ... were asked to complete the MIDAS questionnaire' e 'A first prototype of the IF4CL framework has been developed... to demonstrate its feasibility.'
- **E04** (✅ Não): Não há aviso de retratação ou marca 'RETRACTED'. Publicação com revisão por pares e aceite formal: 'accepted 21 March 2016'.

---

## 2. Passada 2: Critérios de Qualidade (Score: 5.50 / 10.0)

| Critério | Peso | Grau (0/0.5/1.0) | Nota Obtida | Justificativa e Evidência do Artigo |
| :--- | :---: | :---: | :---: | :--- |
| **CQ 1 – Implementação efetiva da TIM** | 2,5 | 0.5 | 1.25 | O artigo operacionaliza a Teoria das Inteligências Múltiplas (TIM) como modelo de aprendiz em um diagrama de classes (Figura 1), no qual cada atividade de aprendizagem exige um estilo de inteligência, e a inteligência do aprendiz é avaliada por cada um dos tipos via questionário MIDAS (119 questões), normalizado em escala de 1 a 5 (Tabelas 2 e 3). Também há a Tabela 1, com verbos de ação associados a cada combinação de inteligência e objetivo de Bloom. Contudo, a operacionalização limita-se à fase de pré-aprendizagem e ao protótipo de interface (IF4CL), e o próprio texto afirma que os processos de aprendizagem e pós-aprendizagem ainda não foram implementados ('Future work will handle first the two remaining processes'). As inteligências não são transformadas em conteúdo ou dinâmica de ambiente durante a aprendizagem, o que caracteriza implementação preliminar. |
| **CQ 2 – Abrangência teórica** | 2,5 | 1 | 2.50 | O artigo fundamenta a TIM explicitamente em Gardner (citações [4–7]), descrevendo a teoria como pluralista e apresentando as oito inteligências (linguística, lógico-matemática, musical, espacial/visual, cinestésica/corporal, interpessoal, intrapessoal e naturalista/ecológica), com definição de cada uma na seção 'Differentiated Pedagogy and Multiple-Intelligence Theory'. Também relaciona a TIM a Bloom e a trabalhos de operacionalização (DISCOVER, Nicholson-Nelson, Paquette), e modela as inteligências no diagrama conceitual da Figura 1. |
| **CQ 3 – Qualidade metodológica da avaliação** | 2,0 | 0.5 | 1.00 | A avaliação empírica é restrita: menciona que os participantes eram estudantes de engenharia de um departamento de ciência da computação que responderam ao questionário MIDAS, mas não descreve tamanho amostral real, grupo controle, pré/pós-teste, nem apresenta testes estatísticos. As tabelas (2, 3, 5, 6, 7) são exemplos ilustrativos com 10 aprendizes, não resultados experimentais. O próprio artigo afirma que a avaliação dos resultados do agrupamento será feita em trabalhos futuros ('it will assess the results of the grouping methods'). Há apenas descrição metodológica do algoritmo (PL e AG) e um protótipo sem validação. |
| **CQ 4 – Aplicação em contexto educacional real (AVA)** | 1,5 | 0 | 0.00 | Não há aplicação prática com estudantes reais em ambiente educacional formal utilizando AVA. O artigo apresenta um protótipo em desenvolvimento (interfaces 'Learner's Space', Figura 6, executadas em localhost) e afirma que 'a first prototype ... has been developed' e que a interface está sendo aprimorada. Os dados das tabelas são ilustrativos. Não há relato de uso em curso, turma ou plataforma funcional de ensino. |
| **CQ 5 – Personalização ou adaptação ao aluno** | 1,5 | 0.5 | 0.75 | O artigo propõe mecanismos de agrupamento balanceado de aprendizes por inteligência (modelo de programação linear com restrições, seguido de algoritmo genético para balancear a inteligência entre grupos) e atribuição de papéis (coordenador e relator) com base em inteligências interpessoal e linguística. Essa é uma forma de adaptação ao perfil, porém restrita à formação de grupos na fase pré-aprendizagem. Não há recomendação de conteúdos, ajuste dinâmico de dificuldade, alteração de rotas ou tutoria personalizada durante a aprendizagem, que é descrita apenas como trabalho futuro. |
| **TOTAL PONDERADO** | **10,0** | - | **5.50** | **Atingiu Corte: Sim** |

---

