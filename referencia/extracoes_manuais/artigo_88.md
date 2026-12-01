# Extração Manual — Artigo 88

* **ID do Artigo:** 88
* **Arquivo PDF:** `88 Use of multiple intelligences and instructional technologies in learning theory of computation An experimental case study.pdf`
* **Título:** Use of Multiple Intelligences and Instructional Technologies in Learning Theory of Computation: An Experimental Case Study
* **Autores:** Lakshmi Dhandabani e Rajeev Sukumaran (2015) - IEEE

---

## Q1 — Métricas, Logs e Dados de Interação Educacional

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

## Q2 — Processamento para Personalização e Adaptação

* **Etapas de processamento e analise de dados:**
  1. Tabulacao e modelagem estatistica: Executadas via formulacoes no software Microsoft Excel sobre os relatorios de logs do MOODLE e as respostas do questionario da TIM [6, 13].
  2. Mapeamento de preferencias: Cruzamento da frequencia de acessos com cada uma das 8 inteligencias (ex.: alunos verbais-linguisticos e logico-matematicos concentraram acessos em foruns de discussao; alunos visuais-espaciais concentraram-se em animacoes e PPTs; alunos musicais em audios e PPTs) [7, 14-16].
  3. Matriz de Quadrantes (Quadrant Analysis): Segmentacao dos alunos em quatro quadrantes com ponto de corte de 0,5, cruzando o desempenho formativo (Quizzes) com o somativo (IA) para identificar: "Above Average" (Q1), "Poor Performer" (Q2), "Poor Quiz / Good IA" (Q3) e "Good Quiz / Poor IA" (Q4) [8, 12, 17].
* **Mecanismo de adaptacao do percurso:**
  - Nao utiliza algoritmos adaptativos de IA/ML em tempo real [6, 13].
  - A adaptacao ocorre no modelo pedagogico de sala de aula invertida (Flipped Classroom) e ensino hibrido (Blended Learning): o MOODLE disponibiliza uma matriz multimodal de recursos 24x7 baseada nos modelos ADDIE, Bloom, Dale e Gagné, permitindo que cada estudante trace seu proprio ritmo e selecione os formatos compativeis com seu perfil [2, 18-20]. Alunos identificados em quadrantes inferiores recebem aconselhamento e orientacao pedagogica direcionada [9, 21].

## Q3 — Principais Desafios e Benefícios (Pedagogia e Engenharia)

* **Beneficios:**
  - Pedagogico: Elevou o engajamento e o interesse em uma disciplina altamente abstrata e complexa (Teoria da Computacao / Automatos) [1, 22]. 69% dos alunos (66/95) atingiram o Quadrante 1 (acima da media em quizzes e avaliacoes somativas), enquanto apenas 5,2% (5/95) ficaram como "poor performers" [17]. Os recursos mais acessados foram Foruns de Discussao (1.063 acessos) e Animacoes (645 acessos), catalisando a troca de conhecimento [7, 14].
  - Engenharia de Software / Infraestrutura: Customizacao ampla e estavel do MOODLE com diversos plugins (Kaltura Video Package, Blogs/Foruns, LMS Visual Map), suportando mais de 2.000 usuarios ativos e 275 bancos de dados MySQL com rotinas diarias de backup (300MB a 500MB) [11, 20, 23].
* **Desafios:**
  - Pedagogico: Elevado esforco docente na preparacao previa e curadoria de dezenas de materiais multimodais estruturados para atender a todas as inteligencias de Gardner; a Teoria da Computacao impoe barreiras cognitivas severas que exigem constante monitoramento de evasao [3, 22, 24].
  - Engenharia de Software: Ausencia de automacao inteligente — o processamento dos logs dependeu de exportacoes e formulas no Excel [6, 13]; alta demanda de gestao de papeis, permissoes e manutencao da infraestrutura de servidores (LDAP, Web, DB e Mail servers) [23, 25].

## Q4 — Contemplação de Estudantes Neurodivergentes

* **Nao atende:** O artigo nao menciona nem aborda necessidades de estudantes com condicoes neurodivergentes (como Autismo, TDAH ou Dislexia).
* A pesquisa envolveu exclusivamente uma amostra de 95 estudantes universitarios regulares do 3º ano do curso de Engenharia da Computacao (ano academico 2013-2014) do Adithya Institute of Technology (India) [1, 4].
