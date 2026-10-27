# Dossiê RSL: Artigo ID 1 - Adapting to intelligence profile in an adaptive educational system

* **Arquivo:** `1 Adapting to intelligence profile in an adaptive.pdf`
* **Título Oficial:** Adapting to intelligence profile in an adaptive educational system
* **Autores:** Declan Kelly, Brendan Tangney
* **Ano:** 2006
* **Data do Processamento:** 2026-10-26T13:26:30.909Z

---

## 1. Passada 1: Triagem de Inclusão e Exclusão

* **Veredito da Triagem:** **Aprovado**

### Critérios de Inclusão (I01 - I05)
- **I01** (✅ Sim): Interacting with Computers 18 (2006) 385-409 / Available online 20 January 2006
- **I02** (✅ Sim): Trabalho redigido em inglês.
- **I03** (✅ Sim): Interacting with Computers, publicado pela Elsevier.
- **I04** (✅ Sim): EDUCE is implemented as a web based adaptive intelligent educational system using Java servlet and XML technology.
- **I05** (✅ Sim): Using EDUCE, an experiment was designed to explore the effect of different adaptive presentation strategies and to determine the impact on learning performance when resources were matched with preferences.

### Critérios de Exclusão (E01 - E04)
- **E01** (✅ Não): This paper describes the results of an empirical study that explores the following research questions.
- **E02** (✅ Não): Artigo publicado em periódico científico revisado por pares (Interacting with Computers).
- **E03** (✅ Não): Using EDUCE, an experiment was designed to explore the effect of different adaptive presentation strategies...
- **E04** (✅ Não): Artigo publicado formalmente em periódico científico, sem avisos de retratação.

---

## 2. Passada 2: Critérios de Qualidade (Score: 10.00 / 10.0)

| Critério | Peso | Grau (0/0.5/1.0) | Nota Obtida | Justificativa e Evidência do Artigo |
| :--- | :---: | :---: | :---: | :--- |
| **CQ 1 – Implementação efetiva da TIM** | 2,5 | 1 | 2.50 | O estudo descreve o sistema EDUCE, que operacionaliza de forma concreta a Teoria das Inteligências Múltiplas (TIM) utilizando quatro inteligências (Logical/Mathematical, Verbal/Linguistic, Visual/Spatial e Musical/Rhythmic) para estruturar o modelo de domínio e desenvolver diferentes versões de conteúdo (60 recursos no total, com 4 por unidade de aprendizagem). |
| **CQ 2 – Abrangência teórica** | 2,5 | 1 | 2.50 | A fundamentação teórica é sólida e baseada na literatura de Howard Gardner (1983, 1993, 2000). O artigo conceitua claramente as inteligências abordadas, diferencia estilos de aprendizagem de inteligências, e detalha uma taxonomia pedagógica própria para criar materiais diferenciados por TIM. |
| **CQ 3 – Qualidade metodológica da avaliação** | 2,0 | 1 | 2.00 | O rigor metodológico da avaliação empírica é explicitamente detalhado: envolveu 47 estudantes, delineamento misto entre/dentro de sujeitos com contrabalanceamento, pré-testes e pós-testes com 10 questões de múltipla escolha, além de análises estatísticas formais como ANOVA mista e testes de correlação de Pearson. |
| **CQ 4 – Aplicação em contexto educacional real (AVA)** | 1,5 | 1 | 1.50 | A aplicação ocorreu em contexto educacional real, com 47 meninos de 13 anos de uma escola mista, integrando o sistema web EDUCE (desenvolvido em Java servlets e XML) diretamente nas aulas regulares de ciências do currículo escolar. |
| **CQ 5 – Personalização ou adaptação ao aluno** | 1,5 | 1 | 1.50 | O ambiente EDUCE possui forte capacidade de adaptação e personalização ativa através de um motor preditivo (utilizando o algoritmo Naive Bayes) e de um modelo de estudante dinâmico que rastreia interações, ajustando dinamicamente a apresentação de recursos e rotas de navegação (estratégias de 'Most preferred' e 'Least preferred'). |
| **TOTAL PONDERADO** | **10,0** | - | **10.00** | **Atingiu Corte: Sim** |

---

## 3. Passada 3: Extração de Dados Aprofundada

### 3.1 Inventário Detalhado de Métricas e Instrumentos

| Métrica / Variável | Descrição | Como foi Utilizada na Prática |
| :--- | :--- | :--- |
| **Time on resource** | Tempo despendido pelo aluno utilizando um recurso educacional específico. | Monitorado via interações no sistema web para determinar engajamento e preferência (tempos muito curtos indicam apenas visualização superficial; tempos longos indicam apelo e engajamento). |
| **First selected resource** | Identificação de qual recurso o aluno escolhe visualizar primeiro em uma unidade de aprendizagem. | Registrado pelos logs de navegação do sistema para inferir preferências fortes do aluno. |
| **Only resource used / Resource breadth** | Verificação se o aluno utilizou apenas um recurso exclusivo ou uma ampla variedade de recursos. | Monitoramento da amplitude de navegação para classificar o nível de atividade do aluno (baixo, médio ou alto). |
| **Resource reuse** | Frequência com que o aluno retorna ao mesmo recurso mais de uma vez. | Logs de sistema para identificar forte preferência por determinado tipo de material. |
| **Question attempt and correctness** | Tentativas de resposta e acertos em questões interativas após a visualização do recurso. | Múltiplas escolhas respondidas nos tutoriais online, utilizadas para compor o escore de engajamento e avaliar a compreensão. |
| **Learning gain (Relativo)** | Ganho de aprendizagem calculado através da diferença entre o pré-teste e o pós-teste dividida pelo pré-teste. | Testes padronizados de 10 questões de múltipla escolha aplicados antes e depois da exploração dos tutoriais. |
| **Activity level** | Percentual de recursos utilizados e perfil de navegação do aluno. | Categorizado em baixo, médio e alto com base na média de recursos explorados por unidade de aprendizagem. |
| **Prior knowledge** | Conhecimento prévio do aluno avaliado por notas de testes escolares anteriores. | Notas obtidas em exames escolares anteriores (ex: Christmas test) correlacionadas com o desempenho no sistema. |
| **MIDAS MI Inventory Profile** | Perfil estático de inteligências múltiplas obtido através do inventário MIDAS. | Questionário psicométrico preenchido pelos alunos antes de entrarem no sistema EDUCE para determinar a inteligência de maior ranking. |

### 3.2 Tabela Q1: Relação das Métricas com as Inteligências Múltiplas (TIM)

| Métrica | Inteligências Múltiplas Mapeadas | Como se Relaciona com a TIM |
| :--- | :--- | :--- |
| **Time on resource & First selected resource** | Verbal/Linguística, Lógico-Matemática, Espacial/Visual, Musical/Rítmica | O sistema monitora o tempo e a seleção inicial em recursos diferenciados por inteligências múltiplas (materiais focados em texto, lógica, gráficos/imagens ou som/ritmo), mapeando as preferências dinâmicas do aluno para cada uma das inteligências abordadas. |

### 3.3 Tabela Q2: Como o Processo de Adaptação Usou as Métricas

| Métrica(s) de Entrada | Técnica Computacional / IA | Mecanismo de Adaptação no Ambiente |
| :--- | :--- | :--- |
| **Time on resource, First selected resource, Only resource used, Resource reuse, Question attempt** | Algoritmo de classificação baseado em Inteligência Artificial (Naive Bayes) operando online no motor preditivo. | Apresentação adaptativa de conteúdo (page variants) e suporte à navegação adaptativa (direcionamento direto e ocultação de links) para guiar o aluno ao recurso mais ou menos preferido (estratégia 'most preferred' ou 'least preferred'). |

### 3.4 Melhores Adaptações Identificadas no Contexto do Artigo

- **Estratégia de apresentação adaptativa direcionando para recursos menos preferidos (Least Preferred Presentation Strategy) em alunos de baixa atividade.**: Resultados empíricos demonstraram que alunos com baixos níveis de atividade obtiveram um ganho de aprendizagem relativo significativamente maior quando desafiados com recursos que normalmente não preferiam (média de ganho relativo de 174.07 para o grupo de baixa atividade na condição menos preferida), indicando que o desafio a preferências habituais estimula o aprendizado.

### 3.5 Síntese Pedagógica e Técnica

* **Benefícios Reportados:** Do ponto de vista pedagógico, o estudo demonstrou que fornecer uma variedade de materiais estruturados via Teoria das Inteligências Múltiplas e desafiar alunos inativos com conteúdos fora de sua zona de conforto (recursos menos preferidos) aumenta expressivamente o ganho de aprendizagem. Tecnicamente, validou-se a viabilidade de um motor preditivo baseado em Naive Bayes e perfis dinâmicos integrados em arquitetura web baseada em Java servlets e XML.
* **Desafios e Limitações:** O tamanho amostral relativamente pequeno (47 alunos, todos do sexo masculino de uma única escola), a ausência de significância estatística conclusiva nos diferentes níveis de escolha (Single, Inventory, Dynamic) e a necessidade de aprofundar a investigação sobre os fatores motivacionais e o papel exato do nível de desafio na navegação.
* **Neurodivergência e Acessibilidade:** Não abordado
