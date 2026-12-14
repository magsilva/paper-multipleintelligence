# Dossiê RSL: Artigo ID 40 - Developing Adaptive and Intelligent Tutoring Systems (AITS): A General Framework and Its Implementations

* **Arquivo:** `40 Developing Adaptive and Intelligent Tutoring Systems (AITS) A General Framework and Its Implementations.pdf`
* **Título Oficial:** Developing Adaptive and Intelligent Tutoring Systems (AITS): A General Framework and Its Implementations
* **Autores:** -
* **Ano:** 2014
* **Data do Processamento:** 2026-11-16T22:27:45.799Z

---

## 1. Passada 1: Triagem de Inclusão e Exclusão

* **Veredito da Triagem:** **Aprovado**

### Critérios de Inclusão (I01 - I05)
- **I01** (✅ Sim): International Journal of Information and Communication Technology Education, 10(4), 70-85, October-December 2014. Copyright © 2014, IGI Global.
- **I02** (✅ Sim): Texto integralmente redigido em inglês, por exemplo: 'Several adaptive and intelligent tutoring systems (AITS) have been developed with different variables.'
- **I03** (✅ Sim): Cabeçalho: 'International Journal of Information and Communication Technology Education, 10(4), 70-85, October-December 2014' (periódico científico, DOI: 10.4018/ijicte.2014100106).
- **I04** (✅ Sim) [Nível: **Excelente** - Sistema adaptativo tutorial web (P-AITS) com MI-Test, pré-teste, trilhas de aprendizagem personalizadas, atividades, avaliações e pós-teste, implementado e testado com 80 estudantes universitários em contexto real de ensino de algoritmos, acessível pela intranet da universidade. Não se trata de AVA formal consolidado (ex.: Moodle), mas de plataforma adaptativa completa aplicada em contexto real.]: 'Adaptive and intelligent tutoring system for teaching algorithms' (Figura 4). 'Learners can use the system from any computer connected to the intranet of the university.'
- **I05** (✅ Sim) [Nível: **Médio** - Os dados de inteligências múltiplas são coletados exclusivamente por questionário Likert de 5 pontos, auto-declarado e aplicado previamente (MI-Test), sem logs dinâmicos de interação correlacionados às dimensões da TIM. As análises (médias, desvios-padrão e t-tests por gênero e domínio) referem-se apenas a esses dados do questionário.]: 'Part B of the questionnaire determines the Intelligence profile of the respondents. All items are assessed using the 5-point likert-scale...' e 'Table 2 shows the analysis of learner's multiple intelligences by gender.'

### Critérios de Exclusão (E01 - E04)
- **E01** (✅ Não): Trata-se de estudo primário: 'This study proposes a generic model for guiding learners in Adaptive and Intelligent Tutoring System (P-AITS)', com experimento próprio (O-AITS vs. P-AITS).
- **E02** (✅ Não): Publicação é artigo de periódico científico com estrutura de pesquisa (metodologia, resultados, discussão, referências), não relatório técnico, artigo de opinião ou publicação de workshop. Não há menção explícita a processo de revisão por pares no texto.
- **E03** (✅ Não): Estudo com validação empírica: 'An experimental study was focused on the bachelor degree program...' com 'Among 80 university learners, 40 learners were served as the control group...'.
- **E04** (✅ Não): Nenhum aviso de retratação ou marca 'RETRACTED' identificado no PDF. O texto não descreve explicitamente o processo de revisão por pares, embora seja publicação formal de periódico com DOI (10.4018/ijicte.2014100106) e direitos da IGI Global.

---

## 2. Passada 2: Critérios de Qualidade (Score: 6.50 / 10.0)

| Critério | Peso | Grau (0/0.5/1.0) | Nota Obtida | Justificativa e Evidência do Artigo |
| :--- | :---: | :---: | :---: | :--- |
| **CQ 1 – Implementação efetiva da TIM** | 2,5 | 0.5 | 1.25 | O artigo afirma que a TIM inspira o modelo do aprendiz: 'The multiple intelligences inspire the learner model in AITS' (seção Learner Model), e que as atividades 'have been developed using the principles of Multiple Intelligences. Each activity uses dominantly the one intelligence' (seção Domain Model). A Figura 6 exemplifica uma atividade rotulada como 'multiple intelligences (visual-spatial)'. Há também um 'MI-Test' (Figura 5, Passo 1 do procedimento). No entanto, a operacionalização não é plenamente demonstrada: o MI-Test aparece como questionário de 10 itens sem mapeamento explícito para as oito inteligências, e o mecanismo de adaptação descrito (Definições 1 a 5, LSR, GC, PC) depende apenas do nível de habilidade (α) e do desempenho nos conceitos. As inteligências não aparecem nas regras de sequenciamento ou de recomendação, o que caracteriza implementação preliminar e pouco integrada. |
| **CQ 2 – Abrangência teórica** | 2,5 | 0.5 | 1.25 | A seção 'Multiple Intelligences' apresenta as oito inteligências (linguística, lógico-matemática, espacial-visual, musical, corporal-cinestésica, interpessoal, intrapessoal e existencial) com descrições breves de cada uma e ocupações associadas. A fundamentação, porém, apoia-se em fontes secundárias e genéricas (Reynolds, 2009; Slavin, 2009; Xu, 2006; Farnan, 2009; Altan, 2012), sem referência direta e aprofundada à obra de Gardner. Além disso, há inconsistências terminológicas: a lista do texto inclui a inteligência 'existencial', mas as Tabelas 2 e 3 apresentam 'naturalistic' e não 'existential', e a justificativa de modelagem não conecta conceitualmente cada inteligência às variáveis do sistema. A fundamentação existe, mas é superficial e incompleta. |
| **CQ 3 – Qualidade metodológica da avaliação** | 2,0 | 0.5 | 1.00 | O estudo tem desenho experimental com grupo controle (40 alunos em O-AITS) e grupo experimental (40 alunos em P-AITS), pré-teste e pós-teste de 25 questões de múltipla escolha, com confiabilidade reportada (alfa de Cronbach de 0,76 no pré-teste e 0,89 no pós-teste). Há testes t independentes com nível de significância de 0,05, e a Tabela 1 mostra equivalência inicial (p = 0,579). Entretanto, a descrição da amostra é limitada (sem idade, distribuição por sexo e curso, critério de alocação ou randomização). Os resultados apresentam sinais de falhas de relato: os valores da Tabela 5 (Questionnaire feedback) reproduzem exatamente números das Tabelas 1 e 3 (ex.: 2,55; 0,70; 4,16; 7,20), o que compromete a verificabilidade. O questionário de MI não recebe validação própria, e o efeito da variável de múltiplas inteligências não é testado estatisticamente em relação ao desempenho. O rigor existe, mas é parcial. |
| **CQ 4 – Aplicação em contexto educacional real (AVA)** | 1,5 | 1 | 1.50 | A aplicação é realizada com estudantes reais de graduação em um curso formal de 'algoritmos', oferecido em universidades públicas argelinas: 'An experimental study was focused on the bachelor degree program that is offered in all Algerian public universities, where the studied subject was algorithmic'. O sistema é uma plataforma web funcional, acessível pela intranet universitária, com páginas HTML, autenticação, pré-teste, atividades interativas e pós-teste (Figuras 1, 4, 5, 6 e 7). Embora não seja um AVA comercial como Moodle ou Canvas, trata-se de plataforma funcional de ensino com uso autêntico em contexto formal, atendendo ao critério. |
| **CQ 5 – Personalização ou adaptação ao aluno** | 1,5 | 1 | 1.50 | O artigo descreve mecanismos explícitos de personalização: o pré-teste define o nível inicial de habilidade do aluno e gera uma lista de conceitos recomendados e uma trilha de aprendizagem ('This list of recommended concept, called learning path'); há sequenciamento adaptativo ('System built learning paths', 'Adaptive sequencing' na Figura 3) e suporte à resolução de problemas com análise inteligente de soluções. Quando o aluno erra, o sistema define a atividade de remediação correspondente ('the system will set the corresponding course as recommended activity'). A dificuldade e a apresentação das atividades são modificadas a partir do feedback do aluno ('the system will modify the difficulty level and the presentation of the corresponding activity'), e o modelo do aluno é atualizado a cada atividade com base em indicadores de progressão (Definições 1 a 5). Há ainda um modo P-AITS com caminho de remediação personalizado, comparado a um modo O-AITS sem essa adaptação. O critério é plenamente atendido. |
| **TOTAL PONDERADO** | **10,0** | - | **6.50** | **Atingiu Corte: Sim** |

---

