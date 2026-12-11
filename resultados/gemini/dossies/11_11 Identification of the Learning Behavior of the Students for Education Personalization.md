# Dossiê RSL: Artigo ID 11 - Identification of the Learning Behavior of the Students for Education Personalization

* **Arquivo:** `11 Identification of the Learning Behavior of the Students for Education Personalization.pdf`
* **Título Oficial:** Identification of the Learning Behavior of the Students for Education Personalization
* **Autores:** Gunathilaka T. M. A. U., Fernando M. S. D., Pasqual H.
* **Ano:** 2017
* **Data do Processamento:** 2026-11-02T22:34:55.007Z

---

## 1. Passada 1: Triagem de Inclusão e Exclusão

* **Veredito da Triagem:** **Aprovado**

### Critérios de Inclusão (I01 - I05)
- **I01** (✅ Sim): 978-1-5090-3243-3/17/$31.00 ©2017 IEEE
- **I02** (✅ Sim): Trabalho redigido em inglês.
- **I03** (✅ Sim): International conference on I-SMAC (IoT in Social, Mobile, Analytics and Cloud) (I-SMAC 2017)
- **I04** (✅ Sim) [Nível: **Excelente** - O estudo utiliza um ambiente virtual de aprendizagem (LMS/Moodle) formal implementado em contexto real de ensino superior para coleta e análise de dados.]: In most of the educational firms, some e-learning environments such as Learning Management Systems (LMS) are there for distribution of the educational contents... To offer these subjects, LMS is majorly used
- **I05** (✅ Sim) [Nível: **Bom** - Analisa dados práticos de desempenho e interação extraídos de logs do LMS, além de questionários baseados na Teoria das Inteligências Múltiplas e outros modelos para correlacioná-los aos estilos de aprendizagem.]: For the extraction of learning styles and the preferences, this research uses the models such as Felder Silverman’s model, VAK model, Kolb’s’ model and Howard Garners Multiple Intelligence model... Their static and dynamic behaviors of learning is extracted with 2 different data sets. They are logging information profiles of the students in Learning Management System (LMS) and the collected data from a questionnaire

### Critérios de Exclusão (E01 - E04)
- **E01** (✅ Não): This paper presents a model of identifying the dynamic and the static learning behavior of the students to personalize the learning environment
- **E02** (✅ Não): Artigo publicado em anais de conferência internacional com processo de revisão por pares (IEEE).
- **E03** (✅ Não): A selected sample of students who are following the subjects of Management and Information Systems (MIS), Data Structures and Algorithms and Control Systems Engineering in an External Degree program is considered to observe the learning behaviors.
- **E04** (✅ Não): Artigo publicado formalmente pela IEEE, sem avisos de retratação.

---

## 2. Passada 2: Critérios de Qualidade (Score: 5.00 / 10.0)

| Critério | Peso | Grau (0/0.5/1.0) | Nota Obtida | Justificativa e Evidência do Artigo |
| :--- | :---: | :---: | :---: | :--- |
| **CQ 1 – Implementação efetiva da TIM** | 2,5 | 0.5 | 1.25 | O estudo menciona o uso do modelo de Inteligências Múltiplas de Howard Gardner na concepção de questionários para identificar preferências e habilidades dos alunos, conforme explicitado no texto: 'To identify the learning preferences such as interested way of learning material presentation... are collected through a questionnaire prepared according to the study based on Felder Silverman’s Model, VAK model, Multiple Intelligence model and the Kolb’s model'. No entanto, a modelagem e operacionalização concreta da TIM no software ou sistema de forma automatizada e dinâmica ainda está em fase de proposta conceitual e estruturação de regras, sem uma implementação efetiva completa rodando no ambiente. |
| **CQ 2 – Abrangência teórica** | 2,5 | 0.5 | 1.25 | A fundamentação teórica cita Howard Gardner e a Teoria das Inteligências Múltiplas, além de outros modelos (Kolb, VAK, Felder-Silverman). Contudo, a exploração teórica da TIM é um tanto superficial, sendo agrupada junto a múltiplos outros modelos de estilos de aprendizagem sem um aprofundamento conceitual robusto específico sobre como cada inteligência de Gardner opera individualmente na cognição e no design instrucional. |
| **CQ 3 – Qualidade metodológica da avaliação** | 2,0 | 0.5 | 1.00 | O estudo descreve uma amostra de 120 estudantes de um programa de graduação externa ('A selected sample of students who are following the subjects of Management and Information Systems... is considered to observe the learning behaviors') e utiliza duas fontes de dados (logs do LMS e questionários). Apesar disso, a avaliação empírica foca na extração e mapeamento de perfis e regras de associação, carecendo de um rigor metodológico mais avançado de avaliação de impacto educacional (como testes estatísticos formais de eficácia da aprendizagem ou grupo controle/experimental). |
| **CQ 4 – Aplicação em contexto educacional real (AVA)** | 1,5 | 0.5 | 0.75 | A pesquisa é conduzida com estudantes reais em um contexto educacional formal de ensino superior a distância/blended learning ('A selected sample of students who are following the subjects of Management and Information Systems, Data Structures and Algorithms and Control Systems Engineering in an External Degree program'). Embora utilize dados de um LMS (Moodle), a aplicação do modelo proposto encontra-se em fase de modelagem e extração de comportamentos ('A Virtual Learning Environment (VLE) is going to be modified to extract the individual student's style of learning'), não havendo uma intervenção prática totalmente integrada e avaliada no AVA durante o estudo. |
| **CQ 5 – Personalização ou adaptação ao aluno** | 1,5 | 0.5 | 0.75 | O objetivo central do artigo é propor um modelo para identificar o comportamento de aprendizagem visando a futura personalização ('This paper presents a model of identifying the dynamic and the static learning behavior of the students to personalize the learning environment'). Embora descreva a intenção de adaptar conteúdos e rotas com base nos perfis detectados, os mecanismos ativos de personalização, recomendação automatizada ou adaptação dinâmica em tempo de execução ainda são apresentados como direções futuras e propostas de arquitetura. |
| **TOTAL PONDERADO** | **10,0** | - | **5.00** | **Atingiu Corte: Sim** |

---

## 3. Passada 3: Extração de Dados Aprofundada

### 3.1 Tabela Unificada (Q1): Métricas, Uso Prático e Relação Explícita com a TIM

| Nome Original (Artigo) | Nome (PT) | Tipo | Descrição | Como foi Utilizada | RQs | Relação TIM Explícita? | Inteligências TIM | Como se Relaciona & Evidência |
| :--- | :--- | :--- | :--- | :--- | :---: | :---: | :--- | :--- |
| `Frequência de participação` | **Frequência de participação** | - | Número de vezes que o aluno interage ou acessa componentes específicos de atividade. | Coletado via logs de sistema do ambiente Moodle (LMS). | Q1 | Legado (não classificado) | - | - |
| `Precedência de acesso às atividades` | **Precedência de acesso às atividades** | - | A ordem cronológica com que o estudante acessa diferentes tipos de materiais e recursos de aprendizagem. | Extraído por meio de perfis de rastreamento de logs do LMS. | Q1 | Legado (não classificado) | - | - |
| `Tempo gasto em cada atividade` | **Tempo gasto em cada atividade** | - | Duração temporal dedicada pelo aluno na realização ou visualização de uma tarefa específica. | Medido através de registros de tempo de permanência nos logs do LMS. | Q1 | Legado (não classificado) | - | - |
| `Número de saltos (skips) de atividades` | **Número de saltos (skips) de atividades** | - | Quantidade de vezes que o estudante ignorou ou pulou determinados conteúdos ou tarefas propostas. | Identificado por meio de análise dos caminhos de navegação nos logs do LMS. | Q1 | Legado (não classificado) | - | - |
| `Número médio de postagens em fóruns` | **Número médio de postagens em fóruns** | - | Volume de contribuições textuais e participações ativas em fóruns de discussão. | Contagem direta extraída dos registros de interações em fóruns do LMS. | Q1 | Legado (não classificado) | - | - |
| `Notas obtidas e tarefas submetidas` | **Notas obtidas e tarefas submetidas** | - | Desempenho acadêmico quantitativo em avaliações e frequência de envio de tarefas. | Extraído do histórico de notas e submissões registradas no LMS. | Q1 | Legado (não classificado) | - | - |
| `Taxa de acesso e frequência de login` | **Taxa de acesso e frequência de login** | - | A periodicidade e regularidade com que o aluno entra no sistema de ensino a distância. | Calculado a partir de logs de autenticação e histórico de conexões. | Q1 | Legado (não classificado) | - | - |
| `Preferências de representação de conhecimento` | **Preferências de representação de conhecimento** | - | Preferência declarada do aluno por materiais visuais, auditivos ou cinestésicos. | Coletado via questionário psicométrico estruturado. | Q1 | Legado (não classificado) | - | - |
| `Campo de interesse pessoal` | **Campo de interesse pessoal** | - | Áreas de afinidade do aluno utilizadas para contextualizar o conteúdo educacional. | Obtenção por meio de perguntas específicas em questionário complementar. | Q1 | Legado (não classificado) | - | - |

### 3.2 Tabela Q2: Processo de Adaptação Orientado a Métricas

| Métrica(s) de Entrada (Nome Original) | Técnica Computacional / IA | Mecanismo de Adaptação no Ambiente |
| :--- | :--- | :--- |
| **Frequência de participação, Precedência de acesso, Tempo gasto, Número de skips** | Regras de inferência baseadas em limiares (thresholds) e matrizes de pontuação ponderada | Identificação do comportamento dinâmico e estilo de aprendizagem para sugerir tipos específicos de objetos de aprendizagem no LMS. |
| **Preferência de representação de conhecimento, Campo de interesse pessoal** | Questionário estruturado com atribuição de pesos (altamente contribui = 1, médio = 0.5, baixo = 0.2) | Personalização da apresentação de materiais de estudo e formulação de perguntas contextualizadas com o campo de interesse do aluno. |

### 3.3 Melhores Adaptações / Resultados Identificados no Artigo

- **Customização dos objetos de aprendizagem baseada na sobreposição de dados estáticos (questionário) e dinâmicos (logs do LMS)**: O modelo permitiu cruzar perfis comportamentais para determinar com maior precisão o estilo dominante do aluno, viabilizando a entrega de conteúdos alinhados às suas preferências de aprendizagem.
- **Integração de tópicos de interesse pessoal nas atividades práticas e questionários**: Aumento da motivação do estudante ao engajar-se em atividades contextualizadas com suas áreas de preferência.

### 3.4 Q3 — Síntese Pedagógica e Técnica (Reportada pelo Artigo)

* **Benefícios Reportados pelos Autores:** O estudo demonstrou a viabilidade técnica de extrair comportamentos estáticos e dinâmicos de alunos em cursos a distância por meio de logs de LMS combinados com questionários estruturados, permitindo um mapeamento detalhado dos estilos de aprendizagem para futuras personalizações de ambientes virtuais.
* **Desafios e Limitações Reconhecidos pelos Autores:** O estudo aponta que algumas preferências de aprendizagem não podem ser capturadas diretamente apenas pelos logs do LMS, exigindo o uso concomitante de questionários. Além disso, há divergências ocasionais entre o comportamento inferido no LMS e as respostas fornecidas nos questionários.

### 3.5 Avaliação Crítica do Avaliador (Problemas e Limitações Percebidos no Artigo)

_Nenhum problema verificável adicional identificado pelo avaliador._

### 3.6 Q4 — Neurodivergência e Acessibilidade Cognitiva

Não abordado
