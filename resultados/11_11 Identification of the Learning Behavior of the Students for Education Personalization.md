# Dossiê RSL: Artigo ID 11 - Identification of the Learning Behavior of the Students for Education Personalization

* **Arquivo:** `11 Identification of the Learning Behavior of the Students for Education Personalization.pdf`
* **Título Oficial:** Identification of the Learning Behavior of the Students for Education Personalization
* **Autores:** Gunathilaka T. M. A. U., Fernando M. S. D., Pasqual H.
* **Ano:** 2017
* **Data do Processamento:** 2026-10-22T14:06:31.900Z

---

## 1. Passada 1: Triagem de Inclusão e Exclusão

* **Veredito da Triagem:** **Aprovado**

### Critérios de Inclusão (I01 - I05)
- **I01** (✅ Sim): International conference on I-SMAC (IoT in Social, Mobile, Analytics and Cloud) (I-SMAC 2017) ©2017 IEEE
- **I02** (✅ Sim): Trabalho redigido inteiramente em inglês.
- **I03** (✅ Sim): International conference on I-SMAC (IoT in Social, Mobile, Analytics and Cloud) (I-SMAC 2017)
- **I04** (✅ Sim): From 120 of student sample, selected from the population mentioned above, the dynamic learning behaviors are extracted with LMS logging profiles... through an e learning environment such as Moodle.
- **I05** (✅ Sim): For dynamic behaviors of learning analysis, 120 Nos. of students group is selected from the above mentioned population to observe their behaviors in the LMS... Questionnaire consists of 10 multiple choice questions.

### Critérios de Exclusão (E01 - E04)
- **E01** (✅ Não): This paper presents a model of identifying the dynamic and the static learning behavior of the students to personalize the learning environment...
- **E02** (✅ Não): Artigo publicado em anais de conferência revisados por pares (IEEE 978-1-5090-3243-3/17/$31.00 ©2017 IEEE).
- **E03** (✅ Não): 120 number of same students sample is selected from the students who are following an external degree program. Selected subjects are Data Structures and Algorithms, Control Systems Engineering and Management and information systems.
- **E04** (✅ Não): Authorized licensed use limited to: Universidade Tecnologica Federal do Parana. Downloaded on October 05,2026 at 14:18:33 UTC from IEEE Xplore. Restrictions apply.

---

## 2. Passada 2: Critérios de Qualidade (Score: 5.75 / 10.0)

| Critério | Peso | Grau (0/0.5/1.0) | Nota Obtida | Justificativa e Evidência do Artigo |
| :--- | :---: | :---: | :---: | :--- |
| **CQ 1 – Implementação efetiva da TIM** | 2,5 | 0.5 | 1.25 | O estudo utiliza a Teoria das Inteligências Múltiplas juntamente com outros modelos (Kolb, VAK, Felder-Silverman) por meio de um questionário estático para capturar preferências, sem uma integração profunda ou operacionalização em tempo de execução no software, servindo principalmente para mapeamento e categorização inicial. |
| **CQ 2 – Abrangência teórica** | 2,5 | 0.5 | 1.25 | A fundamentação teórica menciona Howard Gardner e as Inteligências Múltiplas, mas aprofunda-se de forma limitada e superficial nas dimensões específicas da teoria, focando primariamente em combinar múltiplos modelos de estilos de aprendizagem. |
| **CQ 3 – Qualidade metodológica da avaliação** | 2,0 | 0.5 | 1.00 | A avaliação metodológica é preliminar, focando na extração de dados e aplicação de regras e matrizes em uma amostra de 120 estudantes, mas sem conduzir um experimento controlado com grupos de controle/experimental ou testes estatísticos formais de validação de aprendizado. |
| **CQ 4 – Aplicação em contexto educacional real (AVA)** | 1,5 | 1 | 1.50 | O estudo foi aplicado em um contexto educacional real, utilizando dados de um LMS com uma amostra de 120 estudantes reais matriculados em um programa de graduação externa cursando disciplinas como Estruturas de Dados e Algoritmos, Sistemas de Controle e MIS. |
| **CQ 5 – Personalização ou adaptação ao aluno** | 1,5 | 0.5 | 0.75 | O modelo proposto visa identificar perfis de aprendizagem e preferências para futuras personalizações, mas o artigo descreve o framework conceitual e a extração de comportamento, ficando a adaptação ativa da experiência de aprendizagem proposta principalmente para trabalhos futuros. |
| **TOTAL PONDERADO** | **10,0** | - | **5.75** | **Atingiu Corte: Sim** |

---

## 3. Passada 3: Extração de Dados Aprofundada

### 3.1 Inventário Detalhado de Métricas e Instrumentos

| Métrica / Variável | Descrição | Como foi Utilizada na Prática |
| :--- | :--- | :--- |
| **Frequência de participação em atividades** | Mede o número de vezes que o aluno interage ou participa de componentes específicos do LMS (fóruns, atribuições, práticos, questionários, notas de aula, recursos web). | Coletada através dos arquivos de log (logging information profiles) do ambiente Moodle. |
| **Precedência de acesso às atividades** | Mede a ordem sequencial em que o aluno escolhe acessar diferentes materiais de aprendizagem. | Obtida por meio dos registros de log do LMS para determinar padrões de navegação sequencial ou global. |
| **Tempo gasto em cada atividade** | Mede a duração da permanência do aluno em tarefas ou recursos educacionais específicos. | Registrada automaticamente pelos logs de acesso do LMS. |
| **Número de saltos (skips) de atividades** | Mede a frequência com que o estudante ignora determinados conteúdos ou seções de aprendizagem. | Extraída dos logs do LMS com base em limiares de comportamento. |
| **Média de postagens em fóruns** | Mede o engajamento e a contribuição comunicativa do estudante em discussões em grupo. | Computada a partir dos dados de participação nos fóruns do LMS. |
| **Notas obtidas e trabalhos submetidos** | Mede o desempenho acadêmico quantitativo em avaliações e tarefas práticas. | Extraída dos registros de notas do LMS. |
| **Taxa de acesso e frequência de login** | Mede a assiduidade e a regularidade com que o estudante entra no ambiente virtual de aprendizagem. | Calculada com base nos registros de data e hora de login do LMS. |
| **Preferência de representação de conhecimento (VAK/Gardner)** | Mede a preferência do aluno por modalidades visuais, auditivas ou cinestésicas e áreas de interesse. | Coletada por meio de questionário estruturado com questões de múltipla escolha baseado nos modelos VAK, Kolb, Felder-Silverman e Inteligências Múltiplas. |

### 3.2 Tabela Q1: Relação das Métricas com as Inteligências Múltiplas (TIM)

| Métrica | Inteligências Múltiplas Mapeadas | Como se Relaciona com a TIM |
| :--- | :--- | :--- |
| **Média de postagens em fóruns e participação em trabalhos em grupo** | Interpessoal, Linguística | O alto engajamento em discussões de fóruns e trabalhos colaborativos reflete a preferência por interações sociais e expressão verbal escrita, caracterizando perfis com forte inclinação interpessoal e linguística. |
| **Taxa de acertos e participação em questionários e práticas numéricas** | Lógico-Matemática | O desempenho e a frequência em quizzes e atividades de resolução de problemas lógicos mensuram a habilidade de raciocínio abstrato e numérico. |
| **Preferência por recursos visuais e notas de aula detalhadas** | Espacial/Visual | A preferência explícita por diagramas, gráficos e materiais visuais indica o alinhamento com a inteligência espacial/visual na representação de conceitos. |

### 3.3 Tabela Q2: Como o Processo de Adaptação Usou as Métricas

| Métrica(s) de Entrada | Técnica Computacional / IA | Mecanismo de Adaptação no Ambiente |
| :--- | :--- | :--- |
| **Frequência de participação, Precedência de acesso, Tempo gasto, Respostas do questionário de estilos de aprendizagem** | Modelo híbrido combinando regras baseadas em limiares (threshold-based rules) aplicadas aos logs do LMS e cálculo de pontuação ponderada (rating matrices) cruzando os dados do questionário com os modelos pedagógicos (Kolb, VAK, Felder-Silverman e Inteligências Múltiplas). | Identificação do estilo de aprendizagem dominante e mapeamento das preferências de atividades para personalizar a entrega de objetos de aprendizagem (LO) de acordo com os interesses e necessidades do estudante. |

### 3.4 Melhores Adaptações Identificadas no Contexto do Artigo

- **Combinação de dados dinâmicos do LMS com dados estáticos de questionários**: Os autores demonstraram que a sobreposição dos resultados de ambas as fontes de dados permitiu identificar com maior precisão o perfil do aluno (maioria identificada com estilo acomodador, processamento reflexivo e compreensão global), mitigando falhas quando uma das fontes era insuficiente.

### 3.5 Síntese Pedagógica e Técnica

* **Benefícios Reportados:** Capacidade de extrair comportamentos estáticos e dinâmicos de aprendizagem em ambientes de ensino a distância (EaD), permitindo mapear perfis individuais e estruturar bases para a personalização automatizada de conteúdos educacionais.
* **Desafios e Limitações:** Dificuldade de extrair diretamente certas preferências cognitivas e de apresentação de materiais apenas por logs de LMS, exigindo o uso complementar de questionários; necessidade de lidar com a heterogeneidade e dispersão de alunos em cursos externos.
* **Neurodivergência e Acessibilidade:** Não abordado
