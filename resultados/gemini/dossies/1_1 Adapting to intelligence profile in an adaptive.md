# Dossiê RSL: Artigo ID 1 - Adapting to intelligence profile in an adaptive educational system

* **Arquivo:** `1 Adapting to intelligence profile in an adaptive.pdf`
* **Título Oficial:** Adapting to intelligence profile in an adaptive educational system
* **Autores:** Declan Kelly, Brendan Tangney
* **Ano:** 2006
* **Data do Processamento:** 2026-11-02T22:27:07.822Z

---

## 1. Passada 1: Triagem de Inclusão e Exclusão

* **Veredito da Triagem:** **Aprovado**

### Critérios de Inclusão (I01 - I05)
- **I01** (✅ Sim): Interacting with Computers 18 (2006) 385–409 / Available online 20 January 2006
- **I02** (✅ Sim): Trabalho redigido em inglês.
- **I03** (✅ Sim): Interacting with Computers, Elsevier
- **I04** (✅ Sim) [Nível: **Excelente** - O estudo utiliza o sistema EDUCE, um ambiente educacional adaptativo baseado na web implementado em contexto real de ensino com estudantes.]: EDUCE is implemented as a web based adaptive intelligent educational system using Java servlet and XML technology.
- **I05** (✅ Sim) [Nível: **Bom** - O estudo analisa dados práticos de desempenho e interação (ganho de aprendizagem por pré e pós-teste, atividade de navegação e engajamento) correlacionando-os empiricamente às dimensões da Teoria das Inteligências Múltiplas.]: To calculate the learning gain each student before and after a tutorial sits a pre-test and post test... Learning activity is determined by the navigation profile.

### Critérios de Exclusão (E01 - E04)
- **E01** (✅ Não): This paper describes the results of an empirical study that explores the following research questions.
- **E02** (✅ Não): Artigo publicado em periódico científico revisado por pares (Interacting with Computers).
- **E03** (✅ Não): Using EDUCE, an experiment was designed to explore the effect of different adaptive presentation strategies...
- **E04** (✅ Não): Artigo publicado formalmente em periódico científico, sem avisos de retratação.

---

## 2. Passada 2: Critérios de Qualidade (Score: 10.00 / 10.0)

| Critério | Peso | Grau (0/0.5/1.0) | Nota Obtida | Justificativa e Evidência do Artigo |
| :--- | :---: | :---: | :---: | :--- |
| **CQ 1 – Implementação efetiva da TIM** | 2,5 | 1 | 2.50 | O estudo operacionaliza explicitamente a Teoria das Inteligências Múltiplas (TIM) por meio do sistema EDUCE, que utiliza os princípios da TIM para estruturar o modelo de domínio e desenvolver diferentes versões do conteúdo educacional. Cada unidade de aprendizagem oferece múltiplos recursos desenvolvidos com base em quatro inteligências (Lógico-Matemática, Verbal/Linguística, Visual/Espacial e Musical/Rítmica), permitindo modelar e adaptar a experiência de acordo com o perfil do aluno. |
| **CQ 2 – Abrangência teórica** | 2,5 | 1 | 2.50 | A fundamentação teórica é robusta e baseada na literatura de Howard Gardner (1983, 1993, 2000). O artigo conceitua detalhadamente a Teoria das Inteligências Múltiplas, distingue inteligências de estilos de aprendizagem, define as características das inteligências abordadas e detalha como foram modeladas e aplicadas na criação de materiais educacionais diferenciados. |
| **CQ 3 – Qualidade metodológica da avaliação** | 2,0 | 1 | 2.00 | O rigor metodológico da avaliação empírica é plenamente atendido. O estudo descreve claramente a amostra (47 estudantes de 12 a 14 anos), o design experimental misto entre/dentro de sujeitos com contrabalanceamento, a utilização de pré e pós-testes para medir o ganho de aprendizagem, além de métricas quantitativas robustas analisadas por meio de ANOVA mista e coeficientes de correlação de Pearson. |
| **CQ 4 – Aplicação em contexto educacional real (AVA)** | 1,5 | 1 | 1.50 | A aplicação ocorreu em um contexto educacional real, integrado ao currículo diário de uma escola mista ('conducted as part of normal class time and integrated into the daily school curriculum'). O sistema EDUCE foi utilizado como um ambiente educacional baseado na web implementado com Java servlet e XML, funcionando de forma autêntica com estudantes reais. |
| **CQ 5 – Personalização ou adaptação ao aluno** | 1,5 | 1 | 1.50 | O sistema EDUCE demonstra forte capacidade de adaptação e personalização ao perfil do aluno. Ele emprega um mecanismo preditivo baseado no algoritmo Naive Bayes para determinar dinamicamente as preferências do aluno por recursos de inteligências múltiplas com base em interações online, utilizando tecnologias de adaptação como apresentação adaptativa (variantes de páginas) e suporte à navegação adaptativa (orientação direta e ocultação de links). |
| **TOTAL PONDERADO** | **10,0** | - | **10.00** | **Atingiu Corte: Sim** |

---

## 3. Passada 3: Extração de Dados Aprofundada

### 3.1 Inventário Detalhado de Métricas e Instrumentos

| Métrica / Variável | Descrição | Como foi Utilizada na Prática |
| :--- | :--- | :--- |
| **Time on resource** | Tempo despendido pelo aluno utilizando um recurso educacional específico. | Monitoramento de cliques e interações via logs do sistema para identificar engajamento e preferência (tempos muito curtos indicam desinteresse/desprezo, tempos longos indicam apelo). |
| **First selected resource** | Identificação de qual recurso o aluno escolhe visualizar primeiro em uma unidade de aprendizagem. | Monitoramento de navegação para inferir preferência dominante do aluno. |
| **Only resource used / Resource breadth** | Métrica que avalia se o aluno utilizou apenas um recurso ou múltiplos recursos para o mesmo conceito. | Logs de navegação e histórico para calcular o nível de atividade (% de recursos usados). |
| **Resource reuse** | Verificação se o aluno retornou para utilizar o mesmo recurso mais de uma vez. | Rastreamento do histórico de navegação para indicar forte preferência. |
| **Question attempt and correctness (Engagement)** | Tentativas de resposta e acertos em questões de múltipla escolha inseridas nos tutoriais. | Testes interativos e questionários integrados ao tutorial para pontuar o engajamento e a compreensão. |
| **Learning gain (Relative gain)** | Evolução do desempenho medida através de testes pré e pós-aplicação. | Aplicação de um teste de 10 questões de múltipla escolha antes e depois do uso dos tutoriais (fórmula de ganho relativo baseada nas notas). |
| **Prior knowledge** | Conhecimento prévio do aluno sobre a matéria. | Notas obtidas em exames escolares anteriores (ex: teste de Natal na metade do ano letivo). |
| **MIDAS MI Inventory** | Inventário estático para determinar o perfil de inteligências múltiplas do aluno. | Questionário preenchido pelos alunos antes de entrar no sistema EDUCE (avaliação estática). |

### 3.2 Tabela Q1: Relação das Métricas com as Inteligências Múltiplas (TIM)

| Métrica | Inteligências Múltiplas Mapeadas | Como se Relaciona com a TIM |
| :--- | :--- | :--- |
| **Time on resource & First selected resource** | Linguística, Lógico-Matemática, Espacial/Visual, Musical | O sistema mapeia o comportamento do aluno em relação aos materiais estruturados com base na taxonomia pedagógica da Teoria das Inteligências Múltiplas (ex: materiais textuais/narrativos para Linguística, numéricos/lógicos para Lógico-Matemática, visuais/gráficos para Espacial/Visual, e sonoros/rítmicos para Musical). |

### 3.3 Tabela Q2: Como o Processo de Adaptação Usou as Métricas

| Métrica(s) de Entrada | Técnica Computacional / IA | Mecanismo de Adaptação no Ambiente |
| :--- | :--- | :--- |
| **Time on resource, First selected resource, Resource reuse, Question attempted** | Algoritmo de classificação Naïve Bayes operando online sem informação prévia (engine preditiva baseada em aprendizado de máquina) | Apresentação adaptativa de variantes de páginas e suporte de navegação adaptativa (ocultação de links e orientação direta para guiar o aluno ao recurso mais ou menos preferido). |

### 3.4 Melhores Adaptações Identificadas no Contexto do Artigo

- **Estratégia de apresentação adaptativa direcionando alunos de baixa atividade para recursos menos preferidos ('least preferred')**: Os resultados demonstraram estatisticamente que alunos com baixos níveis de atividade obtiveram um ganho de aprendizagem relativo significativamente maior quando apresentados primeiro aos materiais menos preferidos em comparação aos mais preferidos (quebrando preferências habituais e gerando desafio).

### 3.5 Síntese Pedagógica e Técnica

* **Benefícios Reportados:** O sistema EDUCE permitiu a personalização dinâmica baseada na Teoria das Inteligências Múltiplas, promovendo maior ganho de aprendizagem em alunos de baixa atividade ao desafiá-los com abordagens diversificadas, além de integrar com sucesso modelos preditivos de Inteligência Artificial (Naïve Bayes) em ambientes web educacionais.
* **Desafios e Limitações:** A aplicação da teoria das inteligências múltiplas em ambientes online ainda está em estágios iniciais; o estudo foi conduzido com uma amostra específica de alunos do sexo masculino (47 estudantes); e o efeito do nível de escolha direto não apresentou significância estatística conclusiva.
* **Neurodivergência e Acessibilidade:** Não abordado
