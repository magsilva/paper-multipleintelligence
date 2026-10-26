# Dossiê RSL: Artigo ID 1 - Adapting to intelligence profile in an adaptive educational system

* **Arquivo:** `1 Adapting to intelligence profile in an adaptive.pdf`
* **Título Oficial:** Adapting to intelligence profile in an adaptive educational system
* **Autores:** Declan Kelly, Brendan Tangney
* **Ano:** 2006
* **Data do Processamento:** 2026-10-22T18:12:24.929Z

---

## 1. Passada 1: Triagem de Inclusão e Exclusão

* **Veredito da Triagem:** **Aprovado**

### Critérios de Inclusão (I01 - I05)
- **I01** (✅ Sim): Available online 20 January 2006; Interacting with Computers 18 (2006) 385-409
- **I02** (✅ Sim): Trabalho redigido em inglês.
- **I03** (✅ Sim): Interacting with Computers, publicado pela Elsevier B.V.
- **I04** (✅ Sim): EDUCE is one system that addresses these challenges by using Gardner's theory of multiple intelligences (MI) as the basis for dynamically modelling learning characteristics and for designing instructional material.
- **I05** (✅ Sim): Using EDUCE, an experiment was designed to explore the effect of different adaptive presentation strategies and to determine the impact on learning performance when resources were matched with preferences.

### Critérios de Exclusão (E01 - E04)
- **E01** (✅ Não): This paper describes the results of an empirical study that explores the following research questions.
- **E02** (✅ Não): Artigo publicado em periódico científico revisado por pares (Interacting with Computers).
- **E03** (✅ Não): Forty-seven boys from one mixed ability school participated in the study... an experiment was designed to explore the effect...
- **E04** (✅ Não): Artigo publicado formalmente em periódico indexado com processo de editoração e revisão.

---

## 2. Passada 2: Critérios de Qualidade (Score: 10.00 / 10.0)

| Critério | Peso | Grau (0/0.5/1.0) | Nota Obtida | Justificativa e Evidência do Artigo |
| :--- | :---: | :---: | :---: | :--- |
| **CQ 1 – Implementação efetiva da TIM** | 2,5 | 1 | 2.50 | O estudo operacionaliza explicitamente a Teoria das Inteligências Múltiplas (TIM) através do sistema EDUCE. Conforme descrito na seção 4, o domínio do sistema utiliza quatro inteligências (Lógica/Matemática, Verbal/Linguística, Visual/Espacial e Musical/Rítmica) para estruturar o conteúdo em múltiplos formatos (60 recursos no total, com 4 recursos por unidade de aprendizagem desenvolvidos com base nos princípios da TIM e validados por especialistas). |
| **CQ 2 – Abrangência teórica** | 2,5 | 1 | 2.50 | A fundamentação conceitual na literatura de Gardner e na TIM é sólida e detalhada (Seção 2 e Seção 4.2). O artigo define o conceito de inteligência segundo Gardner, discute a taxonomia pedagógica utilizada para criar materiais diferenciados por inteligência e estabelece claramente como as inteligências foram modeladas e aplicadas no ambiente de ensino. |
| **CQ 3 – Qualidade metodológica da avaliação** | 2,0 | 1 | 2.00 | O estudo apresenta alto rigor metodológico na avaliação empírica (Seção 5 e 6). Descreve claramente a amostra (47 estudantes de 12-14 anos), o desenho experimental misto entre/dentro dos sujeitos com contrabalanceamento, a aplicação de pré-testes e pós-tests com 10 questões de múltipla escolha, além de métricas quantitativas robustas analisadas por meio de ANOVA mista e coeficientes de correlação de Pearson. |
| **CQ 4 – Aplicação em contexto educacional real (AVA)** | 1,5 | 1 | 1.50 | A aplicação ocorreu em um contexto educacional real (Seção 6), envolvendo 47 alunos de uma escola mista integrada ao currículo escolar diário durante o horário normal de aula. O sistema utilizado é um ambiente virtual de aprendizagem baseado na web (desenvolvido com Java servlets, XML e banco de dados MySQL). |
| **CQ 5 – Personalização ou adaptação ao aluno** | 1,5 | 1 | 1.50 | O sistema EDUCE demonstra forte capacidade de adaptação e personalização ativa (Seções 4.1, 4.4 e 4.5). Ele conta com um mecanismo preditivo baseado no algoritmo Naive Bayes que monitora dinamicamente as interações online do aluno, atualiza o modelo do estudante e emprega estratégias de adaptação a nível de conteúdo (variantes de páginas) e de navegação (orientação direta e ocultação de links) com base nas preferências e perfis de inteligência. |
| **TOTAL PONDERADO** | **10,0** | - | **10.00** | **Atingiu Corte: Sim** |

---

## 3. Passada 3: Extração de Dados Aprofundada

### 3.1 Inventário Detalhado de Métricas e Instrumentos

| Métrica / Variável | Descrição | Como foi Utilizada na Prática |
| :--- | :--- | :--- |
| **Time on resource** | Tempo despendido pelo aluno utilizando um recurso educacional específico. | Monitoramento de interações (logs de sistema) para determinar se o aluno apenas passou pelo recurso rapidamente ou se engajou nele por um período prolongado. |
| **First selected resource** | Identificação de qual recurso o aluno escolheu visualizar primeiro em uma unidade de aprendizagem. | Registrado pelo sistema para inferir preferências fortes do aluno com base em suas escolhas iniciais. |
| **Resource reuse** | Frequência com que o aluno retorna para utilizar o mesmo recurso mais de uma vez. | Monitoramento de navegação para indicar fortes preferências por determinados tipos de conteúdo. |
| **Navigation profile and path** | Registro da trajetória de navegação e amplitude de recursos utilizados pelo aluno. | Coletado através dos cliques e caminhos percorridos para calcular o nível de atividade de aprendizagem (baixo, médio ou alto). |
| **Question attempt and correctness** | Tentativas de resposta e acertos em questões interativas de múltipla escolha. | Medido através das respostas dadas aos testes integrados e pré/pós-testes para calcular o engajamento e o ganho de aprendizagem. |
| **Prior knowledge** | Conhecimento prévio do aluno avaliado por notas em exames anteriores. | Obtido a partir de notas de testes escolares anteriores para correlacionar com o desempenho e o ganho relativo. |
| **MIDAS MI Inventory Profile** | Perfil estático das Inteligências Múltiplas do aluno. | Questionário psicométrico (MIDAS) preenchido pelos alunos antes de entrarem no sistema EDUCE para determinar a inteligência dominante. |

### 3.2 Tabela Q1: Relação das Métricas com as Inteligências Múltiplas (TIM)

| Métrica | Inteligências Múltiplas Mapeadas | Como se Relaciona com a TIM |
| :--- | :--- | :--- |
| **Time on resource, First selected resource e Resource reuse** | Linguística, Lógico-Matemática, Espacial/Visual, Musical | O sistema mapeia o comportamento do aluno com recursos baseados em diferentes inteligências (ex: narrativas para linguística, lógica/números para lógico-matemática, imagens/mapas mentais para visual/espacial e sons/ritmos para musical) para identificar preferências por modalidades cognitivas específicas de Gardner. |

### 3.3 Tabela Q2: Como o Processo de Adaptação Usou as Métricas

| Métrica(s) de Entrada | Técnica Computacional / IA | Mecanismo de Adaptação no Ambiente |
| :--- | :--- | :--- |
| **Time on resource, First selected resource, Resource reuse, Question attempted** | Algoritmo de classificação de Inteligência Artificial Naive Bayes (integrado via Weka) | Modelo dinâmico que analisa interações online sem informação prévia para prever a preferência por recursos de inteligências múltiplas e guiar adaptativamente a apresentação de conteúdos (estratégias 'Most preferred' e 'Least preferred'). |

### 3.4 Melhores Adaptações Identificadas no Contexto do Artigo

- **Estratégia de apresentação adaptativa focada em recursos menos preferidos ('Least preferred')**: Os resultados demonstraram surpreendentemente que estudantes com baixos níveis de atividade de aprendizagem obtiveram ganhos relativos de aprendizagem significativamente maiores quando guiados primeiro para recursos não preferidos, desafiando a premissa tradicional de ensinar estritamente aos pontos fortes.

### 3.5 Síntese Pedagógica e Técnica

* **Benefícios Reportados:** O sistema EDUCE permitiu modelar dinamicamente perfis de inteligência e personalizar trilhas de aprendizagem, promovendo maior engajamento e revelando que o uso de apresentações adaptativas desafiadoras melhora drasticamente o desempenho de alunos com baixa atividade inicial.
* **Desafios e Limitações:** O estudo focou em uma amostra restrita (47 meninos de 12 a 14 anos), e as diferenças entre os níveis de escolha (Single, Inventory, Dynamic) não estatisticamente significativas indicam complexidade na modelagem da escolha do usuário.
* **Neurodivergência e Acessibilidade:** Não abordado
