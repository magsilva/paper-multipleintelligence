# Dossiê RSL: Artigo ID SNOW-1087 - Predicting Learning Characteristics in a Multiple Intelligence Based Tutoring System

* **Arquivo:** `SNOW-1087 Predicting Learning Characteristics in a Multiple Intelligence Based Tutoring System.pdf`
* **Título Oficial:** Predicting Learning Characteristics in a Multiple Intelligence Based Tutoring System
* **Autores:** Declan Kelly, Brendan Tangney
* **Ano:** 2004
* **Data do Processamento:** 2026-11-23T12:11:04.798Z

---

## 1. Passada 1: Triagem de Inclusão e Exclusão

* **Veredito da Triagem:** **Aprovado**

### Critérios de Inclusão (I01 - I05)
- **I01** (✅ Sim): J.C. Lester et al. (Eds.): ITS 2004, LNCS 3220, pp. 678–688, 2004. © Springer-Verlag Berlin Heidelberg 2004
- **I02** (✅ Sim): Trabalho redigido em inglês.
- **I03** (✅ Sim): ITS 2004, LNCS 3220 (Conference proceedings / Lecture Notes in Computer Science)
- **I04** (✅ Sim) [Nível: **Excelente** - Trata-se de um Intelligent Tutoring System (EDUCE) funcional implementado com múltiplos recursos educacionais baseados na Teoria das Inteligências Múltiplas e testado em contexto real.]: EDUCE is an Intelligent Tutoring System for which a set of learning resources has been developed using the principles of Multiple Intelligences. It can dynamically identify user learning characteristics and adaptively provide a customised learning material tailored to the learner.
- **I05** (✅ Sim) [Nível: **Bom** - Analisa dados práticos de desempenho e interação (logs, tempo, escolhas) no ambiente digital correlacionando-os empiricamente às dimensões da TIM por meio de um mecanismo preditivo baseado no algoritmo Naive Bayes.]: Data involving 25 female students from a previous experimental research study was used to evaluate the accuracy of the predictive engine. Each student interacted with EDUCE for approximately 40 minutes giving a total of 3381 observations over the entire group. 840 of these interactions were selections for a particular type of resource.

### Critérios de Exclusão (E01 - E04)
- **E01** (✅ Não): This paper introduces the predictive engine used within EDUCE. It describes the input representation model and the learning mechanism employed.
- **E02** (✅ Não): Artigo publicado em anais de conferência internacional com processo formal de revisão por pares (ITS 2004).
- **E03** (✅ Não): Data involving 25 female students from a previous experimental research study was used to evaluate the accuracy of the predictive engine.
- **E04** (✅ Não): Artigo publicado em anais oficiais de conferência (Springer LNCS) sem qualquer aviso ou marca d'água de retratação.

---

## 2. Passada 2: Critérios de Qualidade (Score: 10.00 / 10.0)

| Critério | Peso | Grau (0/0.5/1.0) | Nota Obtida | Justificativa e Evidência do Artigo |
| :--- | :---: | :---: | :---: | :--- |
| **CQ 1 – Implementação efetiva da TIM** | 2,5 | 1 | 2.50 | O estudo operacionaliza explicitamente a Teoria das Inteligências Múltiplas (TIM) no sistema EDUCE, que utiliza quatro inteligências (Verbal/Linguística, Visual/Espacial, Lógica/Matemática e Musical/Rítmica) para desenvolver quatro categorias de conteúdo e recursos educacionais variados. |
| **CQ 2 – Abrangência teórica** | 2,5 | 1 | 2.50 | Há uma fundamentação conceitual sólida baseada no conceito de Gardner, conceituando claramente as inteligências abordadas e explicando como foram modeladas no sistema e na arquitetura pedagógica. |
| **CQ 3 – Qualidade metodológica da avaliação** | 2,0 | 1 | 2.00 | A avaliação empírica possui rigor metodológico, detalhando a amostra (25 estudantes), o volume de dados coletados (3381 observações), abordagens de modelagem individual e métricas de acurácia baseadas em classificadores probabilísticos (Naïve Bayes). |
| **CQ 4 – Aplicação em contexto educacional real (AVA)** | 1,5 | 1 | 1.50 | O sistema foi aplicado em um contexto educacional real e em ambiente computacional interativo (EDUCE) com estudantes interagindo por sessões prolongadas (aproximadamente 40 minutos por aluno). |
| **CQ 5 – Personalização ou adaptação ao aluno** | 1,5 | 1 | 1.50 | O ambiente possui alta capacidade de adaptação e personalização baseada em aprendizado de máquina, identificando dinamicamente as características de aprendizagem e prevendo preferências de recursos para customizar a trajetória do aluno. |
| **TOTAL PONDERADO** | **10,0** | - | **10.00** | **Atingiu Corte: Sim** |

---

## 3. Passada 3: Extração de Dados Aprofundada

### 3.1 Tabela Unificada (Q1): Métricas, Uso Prático e Relação Explícita com a TIM

| Nome Original (Artigo) | Nome (PT) | Tipo | Descrição | Como foi Utilizada | RQs | Relação TIM Explícita? | Inteligências TIM | Como se Relaciona & Evidência |
| :--- | :--- | :--- | :--- | :--- | :---: | :---: | :--- | :--- |
| `NormalTime` | **NormalTime** | - | Indica se o estudante passou mais de 2 segundos visualizando o recurso. | Coletado via interações do aluno com o computador, classificado como Sim ou Não com base no tempo limite otimizado. | Q1 | Legado (não classificado) | - | - |
| `LongTime` | **LongTime** | - | Indica se o estudante passou mais de 15 segundos engajado com o recurso. | Coletado via logs de interação do sistema para medir engajamento prolongado, classificado como Sim ou Não. | Q1 | Legado (não classificado) | - | - |
| `FirstChoice` | **FirstChoice** | - | Indica se o estudante visualizou o recurso em primeiro lugar na unidade. | Registrado pelo histórico de navegação no início de cada unidade de aprendizado (Sim ou Não). | Q1 | Legado (não classificado) | - | - |
| `OnlyOne` | **OnlyOne** | - | Indica se o recurso foi o único visualizado pelo aluno na unidade. | Extraído dos caminhos de navegação do aluno para identificar exclusividade de uso (Sim ou Não). | Q1 | Legado (não classificado) | - | - |
| `Repeat` | **Repeat** | - | Indica se o aluno visualizou o recurso mais de uma vez. | Rastreado através de revisitas aos painéis de recursos dentro da unidade (Sim ou Não). | Q1 | Legado (não classificado) | - | - |
| `QuestAtt` | **QuestAtt** | - | Indica se o aluno visualizou o recurso e tentou responder a uma questão interativa. | Cruzamento entre visualização de recursos e tentativas de respostas a perguntas (Sim ou Não). | Q1 | Legado (não classificado) | - | - |
| `QuestRight` | **QuestRight** | - | Indica se o aluno visualizou o recurso e acertou a questão interativa. | Cruzamento entre visualização de recursos e acertos nas questões de transferência/avaliação (Sim ou Não). | Q1 | Legado (não classificado) | - | - |
| `Resource` | **Resource** | - | O tipo de recurso instrucional baseado na Teoria das Inteligências Múltiplas. | Classe alvo mapeada para Verbal/Linguística (VL), Lógico-Matemática (LM), Visual/Espacial (VS) e Musical/Rítmica (MR). | Q1 | Legado (não classificado) | - | - |

### 3.2 Tabela Q2: Processo de Adaptação Orientado a Métricas

| Métrica(s) de Entrada (Nome Original) | Técnica Computacional / IA | Mecanismo de Adaptação no Ambiente |
| :--- | :--- | :--- |
| **NormalTime, LongTime, FirstChoice, OnlyOne, Repeat, QuestAtt, QuestRight** | Classificador Naive Bayes operando online sem informações prévias | Previsão dinâmica no início de cada unidade de aprendizado sobre qual tipo de recurso preferido (baseado em Inteligências Múltiplas) o aluno irá utilizar e personalização da apresentação do material de estudo. |

### 3.3 Melhores Adaptações / Resultados Identificados no Artigo

- **Previsão dinâmica do recurso preferido com base no histórico recente de interações.**: O sistema foi capaz de prever com 75% de acurácia que o aluno utilizaria o recurso predito como preferido. Quando o aluno utilizou o recurso predito, em 78% das vezes ele foi o primeiro a ser visitado.

### 3.4 Q3 — Síntese Pedagógica e Técnica (Reportada pelo Artigo)

* **Benefícios Reportados pelos Autores:** O estudo demonstrou que é possível modelar características de aprendizagem de forma dinâmica e online sem necessidade de questionários psicométricos prévios e demorados. A acurácia subiu para 84% ao remover outliers (estudantes sem padrões discerníveis), mostrando que perfis baseados na Teoria das Inteligências Múltiplas podem ser efetivamente rastreados por motores preditivos baseados em Naive Bayes.
* **Desafios e Limitações Reconhecidos pelos Autores:** Alguns estudantes apresentaram processos de seleção complexos e sem padrões discerníveis (outliers), tornando difícil prever qual recurso seria escolhido primeiro (acurácia menor para a ordem inicial de visualização em casos específicos). O conjunto de dados por usuário é inicialmente esparso.

### 3.5 Avaliação Crítica do Avaliador (Problemas e Limitações Percebidos no Artigo)

_Nenhum problema verificável adicional identificado pelo avaliador._

### 3.6 Q4 — Neurodivergência e Acessibilidade Cognitiva

Não abordado
