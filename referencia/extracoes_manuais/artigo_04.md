# Extração Manual — Artigo 4

* **ID do Artigo:** 4
* **Arquivo PDF:** `4 Boosting_Performance_Classification_of_Multiple_Intelligence_Learning_Styles_in_Learning_Management_System_Using_Feature_Extraction_Technique.pdf`
* **Título:** Boosting Performance Classification of Multiple Intelligence Learning Styles in Learning Management System Using Feature Extraction Technique
* **Autores:** Maulany, Santosa e Hidayah (2024)

---

## Q1 — Métricas, Logs e Dados de Interação Educacional

* **Origem dos dados:** Logs brutos do Moodle de 66 estudantes universitarios ao longo de 3 meses de curso online.
* **Campos brutos de log:** Horario (time), contexto do evento (event context), componente (component), nome do evento (event name), descricao (description) e endereco IP.
* **Metricas comportamentais (22 atributos consolidados):**
  1. Tempo de permanencia (Time spent - sufixo `_T`): Duracao gasta em cada tipo de atividade.
  2. Frequencia de interacao (Number of accesses - sufixo `_N`): Quantidade de cliques e acessos executados.
* **Mapeamento para as 5 inteligencias da TIM analisadas:**
  - Logico-Matematica: Tempo e acessos na resolucao de tarefas com formulacao de problemas (Att01_T, Att01_N) e foruns sobre modelos logicos (Att02_T, Att02_N).
  - Verbal-Linguistica: Tempo e acessos a livros e textos virtuais (Att03_T, Att03_N) e arquivos de audio/guias via URL (Att04_T, Att04_N).
  - Visual-Espacial: Tempo e acessos a apresentacoes PPT e PDFs (Att05_T, Att05_N), simulacoes em foruns/blogs/quizzes (Att06_T, Att06_N) e gravacoes de aulas (Att07_T, Att07_N).
  - Interpessoal: Tempo e acessos em foruns colaborativos de discussao de problemas (Att08_T, Att08_N) e conclusoes de debates via URL (Att09_T, Att09_N).
  - Intrapessoal: Tempo e acessos em tarefas individuais de reflexao/ planejamento (Att10_T, Att10_N) e introspeccao no blog (Att11_T, Att11_N).
* **Rotulacao (Ground Truth):** Inventario de inteligencias multiplas de Walter McKenzie respondido pelos alunos.

## Q2 — Processamento para Personalização e Adaptação

* **Etapas do processamento:**
  1. Pre-processamento: Limpeza, transformacao, integracao e reducao dos logs.
  2. Tratamento de desbalanceamento: Aplicacao de SMOTE-Tomek nos dados de treino (gera sinteticos para classes raras e elimina ruidos na fronteira de decisao).
  3. Reducao de dimensionalidade: Uso de SVD (Decomposicao em Valores Singulares) e ICA (Analise de Componentes Independentes) para reduzir a complexidade dos 22 atributos.
  4. Classificacao: Modelos de Machine Learning (SVM, Random Forest e K-NN) com validacao cruzada estratificada em 10 dobras (10-fold cross-validation).
* **Limitacao de adaptacao:** O estudo foca estritamente na deteccao e classificacao do perfil cognitivo. Nao implementa nem avalia a entrega adaptativa de conteudos ou mudanca de trilhas em tempo real no Moodle.

## Q3 — Principais Desafios e Benefícios (Pedagogia e Engenharia)

* **Beneficios:**
  - Engenharia/ML: Elevou a acuracia historica da TIM em e-learning. O SVM com SVD atingiu 83,33% de acuracia, 83% de precisao, 83% de recall e 83% de F1-Score (ganho de 10,30% em relacao a literatura previa), enquanto o Random Forest com SVD alcancou 80,11% de acuracia.
  - Pedagogica: Permite diagnosticar estilos de aprendizagem de forma passiva e automatica pelo comportamento real, sem sobrecarregar o aluno apenas com questionarios.
* **Desafios:**
  - Desbalanceamento de classes: Discrepancia real no volume de dados entre inteligencias (ex.: 21 intrapessoais vs. 6 visuais na base inicial).
  - Alta dimensionalidade: Grande numero de atributos correlacionados, exigindo tecnicas de extracao de caracteristicas (SVD/ICA).
  - Dados nao normais: Os atributos comportamentais falharam no teste de normalidade de Shapiro-Wilk, exigindo testes estatisticos nao parametricos (Wilcoxon signed-rank).
  - Dificuldade de captura online: Inteligencias como corporal-cinestesica e musical foram excluidas por serem inviaveis de rastrear em logs de LMS comum.

## Q4 — Contemplação de Estudantes Neurodivergentes

* **Nao atende:** O artigo nao menciona nem aborda necessidades de estudantes neurodivergentes (como Autismo, TDAH ou Dislexia).
* A amostra avaliada consistiu exclusivamente em 66 alunos adultos regulares de um programa de formacao de professores (PPG) da Universidade Musamus.
