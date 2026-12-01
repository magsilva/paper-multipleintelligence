# Comparação Lado a Lado: Extração Manual vs. Gemini vs. Anthropic

Gerado em: 2026-12-01T12:44:17.040Z

## Resumo de Cobertura dos Artigos de Referência

- **Total de artigos com extração manual:** 10
- **Extração disponível em ambas as IAs (Gemini + Anthropic):** 5
- **Extração disponível apenas no Gemini:** 4
- **Extração disponível apenas na Anthropic:** 0
- **Sem extração em nenhuma IA (rejeitados antes da Passada 3):** 1

| ID | Manual | Gemini | Anthropic |
| :---: | :---: | :--- | :--- |
| 4 | ✅ | ✅ Extraído (9.25/10) | ✅ Extraído (7.00/10) |
| 11 | ✅ | ✅ Extraído (5.00/10) | ❌ Indisponível (Rejeitado) |
| 16 | ✅ | ✅ Extraído (10.00/10) | ✅ Extraído (5.00/10) |
| 25 | ✅ | ❌ Indisponível (Rejeitado) | ❌ Indisponível (Rejeitado) |
| 27 | ✅ | ✅ Extraído (9.25/10) | ❌ Indisponível (Rejeitado) |
| 34 | ✅ | ✅ Extraído (10.00/10) | ❌ Indisponível (Rejeitado) |
| 39 | ✅ | ✅ Extraído (10.00/10) | ✅ Extraído (7.75/10) |
| 43 | ✅ | ✅ Extraído (9.25/10) | ✅ Extraído (7.25/10) |
| 65 | ✅ | ✅ Extraído (8.25/10) | ❌ Indisponível (Rejeitado) |
| 88 | ✅ | ✅ Extraído (9.25/10) | ✅ Extraído (5.00/10) |

---

## Artigo 4 — Boosting Performance Classification of Multiple Intelligence Learning Styles in Learning Management System Using Feature Extraction Technique

* **Referência Manual:** `referencia/extracoes_manuais/artigo_04.md`
* **Gemini:** Aprovado (9.25/10)
* **Anthropic:** Aprovado (7.00/10)

### Q1 — Métricas, logs, dados de interação e relação com a TIM

#### 📘 Extração Manual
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

#### 🔷 Gemini
Inventário de Métricas:
- Att01_T: The time that is allocated for formulating concepts and problem-solving strategies. (Uso: Coletado a partir dos registros de interação (logs) no componente de Tarefas (Assignment) do Moodle.)
- Att01_N: Quantity of access resolves Concepts and solutions for solving problems. (Uso: Coletado a partir da quantidade de acessos nos registros de interação (logs) no componente de Tarefas (Assignment) do Moodle.)
- Att02_T: Duration of time collaborating to create models and answers for problem-solving. (Uso: Coletado a partir dos registros de interação (logs) no componente de Fórum (Forum) do Moodle.)
- Att02_N: Number of access Interact to develop problem-solving models and solutions. (Uso: Coletado a partir dos registros de interação (logs) no componente de Fórum (Forum) do Moodle.)
- Att03_T: Duration of time spent Studying material deepening. (Uso: Coletado a partir dos registros de interação (logs) no componente de Livro/Material (Book/Material) do Moodle.)
- Att03_N: Number of accesses to learning material deepening. (Uso: Coletado a partir dos registros de interação (logs) no componente de Livro/Material (Book/Material) do Moodle.)
- Att04_T: Time spent studying/reading the study guide and accessing audio files. (Uso: Coletado a partir dos registros de interação (logs) no componente de URL do Moodle.)
- Att04_N: Quantity of access to the audio files and study/read the learning instructions. (Uso: Coletado a partir dos registros de interação (logs) no componente de URL do Moodle.)
- Att05_T: Time spent learning materials in PPT and PDF file formats. (Uso: Coletado a partir dos registros de interação (logs) no componente de Pasta/Material (Folder/Material) do Moodle.)
- Att05_N: Number of accesses to learning materials in PPT and PDF file formats. (Uso: Coletado a partir dos registros de interação (logs) no componente de Pasta/Material (Folder/Material) do Moodle.)
- Att06_T: Length of time spent interacting and engaging in simulated learning activities. (Uso: Coletado a partir dos registros de interação (logs) nos componentes de Fórum, OU Blog e Questionário do Moodle.)
- Att06_N: Number of access to interacting and engaging in learning simulation activities. (Uso: Coletado a partir dos registros de interação (logs) nos componentes de Fórum, OU Blog e Questionário do Moodle.)
- Att07_T: Time spent studying and accessing learning recordings. (Uso: Coletado a partir dos registros de interação (logs) no componente de URL do Moodle.)
- Att07_N: Quantity of accesses to study and access learning recordings. (Uso: Coletado a partir dos registros de interação (logs) no componente de URL do Moodle.)
- Att08_T: Time spent engaging in collaboration and discussion exploring the causes of the problem. (Uso: Coletado a partir dos registros de interação (logs) no componente de Fórum (Forum) do Moodle.)
- Att08_N: Amount of access to collaboration and discussion to explore the causes of the problem. (Uso: Coletado a partir dos registros de interação (logs) no componente de Fórum (Forum) do Moodle.)
- Att09_T: Time spent studying discussion results and reinforcement of learning. (Uso: Coletado a partir dos registros de interação (logs) no componente de URL do Moodle.)
- Att09_N: The amount of access to learning from discussions and reinforcement of learning. (Uso: Coletado a partir dos registros de interação (logs) no componente de URL do Moodle.)
- Att10_T: Time devoted to finishing tasks, making plans for action, and reflecting. (Uso: Coletado a partir dos registros de interação (logs) no componente de Tarefa (Assignment) do Moodle.)
- Att10_N: Quantity of access activities for finishing homework, making plans of action, and reflecting. (Uso: Coletado a partir dos registros de interação (logs) no componente de Tarefa (Assignment) do Moodle.)
- Att11_T: Time spent to introspection and self-assessment. (Uso: Coletado a partir dos registros de interação (logs) no componente de UO Blog do Moodle.)
- Att11_N: How often you engage in self-assessment activities. (Uso: Coletado a partir dos registros de interação (logs) no componente de UO Blog do Moodle.)
Relação com a TIM:
- Att01_T e Att01_N (Assignment/Forum) -> [Lógico-Matemática]: Mapeada para a inteligência Lógico-Matemática pois envolve a alocação de tempo e acesso a estratégias de resolução de problemas, conceitos baseados em lógica, raciocínio e quantidade.
- Att03_T, Att03_N, Att04_T e Att04_N (Book/Material/URL) -> [Verbal-Linguística]: Mapeada para a inteligência Verbal-Linguística por focar no aprofundamento de materiais textuais, leitura de guias de estudo e acesso a arquivos de áudio e instruções escritas.
- Att05_T, Att05_N, Att06_T, Att06_N, Att07_T e Att07_N (Folder/Material/Forum/Blog/Questionnaire/URL) -> [Espacial/Visual]: Mapeada para a inteligência Visual-Espacial através do tempo de estudo em materiais em formatos visuais como PPT e PDF, além de simulações e gravações de aprendizado.
- Att08_T, Att08_N, Att09_T e Att09_N (Forum/URL) -> [Interpessoal]: Mapeada para a inteligência Interpessoal mensurando a colaboração, discussões em fóruns para explorar problemas e o estudo de resultados de discussões grupais.
- Att10_T, Att10_N, Att11_T e Att11_N (Assignment/UO Blog) -> [Intrapessoal]: Mapeada para a inteligência Intrapessoal avaliando o tempo dedicado à reflexão individual, planejamento de ações, finalização de tarefas próprias e atividades de autoavaliação (introspection).

#### 🟠 Anthropic
Inventário de Métricas:
- Tempo em atividades de Tarefa (Assignment) - Att01_T e Att10_T: Duração, em tempo, da interação do aprendiz com atividades de tarefa, associada à formulação de conceitos, estratégias de resolução de problemas, conclusão de tarefas, planejamento de ações e reflexão. (Uso: Coletada a partir de logs de interação do LMS baseado em Moodle (registros de tempo, contexto do evento, componente, nome do evento e descrição). Usada como atributo de entrada dos classificadores para a classe Lógico-Matemática (Att01_T) e Intrapessoal (Att10_T).)
- Número de acessos a Tarefas (Assignment) - Att01_N e Att10_N: Quantidade de acessos do aprendiz às atividades de tarefa para resolver problemas, concluir atividades e refletir. (Uso: Extraída de logs do Moodle (contagem de eventos de acesso). Usada como atributo de entrada para as classes Lógico-Matemática e Intrapessoal.)
- Tempo em Fóruns - Att02_T, Att06_T e Att08_T: Duração de participação em fóruns para construção colaborativa de modelos de solução, simulação de aprendizagem e discussão das causas de problemas. (Uso: Logs de interação do Moodle no componente Fórum, com o tempo calculado por atividade. Usada como atributo de entrada para as classes Lógico-Matemática, Espacial/Visual e Interpessoal.)
- Número de acessos a Fóruns - Att02_N, Att06_N e Att08_N: Quantidade de acessos a fóruns para desenvolvimento de modelos de solução, interação em simulações e colaboração/discussão. (Uso: Contagem de eventos de acesso nos logs do Moodle. Usada como atributo de entrada para as classes Lógico-Matemática, Espacial/Visual e Interpessoal.)
- Tempo em Material/Livro - Att03_T: Duração do estudo de materiais de aprofundamento do conteúdo. (Uso: Logs do componente Book/Material do Moodle. Usada como atributo de entrada para a classe Verbal-Linguística.)
- Número de acessos a Material/Livro - Att03_N: Quantidade de acessos a materiais de aprofundamento. (Uso: Contagem de eventos nos logs do Moodle. Usada para a classe Verbal-Linguística.)
- Tempo em URL (guias de estudo, áudio e leituras) - Att04_T, Att07_T e Att09_T: Duração de estudo de guias de estudo, leitura de instruções, acesso a arquivos de áudio, gravações de aulas e resultados de discussões. (Uso: Logs do componente URL do Moodle. Att04_T usada para Verbal-Linguística, Att07_T para Espacial/Visual (gravações) e Att09_T para Interpessoal.)
- Número de acessos a URL (guias, áudio, gravações e discussões) - Att04_N, Att07_N e Att09_N: Quantidade de acessos a recursos do tipo URL, incluindo áudio, instruções, gravações e resultados de discussões. (Uso: Contagem de eventos de acesso nos logs do Moodle. Usada como atributo de entrada para as classes Verbal-Linguística, Espacial/Visual e Interpessoal.)
- Tempo em Pasta/Material (PPT e PDF) - Att05_T: Duração do estudo de materiais em formatos PPT e PDF. (Uso: Logs do componente Folder/Material do Moodle. Usada como atributo de entrada para a classe Espacial/Visual.)
- Número de acessos a Pasta/Material (PPT e PDF) - Att05_N: Quantidade de acessos a materiais em PPT e PDF. (Uso: Contagem de eventos nos logs do Moodle. Usada para a classe Espacial/Visual.)
- Tempo em Blog OU e Questionário - Att06_T (componente) e Att11_T: Duração de participação em atividades de simulação, questionários e introspecção/autoavaliação em blog. (Uso: Logs dos componentes OU Blog e Questionário do Moodle. Att11_T usada para a classe Intrapessoal e Att06_T para a classe Espacial/Visual.)
- Número de acessos a Blog OU e Questionário - Att11_N: Frequência de atividades de autoavaliação e introspecção. (Uso: Contagem de eventos de acesso ao OU Blog nos logs do Moodle. Usada para a classe Intrapessoal.)
- Questionário de Inventário de Inteligências Múltiplas (MII): Instrumento psicométrico autorreportado, desenvolvido por Walter McKenzie com base na teoria de Gardner, para identificar a inteligência dominante do aprendiz. (Uso: Aplicado aos aprendizes para obter o rótulo de classe (inteligência dominante) usado como variável-alvo na rotulagem do conjunto de dados. Não foi usado como atributo preditor.)
- Métricas de desempenho do classificador (acurácia, precisão, revocação e F1-score): Indicadores estatísticos de desempenho de classificação multiclasse derivados da matriz de confusão. (Uso: Calculadas em Python 3.10.12 e RapidMiner 10.1, com validação por 10-fold cross-validation estratificada. Usadas para comparar K-NN, RF e SVM nos conjuntos original, com ICA e com SVD. Teste de Wilcoxon signed-rank com correção de Bonferroni para comparações pareadas.)
Relação com a TIM:
- Tempo e acessos em Tarefas (Att01_T, Att01_N, Att10_T, Att10_N) -> [Lógico-Matemática, Intrapessoal]: Atividades de resolução de problemas e formulação de estratégias associam-se à inteligência lógico-matemática (Att01). Planejamento de ações e reflexão sobre a própria execução associam-se à inteligência intrapessoal (Att10). O mapeamento é uma inferência dos autores a partir do design das atividades, e não uma validação psicológica direta.
- Tempo e acessos em Fóruns de problemas (Att02_T, Att02_N) -> [Lógico-Matemática]: A construção colaborativa de modelos e soluções para problemas é tratada pelos autores como indicador de raciocínio lógico-matemático, embora o fórum seja um espaço social.
- Tempo e acessos em Material/Livro e URL de leitura e áudio (Att03_T, Att03_N, Att04_T, Att04_N) -> [Verbal-Linguística]: O estudo de textos, guias de leitura, instruções e arquivos de áudio representa a preferência por informação verbal escrita e falada, conforme a definição da inteligência linguística adotada no artigo.
- Tempo e acessos em Pasta/Material PPT e PDF (Att05_T, Att05_N) -> [Espacial/Visual]: O consumo de apresentações e documentos visuais associa-se à preferência por representações visuais, como diagramas e slides.
- Tempo e acessos em Fóruns de simulação, OU Blog e Questionário (Att06_T, Att06_N) -> [Espacial/Visual]: A interação com simulações de aprendizagem é tratada como engajamento com experiências simuladas e representações espaciais, o que se aproxima da inteligência visual-espacial.
- Tempo e acessos em URL de gravações de aulas (Att07_T, Att07_N) -> [Espacial/Visual]: O acesso a gravações audiovisuais é associado pelos autores à aprendizagem visual, pela combinação de imagem e movimento.
- Tempo e acessos em Fóruns de colaboração e URL de discussões (Att08_T, Att08_N, Att09_T, Att09_N) -> [Interpessoal]: A participação em discussões coletivas e a revisão de resultados de discussões refletem a preferência por aprender em grupo e pela interação social, característica da inteligência interpessoal.
- Tempo e acessos em OU Blog de introspecção e autoavaliação (Att11_T, Att11_N) -> [Intrapessoal]: A introspecção e a autoavaliação registradas no blog representam a autorreflexão e o trabalho individual, características da inteligência intrapessoal.
- Inventário de Inteligências Múltiplas (MII) -> [Lógico-Matemática, Verbal-Linguística, Espacial/Visual, Interpessoal, Intrapessoal]: Instrumento que define a inteligência dominante usada como rótulo de classe. Os autores utilizam cinco classes e não as nove inteligências de Gardner. As classes Musical, Corporal-Cinestésica e Naturalista não foram operacionalizadas, e a Existencial também não aparece. Os autores afirmam diferenciar Intrapessoal e Interpessoal, mas não justificam a ausência de classes cinestésica e musical além de mencioná-la de forma pouco clara.

### Q2 — Processamento dos dados para personalização e adaptação

#### 📘 Extração Manual
* **Etapas do processamento:**
  1. Pre-processamento: Limpeza, transformacao, integracao e reducao dos logs.
  2. Tratamento de desbalanceamento: Aplicacao de SMOTE-Tomek nos dados de treino (gera sinteticos para classes raras e elimina ruidos na fronteira de decisao).
  3. Reducao de dimensionalidade: Uso de SVD (Decomposicao em Valores Singulares) e ICA (Analise de Componentes Independentes) para reduzir a complexidade dos 22 atributos.
  4. Classificacao: Modelos de Machine Learning (SVM, Random Forest e K-NN) com validacao cruzada estratificada em 10 dobras (10-fold cross-validation).
* **Limitacao de adaptacao:** O estudo foca estritamente na deteccao e classificacao do perfil cognitivo. Nao implementa nem avalia a entrega adaptativa de conteudos ou mudanca de trilhas em tempo real no Moodle.

#### 🔷 Gemini
Processo de Adaptação:
- [Técnica de reamostragem SMOTE-Tomek combinada com Extração de Características por Independent Component Analysis (ICA) e Singular Value Decomposition (SVD), utilizando classificadores de aprendizado de máquina (K-NN, Random Forest e SVM).] (Métricas: Att01_T a Att11_N (Atributos de interação no Moodle)): Detecção automática do estilo de aprendizagem baseado em Inteligências Múltiplas do aluno (Lógica, Verbal, Visual, Interpessoal e Intrapessoal) a partir dos logs de comportamento no LMS para subsidiar sistemas adaptativos orientados a dados.
Melhores Adaptações / Resultados:
- Utilização do modelo Support Vector Machine (SVM) combinado com a técnica de extração de características Singular Value Decomposition (SVD) sobre o dataset tratado por SMOTE-Tomek.: Atingiu a maior acurácia de classificação de estilos de aprendizagem por inteligências múltiplas, alcançando 83,33% de acurácia, precisão de 83%, revocação de 83% e f1-score de 83%, superando abordagens anteriores.
- Utilização do modelo Support Vector Machine (SVM) combinado com Independent Component Analysis (ICA).: Alcançou uma acurácia de 80,56%, precisão de 81%, revocação de 81% e f1-score de 80%.
- Utilização do modelo Random Forest (RF) combinado com Singular Value Decomposition (SVD).: Alcançou uma acurácia de 80,11%, precisão de 84%, revocação de 80% e f1-score de 81%.

#### 🟠 Anthropic
Processo de Adaptação:
- [Pré-processamento (limpeza, redução, transformação e integração), separação 80/20 em treino e teste, reamostragem híbrida SMOTE-Tomek, extração de atributos por ICA e SVD, e classificação por K-NN, Random Forest e SVM com validação cruzada 10-fold.] (Métricas: Tempo e acessos em Tarefas, Fóruns, Material/Livro, URL, Pasta/Material, OU Blog e Questionário (Att01 a Att11)): Não há mecanismo de adaptação implementado no ambiente. O pipeline classifica a inteligência dominante do aprendiz para uso futuro em personalização, mas o artigo não descreve nenhuma alteração de conteúdo, interface ou trilha de aprendizagem. A personalização é apresentada apenas como motivação e trabalho futuro.
Melhores Adaptações / Resultados:
- Classificação SVM com redução de dimensionalidade por SVD (DS_SMOTE_Tomek+SVD), que representa a melhor configuração do estudo: Acurácia de 83,33%, precisão de 83%, revocação de 83% e F1-score de 83%. Os autores afirmam superar os resultados anteriores de SVM (75,55%) em 10,30%, valor que não coincide com a diferença aritmética de 7,78 pontos percentuais. Não há adaptação pedagógica validada empiricamente.
- Classificação SVM com ICA (DS_SMOTE_Tomek+ICA): Acurácia de 80,56%, precisão de 81%, revocação de 81% e F1-score de 80%. Os autores relatam aumento de 6,63% sobre o SVM anterior, valor que também diverge da diferença aritmética de 5,01 pontos percentuais.
- Classificação Random Forest com SVD (DS_SMOTE_Tomek+SVD): Acurácia de 80,11%, precisão de 84%, revocação de 80% e F1-score de 81%. Os autores relatam aumento de 9,25% sobre o RF anterior, valor que diverge da diferença aritmética de 6,78 pontos percentuais. Não foram confirmados ganhos de aprendizagem ou engajamento.
- Aplicação de SMOTE-Tomek para tratar o desbalanceamento de classes: O conjunto de treino passou de 54 para 83 instâncias, o que equilibrou as classes. Não houve ganho de classificação sem extração de atributos: o RF e o SVM sem extração ficaram abaixo dos resultados anteriores, e o K-NN registrou 62,22%.

### Q3 — Principais desafios e benefícios (pedagogia e engenharia)

#### 📘 Extração Manual
* **Beneficios:**
  - Engenharia/ML: Elevou a acuracia historica da TIM em e-learning. O SVM com SVD atingiu 83,33% de acuracia, 83% de precisao, 83% de recall e 83% de F1-Score (ganho de 10,30% em relacao a literatura previa), enquanto o Random Forest com SVD alcancou 80,11% de acuracia.
  - Pedagogica: Permite diagnosticar estilos de aprendizagem de forma passiva e automatica pelo comportamento real, sem sobrecarregar o aluno apenas com questionarios.
* **Desafios:**
  - Desbalanceamento de classes: Discrepancia real no volume de dados entre inteligencias (ex.: 21 intrapessoais vs. 6 visuais na base inicial).
  - Alta dimensionalidade: Grande numero de atributos correlacionados, exigindo tecnicas de extracao de caracteristicas (SVD/ICA).
  - Dados nao normais: Os atributos comportamentais falharam no teste de normalidade de Shapiro-Wilk, exigindo testes estatisticos nao parametricos (Wilcoxon signed-rank).
  - Dificuldade de captura online: Inteligencias como corporal-cinestesica e musical foram excluidas por serem inviaveis de rastrear em logs de LMS comum.

#### 🔷 Gemini
Benefícios: Os principais benefícios técnicos incluem a superação de problemas de desbalanceamento de dados em ambientes educacionais através do método híbrido SMOTE-Tomek e a melhoria significativa na performance de classificação de estilos de aprendizagem baseados em Inteligências Múltiplas por meio de técnicas de redução de dimensionalidade (ICA e SVD), com aumentos de desempenho de até 10,30% em relação a pesquisas anteriores. Pedagogicamente, o modelo automatiza a identificação do perfil cognitivo dos alunos no LMS para viabilizar o aprendizado personalizado.
Desafios e Limitações: O estudo aponta como limitações a baixa performance inicial de detecção de inteligências múltiplas no e-learning devido à alta dimensionalidade e complexidade dos dados educacionais, além do fato de que o dataset inicial apresentava forte desbalanceamento entre as classes. Os autores também destacam que ainda são necessárias muitas características de suporte adicionais para otimizar a detecção de múltiplos perfis de inteligência.

#### 🟠 Anthropic
Benefícios: Os autores reportam que as técnicas de extração de atributos (ICA e SVD) melhoraram o desempenho de classificação de estilos de aprendizagem por inteligências múltiplas em comparação com o trabalho anterior de Rasheed e Wahid, especialmente para SVM e RF. Também relatam que a reamostragem SMOTE-Tomek mitigou o desbalanceamento e que a abordagem é orientada a dados, o que pode apoiar a personalização da aprendizagem a partir de logs do LMS, sem questionários. Benefícios pedagógicos como engajamento ou desempenho acadêmico não foram medidos.
Desafios e Limitações: Amostra pequena (66 estudantes do Programa de Formação Pedagógica de Professores, Universidade Musamus, Merauke, com 54 instâncias de treino e 12 de teste). Desbalanceamento de classes, com a classe Intrapessoal originalmente com 21 instâncias. Dimensionalidade de 22 atributos, que os autores consideram ainda alta. Rotulagem baseada em questionário autorreportado (MII). Ajuste manual de hiperparâmetros, sem busca em grade. Ausência de mecanismo de adaptação implementado e de validação pedagógica. Inconsistências nos percentuais de melhoria relatados em relação às diferenças aritméticas das tabelas. Os autores também reconhecem que muitos atributos de suporte ainda precisam ser adicionados.

### Q4 — Contemplação de estudantes neurodivergentes

#### 📘 Extração Manual
_Vazio_

#### 🔷 Gemini
Não abordado

#### 🟠 Anthropic
Não abordado

---

## Artigo 11 — 11 Identification of the Learning Behavior of the Students for Education Personalization.pdf

* **Referência Manual:** `referencia/extracoes_manuais/artigo_11.md`
* **Gemini:** Aprovado (5.00/10)
* **Anthropic:** Não atendeu ao critério inclusivo I05 (Nível: Ruim)

### Q1 — Métricas, logs, dados de interação e relação com a TIM

#### 📘 Extração Manual
Frequência e média de participação,
a ordem (precedência) de acesso às atividades,
o tempo gasto em cada tarefa,
o número de vezes que uma atividade foi ignorada,
monitora logs como a quantidade de logins no LMS, postagens em fóruns, notas obtidas nas avaliações e as contribuições do aluno em trabalhos em grupo,
rastreados através das interações em tipos específicos de atividades: fóruns, tarefas curriculares (assignments), aulas práticas, questionários (quizzes), anotações de aula e acesso a recursos da web.

#### 🔷 Gemini
Inventário de Métricas:
- Frequência de participação: Número de vezes que o aluno interage ou acessa componentes específicos de atividade. (Uso: Coletado via logs de sistema do ambiente Moodle (LMS).)
- Precedência de acesso às atividades: A ordem cronológica com que o estudante acessa diferentes tipos de materiais e recursos de aprendizagem. (Uso: Extraído por meio de perfis de rastreamento de logs do LMS.)
- Tempo gasto em cada atividade: Duração temporal dedicada pelo aluno na realização ou visualização de uma tarefa específica. (Uso: Medido através de registros de tempo de permanência nos logs do LMS.)
- Número de saltos (skips) de atividades: Quantidade de vezes que o estudante ignorou ou pulou determinados conteúdos ou tarefas propostas. (Uso: Identificado por meio de análise dos caminhos de navegação nos logs do LMS.)
- Número médio de postagens em fóruns: Volume de contribuições textuais e participações ativas em fóruns de discussão. (Uso: Contagem direta extraída dos registros de interações em fóruns do LMS.)
- Notas obtidas e tarefas submetidas: Desempenho acadêmico quantitativo em avaliações e frequência de envio de tarefas. (Uso: Extraído do histórico de notas e submissões registradas no LMS.)
- Taxa de acesso e frequência de login: A periodicidade e regularidade com que o aluno entra no sistema de ensino a distância. (Uso: Calculado a partir de logs de autenticação e histórico de conexões.)
- Preferências de representação de conhecimento: Preferência declarada do aluno por materiais visuais, auditivos ou cinestésicos. (Uso: Coletado via questionário psicométrico estruturado.)
- Campo de interesse pessoal: Áreas de afinidade do aluno utilizadas para contextualizar o conteúdo educacional. (Uso: Obtenção por meio de perguntas específicas em questionário complementar.)
Relação com a TIM:
- Frequência de participação em fóruns e trabalhos em grupo -> [Interpessoal]: A participação em fóruns e trabalhos coletivos reflete a capacidade de interagir e cooperar com outros, alinhando-se à inteligência interpessoal.
- Resolução de exercícios com equações e tarefas lógicas -> [Lógico-Matemática]: O engajamento com cálculos, raciocínio lógico e problemas estruturados mapeia diretamente o desenvolvimento e a preferência pela inteligência lógico-matemática.
- Preferência por visualização de notas e recursos gráficos -> []: O uso e a preferência por diagramas, notas visuais e representações gráficas conectam-se à inteligência espacial/visual.

#### 🟠 Anthropic
_Indisponível (Não atendeu ao critério inclusivo I05 (Nível: Ruim))_

### Q2 — Processamento dos dados para personalização e adaptação

#### 📘 Extração Manual
Conjunto de regras lógicas baseadas em limites (thresholds) predefinidos para determinar o interesse e o nível de engajamento do estudante em atividades específicas,
após identificar a afinidade com a atividade, esse dado de interesse é multiplicado por valores de classificação (ratings) associados aos diferentes estilos e preferências de aprendizagem,
o sistema soma as taxas obtidas e seleciona o estilo de aprendizagem atrelado à pontuação máxima calculada (Max),
os fatores de sobreposição são comparados para determinar o estilo final baseado no valor mais alto,
conclui-se que, com base nesse perfil processado, o ambiente virtual de aprendizagem (VLE) fará a adaptação sugerindo tipos variados de atividades para customizar o objeto de aprendizagem, entregando o conteúdo de maneira interativa e moldada aos interesses do estudante.

#### 🔷 Gemini
Processo de Adaptação:
- [Regras de inferência baseadas em limiares (thresholds) e matrizes de pontuação ponderada] (Métricas: Frequência de participação, Precedência de acesso, Tempo gasto, Número de skips): Identificação do comportamento dinâmico e estilo de aprendizagem para sugerir tipos específicos de objetos de aprendizagem no LMS.
- [Questionário estruturado com atribuição de pesos (altamente contribui = 1, médio = 0.5, baixo = 0.2)] (Métricas: Preferência de representação de conhecimento, Campo de interesse pessoal): Personalização da apresentação de materiais de estudo e formulação de perguntas contextualizadas com o campo de interesse do aluno.
Melhores Adaptações / Resultados:
- Customização dos objetos de aprendizagem baseada na sobreposição de dados estáticos (questionário) e dinâmicos (logs do LMS): O modelo permitiu cruzar perfis comportamentais para determinar com maior precisão o estilo dominante do aluno, viabilizando a entrega de conteúdos alinhados às suas preferências de aprendizagem.
- Integração de tópicos de interesse pessoal nas atividades práticas e questionários: Aumento da motivação do estudante ao engajar-se em atividades contextualizadas com suas áreas de preferência.

#### 🟠 Anthropic
_Indisponível (Não atendeu ao critério inclusivo I05 (Nível: Ruim))_

### Q3 — Principais desafios e benefícios (pedagogia e engenharia)

#### 📘 Extração Manual
Os autores expõem um desafio voltado ao desenvolvimento de software, reconhecendo a incapacidade técnica de extrair preferências de certos modelos de forma puramente algorítmica pelos logs do sistema e-learning, exigindo uma integração forçada com metodologias de coleta estática (questionários),
enfatiza que o principal benefício de focar no estilo de aprendizagem individual e customizar a plataforma é a expectativa de atingir o ganho máximo de conhecimento por cada aluno de maneira igualitária,
benefício prático de aumentar a motivação do aluno na resolução de atividades.

#### 🔷 Gemini
Benefícios: O estudo demonstrou a viabilidade técnica de extrair comportamentos estáticos e dinâmicos de alunos em cursos a distância por meio de logs de LMS combinados com questionários estruturados, permitindo um mapeamento detalhado dos estilos de aprendizagem para futuras personalizações de ambientes virtuais.
Desafios e Limitações: O estudo aponta que algumas preferências de aprendizagem não podem ser capturadas diretamente apenas pelos logs do LMS, exigindo o uso concomitante de questionários. Além disso, há divergências ocasionais entre o comportamento inferido no LMS e as respostas fornecidas nos questionários.

#### 🟠 Anthropic
_Indisponível (Não atendeu ao critério inclusivo I05 (Nível: Ruim))_

### Q4 — Contemplação de estudantes neurodivergentes

#### 📘 Extração Manual
_Vazio_

#### 🔷 Gemini
Não abordado

#### 🟠 Anthropic
_Indisponível (Não atendeu ao critério inclusivo I05 (Nível: Ruim))_

---

## Artigo 16 — Practical Teaching of Music Curriculum in Colleges and Universities Based on Multiple Intelligences Theory

* **Referência Manual:** `referencia/extracoes_manuais/artigo_16.md`
* **Gemini:** Aprovado (10.00/10)
* **Anthropic:** Aprovado (5.00/10)

### Q1 — Métricas, logs, dados de interação e relação com a TIM

#### 📘 Extração Manual
* **Origem dos dados:** Plataforma informatizada de ensino em nuvem (smart classroom/cloud web application) integrada ao modelo de sala de aula invertida (modo 8+8) em curso de piano universitario.
* **Metricas e logs de interacao extraidos:**
  - Respostas e pontuacoes em testes/quizzes formativos (R_ji).
  - Parametros de resolucao modelados probabilisticamente: fator de descuido/desatencao (s_i) e fator de acerto ao acaso/adivinhacao (g_i).
  - Dificuldade (lambda_0k) e discriminacao (lambda_1k) dos pontos de conhecimento musical avaliados.
  - Feedback de pre-leitura, conclusao de tarefas e envio de gravacoes/ atividades na plataforma.
* **Avaliacao multidimensional de habilidades musicais (pre e pos-teste):**
  - Harmonia de teclado (A), arranjo de cancoes (B), combinacao de tocar e cantar (C), teoria musical (D), percepcao auditiva (E), memoria ritmica (F), memoria melodica (G) e capacidade de reconhecimento de notas.
  - Dimensoes de necessidades de conteudo: dificuldade, amplitude, profundidade do conhecimento e atividades de aprendizagem.
* **Relacao com a TIM:** A teoria de Gardner (focando nas inteligencias musical, linguistica, corporal-cinestesica e espacial) atua como fundamento pedagogico para desenhar as atividades praticas e multimodais, enquanto o sistema digital extrai o desempenho nos testes para diagnosticar o nivel cognitivo do estudante.

#### 🔷 Gemini
Inventário de Métricas:
- Nível de Conhecimento Cognitivo (Fuzzy-CDF): Quantificação do nível cognitivo do estudante em relação aos pontos de conhecimento de piano com base em respostas de testes, considerando fatores de descuido e adivinhação. (Uso: Modelagem matemática baseada na Teoria de Resposta ao Item (IRT) e conjuntos fuzzy para avaliar o domínio dos tópicos a partir de questionários aplicados na plataforma.)
- Resultados de Testes de Habilidades de Piano: Avaliação de desempenho em dimensões como harmonia ao teclado, arranjo de canções, tocar e cantar, teoria musical, audição, memória rítmica e melódica. (Uso: Questionários e testes pré e pós-experimentais aplicados em classes experimental e de controle.)
- Capacidade de Reconhecimento de Notas: Mensuração da habilidade de leitura à primeira vista e reconhecimento de notas musicais sob condições controladas (andamento 55, execução única sem pré-visualização). (Uso: Testes práticos individuais com 20 peças selecionadas do 'Piano Sight-reading and Rhythm Training Tutorial'.)
- Múltiplas Inteligências (8 Dimensões): Avaliação do desenvolvimento de competências associadas à Teoria das Inteligências Múltiplas (linguística, musical, lógico-matemática, espacial, corporal-cinestésica, auto-cognitiva, interpessoal e museológica). (Uso: Testes estatísticos (T-test para amostras independentes) aplicados no final do semestre para correlacionar o aprendizado personalizado com as inteligências múltiplas.)
Relação com a TIM:
- Capacidade de Reconhecimento de Notas e Audição -> [Musical, Espacial/Visual]: Avalia diretamente a sensibilidade a timbre, altura e ritmo musicais, além da tradução visual da partitura para a execução instrumental.
- Auto-cognição e Atitudes Emocionais -> [Intrapessoal]: Mede a capacidade de integrar sentimentos pessoais na música, internalizando o conhecimento e guiando o comportamento de execução instrumental.
- Harmonia ao Teclado, Arranjo e Execução -> [Lógico-Matemática, Corporal-Cinestésica]: Envolve o raciocínio estrutural da teoria musical e a coordenação motora fina exigida para tocar o piano.

#### 🟠 Anthropic
Inventário de Métricas:
- Pontuação em avaliação de habilidades musicais (sete dimensões): Escore médio em testes de competências musicais: harmonia no teclado (A), arranjo de canções (B), combinação de tocar e cantar (C), conhecimento de teoria musical (D), capacidade auditiva (E), memória rítmica (F) e memória melódica (G). Escala de 0 a 100. (Uso: Testes aplicados às turmas experimental e controle ao final do semestre. Os valores da Figura 4 foram usados para comparar as médias (experimental 92,33; controle 82,12; diferença de 10,21 pontos). O texto também cita ganhos de 9,74 pontos em arranjo de canções e 11,10 pontos em tocar e cantar.)
- Habilidade de reconhecimento de notas (pré e pós-teste): Número de notas corretamente reconhecidas em trechos ditados sem tempo de leitura prévia, a partir do material Piano Sight-reading and Rhythm Training Tutorial. (Uso: Dez alunos de cada turma fizeram 20 trechos aleatórios, tocados uma única vez a andamento 55. Os resultados foram registrados na Tabela 1 (médias pós-teste de 7,7 e 7,3; pré-teste de 16,1 e 9,9; diferenças de 8,4 e 2,6). Os valores de pré e pós aparecem em ordem que sugere inversão nas colunas.)
- Escore de aprendizagem diferenciada por dimensão (teaching knowledge, teaching skill, teaching process, teaching method, emotional attitude): Média de percepção de ganho de aprendizagem personalizada em cinco dimensões do processo de ensino-aprendizagem, com desvio-padrão e estatística t. (Uso: Questionário aplicado antes e depois do experimento, com teste t de amostras independentes entre EC (3,613; 3,596; 3,978; 3,887; 3,501) e CC (3,407; 3,212; 3,309; 3,608; 3,318).)
- Desempenho nas oito dimensões de múltiplas inteligências: Autoavaliação ou escore de competências associadas a linguística (A), musical (B), lógico-matemática (C), espacial (D), corporal-cinestésica (E), intrapessoal (F), interpessoal (G) e naturalista/museológica (H). (Uso: Questionário psicométrico com 120 instrumentos distribuídos e 120 válidos. Confiabilidade medida por reteste (coeficiente de 0,902). Análise por teste t de amostras independentes (Tabela 2: t entre 3,458 e 5,426; p < 0,01).)
- Correlação entre necessidades de conteúdo e objetivos de aprendizagem personalizada: Grau de associação linear (coeficiente de Pearson) entre dificuldade, amplitude e profundidade do conhecimento, atividades de aprendizagem e objetivos de aprendizagem personalizada. (Uso: Análise de correlação de Pearson por dimensão (Tabela 4), com coeficientes entre 0,711 e 0,902 e significância menor que 0,01.)
- Nível cognitivo do aluno (Fuzzy-CDF): Grau de pertinência do aluno ao conjunto fuzzy de cada ponto de conhecimento, calculado por função logística do tipo Item Response Theory a partir de habilidade geral, discriminação e dificuldade do conhecimento. (Uso: Modelo proposto para estimar o domínio a partir das respostas dos alunos aos itens de teste. Não há dados empíricos de sua aplicação no experimento, apenas a formulação matemática.)
- Taxa de descuido (slip) e de acerto por adivinhação (guess): Parâmetros de erro na resposta de itens: probabilidade de errar mesmo dominando o conteúdo e de acertar sem dominá-lo. (Uso: Usados na equação de predição da pontuação R_ji do modelo Fuzzy-CDF. O artigo não reporta valores estimados.)
- Limiar de conhecimento não dominado (μ) e conjunto de pontos não dominados (ng): Limiar sobre o nível cognitivo que separa conhecimentos dominados de não dominados. (Uso: Definido na formulação para gerar o conjunto de pontos de conhecimento não dominados, usado como entrada do Apriori. Não há valor numérico reportado.)
- Grau de similaridade e relevância entre pontos de conhecimento (R(v)): Medida de relação entre nós do grafo de conhecimento, combinando número de arestas de entrada e saída e similaridade entre pontos. (Uso: Calculada pela fórmula de relevância para escolher o próximo ponto de conhecimento na sequência. Não há resultados empíricos reportados.)
- Medidas de agregação da população de partículas (avg_x e avg_r): Centro de massa e distância média das partículas em relação ao centro, indicando diversidade ou convergência do enxame. (Uso: Usadas na estratégia de perturbação da melhor partícula global do algoritmo PSO binário. Não há valores numéricos experimentais reportados.)
Relação com a TIM:
- Pontuação em avaliação de habilidades musicais (sete dimensões) -> [Musical, Lógico-Matemática, Corporal-Cinestésica, Espacial/Visual, Linguística]: Harmonia no teclado e arranjo de canções envolvem inteligência musical e lógico-matemática (estrutura harmônica e organização formal). Tocar e cantar integra inteligência musical e corporal-cinestésica (coordenação motora e voz). Conhecimento de teoria musical articula inteligência linguística (terminologia e leitura) e lógico-matemática. A memória melódica e rítmica é majoritariamente musical. O artigo não faz a conexão explícita dessas métricas com as inteligências.
- Habilidade de reconhecimento de notas (pré e pós-teste) -> [Musical, Lógico-Matemática]: O reconhecimento auditivo de altura e ritmo, sem leitura prévia, é a manifestação mais direta da inteligência musical (sensibilidade a timbre, altura e métrica, como o próprio artigo sugere). A decodificação e a associação notação-som também requerem processamento lógico-simbólico.
- Escore de aprendizagem diferenciada por dimensão (teaching knowledge, teaching skill, teaching process, teaching method, emotional attitude) -> [Intrapessoal, Interpessoal, Linguística]: A dimensão de atitude emocional corresponde à inteligência intrapessoal (autoconsciência e regulação emocional). O processo de ensino, com discussões em grupo e interação professor-aluno, corresponde à inteligência interpessoal. O conhecimento e o método de ensino envolvem mediação linguística.
- Desempenho nas oito dimensões de múltiplas inteligências -> [Linguística, Musical, Lógico-Matemática, Espacial/Visual, Corporal-Cinestésica, Intrapessoal, Interpessoal, Naturalista]: Esta métrica mede diretamente as oito inteligências da TIM, que o artigo usa como referencial. Os nomes das inteligências foram adaptados (espacial, corporal-cinestésica, autoconsciência, interpessoal e 'museológica', que corresponde à naturalista na TIM original). A inteligência musical obteve o maior t (5,426), e a intrapessoal (5,319) foi interpretada como integração de sentimentos à execução.
- Correlação entre necessidades de conteúdo e objetivos de aprendizagem personalizada -> [Intrapessoal, Interpessoal, Naturalista]: A correlação entre necessidades de conteúdo e objetivos personalizados depende da autoconsciência do aluno sobre seu próprio perfil (intrapessoal) e da adequação às preferências do grupo e do professor (interpessoal). A relação com a inteligência naturalista é apenas sugerida pela literatura da TIM, sem vínculo explícito no artigo.
- Nível cognitivo do aluno (Fuzzy-CDF) -> [Lógico-Matemática, Linguística]: O modelo estima o domínio por inferência probabilística sobre itens de conhecimento, o que corresponde ao raciocínio lógico-matemático. A interpretação dos itens e dos pontos de conhecimento depende de linguagem. A TIM não é aplicada diretamente no modelo; a relação é indireta.
- Taxa de descuido (slip) e de acerto por adivinhação (guess) -> [Lógico-Matemática]: Os parâmetros de erro e acerto são componentes probabilísticos da inferência e não correspondem a uma inteligência específica. A relação com a TIM é nula ou mínima.
- Limiar de conhecimento não dominado (μ) e conjunto de pontos não dominados (ng) -> [Lógico-Matemática]: A identificação de conhecimentos não dominados e a construção de sequência lógica de pontos de conhecimento são operações de raciocínio lógico-matemático. Não há vínculo explícito com a TIM.
- Grau de similaridade e relevância entre pontos de conhecimento (R(v)) -> [Lógico-Matemática, Espacial/Visual]: A organização de nós em grafo de conhecimento e o cálculo de relevância entre nós exigem raciocínio relacional e representação espacial do mapa conceitual. A relação com a TIM é indireta.
- Medidas de agregação da população de partículas (avg_x e avg_r) -> [Lógico-Matemática]: São métricas computacionais internas ao algoritmo de otimização, sem relação direta com as inteligências múltiplas do aluno.

### Q2 — Processamento dos dados para personalização e adaptação

#### 📘 Extração Manual
* **Pipeline de processamento e recomendacao inteligente:**
  1. Diagnostico cognitivo (Modelo Fuzzy-CDF): Utiliza modelo de diagnostico cognitivo baseado em Teoria de Resposta ao Item e logica fuzzy para calcular o grau de pertencimento (alpha_ij) do aluno a cada ponto de conhecimento k e estimar seu nivel de dominio real (eta_ji).
  2. Deteccao de lacunas: Define um limiar (mu) para filtrar e isolar o conjunto de pontos de conhecimento nao dominados (ng).
  3. Sequenciamento de conteudo (Algoritmo Apriori): Minera regras de associacao (A => B) e conjuntos de itens frequentes entre os pontos nao dominados, estruturando a sequencia logica ideal de aprendizagem.
  4. Recomendacao personalizada (Otimizacao por Enxame de Particulas - PSO): Aplica algoritmo de inteligencia coletiva com estrategia de perturbacao global (Nbest) e atualizacao da pior particula para buscar e recomendar os recursos instrucionais mais adequados no repositorio.
* **Adaptacao do percurso:**
  - Ocorre em tres momentos: pre-aula (push personalizado de microaulas e leituras), durante a aula (resolucao direcionada de duvidas e tarefas colaborativas) e pos-aula (tarefas e aconselhamento estratificados por nivel de proficiencia).

#### 🔷 Gemini
Processo de Adaptação:
- [Algoritmo Apriori para mineração de regras de associação combinado com grafo de conhecimento] (Métricas: Nível de Conhecimento Cognitivo (Fuzzy-CDF), Conjunto de Pontos de Conhecimento Não Dominados): Geração automatizada de uma sequência personalizada de pontos de conhecimento adequada ao perfil de lacunas de aprendizado do aluno.
- [Algoritmo de Enxame de Partículas Binário com inicialização caótica (NFSBPSO), estratégia de atualização de piores partículas e perturbação de partículas ótimas] (Métricas: Sequência de Pontos de Conhecimento, Nível Cognitivo do Aluno): Recomendação personalizada de recursos de aprendizagem de música para piano (vídeos, materiais e tarefas) alinhados às necessidades específicas do estudante.
Melhores Adaptações / Resultados:
- Modelo de Ensino Híbrido Múltiplo baseado na Teoria das Inteligências Múltiplas e Sala de Aula Invertida com Recomendações Personalizadas por Algoritmos Evolutivos: A classe experimental apresentou uma média geral de 92.33 pontos (10.21 pontos superior à classe controle). A memória melódica aumentou 18.78% e a habilidade de reconhecimento de notas apresentou diferença média pré/pós-teste de 8.4 pontos (contra 2.6 no grupo controle).

#### 🟠 Anthropic
Processo de Adaptação:
- [Modelo Fuzzy-CDF de quatro camadas, com função logística (tipo Item Response Theory) para o grau de pertinência do aluno a cada conhecimento e distribuição de Bernoulli para a pontuação prevista.] (Métricas: Nível cognitivo do aluno (Fuzzy-CDF), Taxa de descuido (slip) e de acerto por adivinhação (guess), Limiar de conhecimento não dominado (μ) e conjunto de pontos não dominados (ng)): Identificação dos conhecimentos não dominados abaixo do limiar μ, que definem o conjunto ng de pontos a reforçar antes de avançar.
- [Algoritmo Apriori para mineração de itemsets frequentes de conhecimentos não dominados, combinado com um grafo de conhecimento e uma função de relevância R(v) com coeficiente de correlação θ.] (Métricas: Limiar de conhecimento não dominado (μ) e conjunto de pontos não dominados (ng), Grau de similaridade e relevância entre pontos de conhecimento (R(v))): Geração de uma sequência personalizada de pontos de conhecimento até o objetivo, escolhendo em cada passo o nó de maior relevância entre os antecedentes.
- [Algoritmo PSO binário melhorado (NFSBPSO), com inicialização caótica por mapa logístico (μ = 4), atualização da pior partícula com três partículas aleatórias e perturbação da melhor partícula global controlada por avg_r.] (Métricas: Sequência de pontos de conhecimento gerada, Nível cognitivo do aluno (Fuzzy-CDF)): Recomendação de recursos de piano que o aluno ainda não estudou, otimizada pela sequência de conhecimentos e pelo nível cognitivo, com base na biblioteca de recursos.
- [Regra de decisão de estratificação de alunos por perfil de inteligência e análise de correlação de Pearson entre necessidades e objetivos.] (Métricas: Desempenho nas oito dimensões de múltiplas inteligências, Correlação entre necessidades de conteúdo e objetivos de aprendizagem personalizada): Estratificação dos alunos em grupos e envio de tarefas em camadas (layered homework) e de atividades de ensino diferenciadas, conforme perfil e necessidades.
- [Análise de diagnóstico formativo com testes em tempo real e regra de retorno (feedback) condicionada ao desempenho do teste (Timely testing and real-time analysis).] (Métricas: Escore de aprendizagem diferenciada por dimensão (teaching knowledge, teaching skill, teaching process, teaching method, emotional attitude), Pontuação em avaliação de habilidades musicais (sete dimensões)): Ajuste do ensino em sala (solução de dúvidas e destaque de pontos difíceis) e aconselhamento pós-aula de acordo com os resultados dos testes.
Melhores Adaptações / Resultados:
- Sequência personalizada de conhecimentos com recomendação por PSO binário e Fuzzy-CDF: O artigo não apresenta métricas empíricas de desempenho desse componente (não há avaliação do algoritmo com dados de alunos). Os autores atribuem os ganhos ao modelo híbrido como um todo.
- Modelo híbrido multiplo com sala invertida (pré-aula, em aula e pós-aula) e tarefas estratificadas: Pontuação média de 92,33 na turma experimental contra 82,12 na controle (diferença de 10,21 pontos). Ganhos de 9,74 em arranjo de canções e 11,10 em tocar e cantar. Todas as dimensões de aprendizagem personalizada tiveram p < 0,01.
- Treino de reconhecimento auditivo de notas sem leitura prévia (blind playing e point reading): Diferença média entre pré e pós-teste de 8,4 para a turma experimental contra 2,6 para a controle (Tabela 1). O resumo cita 5,8 pontos como diferença média entre os grupos, o que é inconsistente com a tabela.
- Desenvolvimento da inteligência musical e intrapessoal por atividades de sensibilidade a timbre, altura e métrica e integração de sentimentos à execução: Inteligência musical com maior estatística t entre as oito dimensões (t = 5,426; IC 95% [0,351; 0,654]). Inteligência intrapessoal com t = 5,319. Os autores interpretam esses dados como aumento da sensibilidade musical e da compreensão emocional da peça.
- Recursos diversificados de vídeo e materiais de piano para memória melódica e rítmica: Memória melódica foi a dimensão com maior ganho segundo o texto (18,78%), mas a Figura 4 mostra diferença de 15,08 pontos (95,37 contra 80,29), o que não confere com o percentual reportado. Auditiva foi a menor, com 9,21% no texto, enquanto a figura indica 7,71.

### Q3 — Principais desafios e benefícios (pedagogia e engenharia)

#### 📘 Extração Manual
* **Beneficios:**
  - Pedagogico: Ganhos estatisticamente significativos em relacao ao ensino tradicional (media final de 92,33 vs. 82,12 pontos; ganho de 10,21 pontos). Melhora substancial em arranjo de cancoes (+9,74 pts), tocar e cantar (+11,10 pts) e reconhecimento de notas (diferenca media de 8,4 no grupo experimental vs. 2,6 no controle). Estimula a sensibilidade ao timbre, altura e compasso.
  - Engenharia/Sistemas: Integracao bem-sucedida entre diagnostico cognitivo probabilistico/fuzzy (Fuzzy-CDF), mineracao de regras de associacao (Apriori) e busca heuristica (PSO) para recomendacao automatizada.
* **Desafios:**
  - Pedagogico: O modelo tradicional de sala de aula invertida costuma gerar descompasso entre o ensino do professor e a aprendizagem autônoma do aluno caso nao haja um suporte adaptativo preciso; o ensino de piano exige coordenacao motora fina e percepcao auditiva dificeis de isolar digitalmente.
  - Engenharia/Sistemas: Tratamento da incerteza e ruido nas respostas dos alunos (chute e descuido); convergencia prematura em minimos locais no algoritmo de enxame de particulas (resolvida pela adicao de perturbacoes estocasticas); complexidade computacional para associar grafos de conhecimento musical a perfis individuais em tempo util.

#### 🔷 Gemini
Benefícios: O modelo híbrido promoveu melhoria significativa nas habilidades musicais, aumento do engajamento emocional, personalização eficiente dos conteúdos conforme a dificuldade e profundidade desejadas, e estímulo ao pensamento independente por meio da sala de aula invertida.
Desafios e Limitações: O estudo não relata explicitamente limitações técnicas ou computacionais no artigo, focando nos resultados positivos da implementação prática em uma instituição.

#### 🟠 Anthropic
Benefícios: Os autores relatam melhora na harmonia, arranjo de canções, tocar e cantar, teoria musical, escuta, memória rítmica e melódica; maior capacidade de reconhecimento de notas sem leitura prévia; sensibilidade a timbre, altura e métrica; maior integração emocional com a música; aprendizagem personalizada com alto grau de significância em todas as dimensões; alinhamento entre necessidades de conteúdo e objetivos de aprendizagem (correlações entre 0,711 e 0,902); aumento da autoeficácia, confiança e interesse; e estímulo à autonomia por meio da sala invertida e de discussões em grupo. Tecnicamente, propõe um pipeline integrado de diagnóstico (Fuzzy-CDF), mineração de sequência (Apriori), e recomendação otimizada (PSO binário caótico).
Desafios e Limitações: Amostra pequena e de uma única instituição (60 alunos por turma; 10 por subgrupo no teste de notas). Ausência de avaliação empírica do sistema de recomendação e dos parâmetros do Fuzzy-CDF. Inconsistências numéricas entre texto, resumo, figura e tabelas (diferença de 5,8 versus 8,4; percentuais de memória melódica e auditiva; colunas pré e pós-teste com rótulos possivelmente invertidos na Tabela 1). Falta de detalhamento sobre o instrumento psicométrico, a validação do questionário e o controle de variáveis de confusão. Os dados são relatados como média e teste t, sem tamanho de efeito. Há erros de tradução e de nomenclatura nas inteligências (museológica em vez de natur

### Q4 — Contemplação de estudantes neurodivergentes

#### 📘 Extração Manual
_Vazio_

#### 🔷 Gemini
Não abordado

#### 🟠 Anthropic
Não informado

---

## Artigo 25 — 25 An intelligent tutoring system for new student model using fuzzy soft set-based hybrid optimization algorithm.pdf

* **Referência Manual:** `referencia/extracoes_manuais/artigo_25.md`
* **Gemini:** Não atendeu ao critério inclusivo I04 (Nível: Ruim); Não atendeu ao critério inclusivo I05 (Nível: Ruim)
* **Anthropic:** Não atendeu ao critério inclusivo I04 (Nível: Ruim)

### Q1 — Métricas, logs, dados de interação e relação com a TIM

#### 📘 Extração Manual
Não faz extração de métricas,
usa um dataset constituido por um conjunto de dados composto por 17 atributos (estilos de pensamento, inteligências múltiplas e traços de personalidade),
não existindo qualquer rastreio de cliques, tempo de acesso ou interação num ambiente virtual de aprendizagem para este modelo em particular.

#### 🔷 Gemini
_Indisponível (Não atendeu ao critério inclusivo I04 (Nível: Ruim); Não atendeu ao critério inclusivo I05 (Nível: Ruim))_

#### 🟠 Anthropic
_Indisponível (Não atendeu ao critério inclusivo I04 (Nível: Ruim))_

### Q2 — Processamento dos dados para personalização e adaptação

#### 📘 Extração Manual
Na fase de Fuzzificação, os valores brutos ou precisos (crisp) dos dados psicológicos de entrada são convertidos em variáveis linguísticas ou graus de pertinência, dando origem a conjuntos fuzzy,
seguidamente, o modelo utiliza estes conjuntos fuzzy para formular os chamados conjuntos fuzzy soft,
na fase de redução de atributos, o sistema submete os dados a um algoritmo de otimização híbrido denominado HFPSGWO (que funde a Otimização por Enxame de Partículas com a Otimização por Alcateia de Lobos Cinzentos) para detetar interdependências complexas e eliminar parâmetros redundantes sem perder os traços vitais,
por fim, com base no conjunto de atributos reduzidos, o modelo calcula o "rank" (classificação) dos estudantes para avaliar as suas capacidades de pensamento e potencial bio-psicológico antes da aprendizagem, permitindo que o Sistema de Tutoria Inteligente (ITS) consiga efetuar as decisões adequadas em torno dos percursos educativos.

#### 🔷 Gemini
_Indisponível (Não atendeu ao critério inclusivo I04 (Nível: Ruim); Não atendeu ao critério inclusivo I05 (Nível: Ruim))_

#### 🟠 Anthropic
_Indisponível (Não atendeu ao critério inclusivo I04 (Nível: Ruim))_

### Q3 — Principais desafios e benefícios (pedagogia e engenharia)

#### 📘 Extração Manual
Gerar um "rank" de alunos a partir de dados comportamentais é uma tarefa altamente complexa devido à abundância de atributos psicológicos,
se a redução destes dados for feita sem considerar a elevada interdependência e a incerteza das variáveis psicométricas, ocorre a perda de informações cruciais que afetam a exatidão da classificação final,
o próprio volume da geração maciça de dados em plataformas educacionais constitui um obstáculo exigente,
correlacionar a teoria das Inteligências Múltiplas com estilos de aprendizagem permite que os estudantes expandam a sua base cognitiva, conectando novas informações com mais eficácia.

#### 🔷 Gemini
_Indisponível (Não atendeu ao critério inclusivo I04 (Nível: Ruim); Não atendeu ao critério inclusivo I05 (Nível: Ruim))_

#### 🟠 Anthropic
_Indisponível (Não atendeu ao critério inclusivo I04 (Nível: Ruim))_

### Q4 — Contemplação de estudantes neurodivergentes

#### 📘 Extração Manual
_Vazio_

#### 🔷 Gemini
_Indisponível (Não atendeu ao critério inclusivo I04 (Nível: Ruim); Não atendeu ao critério inclusivo I05 (Nível: Ruim))_

#### 🟠 Anthropic
_Indisponível (Não atendeu ao critério inclusivo I04 (Nível: Ruim))_

---

## Artigo 27 — 27 Serious_Games_and_Their_Effect_Improving_Attention.pdf

* **Referência Manual:** `referencia/extracoes_manuais/artigo_27.md`
* **Gemini:** Aprovado (9.25/10)
* **Anthropic:** Não atendeu ao critério inclusivo I05 (Nível: Ruim)

### Q1 — Métricas, logs, dados de interação e relação com a TIM

#### 📘 Extração Manual
Número de respostas corretas,
o tempo de jogo,
a precisão do usuário nos diferentes minijogos,
o método Tree of Intelligences (ToI) capta essas interações em tempo real para alimentar um algoritmo capaz de medir o desempenho e modelar o perfil de inteligências do indivíduo.

#### 🔷 Gemini
Inventário de Métricas:
- D2 Quality of Attention (D2-TOT): Medida geral de desempenho e qualidade da atenção, calculada pelo total de respostas menos a soma dos erros de omissão e comissão. (Uso: Teste de atenção seletiva e concentração (D2 Attention Test) aplicado pré e pós-intervenção.)
- D2 Concentration (D2-CON): Medida específica de atenção sustentada ou concentração, calculada pelo total de respostas corretas menos as comissões. (Uso: Teste de atenção seletiva e concentração (D2 Attention Test) aplicado pré e pós-intervenção.)
- D2 Correct Responses (D2-CR): Medida de precisão de desempenho, avaliando o número de respostas corretas na identificação de estímulos relevantes. (Uso: Teste de atenção seletiva e concentração (D2 Attention Test) aplicado pré e pós-intervenção.)
- EDAH Attention Deficit Symptoms (EDAH-AD): Subescala da escala EDAH para avaliar sintomas de déficit de atenção baseados no DSM-5. (Uso: Questionário de observação preenchido pelas famílias (avaliação comportamental pré e pós-intervenção).)
- EDAH Hyperactivity/Impulsivity Symptoms (EDAH-H/I): Subescala da escala EDAH para avaliar sintomas de hiperatividade e impulsividade. (Uso: Questionário de observação preenchido pelas famílias (avaliação comportamental pré e pós-intervenção).)
- EDAH ADHD Total (EDAH-ADHD): Escore total da escala EDAH combinando déficit de atenção e hiperatividade/impulsividade. (Uso: Questionário de observação preenchido pelas famílias (avaliação comportamental pré e pós-intervenção).)
Relação com a TIM:
- D2 Quality of Attention (D2-TOT), D2 Concentration (D2-CON) e D2 Correct Responses (D2-CR) -> [Espacial/Visual, Lógico-Matemática, Musical, Corporal-Cinestésica, Linguística, Interpessoal, Intrapessoal, Naturalista]: O método Tree of Intelligences (ToI) utiliza 10 sub-jogos que cobrem as 8 inteligências de Gardner. Os testes de atenção mensuram o desempenho cognitivo que se beneficia quando os alunos utilizam suas áreas fortes (diferentes inteligências como rotas de acesso) para superar déficits atencionais e resolver problemas nos jogos.

#### 🟠 Anthropic
_Indisponível (Não atendeu ao critério inclusivo I05 (Nível: Ruim))_

### Q2 — Processamento dos dados para personalização e adaptação

#### 📘 Extração Manual
Processados por um algoritmo que traça o perfil de inteligências do jogador,
utiliza esses dados para fornecer informações contínuas sobre o perfil do aluno e oferecer pistas ("clues" ou "advice") que ajudam a fortalecer as áreas em que o aluno tem facilidade,
utilizando essas habilidades como base para compensar e melhorar as áreas mais fracas de forma simultânea.

#### 🔷 Gemini
Processo de Adaptação:
- [Algoritmo baseado na metodologia Tree of Intelligences (ToI) que mede o aproveitamento do jogador em tempo real.] (Métricas: Desempenho do jogador em tempo real nos sub-jogos, Perfil de inteligências múltiplas): O sistema fornece informações sobre o perfil de inteligências do usuário e recomenda orientações para fortalecer áreas fortes e compensar áreas mais fracas de forma simultânea.
Melhores Adaptações / Resultados:
- Uso de jogos sérios baseados na Teoria das Inteligências Múltiplas divididos por faixa etária ('Boogies Academy' para crianças e 'Cuibrain' para adolescentes): O grupo experimental apresentou melhorias estatisticamente significativas nas medidas de desempenho de atenção (D2-TOT, D2-CON e D2-CR) em comparação ao grupo controle, com tamanhos de efeito grandes, destacando-se a precisão (respostas corretas).

#### 🟠 Anthropic
_Indisponível (Não atendeu ao critério inclusivo I05 (Nível: Ruim))_

### Q3 — Principais desafios e benefícios (pedagogia e engenharia)

#### 📘 Extração Manual
Permite a criação de um design instrucional de videogames comerciais com objetivos pedagógicos bem definidos sem sacrificar o entretenimento,
o uso de narrativas atrativas aumenta o nível de engajamento do aluno, o que garante a imersão, melhora o esforço motivacional, as emoções positivas e o desempenho atencional,
o principal desafio teórico e de campo reportado é que ainda há poucas pesquisas estabelecendo a relação entre videogames, inteligências múltiplas e processos de aprendizagem,
a avaliação da eficácia apresenta divergências, pois encontrou-se uma baixa correspondência entre os ganhos medidos por testes de desempenho e as melhorias comportamentais relatadas no cotidiano pelos pais.

#### 🔷 Gemini
Benefícios: Os principais benefícios pedagógicos e técnicos incluem o aumento significativo na atenção seletiva, concentração e precisão visual em estudantes com dificuldades de aprendizagem (TDAH e distúrbios específicos de aprendizagem), além do alto engajamento proporcionado pela mecânica de jogos sérios estruturados em múltiplas inteligências.
Desafios e Limitações: Tamanho de amostra pequeno, natureza heterogênea da amostra, ausência de um grupo controle sem dificuldades de aprendizagem, falta de medidas de acompanhamento de longo prazo (follow-up) e ausência de relatórios de múltiplos informantes (como professores).

#### 🟠 Anthropic
_Indisponível (Não atendeu ao critério inclusivo I05 (Nível: Ruim))_

### Q4 — Contemplação de estudantes neurodivergentes

#### 📘 Extração Manual
_Vazio_

#### 🔷 Gemini
Abordado explicitamente. O estudo foca em estudantes diagnosticados com Transtorno do Déficit de Atenção com Hiperatividade (TDAH) e Distúrbio Específico de Aprendizagem (SLD), utilizando critérios diagnósticos do DSM-5 e escalas específicas (EDAH, WISC-IV).

#### 🟠 Anthropic
_Indisponível (Não atendeu ao critério inclusivo I05 (Nível: Ruim))_

---

## Artigo 34 — 34 Multiple intelligences and video games Assessment and intervention with TOI software.pdf

* **Referência Manual:** `referencia/extracoes_manuais/artigo_34.md`
* **Gemini:** Aprovado (10.00/10)
* **Anthropic:** Não atendeu ao critério inclusivo I05 (Nível: Ruim)

### Q1 — Métricas, logs, dados de interação e relação com a TIM

#### 📘 Extração Manual
Extrai e analisa dados no final de cada sessão,
incluindo o número de sucessos (acertos) e erros,
o tempo total de jogo,
a precisão do jogador,
os elementos de gamificação ("gamma elements", como troféus e moedas virtuais recolhidos).

#### 🔷 Gemini
Inventário de Métricas:
- Successes (Sucessos / Acertos): Número total de respostas corretas ou acertos obtidos pelo jogador ao resolver os desafios propostos em cada jogo. (Uso: Coletado internamente pelo software e exibido em tempo real na interface para fins de gamificação e avaliação de desempenho.)
- Errors (Erros): Número total de respostas incorretas ou falhas cometidas pelo jogador durante a execução dos desafios. (Uso: Registrado pelo algoritmo para calcular a precisão e ajustar a dificuldade, diminuindo o tempo de jogo restante em caso de erro.)
- Total playing time (Tempo total de jogo): Duração total da sessão de jogo, iniciada em 60 segundos e modulada dinamicamente pelo desempenho. (Uso: Monitorado internamente; aumenta com respostas corretas e diminui com erros, determinando a persistência e o tempo de reação.)
- Accuracy (Precisão): Taxa ou índice percentual de acertos em relação ao total de interações ou tentativas realizadas pelo jogador. (Uso: Calculada pelo sistema para avaliar o nível de acurácia e o domínio da habilidade correspondente ao teste.)
- Gamma elements (Elementos de gamificação): Contagem de troféus, moedas virtuais e pontuações ponderadas acumuladas pelo usuário. (Uso: Utilizados para engajamento e reforço positivo na interface do usuário através de mecânicas de gamificação.)
Relação com a TIM:
- Successes em 'Mathlon' -> [Lógico-Matemática, Espacial/Visual]: Mede a capacidade de resolver problemas matemáticos e realizar operações aritméticas mentais sob restrição de tempo, ativando principalmente a inteligência lógico-matemática.
- Successes em 'Blu's garage' e 'Cleaning robots' -> [Lógico-Matemática, Espacial/Visual, Corporal-Cinestésica, Naturalista]: Mede a habilidade de categorização baseada em formas geométricas e classificação de resíduos, relacionando-se com o raciocínio lógico e a percepção visual/motora.
- Successes em 'Mecaboom' e 'Letter soup' -> [Verbal-Linguística, Espacial/Visual]: Avaliam o reconhecimento de rotas lexicais, atenção seletiva e rastreamento visual através da digitação e localização de palavras, ativando a inteligência verbal-linguística.
- Successes e Tempo em 'Yog's Band' e 'Musical drops' -> [Musical, Lógico-Matemática, Verbal-Linguística]: Mensuram a memória auditiva, percepção de tons e sensibilidade ao ritmo ao identificar instrumentos e padrões sonoros.
- Accuracy em 'Say cheese' -> [Interpessoal, Intrapessoal, Espacial/Visual, Verbal-Linguística]: Mede a identificação correta de emoções e estados de humor de personagens, refletindo empatia e inteligência social/interpessoal.
- Successes em 'Lunch time' -> [Corporal-Cinestésica, Espacial/Visual]: Mede a velocidade de reação e coordenação visomotora ao coletar e servir pratos rapidamente.

#### 🟠 Anthropic
_Indisponível (Não atendeu ao critério inclusivo I05 (Nível: Ruim))_

### Q2 — Processamento dos dados para personalização e adaptação

#### 📘 Extração Manual
O sistema processa os dados estabelecendo uma pontuação ponderada que depende de o jogo mobilizar uma dada inteligência de forma primária ou secundária,
a pontuação é comparada em tempo real com o registo de outros utilizadores, originando percentis e um gráfico que mostra as inteligências mais e menos desenvolvidas,
a partir deste perfil, o software fornece feedback com conselhos e recomendações para potenciar as áreas fortes e melhorar as fracas, sugerindo o uso de atividades complementares (analógicas e digitais).

#### 🔷 Gemini
Processo de Adaptação:
- [Algoritmo de inferência baseado em regras de contagem de acertos e erros, ajustando o cronômetro e a velocidade de aparecimento dos objetos.] (Métricas: Successes, Errors): O tempo de duração do jogo (inicialmente 60 segundos) aumenta em resposta a acertos e diminui em resposta a erros, moldando a dificuldade da sessão em tempo real.
- [Algoritmo de pontuação ponderada do TOI Method cruzado com o banco de dados de desempenho normativo de outros usuários.] (Métricas: Successes ponderados por jogo, Erros, Tempo): Geração em tempo real do perfil de inteligências do usuário (gráfico de barras e percentis), exibindo áreas fortes e fracas e fornecendo recomendações de atividades complementares analógicas e digitais.
Melhores Adaptações / Resultados:
- Integração de mecânicas de jogos sérios (serious games) com design instrucional fundamentado na Teoria das Inteligências Múltiplas.: O estudo comprovou que 9 de 10 jogos apresentaram distribuição normal nas métricas da amostra (372 alunos), indicando que o nível de dificuldade e o design pedagógico são adequados para crianças de 5 a 9 anos, gerando alto engajamento sem que os alunos percebam que estão sendo avaliados.

#### 🟠 Anthropic
_Indisponível (Não atendeu ao critério inclusivo I05 (Nível: Ruim))_

### Q3 — Principais desafios e benefícios (pedagogia e engenharia)

#### 📘 Extração Manual
Videojogos e técnicas de gamificação proporciona um ambiente de aprendizagem natural e motivador, onde a avaliação ocorre sem que os alunos tenham a perceção de estarem a ser testados,
permite também introduzir objetivos educativos sem sacrificar o entretenimento,
revelou-se o desafio de ajustar a dificuldade mecânica de certos jogos (como o "Electric colours" e o "Mathlon") para garantir uma distribuição normal dos resultados e evitar enviesamentos de género,
os autores relatam uma grande dificuldade em avaliar as inteligências intra e interpessoal através do software,
o desafio de validar as métricas psicometricamente (através de testes test-retest) e a necessidade de criar programas analógicos complementares para assegurar uma intervenção fiável.

#### 🔷 Gemini
Benefícios: O software TOI proporciona uma avaliação contínua, sistemática, dinâmica e motivadora das inteligências múltiplas em tempo real, servindo tanto como instrumento diagnóstico quanto como base para intervenções personalizadas. Do ponto de vista técnico, a ferramenta é multiplataforma (iOS, Android e Windows 10) e integra elementos de gamificação (troféus, moedas e feedback visual por percentis).
Desafios e Limitações: A necessidade de validação psicométrica formal da ferramenta; a limitação de amostra restrita a escolas privadas (potencial viés de amostragem); a dificuldade técnica em avaliar de forma robusta as inteligências inter e intrapessoal (apenas um jogo as aborda); e a assimetria negativa identificada no jogo 'Electric colours', exigindo ajustes futuros de design.

#### 🟠 Anthropic
_Indisponível (Não atendeu ao critério inclusivo I05 (Nível: Ruim))_

### Q4 — Contemplação de estudantes neurodivergentes

#### 📘 Extração Manual
_Vazio_

#### 🔷 Gemini
Não abordado no escopo atual do artigo, embora os autores citem explicitamente no final do trabalho o objetivo futuro de verificar a validade e confiabilidade do TOI para intervenção com grupos com necessidades educacionais específicas, como altas capacidades ou TDAH.

#### 🟠 Anthropic
_Indisponível (Não atendeu ao critério inclusivo I05 (Nível: Ruim))_

---

## Artigo 39 — Optimization of Self-Learning in Computer Engineering Courses: An Intelligent Software System Supported by Artificial Neural Network and Vortex Optimization Algorithm

* **Referência Manual:** `referencia/extracoes_manuais/artigo_39.md`
* **Gemini:** Aprovado (10.00/10)
* **Anthropic:** Aprovado (7.75/10)

### Q1 — Métricas, logs, dados de interação e relação com a TIM

#### 📘 Extração Manual
* **Origem dos dados:** Sistema de software educacional inteligente em nuvem desenvolvido em ASP.NET MVC e C#, voltado ao autoestudo (self-learning) em cursos de Engenharia de Computacao [1, 3].
* **Instrumento de avaliacao da TIM:**
  - Utiliza o teste psicometrico padronizado RIMI (The Rogers Indicator of Multiple Intelligences) composto por 56 afirmacoes (7 afirmacoes para cada uma das 8 inteligencias de Gardner), respondidas em escala Likert de 5 pontos: 1 (Raramente), 2 (Ocasionalmente), 3 (As vezes), 4 (Geralmente) e 5 (Quase sempre) [4, 5].
  - Permite a insercao de novas afirmacoes e dados de treino complementares pela interface do professor [5, 6].
* **Metricas de interacao e logs extraidos pelo sistema:**
  - Respostas pontuais e pontuacoes obtidas no teste RIMI [4, 5].
  - Tempo decorrido (elapsed time) na visualizacao dos materiais de estudo [7, 8].
  - Frequencia/numero de visualizacoes de cada material pelo aluno [7].
  - Feedback de pertinencia em tempo real: o aluno registra a adequacao do material ao seu perfil por meio de 3 botoes na interface ("I Approve", "No Idea" e "Disapprove") antes de avancar [9].
  - Desempenho academico formal: notas obtidas nos exames intermediarios (visa - peso 40%) e finais (final - peso 60%) [10].
* **Metadados dos materiais:**
  - Os professores associam a cada recurso educacional cadastrado (textos, imagens, ferramentas interativas/animacoes, videos e audios) valores de 0 a 100 para cada uma das 8 inteligencias da TIM [6, 7].

#### 🔷 Gemini
Inventário de Métricas:
- Níveis de Inteligências Múltiplas (RIMI Test): Avaliação dos perfis e pontuações do estudante nas 8 inteligências múltiplas de Gardner (Linguística, Musical, Lógico-Matemática, Espacial, Corporal-Cinestésica, Intrapessoal, Interpessoal, Naturalista) em uma escala numérica de 0 a 100. (Uso: Coletado por meio de questionário psicométrico (The Rogers Indicator of Multiple Intelligences - RIMI) contendo 56 declarações respondidas em escala Likert de 5 pontos.)
- Feedback de Pertinência de Material: Avaliação subjetiva do aluno sobre o grau de adequação do material didático fornecido em relação aos seus interesses e dominância de inteligência. (Uso: Coletado por meio de botões na interface do software ('I Approve', 'No Idea', 'Disapprove') exibidos após a visualização de cada material de estudo.)
- Notas de Desempenho Acadêmico (Sucesso Escolar): Mensuração do rendimento acadêmico dos estudantes nas disciplinas técnicas avaliadas (Programação Orientada a Objetos, Estruturas de Dados e Modelos, Redes de Computadores). (Uso: Calculado através de avaliações institucionais formais (somatório de 40% da nota da prova parcial/visa e 60% da nota do exame final), considerando aprovados os alunos com média igual ou superior a 60.)
- Erro Quadrático Médio (MSE) para Treinamento de IA: Métrica de desempenho técnico utilizada para avaliar a precisão do modelo de inteligência artificial durante o treinamento e validação. (Uso: Calculada estatisticamente comparando os valores de saída obtidos pela rede neural artificial em relação aos valores de saída desejados/esperados no conjunto de dados.)
Relação com a TIM:
- Níveis de Inteligências Múltiplas (RIMI Test) -> [Linguística, Musical, Lógico-Matemática, Espacial, Corporal-Cinestésica, Intrapessoal, Interpessoal, Naturalista]: O questionário RIMI mapeia diretamente os escores dos estudantes nas 8 inteligências múltiplas de Gardner, que são utilizados pelo sistema inteligente para correlacionar o perfil do aluno com as tags de inteligência associadas a cada material didático pelos professores.

#### 🟠 Anthropic
Inventário de Métricas:
- Escala de Inteligências Múltiplas (RIMI - Rogers Indicator of Multiple Intelligences): Questionário psicométrico do tipo survey com 56 afirmações (7 por inteligência), respondidas em escala Likert de 5 pontos (1 Rarely a 5 Almost always). Mede a predominância relativa de cada uma das oito inteligências do estudante. (Uso: Aplicada aos estudantes do grupo experimental dentro da plataforma (tela 'RIMI - Test' com navegação por statement e botões de resposta). As respostas são a entrada da rede neural (56 neurônios na camada de entrada) para estimar o perfil de inteligências do aluno.)
- Níveis de inteligência por tipo (0 a 100): Pontuação estimada para cada uma das oito inteligências, indicando o grau de predominância do estudante ou a adequação de um material a cada tipo de inteligência. (Uso: Saída da ANN (8 neurônios na camada de saída) treinada pelo VOA. Os níveis do aluno são comparados com os níveis definidos pelo professor em cada material (também na escala 0-100) para calcular o percentual de escolha do material. Os valores aparecem no painel 'Active Multiple Intelligence Levels' do acompanhamento do estudante.)
- Erro Quadrático Médio (MSE) de treinamento e validação: Métrica de erro entre a saída obtida e a saída desejada do modelo, calculada como média dos quadrados das diferenças (Equação 5). (Uso: Usada na avaliação técnica offline com três conjuntos de amostra (181, 210 e 240 linhas) para comparar o treinamento da ANN pelo VOA com PSO, GA, CS, FA e BA (Tabela 3). Não foi coletada em uso real com estudantes.)
- Nota final do curso e situação de aprovação: Desempenho acadêmico agregado, composto por 40% da nota de prova (visa) e 60% da nota de exame final; aprovação com nota maior ou igual a 60. (Uso: Teste de conhecimento institucional usado no grupo experimental (65 alunos) e no grupo controle (65 alunos) em três disciplinas: Programação Orientada a Objetos, Estruturas de Dados e Modelos e Redes de Computadores. Os dados foram reportados como número de aprovados, média, mediana e desvio padrão (Tabela 4).)
- Feedback de pertinência do material: Avaliação subjetiva do estudante sobre a adequação de cada material recebido ao seu interesse e às suas inteligências dominantes, com três opções: Approve, No Idea e Disapprove. (Uso: Botões exibidos na interface do estudante antes de passar para o próximo material. Os votos foram contabilizados por tipo de inteligência (Figura 11), servindo como medida indireta da acurácia da escolha de materiais pelo mecanismo ANN-VOA.)
- Número de visualizações do material: Contagem de quantas vezes um material foi exibido, usada como fator de exposição e de diversidade na seleção. (Uso: Registro de log do sistema. O número de visualizações é um dos fatores considerados no cálculo do percentual de escolha do material, junto com a singularidade do tipo de material.)
- Questionário de satisfação e percepção do estudante: Instrumento de autorrelato com 14 afirmações em escala Likert de 5 pontos (1 Totalmente discordo a 5 Totalmente concordo), cobrindo prazer, interesse, facilidade de aprendizagem, melhoria do desempenho, usabilidade e utilidade do software. (Uso: Aplicado aos 65 alunos do grupo experimental ao final do semestre, com 65 respondentes (Tabela 5).)
- Comentários abertos dos estudantes: Dados qualitativos sobre percepções, sugestões e sentimentos em relação ao processo de aprendizagem. (Uso: Frases escritas pelos estudantes logo após o preenchimento do questionário. Foram listadas como citações ilustrativas e usadas para discussão, sem análise de conteúdo sistemática.)
- Painel de acompanhamento do estudante (Student Tracking): Indicadores de acompanhamento pelo professor, como total de estudantes, número de testes RIMI concluídos, disciplinas cursadas e disciplinas realizadas. (Uso: Tela do professor que mostra estes contadores e os níveis de inteligência de cada aluno (Figura 7). Não há análise estatística específica desses indicadores no artigo.)
- Tempo decorrido (Elapsed Time) e data/hora de uso: Registro de tempo de permanência em um material ou sessão de estudo. (Uso: Aparece apenas nas capturas de tela das interfaces do professor e do estudante (Figuras 5 e 6). O artigo não reporta análise desses dados.)
- Parâmetros de treinamento do VOA (número de partículas, iterações, vorticidade e taxa de eliminação): Configurações do algoritmo de otimização usado para ajustar pesos e vieses da ANN, em formato vetorial. (Uso: Valores padrão definidos na Tabela 2 (50 partículas, 2000 iterações, vorticidade inicial 0,50, máximo e mínimo 7,0 e -7,0, e taxa de eliminação 50). Foram usados no treinamento da ANN e não são métricas de desempenho do aluno.)
Relação com a TIM:
- Escala de Inteligências Múltiplas (RIMI) -> [Linguística, Lógico-Matemática, Espacial/Visual, Musical, Corporal-Cinestésica, Interpessoal, Intrapessoal, Naturalista]: Instrumento que operacionaliza diretamente a TIM de Gardner. Cada uma das oito inteligências é medida por sete afirmações, o que permite estimar o perfil individual. Por exemplo, a afirmação 44 ('I can see patterns and relationships...') está associada à inteligência lógico-matemática ou espacial, e as demais afirmações foram distribuídas entre as oito inteligências.
- Níveis de inteligência por tipo (0 a 100) -> [Linguística, Lógico-Matemática, Espacial/Visual, Musical, Corporal-Cinestésica, Interpessoal, Intrapessoal, Naturalista]: Representação numérica do perfil de inteligências do estudante e do material. Permite comparar a predominância do aluno em cada inteligência com a do conteúdo, o que torna a TIM operacional na seleção de materiais. Os autores afirmam que o sistema personaliza materiais por inteligência, como textos com mais elementos linguísticos ou materiais musicais.
- Feedback de pertinência do material -> [Linguística, Lógico-Matemática, Espacial/Visual, Musical, Corporal-Cinestésica, Interpessoal, Intrapessoal, Naturalista]: Os votos de aprovação foram agregados por tipo de inteligência do material. Os autores reportam 164 aprovações para linguística, 55 para musical, 141 para lógico-matemática, 102 para espacial, 46 para corporal-cinestésica, 71 para intrapessoal, 80 para interpessoal e 70 para naturalista. Essa distribuição indica em quais inteligências a adequação percebida foi maior ou menor, mas o artigo não discute a diferença entre elas.
- Erro Quadrático Médio (MSE) de treinamento e validação -> []: Não há relação direta com inteligências múltiplas. É uma métrica técnica que avalia a qualidade do modelo ANN-VOA na predição dos níveis de inteligência, sendo uma condição para que a TIM seja operacionalizada com precisão.
- Nota final do curso e situação de aprovação -> []: Não há mapeamento direto com a TIM. É um indicador de desempenho acadêmico geral. O artigo não relaciona os ganhos de nota a inteligências específicas, o que representa uma lacuna para a análise de adaptação segundo a TIM.
- Número de visualizações do material -> []: Não há relação direta com inteligências. É um fator de exposição e diversificação usado no algoritmo de escolha de materiais, para evitar repetições e favorecer a singularidade do tipo de material.
- Questionário de satisfação e percepção do estudante -> [Interpessoal, Intrapessoal]: Parte das afirmações trata de motivação, autoconfiança e autoconhecimento do estudante (ex.: 'I feel encouraged for my next courses'), o que se associa às dimensões intrapessoal e interpessoal. A maioria dos itens, porém, é sobre usabilidade e satisfação, sem relação direta com a TIM.
- Comentários abertos dos estudantes -> [Interpessoal]: Os comentários sobre desejo de interação com outros usuários e de recursos sociais remetem à inteligência interpessoal, que é a capacidade de se relacionar com os outros. Esse aspecto é apontado como sugestão de melhoria, não como resultado medido.
- Painel de acompanhamento do estudante (Student Tracking) -> [Intrapessoal]: O painel dá ao professor visibilidade do perfil intrapessoal e dos demais perfis de inteligência do aluno, permitindo acompanhamento individualizado. Não há análise dos dados específicos desse painel no artigo.
- Tempo decorrido (Elapsed Time) e data/hora de uso -> []: Não há relação com a TIM. É um dado de registro de atividade, sem interpretação no artigo.
- Parâmetros de treinamento do VOA -> []: Não há relação com a TIM. São configurações de algoritmo de otimização, e não medidas do estudante.

### Q2 — Processamento dos dados para personalização e adaptação

#### 📘 Extração Manual
* **Arquitetura de Inteligencia Artificial Hibrida (ANN + VOA):**
  1. Modelo de Rede Neural Artificial (ANN): A topologia padrao conta com 56 neuronios na camada de entrada (um para cada questao do RIMI), 2 camadas ocultas com 30 neuronios cada (funcao de ativacao sigmoidal) e 8 neuronios na camada de saida, que geram escores de 0 a 100 para cada tipo de inteligencia [5, 8, 11].
  2. Treinamento pelo Algoritmo de Otimizacao de Vortice (VOA): Em vez da retropropagacao tradicional (Back-Propagation), o VOA (algoritmo bio-inspirado de enxame) e utilizado para ajustar os pesos e bias da rede neural [5, 12]. Ele minimiza o Erro Quadratico Medio (MSE) com alta velocidade computacional e evita minimos locais por meio da eliminacao de particulas fracas e convergencia dinamica de vortice [5, 13, 14].
  3. Mecanismo Inteligente de Correspondencia (Material-Student Matching): O sistema compara o vetor dos niveis de inteligencia do aluno gerado pela ANN com os valores atribuidos aos materiais didaticos cadastrados [7].
  4. Calculo da porcentagem de escolha: Considera a similaridade dos niveis de inteligencia, diferencas entre os mesmos tipos de inteligencia, frequencia de visualizacoes previas e singularidade do formato do conteudo para recomendar e exibir o material mais adequado ao aluno [7].

#### 🔷 Gemini
Processo de Adaptação:
- [Rede Neural Artificial (ANN) treinada pelo Algoritmo de Otimização por Vórtice (Vortex Optimization Algorithm - VOA)] (Métricas: Níveis de Inteligências Múltiplas (RIMI Test), Tags de Inteligência Múltipla dos Materiais): O sistema compara os escores instantâneos de inteligência múltipla do aluno com os níveis exigidos e definidos pelos professores para cada material didático, selecionando e exibindo na interface os materiais mais ótimos e compatíveis com o perfil do estudante.
Melhores Adaptações / Resultados:
- Personalização dinâmica de materiais didáticos baseada na correspondência entre o perfil de inteligências múltiplas do estudante (via ANN-VOA) e os metadados dos conteúdos (textos, vídeos, animações, ferramentas interativas e áudios).: O grupo experimental que utilizou o sistema inteligente obteve melhor desempenho em todas as três disciplinas técnicas avaliadas em comparação ao grupo de controle (ex: média de 74.49 vs 52.41 em Programação Orientada a Objetos; 76.17 vs 58.49 em Redes de Computadores), além de altas taxas de aprovação e aprovação majoritária dos materiais na avaliação de pertinência.

#### 🟠 Anthropic
Processo de Adaptação:
- [Rede Neural Artificial (arquitetura 56-30-30-8, função sigmoidal, camada de entrada com 7 afirmações por inteligência) treinada pelo algoritmo de otimização Vortex Optimization Algorithm (VOA), com erro quadrático médio como função objetivo, em substituição ao backpropagation.] (Métricas: Escala de Inteligências Múltiplas (RIMI), Níveis de inteligência por tipo (0 a 100)): Estimação do perfil de inteligências do estudante a partir das respostas ao RIMI. O professor pode ajustar os dados de treinamento e o teste, e a rede é retreinada com atualizações. A saída substitui a simples contagem de pontos, o que caracteriza uma avaliação inteligente das respostas.
- [Regra de similaridade e diferença entre vetores de oito inteligências, comparando o perfil instantâneo do aluno com o de cada material. Os valores de similaridade e de diferença por tipo são combinados em um percentual de escolha calculado para cada material qualificado.] (Métricas: Níveis de inteligência por tipo (0 a 100), Níveis de inteligência atribuídos ao material pelo professor (0 a 100)): Seleção do material que será exibido ao estudante dentro do fluxo de autoaprendizagem. O material com maior percentual de escolha é apresentado, e os empates são resolvidos de forma aleatória. A personalização varia conforme o perfil de inteligências do aluno.
- [Regra de ponderação heurística incluída no cálculo do percentual de escolha, que considera a frequência de exibição e a singularidade do tipo de material (texto, imagem, interativo, vídeo, som).] (Métricas: Número de visualizações do material, Tipo de material (singularidade)): Diversificação da oferta de materiais, reduzindo a repetição de um mesmo conteúdo e favorecendo formatos variados, o que aumenta a chance de atender diferentes inteligências. O artigo não detalha os pesos dessa ponderação.
- [Agregação estatística dos votos por material e por tipo de inteligência, para avaliar a acurácia da correspondência entre material e estudante.] (Métricas: Feedback de pertinência do material (Approve, No Idea, Disapprove)): Não há indicação clara de retroalimentação automática do modelo com esses votos. Ele é usado para avaliar o sistema (avaliação de pertinência), e não para ajustar a seleção em tempo real.
- [Otimização por VOA (população de partículas com vorticidade, atualização de pesos e vieses da ANN, eliminação de partículas normais e reposicionamento aleatório) com critério de parada de 2000 iterações.] (Métricas: Erro Quadrático Médio (MSE)): Ajuste contínuo dos pesos da ANN a cada sessão de treinamento, realizado após atualizações de dados de teste, de treinamento ou manuais pelo professor. A adaptação ocorre no nível do modelo de estimação e não no conteúdo exibido diretamente ao aluno.
Melhores Adaptações / Resultados:
- Treinamento da ANN com VOA para estimar as oito inteligências a partir do RIMI, em vez de backpropagation ou contagem simples de pontos: Na avaliação técnica com três amostras (Tabela 3), o ANN-VOA obteve os menores erros de treinamento e validação em todas as amostras, por exemplo MSE de treinamento de 1,7560e-3 na amostra 1, contra 1,8662e-3 do CS e 2,9803e-2 do PSO. Nas amostras 2 e 3, as diferenças em relação ao CS foram pequenas, mas a favor do VOA.
- Seleção de materiais por similaridade de perfil de inteligências (material versus estudante), com percentual de escolha: Nas avaliações de pertinência, os materiais foram majoritariamente aprovados (por exemplo, 164 aprovações e 6 desaprovações para inteligência linguística; 141 aprovações e 3 desaprovações para lógico-matemática; 102 aprovações e 5 desaprovações para espacial).
- Uso do sistema adaptativo em disciplinas técnicas e abstratas (Programação Orientada a Objetos, Estruturas de Dados e Modelos e Redes de Computadores: undefined

### Q3 — Principais desafios e benefícios (pedagogia e engenharia)

#### 📘 Extração Manual
* **Beneficios:**
  - Pedagogico: Otimizacao comprovada do autoestudo em disciplinas tecnicas abstratas e complexas [1, 15]. O grupo experimental superou significativamente o grupo controle em media final e taxa de aprovacao nas 3 materias testadas: Programacao Orientada a Objetos (media 74,49 vs. 52,41; 49/65 aprovados vs. 30/65), Estruturas de Dados e Modelos (media 61,96 vs. 49,52; 39/65 vs. 27/65) e Redes de Computadores (media 76,17 vs. 58,49; 53/65 vs. 37/65) [9, 16]. Melhora expressiva da autoconfianca e satisfacao dos estudantes [16, 17].
  - Engenharia de Software / IA: O VOA demonstrou convergencia e taxas de erro (MSE) substancialmente menores no treinamento e validacao da rede neural quando comparado a outros algoritmos consagrados (PSO, Algoritmo Genetico, Cuckoo Search, Firefly Algorithm e Bat Algorithm) [18-20]. Arquitetura em C#/ASP.NET MVC modular, veloz e responsiva a dispositivos moveis [3].
* **Desafios:**
  - Engenharia: Necessidade de calibrar a quantidade de neuronios e camadas ocultas para manter a estabilidade do sistema sem elevar o tempo de processamento [8, 11]; dependencia do cadastro e classificacao manual previa dos perfis de inteligencia dos materiais pelos professores [6, 7].
  - Pedagogico: Dependencia de um teste psicometrico longo inicial (56 itens do RIMI), demandando esforco explicito do estudante em vez de uma identificacao passiva invisivel por logs de cliques [4, 5]; ausencia de recursos de interacao social e comunicacao entre os alunos, apontada como uma das principais demandas na pesquisa de feedback [16, 21, 22].

#### 🔷 Gemini
Benefícios: Os principais benefícios reportados incluem a otimização significativa do processo de autoaprendizagem em disciplinas técnicas e abstratas difíceis de engenharia da computação, melhora expressiva no desempenho acadêmico e nas notas dos alunos, aumento da autoconfiança, engajamento e satisfação geral dos estudantes, além de validação técnica superior do algoritmo VOA em comparação com outros algoritmos bioinspirados (PSO, GA, CS, FA, BA).
Desafios e Limitações: O estudo aponta a necessidade de interfaces mais sociais (integração com ferramentas de redes sociais para comunicação entre usuários e professores) e o cuidado metodológico necessário para controlar fatores ambientais externos durante a avaliação experimental de longo prazo.

#### 🟠 Anthropic
Sem dados extraídos.

### Q4 — Contemplação de estudantes neurodivergentes

#### 📘 Extração Manual
_Vazio_

#### 🔷 Gemini
Não abordado

#### 🟠 Anthropic
Não informado

---

## Artigo 43 — Videogames: Multisensory Incentives Boosting Multiple Intelligences in Primary Education

* **Referência Manual:** `referencia/extracoes_manuais/artigo_43.md`
* **Gemini:** Aprovado (9.25/10)
* **Anthropic:** Aprovado (7.25/10)

### Q1 — Métricas, logs, dados de interação e relação com a TIM

#### 📘 Extração Manual
* **Origem dos dados:** Jogo serio/videogame educativo 3D "Naraba World" (Micronet) implementado no 1º ciclo do Ensino Primario (1º e 2º anos) ao longo de 7 meses (25 sessoes semanais de 1 hora) [2-4].
* **Instrumento de avaliacao da TIM (Pre e Pos-teste):**
  - Questionario de Avaliacao das Inteligencias Multiplas de Prieto e Ferrándiz (2001), composto por 80 itens (10 itens para cada uma das 8 inteligencias de Gardner) avaliados em escala de 4 niveis: 1 (Muito baixo), 2 (Baixo), 3 (Alto) e 4 (Muito alto) [4-6].
* **Metricas qualitativas e dados de interacao no jogo:**
  - Grade de analise de conteudo do jogo (Del Moral, 2004) mapeando 40 missoes lúdicas distribuidas em tres areas curriculares: Conhecimento do Meio (19), Matematica (12) e Educacao Artistica (9) [5, 7, 8].
  - Interacoes fisicas e motoras registradas por observacao participante: destreza e precisao motora com perifericos (teclado e mouse), personalizacao e manipulacao de avatar 3D (cabelo, pele, roupas), resolucao de quebra-cabecas rotativos, labirintos e calculos mentais [9-11].
  - Coleta de dados complementares via observacao participante em sala de aula e entrevistas semiestruturadas com as professoras/tutoras [4].
* **Ausencia de telemetria digital:** O videogame nao registra logs automaticos nem armazena telemetria de cliques em banco de dados; a avaliacao da TIM baseia-se no instrumento psicometrico externo e na observacao [4, 5].

#### 🔷 Gemini
Inventário de Métricas:
- Nível de Inteligências Múltiplas: Avaliação do desenvolvimento nas oito inteligências de Gardner medida por questionário validado com escala de 4 pontos (1=muito baixo a 4=muito alto). (Uso: Questionário psicométrico com 80 itens (10 por inteligência) aplicado antes (pre-test) e depois (post-test) da intervenção de 7 meses.)
- Indicadores específicos por inteligência (Cálculo mental, Puzzles, Sequências lógicas): Itens detalhados que compõem as dimensões cognitivas e práticas de cada inteligência no instrumento de avaliação. (Uso: Questionário psicométrico analisado estatisticamente via teste t de Student para comparar grupos experimental e controle.)
Relação com a TIM:
- Nível de Inteligências Múltiplas (Lógico-Matemática) -> [Lógico-Matemática]: Mapeada em missões que envolvem contagem, medidas, cálculos mentais, classificação, sequências lógicas e resolução de quebra-cabeças geométricos.
- Nível de Inteligências Múltiplas (Visual-Espacial) -> [Espacial/Visual]: Mapeada em missões que exigem discriminação visual, manipulação e construção de labirintos/puzzles, edição de avatares e interpretação de gráficos.
- Nível de Inteligências Múltiplas (Corporal-Cinestésica) -> [Corporal-Cinestésica]: Mapeada através do uso preciso de periféricos (teclado e mouse) para simular movimentos, manipulação motora e controle de avatares.
- Nível de Inteligências Múltiplas (Naturalista) -> [Naturalista]: Mapeada em missões de exploração do meio ambiente, ciclos da água, cuidado com plantas e animais, e hábitos de vida saudável.
- Nível de Inteligências Múltiplas (Musical) -> [Musical]: Mapeada em missões de exploração sonora, memorização e repetição de ritmos e melodias associadas a diferentes ilhas do jogo.
- Nível de Inteligências Múltiplas (Interpessoal) -> [Interpessoal]: Mapeada indiretamente através da promoção de comportamentos cooperativos e empatia, com alunos ajudando uns aos outros em missões complexas.

#### 🟠 Anthropic
Inventário de Métricas:
- Nível de Inteligência Múltipla (escore por inteligência, 8 dimensões): Nível autorreferido ou observado de cada uma das oito inteligências de Gardner (linguística, lógico-matemática, visual-espacial, musical, corporal-cinestésica, interpessoal, intrapessoal e naturalista), medido em escala Likert de 4 pontos (1=muito baixo; 2=baixo; 3=alto; 4=muito alto). (Uso: Questionário para Avaliação de Inteligências Múltiplas (Prieto & Ferrándiz, 2001), com 80 itens (10 por inteligência), aplicado como pré-teste (Fase I, outubro) e pós-teste (Fase II, maio) em 101 alunos do 1º e 2º ano do Primeiro Ciclo do Ensino Fundamental (grupo experimental n=81; grupo controle n=20). Os escores foram tratados por médias, desvios-padrão e distribuição percentual por nível.)
- Indicadores específicos de cada inteligência (itens do questionário): Subcomponentes de cada inteligência, como cálculo mental, gosto por quebra-cabeças, classificação, produção de imagens mentais, manipulação motora, empatia e expressão de sensações físicas. (Uso: Análise item a item das Tabelas 7 a 9 (lógico-matemática, visual-espacial e corporal-cinestésica), com distribuição percentual por nível nas duas fases e testes t de Student para os itens com diferença significativa. Também foram analisados itens de linguística, naturalista, interpessoal, musical e intrapessoal, com resultados descritivos.)
- Variáveis sociodemográficas (sexo e série): Variáveis de segmentação da amostra usadas para comparar efeitos por grupo. (Uso: Registro na distribuição da amostra (Tabela 1) e comparação de ganhos entre meninos e meninas e entre 1º e 2º anos. Os autores relatam diferença por sexo apenas em visual-espacial (p<.039) e lógico-matemática (p<.003), com ganhos maiores nas meninas.)
- Engajamento e motivação (dimensão qualitativa): Envolvimento, interesse, prazer e persistência do aluno no jogo, conforme o modelo de Garris, Ahlers e Driskell (2002) citado no artigo. (Uso: Coletado por observação participante e entrevistas semiestruturadas durante a implementação (Figura 1). Não foi reportado instrumento psicométrico específico. Os resultados são descritos de forma narrativa.)
- Comportamento colaborativo e ajuda entre pares: Frequência de auxílio mútuo entre alunos na resolução das missões, mudança de papéis e redução de comportamentos disruptivos. (Uso: Observação participante em sala de aula. Os autores relatam que as crianças se ajudavam, sobretudo nas missões mais complexas, e que alunos mais dispersos em aulas convencionais se destacavam como especialistas no jogo. Não houve mensuração quantitativa.)
- Análise de conteúdo do videogame (grade de análise): Instrumento de avaliação qualitativa de elementos estéticos, narrativos e técnicos do jogo, e correspondência de cada missão com conteúdos curriculares e inteligências. (Uso: Aplicado às 40 missões do Naraba World segundo Del Moral (2004), para identificar a inteligência ativada, a área temática e os conteúdos curriculares da Princesa das Astúrias. Não é uma métrica de desempenho do aluno, mas um instrumento de análise do artefato.)
- Logs de sistema, sensores, tempo de jogo e pontuações in-game: Dados automáticos de interação do jogo, como tempo, pontuações, acertos e progressão nas missões. (Uso: Não foram reportados logs, sensores ou testes de conhecimento automáticos. O estudo registrou apenas a carga semanal de uma hora durante sete meses (25 sessões).)
Relação com a TIM:
- Nível de Inteligência Múltipla (escore por inteligência, 8 dimensões) -> [Linguística, Lógico-Matemática, Espacial/Visual, Musical, Corporal-Cinestésica, Interpessoal, Intrapessoal, Naturalista]: O questionário operacionaliza diretamente as oito inteligências da TIM de Gardner. Cada escore representa a capacidade observada ou relatada em cada dimensão. Os autores reportam melhora em todas as inteligências (Tabela 6), com ganhos estatisticamente significativos apenas em lógico-matemática (2,46→2,74), visual-espacial (2,59→2,91) e corporal-cinestésica (2,53→2,81). A própria pesquisa reconhece que a medida é multidimensional e que os ganhos são médios.
- Indicadores específicos de cada inteligência (itens do questionário) -> [Lógico-Matemática, Espacial/Visual, Corporal-Cinestésica, Linguística, Naturalista, Interpessoal, Musical, Intrapessoal]: Os itens refinam cada inteligência em comportamentos concretos. Em lógico-matemática: cálculo mental, gosto por jogos com estratégia, quebra-cabeças e categorização (p<.029 a p<.001). Em visual-espacial: imagens mentais, atenção a imagens na tela, criação de labirintos e decifração de gráficos (p<.002 a p<.006). Em corporal-cinestésica: manipulação e precisão motora, simulação de movimentos no avatar e expressão de sensações (p<.001 a p<.008). Em linguística, apenas o gosto por rimas foi significativo, o que os autores atribuem a fatores não relacionados ao jogo. Em naturalista, houve significância apenas no conhecimento de ciências (p<.032). Em interpessoal, houve significância em empatia e ajuda ao próximo (p<.007). Musical e intrapessoal não tiveram ganhos significativos.
- Variáveis sociodemográficas (sexo e série) -> [Lógico-Matemática, Espacial/Visual]: Os ganhos maiores das meninas em lógico-matemática (p<.003) e visual-espacial (p<.039) sugerem que a interação com o jogo, que envolve animações, gráficos, quebra-cabeças e classificação, pode ter efeitos diferenciais por sexo nessas dimensões. A variável série não apresentou diferença significativa.
- Engajamento e motivação (dimensão qualitativa) -> [Intrapersonal, Interpessoal]: Engajamento, persistência e autorregulação relacionam-se à inteligência intrapessoal, pois envolvem autoconsciência, autocontrole e autodisciplina. Os autores afirmam que o jogo favorece autoconceito e autocontrole, embora os escores intrapessoais não tenham sido significativos.
- Comportamento colaborativo e ajuda entre pares -> [Interpessoal, Intrapessoal]: A ajuda mútua, a empatia e a troca de papéis entre alunos correspondem à inteligência interpessoal, isto é, à capacidade de perceber e compreender os outros. Também se associam ao reconhecimento social dos alunos que apoiam colegas, o que se relaciona à autoestima e à autoimagem (intrapessoal).
- Análise de conteúdo do videogame (grade de análise) -> [Naturalista, Lógico-Matemática, Musical, Espacial/Visual, Corporal-Cinestésica, Intrapessoal, Linguística]: A grade mapeia cada missão às inteligências ativadas: 17 missões de Conhecimento do Meio ativam a naturalista; 12 de Matemática ativam a lógico-matemática; 9 de Educação Artística ativam a musical. As demais inteligências são ativadas de forma complementar. A linguística foi ativada apenas implicitamente, pois o jogo não cobria o conteúdo de Língua Espanhola.
- Logs de sistema, sensores, tempo de jogo e pontuações in-game -> []: Não foram reportados dados automáticos de interação. Logo, não é possível relacioná-los às inteligências de forma empírica no estudo.

### Q2 — Processamento dos dados para personalização e adaptação

#### 📘 Extração Manual
* **Processamento dos dados:**
  - Analise estatistica multivariada descritiva e inferencial realizada no software SPSS v.18, aplicando o teste t de Student para amostras independentes e pareadas comparando as medicoes de Fase I (Outubro - Pre-teste) e Fase II (Maio - Pos-teste) [4, 12].
* **Mecanismo de adaptacao do percurso:**
  - Ausencia de adaptacao algoritmica/dinamica: O software "Naraba World" nao possui modelo de estudante (Student Model) nem algoritmos de IA/ML para alterar ou recomendar percursos em tempo real [4, 9].
  - Adaptacao pedagogica curricular externa: As professoras utilizaram um guia ad hoc que articulava cada missao do jogo aos conteudos curriculares oficiais e as inteligencias correspondentes [4]. O jogo contempla niveis de dificuldade predefinidos de acordo com faixas etarias, mas a progressao e estatica e orientada pela estrutura das ilhas virtuais [9, 13].

#### 🔷 Gemini
Processo de Adaptação:
- [Seleção prévia de conteúdo e alinhamento pedagógico estruturado por guia ad hoc] (Métricas: Nível etário e adequação curricular): Integração do videogame Naraba World com níveis de dificuldade progressivos adaptados à faixa etária (1º e 2º ano do Ensino Primário), cobrindo conteúdos de Matemática, Conhecimento do Meiente e Educação Artística através de 40 missões.
Melhores Adaptações / Resultados:
- Progressão de níveis de dificuldade e diversidade de mecânicas lúdicas em Naraba World: Ganhos significativos comprovados estatisticamente no grupo experimental nas inteligências Lógico-Matemática (p<.029 a p<.001), Visual-Espacial (p<.000 a p<.024) e Corporal-Cinestésica (p<.001 a p<.008), além de melhorias notáveis na empatia e cooperação interpessoal.

#### 🟠 Anthropic
Processo de Adaptação:
- [Não identificado. O artigo não descreve algoritmo de IA, sistema de recomendação ou regra de decisão automatizada.] (Métricas: Não identificado): Não identificado. A 'adaptação' descrita é pedagógica e manual: a professora integrou o jogo ao currículo do 1º e 2º ano, relacionando missões a conteúdos de Matemática, Conhecimento do Meio e Música, por meio de um guia ad hoc elaborado pelos pesquisadores (correspondência entre atividade, objetivos formativos, conteúdos e tipos de inteligência). O jogo não se adaptava automaticamente ao desempenho do aluno; os níveis de dificuldade eram predefinidos pelo próprio jogo.
Melhores Adaptações / Resultados:
- Integração curricular planejada e sistemática do jogo (uma hora semanal durante sete meses, 25 sessões), com seleção prévia do videogame por análise de conteúdo e correspondência com conteúdos curriculares e inteligências.: Aumento médio em todas as oito inteligências, com ganhos significativos em lógico-matemática (2,46→2,74), visual-espacial (2,59→2,91) e corporal-cinestésica (2,53→2,81). Os autores atribuem o resultado à combinação de conteúdo curricular, atividades lúdicas e recursos multissensoriais. Ressalvam, porém, que a comparação com o grupo controle não mostrou diferenças significativas por série, e que a validade depende da análise de conteúdo prévia.
- Atividades de medição, cálculo, contagem, classificação e quebra-cabeças apresentadas de forma animada e gráfica (missões de Matemática).: Maiores ganhos em lógico-matemática, com melhoras significativas em cálculo mental (p<.029), quebra-cabeças (p<.001), sequências lógicas (p<.033), estabelecimento de categorias (p<.014), pensamento abstrato (p<.023) e relações de causa-efeito (p<.018). Os ganhos foram maiores nas meninas (p<.003).
- Atividades de cuidado corporal (dieta saudável, higiene pessoal) e manipulação de periféricos (mouse e teclado) com precisão motora.: Aumento significativo em manipulação e precisão motora (p<.008), simulação de movimentos com o avatar (p<.001) e expressão de sensações físicas (p<.006), com 70,3%, 77,8% e 79,0% dos alunos nos níveis alto e muito alto, respectivamente.
- Missões que combinam elementos visuais, animações e desenho com discriminação de formas e tamanhos (visual-espacial).: Ganho significativo em visual-espacial, com aumento em imagens mentais (p<.002), predominância do aspecto visual (p<.000), criação de labirintos e quebra-cabeças (p<.024), gosto por desenho (p<.004), animações (p<.021) e decodificação de gráficos e diagramas (p<.006). Os ganhos foram maiores nas meninas (p<.039).

### Q3 — Principais desafios e benefícios (pedagogia e engenharia)

#### 📘 Extração Manual
* **Beneficios:**
  - Pedagogico: Aumento generalizado nos escores de todas as 8 inteligencias, com ganhos estatisticamente significativos em tres delas: Logico-Matematica (calculo mental, quebra-cabecas, sequencias logicas, pensamento abstrato; p < 0.05), Viso-Espacial (labirintos, mapas, graficos, visualizacao mental; p < 0.05) e Corporal-Cinestesica (precisao motora no mouse/teclado e simulacao de movimentos do avatar; p < 0.05) [14-17].
  - Diferencas de genero: As alunas do sexo feminino apresentaram ganhos significativamente maiores que os meninos nas inteligencias Viso-Espacial (p < 0.039) e Logico-Matematica (p < 0.003) [18, 19].
  - Clima social e colaborativo: Observou-se aumento expressivo da empatia e da ajuda mutua (p < 0.007). Alunos com frequente comportamento disperso ou desatento nas aulas tradicionais destacaram-se como os mais habeis no jogo, ganhando reconhecimento dos pares e assumindo papel de lideranca [20, 21].
* **Desafios:**
  - Pedagogico: Exigencia de analise previa minuciosa de alinhamento curricular; ausencia de missoes especificas voltadas a Lingua Espanhola (a inteligencia linguistica foi estimulada apenas de forma transversal pela leitura de instrucoes); necessidade de capacitacao previa das professoras [22-24].
  - Engenharia de Software / Sistemas: Por ser um jogo comercial fechado (COTS serious game), carece de arquitetura de dados aberta, modulos de analytics para exportacao de logs ou motores de inferencia adaptativa [5, 9, 25].

#### 🔷 Gemini
Benefícios: O uso sistemático do videogame educacional promoveu um incremento generalizado em todas as inteligências múltiplas dos alunos do ensino primário, com destaque especial para as meninas nas inteligências lógico-matemática e visual-espacial. Tecnicamente, o apelo multissensorial, a personalização de avatares e a narrativa imersiva aumentaram o engajamento, a persistência e a colaboração em sala de aula, gerando uma dinâmica de apoio mútuo onde alunos com menor desempenho acadêmico convencional destacaram-se como especialistas.
Desafios e Limitações: Tamanho de amostra relativamente pequeno (especialmente o grupo de controle com 20 sujeitos), restrição a um único jogo educacional (Naraba World) que não cobria explicitamente a área de Língua Espanhola (impedindo verificar ganhos diretos na inteligência linguística de forma isolada), e necessidade de maior capacitação docente para integrar tecnologias de lazer nos currículos formais.

#### 🟠 Anthropic
Benefícios: Os autores relatam que o jogo Naraba World, por meio de missões ligadas ao currículo de Primeiro Ciclo, favoreceu a aquisição e o reforço de aprendizagens curriculares, a motivação, a persistência e o engajamento. Também relatam melhoria geral das inteligências, sobretudo lógico-matemática, visual-espacial e corporal-cinestésica, com maiores ganhos para meninas em lógico-matemática e visual-espacial. Observaram ainda ajuda mútua entre alunos, redução de comportamentos disruptivos e maior reconhecimento social de alunos com baixo desempenho em aulas convencionais. Do ponto de vista técnico, destacam a importância de critérios para seleção de jogos (narrativa, estética, dificuldade progressiva, duração, trilha sonora, personalização de avatar e controle de movimentos) e a necessidade de análise de conteúdo prévia.
Desafios e Limitações: Amostra pequena (N=101; grupo controle com 20 alunos) e restrita a uma única escola e um único jogo. Não houve grupo controle com a mesma carga de atividades, e a comparação entre EG e CG não apresentou diferenças significativas por série. Os próprios autores afirmam que a análise estatística foi limitada pelo tamanho amostral, sem correções para comparações múltiplas. A inteligência linguística não pôde ser verificada, pois o jogo não cobria conteúdos de Língua Espanhola. Musical e intrapersonal não apresentaram ganhos significativos. O instrumento de avaliação é autorreferido ou observacional e não foi validado psicometricamente no contexto. Não houve coleta de logs ou dados automáticos do jogo. Há inconsistência no relato da amostra (EG=81 na Metodologia; EG=80 na Figura 1). O estudo não foi conduzido com sistema adaptativo, o que limita a extrapolação para ambientes personalizados. Os autores recomendam aumentar a amostra e testar jogos mais complexos.

### Q4 — Contemplação de estudantes neurodivergentes

#### 📘 Extração Manual
_Vazio_

#### 🔷 Gemini
Não abordado

#### 🟠 Anthropic
Não abordado

---

## Artigo 65 — 65 A Multiple Intelligences Theory-based 3D Virtual Lab Environment for Digital Systems Teaching.pdf

* **Referência Manual:** `referencia/extracoes_manuais/artigo_65.md`
* **Gemini:** Aprovado (8.25/10)
* **Anthropic:** Não atendeu ao critério inclusivo I05 (Nível: Ruim)

### Q1 — Métricas, logs, dados de interação e relação com a TIM

#### 📘 Extração Manual
Detalha as ferramentas utilizadas pelo sistema (Moodle integrado com o plugin Sloodle) para extrair e registar as ações e métricas dos alunos no ambiente 3D,
incluem o registo das conversas nos chats através da funcionalidade Web-intercom,
respostas a perguntas de escolha múltipla através da ferramenta QuizChair,
ficheiros e objetos 3D construídos pelos alunos no ambiente virtual, transferindo-os para o Moodle de forma semelhante ao upload de um ficheiro, utilizando a Quiz tool e a 3D Drop Box,
estas atividades, são desenhadas para estimular inteligências específicas (por exemplo, os fóruns e chats visam a inteligência linguística; a construção de circuitos visa a inteligência lógico-matemática e a corporal-cinestésica).

#### 🔷 Gemini
Inventário de Métricas:
- Questionário de Avaliação do Ambiente e Aprendizagem: Questionário online contendo 6 perguntas divididas em dois conjuntos para avaliar a aceitação do ambiente de aprendizagem 3D e a facilidade de aprendizado. (Uso: Aplicado aos estudantes após uma aula experimental de aproximadamente 30 minutos.)
Relação com a TIM:
- Questionário de Avaliação do Ambiente e Aprendizagem -> [Linguística, Lógico-Matemática, Espacial/Visual, Corporal-Cinestésica, Interpessoal, Intrapessoal, Musical]: O questionário avalia a percepção geral sobre o laboratório virtual 3D concebido para estimular as sete inteligências de Gardner através de chats, construção de circuitos, navegação espacial, vídeos e trabalhos em grupo.

#### 🟠 Anthropic
_Indisponível (Não atendeu ao critério inclusivo I05 (Nível: Ruim))_

### Q2 — Processamento dos dados para personalização e adaptação

#### 📘 Extração Manual
No laboratório virtual proposto (Labvirsd), o percurso do aluno é gerido através da associação das atividades predefinidas às sete inteligências de Gardner,
o sistema utiliza a função Registration booth, que emparelha os avatares dos alunos (que frequentemente utilizam nomes diferentes no ambiente 3D) com as suas contas reais no Moodle,
o documento descreve também soluções de personalização em trabalhos relacionados, referindo que num laboratório desenvolvido por Rico et al., a execução das tarefas é coordenada por um "tutor guia",
esse "tutor guia" processa as ações prévias do utilizador e aciona instruções predefinidas consoante o seu nível de conhecimento, impedindo a progressão se uma condição anterior não for cumprida (como tentar encher um copo com água sem o ter na mão),

#### 🔷 Gemini
Processo de Adaptação:
- [Regras de decisão baseadas em feedback qualitativo e estatísticas descritivas (gráficos de satisfação).] (Métricas: Questionário de Avaliação do Ambiente e Aprendizagem): Ajustes estruturais e planejamento de novas ferramentas (como jogos educacionais e mapas de Karnaugh) para futuras fases do ambiente virtual.
Melhores Adaptações / Resultados:
- Integração do OpenSim (mundo 3D) com Moodle via plugin Sloodle (ferramentas como Chat, QuizChair, Presenter e MetaGloss).: A aceitação dos estudantes em relação à parte estrutural, locomoção e atividades no ambiente 3D foi considerada majoritariamente boa (71% de aprovação no primeiro conjunto de questões).

#### 🟠 Anthropic
_Indisponível (Não atendeu ao critério inclusivo I05 (Nível: Ruim))_

### Q3 — Principais desafios e benefícios (pedagogia e engenharia)

#### 📘 Extração Manual
A integração destas tecnologias com a teoria de Gardner resulta numa excelente forma de apoiar as atividades previamente desenvolvidas na sala de aula,
a utilização da ferramenta gera entusiasmo nos estudantes pela possibilidade de usar o laboratório como se fosse um jogo,
a utilização de ferramentas como o OpenSim (código aberto) não impõe limites à criação de objetos e regiões no ambiente 3D,
facilitando a adoção para fins educacionais em comparação com alternativas comerciais que restringem essas ações,
o rastreio confiável dos dados de aprendizagem exige mecanismos específicos (como a supracitada Registration booth) para resolver conflitos de identificação gerados pelos nomes dos avatares,
durante os testes, os alunos demonstraram opiniões divididas em relação à facilidade de aprendizagem através do ambiente 3D,
os autores relatam isto como um desafio decorrente da fase inicial do desenvolvimento, em que nem todas as ferramentas pedagógicas estavam ainda implementadas de forma robusta.

#### 🔷 Gemini
Benefícios: Uso bem-sucedido de tecnologias imersivas (OpenSim e Moodle/Sloodle) para criar um laboratório virtual voltado ao ensino de sistemas digitais alinhado à Teoria das Inteligências Múltiplas, promovendo alta interatividade, colaboração via chat e engajamento dos alunos.
Desafios e Limitações: Fase inicial de desenvolvimento com limitações de ferramentas pedagógicas implementadas, gerando divisão nas opiniões dos alunos quanto à facilidade de aprendizado, além de restrições de acesso na fase piloto (apenas usuários da UNESP).

#### 🟠 Anthropic
_Indisponível (Não atendeu ao critério inclusivo I05 (Nível: Ruim))_

### Q4 — Contemplação de estudantes neurodivergentes

#### 📘 Extração Manual
_Vazio_

#### 🔷 Gemini
Não abordado

#### 🟠 Anthropic
_Indisponível (Não atendeu ao critério inclusivo I05 (Nível: Ruim))_

---

## Artigo 88 — Use of Multiple Intelligences and Instructional Technologies in Learning Theory of Computation: An Experimental Case Study

* **Referência Manual:** `referencia/extracoes_manuais/artigo_88.md`
* **Gemini:** Aprovado (9.25/10)
* **Anthropic:** Aprovado (5.00/10)

### Q1 — Métricas, logs, dados de interação e relação com a TIM

#### 📘 Extração Manual
* **Origem dos dados:** Plataforma MOODLE customizada como ferramenta de Gestao do Conhecimento (Knowledge Management - KM) na disciplina de Teoria da Computacao (TOC) para o 3º ano de Engenharia da Computacao [1-4].
* **Instrumento de avaliacao da TIM:**
  - Teste psicometrico padronizado de Inteligencias Multiplas de Gardner composto por 80 questoes para identificar as inteligencias inatas dos alunos (I1 a I8) [5-7].
* **Metricas comportamentais e logs de interacao no MOODLE:**
  - Relatorios de uso e engajamento: "Activity Report", "Participation Report" e "Daily Progress Report" para rastrear o nivel de interacao, uso e participacao do aluno no LMS/CMS [6, 8].
  - Frequencia/contagem de acessos a 8 categorias de recursos didaticos: Notas de aula em Word (1), Banco de questoes (2), Apresentacoes PPT (3), Foruns de discussao (4), Animacoes (5), Arquivos de audio (6), Videos (7) e Arquivos PDF (8) [7, 9].
  - Acessos obrigatorios a recursos de fixacao: Tutoriais (20), Quizzes (40) e ferramenta de simulacao visual de automatos (JFLAP) [7, 10, 11].
* **Metricas de desempenho academico:**
  - Avaliacao formativa: Desempenho e taxa de acertos em quizzes semanais importados via formato GIFT [8, 10].
  - Avaliacao somativa: Notas das avaliacoes internas formais (Internal Assessment - IA) tradicionais [8, 12].

#### 🔷 Gemini
Inventário de Métricas:
- Quiz Performance: Avaliação do desempenho dos estudantes por meio de questionários formativos ao final de cada sessão de ensino. (Uso: Testes de conhecimento aplicados no ambiente MOODLE para a avaliação formativa (classificação de desempenho com corte em 0.5).)
- Internal Assessment (IA) Performance: Avaliação somativa tradicional do desempenho acadêmico dos estudantes. (Uso: Testes tradicionais/exames somativos utilizados para mensurar o rendimento acumulado e cruzar com os dados do LMS.)
- Resource Utilization Count: Contagem de acessos dos alunos a diferentes tipos de recursos de aprendizagem disponibilizados no MOODLE. (Uso: Extraído de relatórios de atividade e participação do MOODLE, mensurando o volume de interações com materiais como fóruns, animações, PPTs e vídeos.)
- Multiple Intelligences Score: Identificação da inteligência inata do aprendiz baseada na Teoria das Inteligências Múltiplas de Howard Gardner. (Uso: Questionário psicométrico com 80 perguntas aplicado aos estudantes e processado via Excel.)
Relação com a TIM:
- Resource Utilization Count (Forum Discussions) -> [Verbal-Linguistic, Interpersonal]: Estudantes com forte inteligência verbal-linguística e interpessoal demonstraram maior propensão a utilizar e participar ativamente de fóruns de discussão e debates textuais.
- Resource Utilization Count (Animations and PPTs) -> [Espacial/Visual]: Alunos com predominância em inteligência visual-espacial acessaram massivamente recursos baseados em imagens, animações e apresentações visuais.
- Resource Utilization Count (Audio and PPTs) -> [Musical]: Indivíduos com perfil de inteligência musical manifestaram preferência e maior volume de acesso a recursos em áudio e apresentações.

#### 🟠 Anthropic
Inventário de Métricas:
- Perfil de Inteligências Múltiplas (MI): Classificação do perfil dominante de cada aluno entre as oito inteligências de Gardner (Verbal-Linguística, Lógico-Matemática, Musical, Corporal-Cinestésica, Visual-Espacial, Interpessoal, Intrapessoal, Naturalista). (Uso: Questionário psicométrico baseado na teoria de Gardner, composto por 80 questões. Os perfis foram identificados com fórmulas simples no Excel e serviram para agrupar os alunos e cruzar com o uso de recursos. Gerou a Tabela V (análise demográfica), mas os valores de N não aparecem preenchidos no texto.)
- Contagem de acessos por tipo de recurso de aprendizagem: Número de acessos aos recursos digitais (notas de aula, banco de questões, PPT, fóruns, animações, áudios, vídeos, PDFs, tutoriais, quizzes e JFLAP), indicador de preferência e de engajamento com o material. (Uso: Relatórios de atividade e de participação extraídos do MOODLE (logs do sistema), pré-processados e transformados para contar os acessos por aluno. Os totais aparecem na Tabela VI e na Fig. 4, cruzados com as oito inteligências.)
- Contagem de acessos a fóruns de discussão: Participação em fóruns de discussão, indicador de interação social e de conhecimento compartilhado. (Uso: Log de participação do MOODLE. Foi o recurso mais acessado (1063 acessos), com destaque para as inteligências Verbal-Linguística (280) e Lógico-Matemática (192).)
- Acessos a animações: Uso de recursos animados como representação visual de conceitos abstratos. (Uso: Log do MOODLE; totalizou 645 acessos, com maior concentração na inteligência Visual-Espacial (182).)
- Desempenho em quizzes (avaliação formativa): Pontuação obtida nos questionários realizados ao final de cada sessão, normalizada para comparação com o limiar de 0,5. (Uso: Quizzes no MOODLE aplicados como parte da avaliação formativa; a classificação em quadrantes usou o corte de 0,5 e as perguntas foram importadas em formato GIFT.)
- Desempenho em avaliação somativa (Avaliação Interna - IA): Nota em avaliações tradicionais (provas internas), usada como referência de desempenho. (Uso: Dados de avaliação tradicional cruzados com o desempenho nos quizzes para gerar a Matriz de Quadrantes (Tabela VII).)
- Classificação em quadrantes de desempenho: Categorização dos alunos em Quadrante 1 (bom quiz e boa IA), Quadrante 2 (fraco em ambos), Quadrante 3 (fraco quiz e boa IA) e Quadrante 4 (bom quiz e fraca IA). (Uso: Cálculo com corte de 0,5 sobre resultados de quiz e IA. Resultados: Q1 = 66 alunos (69%), Q2 = 5 (5,2%), Q3 = 16 (16,8%), Q4 = 8 (8,4%).)
- Relatório de Frequência (Attendance Report): Registro da presença dos alunos nas sessões, indicador de participação presencial. (Uso: Relatório gerado no sistema para manutenção de frequência (Tabela IV). O artigo não reporta valores.)
- Relatório de Progresso Diário (Daily Progress Report): Acompanhamento do nível de interação, uso e participação do aluno no CMS/LMS. (Uso: Relatório do MOODLE para monitorar a participação individual ao longo do curso (Tabela IV).)
- Relatório de Alunos Inadimplentes em Quiz (Quiz Defaulters Report): Identificação de alunos com baixo desempenho ou ausência nos quizzes, tanto formativos quanto somativos. (Uso: Relatório do MOODLE usado para orientação técnica e aconselhamento educacional de alunos com desempenho abaixo do esperado.)
- Índice de Interesse e Foco (Index Bar Graph): Indicador gráfico do interesse e da atenção dos alunos em relação ao LMS/CMS. (Uso: Relatório gráfico de acompanhamento gerado no sistema (Tabela IV). O artigo não apresenta resultados numéricos específicos.)
- Mapa visual de status do curso: Representação visual dos níveis de preparação do curso no LMS, de conclusão das sessões em sala e de participação em quizzes. (Uso: Ferramenta de visualização para navegação, anotação e análise das atividades de ensino-aprendizagem (Fig. 3).)
- Satisfação do usuário com o novo sistema: Percepção dos alunos sobre o sistema e a interação ensino-aprendizagem. (Uso: Mencionada na conclusão como resultado de análise estatística que indicou aumento significativo. O artigo não descreve o instrumento de coleta nem os valores obtidos.)
Relação com a TIM:
- Perfil de Inteligências Múltiplas (MI) -> [Verbal-Linguística, Lógico-Matemática, Musical, Corporal-Cinestésica, Visual-Espacial, Interpessoal, Intrapessoal, Naturalista]: É a variável de agrupamento do estudo. O questionário de 80 itens identifica o perfil de cada aluno nas oito inteligências, permitindo comparar padrões de uso de recursos entre perfis. Não há validação psicométrica descrita.
- Contagem de acessos por tipo de recurso de aprendizagem -> [Verbal-Linguística, Lógico-Matemática, Musical, Corporal-Cinestésica, Visual-Espacial, Interpessoal, Intrapessoal, Naturalista]: A Tabela VI cruza acessos por recurso com as oito inteligências. Os autores associam PPT e fóruns à Verbal-Linguística, PPT e animações à Visual-Espacial, PPT e áudio à Musical, fóruns, vídeos e PDFs à Corporal-Cinestésica, fóruns e animações à Interpessoal, e áudio e PDF à Naturalista. A correspondência é interpretativa e não é testada estatisticamente.
- Contagem de acessos a fóruns de discussão -> [Verbal-Linguística, Lógico-Matemática, Interpessoal, Corporal-Cinestésica]: Os autores afirmam que a Verbal-Linguística teve o maior uso (280 acessos), seguida da Lógico-Matemática (192). Como a discussão textual e a troca de ideias são formas de expressão verbal e social, a relação com a Interpessoal também faz sentido, embora o artigo não a destaque como principal.
- Acessos a animações -> [Visual-Espacial, Interpessoal]: Animações representam conceitos de forma espacial e visual. A Visual-Espacial teve 182 acessos e a Interpessoal teve 156, o que indica interesse de alunos com perfil socialmente orientado por recursos visuais dinâmicos.
- Desempenho em quizzes (avaliação formativa) -> [Lógico-Matemática, Verbal-Linguística]: Os quizzes envolvem raciocínio formal sobre autômatos e linguagens, o que se associa à Lógico-Matemática. Como as questões incluem respostas curtas e discursivas, a Verbal-Linguística também está envolvida. O artigo não faz essa correlação explicitamente.
- Desempenho em avaliação somativa (Avaliação Interna - IA) -> [Lógico-Matemática, Verbal-Linguística]: Provas tradicionais de TOC exigem demonstração formal e escrita. Não há análise de IA por perfil de inteligência no texto.
- Classificação em quadrantes de desempenho -> []: Não há vínculo explícito entre quadrantes e inteligências no artigo. A classificação mede desempenho acadêmico geral, sem cruzamento com o perfil MI.
- Relatório de Progresso Diário (Daily Progress Report) -> [Intrapessoal]: O acompanhamento individual de uso e participação pode refletir autorregulação e autogestão do estudo, que a teoria associa à Intrapessoal. O artigo não faz essa relação explicitamente.
- Índice de Interesse e Foco (Index Bar Graph) -> [Intrapessoal, Interpessoal]: Interesse e foco são indicadores de motivação intrínseca e de engajamento individual, associados à Intrapessoal. A Interpessoal se relaciona ao engajamento social, dado que o artigo relaciona o índice ao LMS/CMS como um todo.
- Satisfação do usuário com o novo sistema -> [Interpessoal, Intrapessoal]: A satisfação percebida e a disposição para aprender refletem dimensões afetivas e motivacionais, associadas às inteligências pessoais. O artigo não detalha como essa métrica foi operacionalizada.

### Q2 — Processamento dos dados para personalização e adaptação

#### 📘 Extração Manual
* **Etapas de processamento e analise de dados:**
  1. Tabulacao e modelagem estatistica: Executadas via formulacoes no software Microsoft Excel sobre os relatorios de logs do MOODLE e as respostas do questionario da TIM [6, 13].
  2. Mapeamento de preferencias: Cruzamento da frequencia de acessos com cada uma das 8 inteligencias (ex.: alunos verbais-linguisticos e logico-matematicos concentraram acessos em foruns de discussao; alunos visuais-espaciais concentraram-se em animacoes e PPTs; alunos musicais em audios e PPTs) [7, 14-16].
  3. Matriz de Quadrantes (Quadrant Analysis): Segmentacao dos alunos em quatro quadrantes com ponto de corte de 0,5, cruzando o desempenho formativo (Quizzes) com o somativo (IA) para identificar: "Above Average" (Q1), "Poor Performer" (Q2), "Poor Quiz / Good IA" (Q3) e "Good Quiz / Poor IA" (Q4) [8, 12, 17].
* **Mecanismo de adaptacao do percurso:**
  - Nao utiliza algoritmos adaptativos de IA/ML em tempo real [6, 13].
  - A adaptacao ocorre no modelo pedagogico de sala de aula invertida (Flipped Classroom) e ensino hibrido (Blended Learning): o MOODLE disponibiliza uma matriz multimodal de recursos 24x7 baseada nos modelos ADDIE, Bloom, Dale e Gagné, permitindo que cada estudante trace seu proprio ritmo e selecione os formatos compativeis com seu perfil [2, 18-20]. Alunos identificados em quadrantes inferiores recebem aconselhamento e orientacao pedagogica direcionada [9, 21].

#### 🔷 Gemini
Processo de Adaptação:
- [Análise estatística descritiva e cruzamento de dados em planilhas Excel para mapeamento de perfis de inteligência versus preferências de recursos.] (Métricas: Multiple Intelligences Score, Resource Utilization Count): Organização e estruturação personalizada de materiais educacionais no MOODLE (como animações, áudios, fóruns e tutoriais em JFLAP) para atender aos diferentes perfis de inteligência.
- [Matriz de quadrantes baseada em notas de corte (0.5) para classificação de desempenho.] (Métricas: Quiz Performance, Internal Assessment (IA) Performance): Geração de relatórios específicos (Quiz Defaulters Report, Daily Progress Report) para direcionar orientação técnica e aconselhamento educacional a alunos com baixo desempenho.
Melhores Adaptações / Resultados:
- Disponibilização diversificada de recursos multimídia e ferramentas de simulação (como JFLAP, animações e fóruns estruturados com base na TIM): Aumento significativo na satisfação geral dos usuários, maior engajamento em disciplinas abstratas de computação e estímulo à curiosidade e vontade de aprender dos alunos.

#### 🟠 Anthropic
Processo de Adaptação:
- [Regra de decisão por limiar fixo (corte de 0,5) para classificar os alunos em quatro quadrantes. O artigo não descreve algoritmo de IA nem técnica de aprendizado de máquina.] (Métricas: Desempenho em quizzes (avaliação formativa), Desempenho em avaliação somativa (Avaliação Interna - IA)): Alunos classificados como de baixo desempenho recebem orientação técnica e aconselhamento educacional, com base em relatórios como Quiz Defaulters e Summative Assessment. A intervenção é humana e não há personalização automática de conteúdo.
- [Análise descritiva e tabulação cruzada no Excel, sem modelo preditivo. Os autores descrevem as etapas de pré-processamento, modelagem e transformação, mas não detalham o procedimento.] (Métricas: Perfil de Inteligências Múltiplas (MI), Contagem de acessos por tipo de recurso de aprendizagem): Disponibilização de conjuntos de recursos (PPT, áudio, animações, vídeos, PDFs, fóruns) associados às inteligências predominantes. Não há evidência de recomendação automática ao aluno; a adaptação é inferida pelos pesquisadores a partir dos padrões de uso.
- [Monitoramento por relatórios de LMS com regra de inferência manual, sem algoritmo automatizado descrito.] (Métricas: Relatório de Progresso Diário (Daily Progress Report), Índice de Interesse e Foco (Index Bar Graph), Relatório de Frequência (Attendance Report)): Identificação de alunos com baixa interação para intervenção pedagógica, com acompanhamento individual e ajuste do ritmo de estudo.
- [Modelo de sala de aula invertida (Flipped Classroom) com regra de sequenciamento fixo: estudo autônomo com recursos digitais antes das sessões de revisão e tutorial. O artigo não descreve critérios automatizados de sequenciamento.] (Métricas: Desempenho em quizzes (avaliação formativa), Contagem de acessos por tipo de recurso de aprendizagem): Ritmo de aprendizagem autônomo em regime 24x7, com tutoriais e revisões presenciais, e quizzes ao final de cada sessão como parte da avaliação formativa.
Melhores Adaptações / Resultados:
- Oferta multimodal de recursos alinhada aos perfis de inteligência (vídeo, áudio, animação, PPT, PDF, fóruns e quizzes), com possibilidade de acesso autônomo a qualquer momento.: Os autores reportam aumento significativo na satisfação geral com o novo sistema e interações ensino-aprendizagem mais produtivas, sem valores numéricos apresentados. Os fóruns (1063 acessos) e as animações (645 acessos) foram os recursos mais utilizados, e a Verbal-Linguística (817) e a Visual-Espacial (711) foram as inteligências com maior acesso.
- Acompanhamento por quadrantes de desempenho com intervenção individual para alunos de baixo desempenho.: 69% dos alunos (66 de 95) ficaram no Quadrante 1 (bom desempenho em quiz e IA). Apenas 5 alunos (5,2%) ficaram no Quadrante 2. Os 16 alunos do Quadrante 3 (16,8%) e os 8 do Quadrante 4 (8,4%) foram o público-alvo das intervenções, embora o artigo não mostre resultados pós-intervenção.
- Sala de aula invertida (Flipped Classroom) para revisão e tutoriais, combinada a aprendizagem autônoma com recursos digitais.: Os autores afirmam que o modelo promoveu maior curiosidade e disposição para aprender, mesmo em um conteúdo abstrato como a TOC. Não há comparação quantitativa com grupo controle.

### Q3 — Principais desafios e benefícios (pedagogia e engenharia)

#### 📘 Extração Manual
* **Beneficios:**
  - Pedagogico: Elevou o engajamento e o interesse em uma disciplina altamente abstrata e complexa (Teoria da Computacao / Automatos) [1, 22]. 69% dos alunos (66/95) atingiram o Quadrante 1 (acima da media em quizzes e avaliacoes somativas), enquanto apenas 5,2% (5/95) ficaram como "poor performers" [17]. Os recursos mais acessados foram Foruns de Discussao (1.063 acessos) e Animacoes (645 acessos), catalisando a troca de conhecimento [7, 14].
  - Engenharia de Software / Infraestrutura: Customizacao ampla e estavel do MOODLE com diversos plugins (Kaltura Video Package, Blogs/Foruns, LMS Visual Map), suportando mais de 2.000 usuarios ativos e 275 bancos de dados MySQL com rotinas diarias de backup (300MB a 500MB) [11, 20, 23].
* **Desafios:**
  - Pedagogico: Elevado esforco docente na preparacao previa e curadoria de dezenas de materiais multimodais estruturados para atender a todas as inteligencias de Gardner; a Teoria da Computacao impoe barreiras cognitivas severas que exigem constante monitoramento de evasao [3, 22, 24].
  - Engenharia de Software: Ausencia de automacao inteligente — o processamento dos logs dependeu de exportacoes e formulas no Excel [6, 13]; alta demanda de gestao de papeis, permissoes e manutencao da infraestrutura de servidores (LDAP, Web, DB e Mail servers) [23, 25].

#### 🔷 Gemini
Benefícios: A integração da Teoria das Inteligências Múltiplas com tecnologias instrucionais no MOODLE promoveu maior engajamento, flexibilidade no autoestudo (24x7) e melhoria na retenção de conhecimento em tópicos abstratos de ciência da computação.
Desafios e Limitações: Necessidade de esforço contínuo dos docentes para estruturar a apresentação de materiais de forma a engajar múltiplas inteligências, além da dependência de infraestrutura tecnológica estável.

#### 🟠 Anthropic
Benefícios: Os autores relatam: aumento significativo da satisfação geral com o novo sistema; interações ensino-aprendizagem mais produtivas; maior curiosidade e disposição para aprender em um conteúdo abstrato; repositório de dados do LMS útil para acompanhar o progresso dos alunos; maior aderência ao uso de recursos variados, com preferência por fóruns e animações; e infraestrutura técnica integrada (MOODLE com plug-ins customizados, servidores de banco de dados, web, LDAP e e-mail, com mais de 2.000 usuários e mais de 275 bases de dados). No nível pedagógico, o uso de modelos instrucionais consolidados (ADDIE, Taxonomia de Bloom, Cone de Aprendizagem de Dale, Nove Eventos de Gagné, entre outros) foi reportado como base do desenho do curso.
Desafios e Limitações: O desenho é um estudo de caso quase-experimental com 95 alunos de um único curso e uma única instituição, sem grupo controle claro, o que limita a generalização. Os dados de satisfação não são detalhados nem quantificados, e a significância estatística é afirmada sem testes descritos. O questionário de MI não tem validação psicométrica relatada. Não há análise de causalidade entre perfil de inteligência e desempenho, e a correspondência entre recursos e inteligências é interpretativa. As tabelas II, V e VII apresentam lacunas de preenchimento (valores de N ausentes na Tabela V e campos incompletos em partes da Tabela II). Não há algoritmo de adaptação automatizado. Os autores também não reportam resultados pós-intervenção para os alunos dos quadrantes de baixo desempenho.

### Q4 — Contemplação de estudantes neurodivergentes

#### 📘 Extração Manual
_Vazio_

#### 🔷 Gemini
Não abordado

#### 🟠 Anthropic
Não abordado

---
