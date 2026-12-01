# Extração Manual — Artigo 25

* **ID do Artigo:** 25
* **Arquivo PDF:** `25 An intelligent tutoring system for new student model using fuzzy soft set-based hybrid optimization algorithm.pdf`

---

## Q1 — Quais métricas, logs e dados de interação educacional têm sido extraídos de ambientes digitais para identificar e modelar os perfis de Inteligências Múltiplas dos estudantes?

Não faz extração de métricas,
usa um dataset constituido por um conjunto de dados composto por 17 atributos (estilos de pensamento, inteligências múltiplas e traços de personalidade),
não existindo qualquer rastreio de cliques, tempo de acesso ou interação num ambiente virtual de aprendizagem para este modelo em particular.

## Q2 — De que maneira os dados extraídos são processados pelo sistema para promover a personalização e a adaptação do percurso de aprendizagem do aluno?

Na fase de Fuzzificação, os valores brutos ou precisos (crisp) dos dados psicológicos de entrada são convertidos em variáveis linguísticas ou graus de pertinência, dando origem a conjuntos fuzzy,
seguidamente, o modelo utiliza estes conjuntos fuzzy para formular os chamados conjuntos fuzzy soft,
na fase de redução de atributos, o sistema submete os dados a um algoritmo de otimização híbrido denominado HFPSGWO (que funde a Otimização por Enxame de Partículas com a Otimização por Alcateia de Lobos Cinzentos) para detetar interdependências complexas e eliminar parâmetros redundantes sem perder os traços vitais,
por fim, com base no conjunto de atributos reduzidos, o modelo calcula o "rank" (classificação) dos estudantes para avaliar as suas capacidades de pensamento e potencial bio-psicológico antes da aprendizagem, permitindo que o Sistema de Tutoria Inteligente (ITS) consiga efetuar as decisões adequadas em torno dos percursos educativos.

## Q3 — Quais são os principais desafios (e benefícios), tanto na perspectiva pedagógica quanto na engenharia de software, relatados para a integração eficaz entre a análise de dados educacionais e os fundamentos da TIM?

Gerar um "rank" de alunos a partir de dados comportamentais é uma tarefa altamente complexa devido à abundância de atributos psicológicos,
se a redução destes dados for feita sem considerar a elevada interdependência e a incerteza das variáveis psicométricas, ocorre a perda de informações cruciais que afetam a exatidão da classificação final,
o próprio volume da geração maciça de dados em plataformas educacionais constitui um obstáculo exigente,
correlacionar a teoria das Inteligências Múltiplas com estilos de aprendizagem permite que os estudantes expandam a sua base cognitiva, conectando novas informações com mais eficácia.

## Q4 — Como o design e as avaliações de ambientes educacionais baseados na TIM contemplam as necessidades de estudantes com perfis neurodivergentes (como Autismo, TDAH ou Dislexia)?

N/A
