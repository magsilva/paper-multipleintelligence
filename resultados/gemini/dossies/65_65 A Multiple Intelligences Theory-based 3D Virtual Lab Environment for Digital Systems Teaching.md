# Dossiê RSL: Artigo ID 65 - A multiple intelligences theory-based 3D virtual lab environment for digital systems teaching.

* **Arquivo:** `65 A Multiple Intelligences Theory-based 3D Virtual Lab Environment for Digital Systems Teaching.pdf`
* **Título Oficial:** A multiple intelligences theory-based 3D virtual lab environment for digital systems teaching.
* **Autores:** Toni Amorim, Leandro Tapparo, Norian Marranghello, Alexandre C.R. Silva, Aledir S. Pereira
* **Ano:** 2014
* **Data do Processamento:** 2026-11-02T22:40:02.630Z

---

## 1. Passada 1: Triagem de Inclusão e Exclusão

* **Veredito da Triagem:** **Aprovado**

### Critérios de Inclusão (I01 - I05)
- **I01** (✅ Sim): ICCS 2014. 14th International Conference on Computational Science... Volume 29, 2014, Pages 1413–1422
- **I02** (✅ Sim): O artigo está integralmente redigido em inglês.
- **I03** (✅ Sim): Procedia Computer Science, Volume 29, 2014, Pages 1413–1422, ICCS 2014. 14th International Conference on Computational Science
- **I04** (✅ Sim) [Nível: **Bom** - O estudo desenvolveu e utilizou um ambiente virtual 3D interativo (OpenSim integrado ao Moodle via Sloodle) com atividades pedagógicas estruturadas.]: This paper describes a 3D virtual lab environment that was developed using OpenSim software integrated into Moodle.
- **I05** (✅ Sim) [Nível: **Médio** - O estudo aplica a teoria das inteligências múltiplas na concepção do ambiente e coleta dados de percepção dos estudantes por meio de questionário online.]: An online questionnaire containing 6 questions divided into 2 sets, one addressing the use of the learning environment and the other the ease of learning resulting from the use of different technologies.

### Critérios de Exclusão (E01 - E04)
- **E01** (✅ Não): Trata-se de um estudo primário descrevendo o desenvolvimento e teste de um ambiente virtual próprio (Labvirsd).
- **E02** (✅ Não): Artigo publicado em anais de conferência internacional revisada por pares (Procedia Computer Science).
- **E03** (✅ Não): O estudo apresenta validação empírica e testes com estudantes no campus: 'The laboratory has been tested with computer science students at UNESP's Rio Preto campus.'
- **E04** (✅ Não): Artigo com processo formal de peer-review explicitado no cabeçalho e ausência de avisos de retratação.

---

## 2. Passada 2: Critérios de Qualidade (Score: 8.25 / 10.0)

| Critério | Peso | Grau (0/0.5/1.0) | Nota Obtida | Justificativa e Evidência do Artigo |
| :--- | :---: | :---: | :---: | :--- |
| **CQ 1 – Implementação efetiva da TIM** | 2,5 | 1 | 2.50 | O estudo operacionaliza explicitamente a Teoria das Inteligências Múltiplas em um ambiente virtual 3D integrado ao Moodle (Labvirsd). Conforme a Seção 5, cada inteligência é associada a atividades concretas: 'the linguistic intelligence is stimulated by student participation in forums, chats... The logical-mathematical intelligence is stimulated by building circuits within the virtual environment... The musical intelligence is stimulated through the use of video, voice chat... The visual spatial intelligence, and the bodily-kinesthetic are also stimulated by conducting activities that involve the creation of objects in the virtual environment... user has to move around within the environment, which can be done in three ways: walking, running or flying'. |
| **CQ 2 – Abrangência teórica** | 2,5 | 1 | 2.50 | O artigo apresenta uma sólida fundamentação conceitual na literatura de Howard Gardner. Na Seção 2, define inteligência segundo Gardner e cita expressamente as inteligências propostas: 'Gardner suggests the existence of nine intelligences, namely: linguistic, musical, logical-mathematical, spacial, bodily-kinesthetic, intrapersonal, interpersonal, naturalist, and existential'. Na Seção 5, detalha a conexão conceitual e metodológica entre as atividades do ambiente 3D e a estimulação dos sete tipos iniciais de inteligências. |
| **CQ 3 – Qualidade metodológica da avaliação** | 2,0 | 0.5 | 1.00 | A avaliação metodológica possui limitações. Embora o estudo descreva a aplicação com estudantes de ciência da computação do campus de Rio Preto da UNESP (Seção 6), utilizou um questionário online de 6 perguntas dividido em dois conjuntos para avaliar o ambiente e a facilidade de aprendizado (Seção 6.1). No entanto, o rigor metodológico é preliminar: não há grupo controle/experimental formal ou testes estatísticos avançados, tratando-se de uma fase inicial de teste com duração aproximada de 30 minutos ('The trial lesson lasted approximately 30 minutes'). |
| **CQ 4 – Aplicação em contexto educacional real (AVA)** | 1,5 | 1 | 1.50 | O ambiente foi aplicado em um contexto educacional real e formal. O laboratório foi testado com estudantes universitários reais de ciência da computação da UNESP (Seção 6: 'The laboratory has been tested with computer science students at UNESP's Rio Preto campus... enrolled between the second and eighth semesters'). Além disso, utiliza uma arquitetura robusta combinando um Ambiente Virtual de Aprendizagem real (Moodle) integrado a um mundo virtual 3D (OpenSim) via plugin Sloodle. |
| **CQ 5 – Personalização ou adaptação ao aluno** | 1,5 | 0.5 | 0.75 | O estudo aborda a personalização de forma parcial e voltada para a escolha do aluno/configuração de perfil, mas carece de adaptação ativa automatizada. O artigo menciona que 'All environments can be configured according to the profile of the activity to be performed' (Seção 4) e que as atividades buscam estimular as inteligências predominantes, mas o sistema em si não demonstra mecanismos dinâmicos avançados de adaptação automatizada ou tutoria inteligente baseada em tempo de execução para cada perfil individual. |
| **TOTAL PONDERADO** | **10,0** | - | **8.25** | **Atingiu Corte: Sim** |

---

## 3. Passada 3: Extração de Dados Aprofundada

### 3.1 Tabela Unificada (Q1): Métricas, Uso Prático e Relação Explícita com a TIM

| Nome Original (Artigo) | Nome (PT) | Tipo | Descrição | Como foi Utilizada | RQs | Relação TIM Explícita? | Inteligências TIM | Como se Relaciona & Evidência |
| :--- | :--- | :--- | :--- | :--- | :---: | :---: | :--- | :--- |
| `Questionário de Avaliação do Ambiente e Aprendizagem` | **Questionário de Avaliação do Ambiente e Aprendizagem** | - | Questionário online contendo 6 perguntas divididas em dois conjuntos para avaliar a aceitação do ambiente de aprendizagem 3D e a facilidade de aprendizado. | Aplicado aos estudantes após uma aula experimental de aproximadamente 30 minutos. | Q1 | Legado (não classificado) | Linguística, Lógico-Matemática, Espacial/Visual, Corporal-Cinestésica, Interpessoal, Intrapessoal, Musical | O questionário avalia a percepção geral sobre o laboratório virtual 3D concebido para estimular as sete inteligências de Gardner através de chats, construção de circuitos, navegação espacial, vídeos e trabalhos em grupo. |

### 3.2 Tabela Q2: Processo de Adaptação Orientado a Métricas

| Métrica(s) de Entrada (Nome Original) | Técnica Computacional / IA | Mecanismo de Adaptação no Ambiente |
| :--- | :--- | :--- |
| **Questionário de Avaliação do Ambiente e Aprendizagem** | Regras de decisão baseadas em feedback qualitativo e estatísticas descritivas (gráficos de satisfação). | Ajustes estruturais e planejamento de novas ferramentas (como jogos educacionais e mapas de Karnaugh) para futuras fases do ambiente virtual. |

### 3.3 Melhores Adaptações / Resultados Identificados no Artigo

- **Integração do OpenSim (mundo 3D) com Moodle via plugin Sloodle (ferramentas como Chat, QuizChair, Presenter e MetaGloss).**: A aceitação dos estudantes em relação à parte estrutural, locomoção e atividades no ambiente 3D foi considerada majoritariamente boa (71% de aprovação no primeiro conjunto de questões).

### 3.4 Q3 — Síntese Pedagógica e Técnica (Reportada pelo Artigo)

* **Benefícios Reportados pelos Autores:** Uso bem-sucedido de tecnologias imersivas (OpenSim e Moodle/Sloodle) para criar um laboratório virtual voltado ao ensino de sistemas digitais alinhado à Teoria das Inteligências Múltiplas, promovendo alta interatividade, colaboração via chat e engajamento dos alunos.
* **Desafios e Limitações Reconhecidos pelos Autores:** Fase inicial de desenvolvimento com limitações de ferramentas pedagógicas implementadas, gerando divisão nas opiniões dos alunos quanto à facilidade de aprendizado, além de restrições de acesso na fase piloto (apenas usuários da UNESP).

### 3.5 Avaliação Crítica do Avaliador (Problemas e Limitações Percebidos no Artigo)

_Nenhum problema verificável adicional identificado pelo avaliador._

### 3.6 Q4 — Neurodivergência e Acessibilidade Cognitiva

Não abordado
