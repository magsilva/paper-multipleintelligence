# Dossiê RSL: Artigo ID 37 - A new recommendation method for pertinent collaborative learners based on their intelligence and a fuzzy measure

* **Arquivo:** `37 A new recommendation method for pertinent collaborative learners based on their intelligence  and a fuzzy measure.pdf`
* **Título Oficial:** A new recommendation method for pertinent collaborative learners based on their intelligence and a fuzzy measure
* **Autores:** Saida Hank, Azeddine Chikh
* **Ano:** 2019
* **Data do Processamento:** 2026-11-09T21:07:50.960Z

---

## 1. Passada 1: Triagem de Inclusão e Exclusão

* **Veredito da Triagem:** **Aprovado**

### Critérios de Inclusão (I01 - I05)
- **I01** (✅ Sim): Int. J. Technology Enhanced Learning, Vol. 11, No. 3, 2019
- **I02** (✅ Sim): Trabalho redigido em inglês.
- **I03** (✅ Sim): Int. J. Technology Enhanced Learning
- **I04** (✅ Sim) [Nível: **Excelente** - O artigo apresenta a plataforma IF4CL, um ambiente de aprendizagem completo estruturado para suportar individual, cooperativa e colaborativamente os estudantes com base em suas inteligências.]: This section presents a prototype of the IF4CL framework. IF4CL is a learning platform that takes into account individual, cooperative, and collaborative learning based on the individual and collective learners’ intelligences.
- **I05** (✅ Sim) [Nível: **Bom** - O estudo analisa dados práticos de desempenho e pontuações baseadas nas escalas MIDAS, correlacionando-as empiricamente e aplicando um operador de agregação (Choquet integral) para recomendação de colaboradores.]: The learning performance of five students on the four criteria is given in Table 7... Applying the Choquet integral with the above fuzzy measures gives the results displayed in Table 8.

### Critérios de Exclusão (E01 - E04)
- **E01** (✅ Não): Trata-se de um estudo primário propondo um novo método e protótipo de recomendação.
- **E02** (✅ Não): Publicado em periódico científico (International Journal of Technology Enhanced Learning) com revisão por pares.
- **E03** (✅ Não): O estudo apresenta validação por meio de um protótipo e um exemplo ilustrativo com dados numéricos de desempenho de estudantes.
- **E04** (✅ Não): Artigo publicado formalmente em periódico revisado por pares, sem qualquer aviso de retração.

---

## 2. Passada 2: Critérios de Qualidade (Score: 8.25 / 10.0)

| Critério | Peso | Grau (0/0.5/1.0) | Nota Obtida | Justificativa e Evidência do Artigo |
| :--- | :---: | :---: | :---: | :--- |
| **CQ 1 – Implementação efetiva da TIM** | 2,5 | 1 | 2.50 | O estudo operacionaliza de forma robusta e explícita a Teoria das Inteligências Múltiplas (TIM) e a Teoria Triárquica em um sistema de recomendação para aprendizagem colaborativa. Conforme descrito, 'We propose a novel recommendation approach for pertinent collaborative learners... based on the learners' collaboration according to the multiple and triarchic intelligence theories' (p. 279), integrando-as em critérios matemáticos e matrizes de modelagem do aluno. |
| **CQ 2 – Abrangência teórica** | 2,5 | 1 | 2.50 | A fundamentação teórica é sólida, baseando-se explicitamente nas obras de Howard Gardner (1993, 1999, 2011) sobre as inteligências múltiplas e em Robert Sternberg (1985, 1997) sobre a inteligência triárquica. O artigo conceitua detalhadamente as dimensões abordadas, incluindo as 8 inteligências múltiplas e os 3 processos mentais da teoria triárquica (p. 3-5). |
| **CQ 3 – Qualidade metodológica da avaliação** | 2,0 | 0.5 | 1.00 | O estudo apresenta forte rigores matemáticos e metodológicos na formulação do algoritmo de recomendação (utilizando a integral de Choquet e medidas fuzzy), além de simulações numéricas detalhadas com exemplos ilustrativos (Tabelas 7, 8 e 9). No entanto, carece de uma avaliação empírica robusta com uma amostra real de estudantes em larga escala, limitando-se a um protótipo conceitual e testes de simulação. |
| **CQ 4 – Aplicação em contexto educacional real (AVA)** | 1,5 | 0.5 | 0.75 | O artigo apresenta a arquitetura e interfaces de um protótipo de plataforma de aprendizagem chamado IF4CL ('This section presents a prototype of the IF4CL framework... a learning platform that takes into account individual, cooperative, and collaborative learning', p. 20), detalhando as visões de aluno, instrutor e tutor. Contudo, a aplicação prática restringe-se a cenários conceituais e exemplos ilustrativos, sem relatos de testes com turmas reais em ambientes educacionais formais. |
| **CQ 5 – Personalização ou adaptação ao aluno** | 1,5 | 1 | 1.50 | O ambiente proposto possui mecanismos explícitos de adaptação e recomendação ativa baseados no perfil do aluno. O sistema utiliza os resultados do questionário MIDAS para calcular o perfil de inteligências múltiplas e triárquicas, recomendando parceiros de colaboração compatíveis e complementares através de uma função de agregação baseada na integral de Choquet (p. 14, 21-22). |
| **TOTAL PONDERADO** | **10,0** | - | **8.25** | **Atingiu Corte: Sim** |

---

## 3. Passada 3: Extração de Dados Aprofundada

### 3.1 Tabela Unificada (Q1): Métricas, Uso Prático e Relação Explícita com a TIM

| Nome Original (Artigo) | Nome (PT) | Tipo | Descrição | Como foi Utilizada | RQs | Relação TIM Explícita? | Inteligências TIM | Como se Relaciona & Evidência |
| :--- | :--- | :--- | :--- | :--- | :---: | :---: | :--- | :--- |
| `Similaridade de Múltiplas Inteligências (SIM_MI)` | **Similaridade de Múltiplas Inteligências (SIM_MI)** | - | Mede a proximidade ou semelhança entre os perfis de múltiplas inteligências de dois alunos (ativo e potencial colaborador). | Calculada através da medida de similaridade de cosseno aplicada ao vetor de pontuações das 8 inteligências múltiplas obtidas pelo questionário MIDAS. | Q1 | Legado (não classificado) | - | - |
| `Melhores Múltiplas Inteligências (B_MI)` | **Melhores Múltiplas Inteligências (B_MI)** | - | Avalia se o aluno colaborador possui pontuação superior ou igual à do aluno ativo nas inteligências específicas exigidas pela tarefa atual. | Utiliza as pontuações das 8 inteligências múltiplas mapeadas pelo MIDAS e comparadas com os requisitos da tarefa 'i'. | Q1 | Legado (não classificado) | - | - |
| `Melhor Inteligência Triárquica (B_TI)` | **Melhor Inteligência Triárquica (B_TI)** | - | Avalia se o colaborador possui uma posição intelectual (analítica, prática ou criativa) superior à do aluno ativo, alinhada ao nível da taxonomia de Bloom da tarefa. | Calculada através das escalas do MIDAS que mapeiam para inteligência analítica, prática e criativa, comparando o aluno colaborador com o aluno ativo. | Q1 | Legado (não classificado) | - | - |
| `Nível de Colaboração (LEV_COL)` | **Nível de Colaboração (LEV_COL)** | - | Representa o nível de colaboração do aluno colaborador baseado em sua inteligência interpessoal. | Extraída diretamente da componente de inteligência interpessoal (escala MIDAS) do perfil do aluno colaborador. | Q1 | Legado (não classificado) | - | - |

### 3.2 Tabela Q2: Processo de Adaptação Orientado a Métricas

| Métrica(s) de Entrada (Nome Original) | Técnica Computacional / IA | Mecanismo de Adaptação no Ambiente |
| :--- | :--- | :--- |
| **SIM_MI, B_MI, B_TI, LEV_COL** | Integral de Choquet baseada em medida fuzzy (teoria de capacidade não-aditiva) | Agregação multicritério ponderada que considera a importância individual de cada métrica e suas interações (complementaridade e redundância), gerando um ranking ordenado de colaboradores mais pertinentes para o aluno. |

### 3.3 Melhores Adaptações / Resultados Identificados no Artigo

- **Recomendação de colaboradores utilizando a Integral de Choquet considerando interações entre critérios**: A abordagem demonstrou que a consideração da complementaridade entre critérios secundários (como nível de colaboração/interpessoal) e inteligências básicas (múltiplas e triárquicas) permite priorizar alunos com habilidades superiores de colaboração mesmo quando outros aspectos são ligeiramente inferiores, superando a média ponderada tradicional.

### 3.4 Q3 — Síntese Pedagógica e Técnica (Reportada pelo Artigo)

* **Benefícios Reportados pelos Autores:** Do ponto de vista pedagógico, o sistema promove a aprendizagem colaborativa personalizada alinhada às diferenças individuais dos alunos fundamentada na Teoria das Inteligências Múltiplas e na Teoria Triárquica, integrando a taxonomia de Bloom. Do ponto de vista técnico, introduz um modelo de recomendação inovador baseado na Integral de Choquet e medidas fuzzy capaz de modelar interações complexas (como complementaridade e redundância) entre os critérios de recomendação.
* **Desafios e Limitações Reconhecidos pelos Autores:** O artigo apresenta um protótipo conceitual e um exemplo ilustrativo, apontando como trabalho futuro a necessidade de validação empírica em larga escala em um ambiente de framework real, além da utilização de ontologias para garantir maior interoperabilidade na representação da inteligência.

### 3.5 Avaliação Crítica do Avaliador (Problemas e Limitações Percebidos no Artigo)

_Nenhum problema verificável adicional identificado pelo avaliador._

### 3.6 Q4 — Neurodivergência e Acessibilidade Cognitiva

Não abordado
