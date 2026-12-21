# Dossiê RSL: Artigo ID SNOW-1087 - Predicting Learning Characteristics in a Multiple Intelligence Based Tutoring System

* **Arquivo:** `SNOW-1087 Predicting Learning Characteristics in a Multiple Intelligence Based Tutoring System.pdf`
* **Título Oficial:** Predicting Learning Characteristics in a Multiple Intelligence Based Tutoring System
* **Autores:** -
* **Ano:** 2004
* **Data do Processamento:** 2026-11-23T12:33:28.060Z

---

## 1. Passada 1: Triagem de Inclusão e Exclusão

* **Veredito da Triagem:** **Aprovado**

### Critérios de Inclusão (I01 - I05)
- **I01** (✅ Sim): "J.C. Lester et al. (Eds.): ITS 2004, LNCS 3220, pp. 678–688, 2004."
- **I02** (✅ Sim): Texto integralmente redigido em inglês (ex.: "Research on learning has shown that students learn differently...").
- **I03** (✅ Sim): "J.C. Lester et al. (Eds.): ITS 2004, LNCS 3220, pp. 678–688, 2004. © Springer-Verlag Berlin Heidelberg 2004" (anais do Intelligent Tutoring Systems 2004, publicados na série Lecture Notes in Computer Science).
- **I04** (✅ Sim) [Nível: **Bom** - Ambiente de tutoria inteligente (ITS) funcional, com unidades de aprendizagem, painéis de eventos instrucionais (Awaken, Explain, Reinforce, Transfer), recursos multimídia e questões interativas, utilizado com estudantes em sessões de aproximadamente 40 minutos. Não se trata de AVA formal consolidado nem de plataforma adaptativa implantada em contexto de ensino contínuo, o que impede a classificação como 'Excelente'.]: "EDUCE is an Intelligent Tutoring System for which a set of learning resources has been developed using the principles of Multiple Intelligences." / "Each learning unit is composed of a number of panels that correspond to key instructional events." / "Each student interacted with EDUCE for approximately 40 minutes giving a total of 3381 observations over the entire group."
- **I05** (✅ Sim) [Nível: **Bom** - O estudo coleta e analisa dados dinâmicos de interação no ambiente (tempo em recurso, primeira escolha, visualizações repetidas, tentativas e acertos em questões) e os correlaciona empiricamente aos recursos desenvolvidos segundo as dimensões da TIM (VL, LM, VS, MR), com um motor preditivo (Naive Bayes) adaptativo. Não há validação estatística formal (testes de significância, validação cruzada ou intervalos de confiança), o que impede a classificação como 'Excelente'.]: "The input representation model consists of input features that describe how different resources were used and inferred from fine-grained information collected during student computer interactions." / "Resource {VL, LM, VS, MR}: The name of the resource: Verbal/Linguistic, Logical/Mathematical, Visual/Spatial and Musical/Rhythmic." / "In 75 % of cases the prediction was correct and the student had used the resource."

### Critérios de Exclusão (E01 - E04)
- **E01** (✅ Não): Trata-se de estudo primário: "This paper describes the predictive engine within EDUCE." e "Data involving 25 female students from a previous experimental research study [15] was used to evaluate the accuracy of the predictive engine." Não é revisão, mapeamento ou levantamento bibliográfico.
- **E02** (✅ Não): Não é relatório técnico, artigo de opinião nem workshop: o cabeçalho indica publicação em volume de conferência ("ITS 2004, LNCS 3220") e o texto apresenta arquitetura, método e avaliação empírica. O texto não contém declaração explícita de revisão por pares.
- **E03** (✅ Não): "Data involving 25 female students from a previous experimental research study [15] was used to evaluate the accuracy of the predictive engine. Each student interacted with EDUCE for approximately 40 minutes giving a total of 3381 observations over the entire group."
- **E04** (✅ Não): Não há aviso de retratação, marca 'RETRACTED' ou nota de despublicação no documento. Publicação em volume formal da série LNCS ("Springer-Verlag Berlin Heidelberg 2004"). O texto não contém declaração explícita sobre processo de revisão por pares.

---

## 2. Passada 2: Critérios de Qualidade (Score: 5.75 / 10.0)

| Critério | Peso | Grau (0/0.5/1.0) | Nota Obtida | Justificativa e Evidência do Artigo |
| :--- | :---: | :---: | :---: | :--- |
| **CQ 1 – Implementação efetiva da TIM** | 2,5 | 0.5 | 1.25 | O artigo afirma que o EDUCE utiliza a teoria das Inteligências Múltiplas (TIM) de Gardner para estruturar o modelo do estudante e o conteúdo: 'EDUCE uses four of these intelligences in modelling the student: Logical/Mathematical intelligence (LM), Verbal/Linguistic (VL), Visual/Spatial (VS) and Musical/Rhythmic (MR)' e 'Each resource uses pre-dominantly the one intelligence and is used to explain or introduce a concept in a different way'. Há operacionalização concreta no sistema, com recursos diferenciados por inteligência e a tela de escolha no estágio Awaken (Fig. 1). Contudo, a TIM é tratada principalmente como classificação de quatro categorias de recursos, e o artigo não detalha como as inteligências foram materializadas no design dos recursos além de afirmar que foram desenvolvidos com especialistas e validados por praticantes de MI. A implementação é real, mas a modelagem da TIM é restrita a quatro dimensões, o que caracteriza atendimento parcial de profundidade. |
| **CQ 2 – Abrangência teórica** | 2,5 | 0.5 | 1.25 | A fundamentação em Gardner é citada de forma breve: o conceito de MI é referenciado como base do modelo pedagógico ('based on Gardner's Multiple Intelligence (MI) concept [12]') e o artigo menciona que Gardner identifica oito inteligências, das quais quatro são usadas ('Gardner identifies eight intelligences involved in solving problems... EDUCE uses four of these intelligences'). Não há discussão teórica aprofundada sobre a TIM, sobre críticas à teoria, nem sobre evidências empíricas da relação entre inteligências e aprendizagem. A fundamentação conceitual sobre aprendizagem por estilos é ampla (referências 1 a 4), mas centrada em estilos cognitivos, não em Gardner, o que caracteriza fundamentação preliminar. |
| **CQ 3 – Qualidade metodológica da avaliação** | 2,0 | 0.5 | 1.00 | A avaliação empírica utiliza dados de 25 estudantes do sexo feminino de um estudo experimental anterior (ref. 15), com cerca de 40 minutos de interação e 3381 observações. Foram apresentadas métricas quantitativas (acurácia de 75%, 78% de uso primeiro, média de 1,04 mudanças de preferência, uso de 40% dos recursos) e análises por estudante. Entretanto, não há grupo controle, pré/pós-teste, nem testes estatísticos formais (intervalos de confiança, significância, validação cruzada), e a amostra é homogênea (apenas mulheres). O próprio artigo afirma que a avaliação compara previsões com comportamento, sem avaliar aprendizagem. Assim, o rigor é parcial. |
| **CQ 4 – Aplicação em contexto educacional real (AVA)** | 1,5 | 0.5 | 0.75 | O sistema EDUCE é uma ferramenta de tutoria inteligente web (Fig. 1 mostra interface em Internet Explorer) e os dados vêm de uma interação de cerca de 40 minutos com estudantes reais (ref. 15). Contudo, o artigo não descreve um contexto educacional formal (escola, universidade, curso regular), não utiliza AVA conhecido (Moodle, Canvas etc.) e a aplicação foi um estudo experimental pontual sobre o conteúdo de ciências ('static electricity'). Não há menção a uso prolongado em disciplina real, o que caracteriza atendimento parcial. |
| **CQ 5 – Personalização ou adaptação ao aluno** | 1,5 | 1 | 1.50 | O núcleo do artigo é um motor preditivo online que adapta a apresentação do conteúdo ao perfil do aluno: 'It can dynamically identify user learning characteristics and adaptively provide a customised learning material tailored to the learner'. O modelo usa Naive Bayes, construído individualmente, sem conhecimento prévio, e prevê no início de cada unidade qual recurso o aluno preferirá ('At the start of each learning unit predictions are made as to what the learners preferred resource is'). Os atributos (NormalTime, LongTime, FirstChoice, OnlyOne, Repeat, QuestAtt, QuestRight) são atualizados continuamente. O artigo avalia a acurácia dessas previsões de forma online, simulando o comportamento real do classificador com perfis incompletos, o que comprova a adaptação ao perfil do aluno, embora a adaptação efetiva da interface ao aluno não tenha sido avaliada em termos de resultado de aprendizagem. |
| **TOTAL PONDERADO** | **10,0** | - | **5.75** | **Atingiu Corte: Sim** |

---

