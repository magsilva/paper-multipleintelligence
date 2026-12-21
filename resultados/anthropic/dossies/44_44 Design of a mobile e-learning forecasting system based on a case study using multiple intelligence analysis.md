# Dossiê RSL: Artigo ID 44 - DESIGN OF A MOBILE E-LEARNING FORECASTING SYSTEM BASED ON A CASE STUDY USING MULTIPLE INTELLIGENCE ANALYSIS

* **Arquivo:** `44 Design of a mobile e-learning forecasting system based on a case study using multiple intelligence analysis.pdf`
* **Título Oficial:** DESIGN OF A MOBILE E-LEARNING FORECASTING SYSTEM BASED ON A CASE STUDY USING MULTIPLE INTELLIGENCE ANALYSIS
* **Autores:** -
* **Ano:** 2016
* **Data do Processamento:** 2026-11-02T22:15:14.685Z

---

## 1. Passada 1: Triagem de Inclusão e Exclusão

* **Veredito da Triagem:** **Aprovado**

### Critérios de Inclusão (I01 - I05)
- **I01** (✅ Sim): International Journal of Electronic Commerce Studies Vol. 7, No. 2, pp. 189-200, 2016
- **I02** (✅ Sim): Abstract: "This research aimed to design a mobile e-Learning forecasting system based on case studies using Multiple Intelligence analysis." (texto integralmente em inglês)
- **I03** (✅ Sim): Cabeçalho: "International Journal of Electronic Commerce Studies Vol. 7, No. 2, pp. 189-200, 2016 doi: 10.7903/ijecs.1413"
- **I04** (✅ Sim) [Nível: **Bom** - Sistema de e-learning móvel customizado pelos autores, com portal de aprendizagem, módulo adaptativo e conteúdo de estudos de caso, implementado para uso por alunos. Não é um AVA formal consolidado (ex.: Moodle) nem uma plataforma adaptativa completa em uso contínuo, pois o próprio texto descreve o trabalho como protótipo.]: "This paper presented part of a conceptual framework and the development of a prototype for a mobile e-Learning forecasting system based on case studies using Multiple Intelligence analysis." e "Deploys mobile learning forecasting system to a sample of 150 students"
- **I05** (✅ Sim) [Nível: **Médio** - Os dados de TIM são coletados por questionário prévio (exame de Múltiplas Inteligências e perfil do aluno) e analisados por algoritmos de mineração (J48, ID3, Naïve Bayes) para previsão de padrões. Não há menção a logs dinâmicos de interação no software como base da análise de TIM; o mapeamento ocorre com perfil cadastrado no login.]: "(1) a Multiple Intelligence exam that we define as the dependent variable; and (2) the learner profile"; "we conducted a survey of 2,000 students from Thai Nichi Institute of Technology"; "We compared three algorithms: 1) J48 algorithm, 2) ID3 algorithm, and the 3) Naïve Bayes algorithm. The J48 algorithm had the highest value at 88.286%."

### Critérios de Exclusão (E01 - E04)
- **E01** (✅ Não): Trata-se de estudo primário: "we conducted a survey of 2,000 students" e "Deploys mobile learning forecasting system to a sample of 150 students"; não é revisão sistemática, mapeamento ou levantamento bibliográfico.
- **E02** (✅ Não): Não é relatório técnico, artigo de opinião ou trabalho de workshop: o texto apresenta design, método experimental e resultados estatísticos ("Statistical significance was at a 0.05 level") publicados em periódico (Vol. 7, No. 2, 2016). O texto não contém declaração explícita de revisão por pares.
- **E03** (✅ Não): Trecho descrevendo testes práticos e coleta empírica: "Deploys mobile learning forecasting system to a sample of 150 students, consisting of three sample groups"; "they will be tested with 25 questions from science subjects".
- **E04** (✅ Não): Não há aviso de retratação ou marca 'RETRACTED' no PDF. Publicação formal em periódico com DOI (doi: 10.7903/ijecs.1413). O texto não contém informação explícita sobre revisão por pares.

---

## 2. Passada 2: Critérios de Qualidade (Score: 7.75 / 10.0)

| Critério | Peso | Grau (0/0.5/1.0) | Nota Obtida | Justificativa e Evidência do Artigo |
| :--- | :---: | :---: | :---: | :--- |
| **CQ 1 – Implementação efetiva da TIM** | 2,5 | 1 | 2.50 | O artigo operacionaliza a TIM em componentes concretos do sistema. O Módulo de Padrões (PBM) cria uma 'Pattern base' a partir de um questionário com um exame de Inteligências Múltiplas, tratado como variável dependente, e um perfil do aluno, tratado como variável independente (seção 4.1). O Módulo de Previsão (FM) associa o perfil do aluno à base de padrões para determinar a inteligência dominante (seção 4.3). O Módulo de Conteúdo Baseado em Estudos de Caso (LCCS) organiza o material em três formatos: analítico, introspectivo e interativo (seção 4.6). A classificação é feita com algoritmos J48, ID3 e Naïve Bayes (seção 5.2.2). A modelagem das nove inteligências em três grupos é uma simplificação, mas a implementação no sistema é explícita. |
| **CQ 2 – Abrangência teórica** | 2,5 | 0.5 | 1.25 | A fundamentação teórica (seção 3.1) enumera as nove inteligências de Gardner (verbal/linguística, lógico-matemática, musical, corporal-cinestésica, visual-espacial, interpessoal, intrapessoal, naturalista e existencial) e cita Gardner & Korth (1998) e Thomas (2009). Porém, a discussão é breve e a citação de Gardner & Korth trata de aprendizagem em equipes, não da obra fundadora de Gardner. A reorganização das nove inteligências em três grupos (Analítico, Introspectivo e Interativo) é apresentada sem justificativa teórica aprofundada, e o artigo não explica com clareza como cada inteligência foi modelada no estudo. |
| **CQ 3 – Qualidade metodológica da avaliação** | 2,0 | 0.5 | 1.00 | A avaliação empírica tem elementos formais: três grupos amostrais (total de 150 alunos), comparação com um grupo de e-Learning convencional, prova de 25 questões validada por especialista, médias, desvios-padrão, t e p (seção 5.1 e Tabelas 1 a 3). Há, porém, falhas de rigor. O texto afirma que a amostra não é independente e usa teste t pareado, o que é inconsistente com grupos distintos. Não há descrição do perfil demográfico, do tamanho de cada grupo, de randomização nem de controle de variáveis. O questionário inicial de 2.000 alunos não é relacionado claramente à amostra de 150. Na avaliação dos algoritmos (Tabela 4), não são descritos o protocolo de validação nem as métricas além do percentual de acerto. |
| **CQ 4 – Aplicação em contexto educacional real (AVA)** | 1,5 | 1 | 1.50 | A aplicação ocorre com estudantes reais em contexto educacional formal. O experimento foi conduzido com 150 alunos do Thai-Nichi Institute of Technology, em disciplinas de ciência e tecnologia (seções 4.1 e 5.1). O estudo compara o sistema proposto com um sistema de e-Learning convencional, descrito com componentes de LMS, CMS, DMS e TMS (seção 5.2.1). A plataforma específica não é nomeada, mas o contexto é de AVA funcional em instituição de ensino superior. |
| **CQ 5 – Personalização ou adaptação ao aluno** | 1,5 | 1 | 1.50 | O artigo descreve mecanismos explícitos de personalização. O Módulo Adaptativo (AM) ajusta a trilha de aprendizagem conforme o desempenho: alunos com maiores notas avançam mais rápido e alunos com notas menores recebem conteúdo adicional ou revisão (seção 4.5). O Módulo de Previsão (FM) fornece conteúdos de estudo de caso compatíveis com o perfil de inteligência do aluno (seções 4.3 e 4.7). O Portal de Aprendizagem orienta o aluno de forma automática com base no perfil identificado (seção 4.4). Esses mecanismos cobrem recomendação de conteúdo e alteração de rotas, embora seu efeito isolado não seja avaliado separadamente. |
| **TOTAL PONDERADO** | **10,0** | - | **7.75** | **Atingiu Corte: Sim** |

---

