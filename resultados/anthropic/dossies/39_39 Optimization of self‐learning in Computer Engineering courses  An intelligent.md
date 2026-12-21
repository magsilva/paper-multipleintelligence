# Dossiê RSL: Artigo ID 39 - Optimization of Self-Learning in Computer Engineering Courses: An Intelligent Software System Supported by Artificial Neural Network and Vortex Optimization Algorithm

* **Arquivo:** `39 Optimization of self‐learning in Computer Engineering courses  An intelligent.pdf`
* **Título Oficial:** Optimization of Self-Learning in Computer Engineering Courses: An Intelligent Software System Supported by Artificial Neural Network and Vortex Optimization Algorithm
* **Autores:** -
* **Ano:** 2017
* **Data do Processamento:** 2026-11-23T12:23:59.891Z

---

## 1. Passada 1: Triagem de Inclusão e Exclusão

* **Veredito da Triagem:** **Aprovado**

### Critérios de Inclusão (I01 - I05)
- **I01** (✅ Sim): Received 14 August 2016; accepted 5 December 2016. ... © 2017 Wiley Periodicals, Inc. Comput Appl Eng Educ 25:142–156, 2017
- **I02** (✅ Sim): Texto integralmente redigido em inglês (ex.: 'This study is based on two essential objectives. Firstly, it aims to introduce an intelligent software system...').
- **I03** (✅ Sim): Cabeçalho: 'Comput Appl Eng Educ 25:142–156, 2017' (periódico científico, Wiley Periodicals, DOI 10.1002/cae.21787).
- **I04** (✅ Sim) [Nível: **Excelente** - Plataforma web adaptativa (ASP.Net MVC, responsiva) com ambientes separados para admin, professores e estudantes, banco de dados de 27 tabelas, fluxo de aprendizagem com materiais selecionados por IA, implementada e testada em contexto real de ensino durante um semestre com 130 alunos de três disciplinas.]: 'The system has been developed as an ASP.Net MVC Web application, which has a responsive interface... it employs three types of environments designed separately for admins, teachers, and students.' e 'the materials received by a student are chosen by the Artificial Intelligence based infrastructure.'
- **I05** (✅ Sim) [Nível: **Bom** - Dados de inteligências múltiplas (RIMI, escala de 1 a 5) são processados por ANN treinada com VOA para inferir níveis dos 8 tipos de TIM; há também dados de interação no software (feedback 'I Approve/No Idea/Disapprove' por material) analisados por tipo de inteligência (Figura 11). Não há logs contínuos de desempenho ou validação estatística formal, o que limita o nível.]: 'In order to achieve appropriate material matching according to each student's multiple intelligence levels, the system apply a special test to students... The Rogers Indicator of Multiple Intelligences—RIMI' e 'It is clear that each material may belong to more than one intelligence type. So pertinence evaluation has been done according to received values for all materials in the context of three different feedbacks. Figure 11 provides the results obtained with the pertinence evaluation.'

### Critérios de Exclusão (E01 - E04)
- **E01** (✅ Não): Trata-se de estudo primário: desenvolve um sistema, realiza avaliação técnica (Tabela 3) e avaliação experimental com 130 estudantes (Tabela 4). Não é revisão sistemática, mapeamento ou levantamento bibliográfico.
- **E02** (✅ Não): Trata-se de artigo de periódico científico (Computer Applications in Engineering Education), não de relatório técnico, artigo de opinião ou publicação de workshop. O texto não menciona explicitamente o processo de revisão por pares.
- **E03** (✅ Não): Estudo com validação empírica: 'a technical evaluation has been done previously' (Tabela 3, comparação ANN-VOA vs. PSO, GA, CS, FA, BA) e 'In order to evaluate the success of the software system... a general evaluation has been performed along one term... a total of 130 students' (Tabela 4 e Figura 11).
- **E04** (✅ Não): Não há aviso de retratação ou marca 'RETRACTED' no documento. Informações de publicação formal: 'Received 14 August 2016; accepted 5 December 2016', publicado em Wiley Periodicals (DOI 10.1002/cae.21787). O texto não descreve explicitamente o processo de peer-review.

---

## 2. Passada 2: Critérios de Qualidade (Score: 7.75 / 10.0)

| Critério | Peso | Grau (0/0.5/1.0) | Nota Obtida | Justificativa e Evidência do Artigo |
| :--- | :---: | :---: | :---: | :--- |
| **CQ 1 – Implementação efetiva da TIM** | 2,5 | 1 | 2.50 | A TIM é operacionalizada de forma concreta e explícita no sistema. Os estudantes respondem ao 'Rogers Indicator of Multiple Intelligences' (RIMI), com 7 afirmações por inteligência, totalizando 56 afirmações, e a rede neural produz 8 saídas, uma para cada inteligência (linguística, musical, lógico-matemática, espacial, corporal-cinestésica, intrapessoal, interpessoal e naturalista). Os materiais são cadastrados pelos professores com pontuações de 0 a 100 em cada uma das oito inteligências, e a recomendação compara o perfil do aluno com o perfil de cada material (seção 'Artificial Intelligence Infrastructure by ANN and VOA'). Na Figura 5 e na Figura 9, os controles deslizantes de 'Multiple Intelligence Levels' ilustram essa modelagem em variáveis do software. |
| **CQ 2 – Abrangência teórica** | 2,5 | 0.5 | 1.25 | A fundamentação em Gardner é citada (Gardner, 1983, Frames of Mind, ref. [24]; ref. [63]) e as oito inteligências são listadas na seção 'Gardner's Theory of Multiple Intelligences', com a afirmação de que cada indivíduo possui pelo menos oito inteligências distintas. Porém, a conceituação é breve e superficial: não há definição analítica de cada inteligência, nem discussão crítica sobre a teoria, suas limitações ou debates da literatura. Também não é explicado em detalhe por que ou como cada inteligência foi modelada nas afirmações do RIMI, o que torna a abrangência teórica apenas preliminar. |
| **CQ 3 – Qualidade metodológica da avaliação** | 2,0 | 0.5 | 1.00 | O estudo descreve o delineamento experimental com grupos experimental (n=65) e controle (n=65), com 130 estudantes de 2º ano de computação, em três disciplinas (Programação Orientada a Objetos, Estruturas de Dados e Modelos, Redes de Computadores). Há critérios de composição de grupos (estudantes com desempenho acadêmico semelhante), critérios de aprovação (média ≥ 60) e medidas descritivas na Tabela 4 (aprovados/total, média, mediana e desvio padrão). Também há avaliação de pertinência e questionário de satisfação com 14 afirmações em escala Likert (n=65). Contudo, não são apresentados testes estatísticos inferenciais (p-valor, teste t, ANOVA ou tamanho de efeito), nem há descrição de randomização, de pré-teste ou de controle de variáveis confundidoras. Além disso, o questionário não foi validado psicometricamente. A rigorosidade é, portanto, parcial. |
| **CQ 4 – Aplicação em contexto educacional real (AVA)** | 1,5 | 1 | 1.50 | A aplicação ocorreu com estudantes reais, de cursos de Engenharia de Computação de nível universitário, durante um semestre letivo, em três disciplinas técnicas regulares, com aulas presenciais complementadas pelo sistema. A plataforma é um sistema web funcional (ASP.NET MVC, responsivo, com banco SQL Server de 27 tabelas) que oferece conteúdos de curso organizados por semanas, avaliações e acompanhamento de alunos (Figuras 5, 6 e 7). Embora não seja um AVA comercial como Moodle ou Canvas, trata-se de plataforma funcional de ensino utilizada em contexto formal, atendendo ao critério. |
| **CQ 5 – Personalização ou adaptação ao aluno** | 1,5 | 1 | 1.50 | O ambiente adapta ativamente o conteúdo ao perfil do aluno. A rede neural treinada pelo VOA estima os níveis das oito inteligências do estudante, e o sistema compara esse perfil com o perfil de cada material. Um 'choosing percentage' é calculado considerando similaridade de níveis, diferenças entre valores da mesma inteligência, número de visualizações e singularidade do tipo de material, e o material com maior percentual é apresentado (seção 'Artificial Intelligence Infrastructure by ANN and VOA'). Essa é uma recomendação dinâmica de conteúdo, que muda conforme o perfil atualizado. A avaliação de pertinência (Figura 11, com 'Approved', 'No Idea' e 'Disapprove' por material) e as opiniões dos alunos reforçam a eficácia da personalização. |
| **TOTAL PONDERADO** | **10,0** | - | **7.75** | **Atingiu Corte: Sim** |

---

