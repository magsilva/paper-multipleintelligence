# Dossiê RSL: Artigo ID 65 - A multiple intelligences theory-based 3D virtual lab environment for digital systems teaching

* **Arquivo:** `65 A Multiple Intelligences Theory-based 3D Virtual Lab Environment for Digital Systems Teaching.pdf`
* **Título Oficial:** A multiple intelligences theory-based 3D virtual lab environment for digital systems teaching
* **Autores:** Toni Amorim, Leandro Tapparo, Norian Marranghello, Alexandre C.R. Silva, Aledir S. Pereira
* **Ano:** 2014
* **Data do Processamento:** 2026-10-22T14:18:37.286Z

---

## 1. Passada 1: Triagem de Inclusão e Exclusão

* **Veredito da Triagem:** **Aprovado**

### Critérios de Inclusão (I01 - I05)
- **I01** (✅ Sim): Volume 29, 2014, Pages 1413–1422 - ICCS 2014. 14th International Conference on Computational Science
- **I02** (✅ Sim): O trabalho está inteiramente redigido em inglês.
- **I03** (✅ Sim): Procedia Computer Science, Volume 29, 2014, Pages 1413–1422, ICCS 2014. 14th International Conference on Computational Science
- **I04** (✅ Sim): This paper describes a 3D virtual lab environment that was developed using OpenSim software integrated into Moodle.
- **I05** (✅ Sim): The laboratory has been tested with computer science students at UNESP's Rio Preto campus... Besides participating in some activities the attendees were asked to answer a questionaire whose data is presented in Section 6.1.

### Critérios de Exclusão (E01 - E04)
- **E01** (✅ Não): O artigo relata o desenvolvimento e testes de um laboratório virtual próprio (Labvirsd), configurando estudo primário e não revisão secundária.
- **E02** (✅ Não): Selection and peer-review under responsibility of the Scientific Programme Committee of ICCS 2014
- **E03** (✅ Não): The laboratory has been tested with computer science students at UNESP's Rio Preto campus. Students that took part in the test are enrolled between the second and eighth semesters of this course.
- **E04** (✅ Não): Selection and peer-review under responsibility of the Scientific Programme Committee of ICCS 2014

---

## 2. Passada 2: Critérios de Qualidade (Score: 8.25 / 10.0)

| Critério | Peso | Grau (0/0.5/1.0) | Nota Obtida | Justificativa e Evidência do Artigo |
| :--- | :---: | :---: | :---: | :--- |
| **CQ 1 – Implementação efetiva da TIM** | 2,5 | 1 | 2.50 | O estudo operacionaliza concretamente a Teoria das Inteligências Múltiplas (TIM) no ambiente 3D (OpenSim integrado ao Moodle via Sloodle). Na seção 5 ('Didactic proposal'), os autores mapeiam explicitamente as inteligências de Gardner em atividades de software: linguística (fóruns, chats, leituras), lógico-matemática e corporal-kinestésica (construção de circuitos e uso do mouse), musical (vídeos e chat de voz), visual-espacial (criação de objetos e navegação 3D como caminhar/voar) e interpessoal/intrapersonal (atividades em grupo). |
| **CQ 2 – Abrangência teórica** | 2,5 | 1 | 2.50 | A fundamentação teórica é sólida, baseando-se explicitamente nas obras clássicas de Howard Gardner (1995, 1998, 1999). O artigo define o conceito de inteligência proposto por Gardner, menciona as nove inteligências e detalha na proposta didática como as sete inteligências inicialmente definidas são contempladas e modeladas no ambiente virtual. |
| **CQ 3 – Qualidade metodológica da avaliação** | 2,0 | 0.5 | 1.00 | A avaliação metodológica é preliminar. Embora o laboratório tenha sido testado com estudantes de ciência da computação por cerca de 30 minutos e aplicado um questionário de 6 questões (dividido em 2 conjuntos cujos resultados aparecem em gráficos nas Figuras 3 e 4), o estudo carece de um desenho experimental rigoroso com grupo de controle, pré/pós-teste ou testes estatísticos formais, caracterizando uma avaliação exploratória de usabilidade e aceitação. |
| **CQ 4 – Aplicação em contexto educacional real (AVA)** | 1,5 | 1 | 1.50 | O experimento foi conduzido em um contexto educacional real, utilizando estudantes universitários regularmente matriculados no curso de Ciência da Computação da UNESP (campus de Rio Preto), englobando alunos do 2º ao 8º semestres, que utilizaram o laboratório virtual 3D integrado ao Moodle em uma aula de teste. |
| **CQ 5 – Personalização ou adaptação ao aluno** | 1,5 | 0.5 | 0.75 | O sistema propõe uma abordagem didática alinhada à TIM onde diferentes atividades estimulam diferentes perfis e o ambiente pode ser configurado conforme o perfil da atividade, mas o artigo não demonstra claramente um algoritmo de adaptação dinâmica automatizada em tempo de execução baseada no perfil individual de inteligências de cada aluno em particular. |
| **TOTAL PONDERADO** | **10,0** | - | **8.25** | **Atingiu Corte: Sim** |

---

## 3. Passada 3: Extração de Dados Aprofundada

### 3.1 Inventário Detalhado de Métricas e Instrumentos

| Métrica / Variável | Descrição | Como foi Utilizada na Prática |
| :--- | :--- | :--- |
| **Questionário online de aceitação e facilidade de aprendizagem** | Mede a percepção dos estudantes quanto ao uso do ambiente virtual, estrutura, locomoção, atividades e facilidade de aprendizagem no uso de tecnologias 3D. | Questionário online aplicado aos estudantes contendo 6 perguntas divididas em dois conjuntos, avaliando o ambiente e a aprendizagem por meio de gráficos de desempenho. |

### 3.2 Tabela Q1: Relação das Métricas com as Inteligências Múltiplas (TIM)

| Métrica | Inteligências Múltiplas Mapeadas | Como se Relaciona com a TIM |
| :--- | :--- | :--- |
| **Questionário online de aceitação e facilidade de aprendizagem** | Linguística, Lógico-Matemática, Espacial/Visual, Musical, Corporal-Cinestésica, Interpessoal, Intrapessoal | O questionário avalia a experiência global do estudante no laboratório virtual que foi metodologicamente estruturado para estimular as sete inteligências de Gardner por meio de chats, construção de circuitos, navegação espacial, uso de áudio/vídeo e colaboração em grupo. |

### 3.3 Tabela Q2: Como o Processo de Adaptação Usou as Métricas

| Métrica(s) de Entrada | Técnica Computacional / IA | Mecanismo de Adaptação no Ambiente |
| :--- | :--- | :--- |
| **Questionário online de aceitação e facilidade de aprendizagem** | Análise estatística descritiva baseada em respostas de questionários online estruturados em conjuntos de perguntas. | Identificação de pontos de melhoria estrutural e de usabilidade para futuras fases de desenvolvimento e ajustes planejados no ambiente virtual OpenSim/Moodle. |

### 3.4 Melhores Adaptações Identificadas no Contexto do Artigo

- **Integração do OpenSim com Moodle via plugin Sloodle para suporte a atividades baseadas nas Inteligências Múltiplas**: A aceitação dos estudantes em relação ao uso do laboratório foi majoritariamente boa (71% avaliaram como 'Good'), demonstrando que a estrutura espacial, a locomoção e as atividades práticas virtuais são geralmente satisfatórias.

### 3.5 Síntese Pedagógica e Técnica

* **Benefícios Reportados:** Uso bem-sucedido de mundos virtuais 3D (OpenSim) integrados a LMS (Moodle) para criar um ambiente imersivo de ensino de sistemas digitais alinhado à Teoria das Inteligências Múltiplas, engajando estudantes e permitindo experimentação segura e colaborativa.
* **Desafios e Limitações:** Divisão na percepção dos alunos quanto à facilidade de aprender no ambiente 3D, atribuída à fase inicial da pesquisa onde nem todas as ferramentas pedagógicas planejado estavam totalmente implementadas; limitações técnicas do OpenSim em comparação ao Second Life.
* **Neurodivergência e Acessibilidade:** Não abordado
