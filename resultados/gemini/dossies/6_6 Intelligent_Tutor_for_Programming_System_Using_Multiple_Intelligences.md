# Dossiê RSL: Artigo ID 6 - Intelligent Tutor for Programming System Using Multiple Intelligences

* **Arquivo:** `6 Intelligent_Tutor_for_Programming_System_Using_Multiple_Intelligences.pdf`
* **Título Oficial:** Intelligent Tutor for Programming System Using Multiple Intelligences
* **Autores:** I. T. Machín
* **Ano:** 2018
* **Data do Processamento:** 2026-11-09T21:06:12.093Z

---

## 1. Passada 1: Triagem de Inclusão e Exclusão

* **Veredito da Triagem:** **Aprovado**

### Critérios de Inclusão (I01 - I05)
- **I01** (✅ Sim): IEEE LATIN AMERICA TRANSACTIONS, VOL. 16, NO. 2, FEB. 2018
- **I02** (✅ Sim): O artigo está redigido no idioma espanhol.
- **I03** (✅ Sim): IEEE Latin America Transactions
- **I04** (✅ Sim) [Nível: **Bom** - O estudo desenvolve e implementa um sistema tutor inteligente (STI) customizado para o ensino de programação orientada a objetos com suporte a múltiplos componentes e inteligências múltiplas.]: El desarrollo de un STI para la aplicación de la POO utilizando las inteligencias múltiples puede tratarse como la representación conceptual que integra herramientas, metodologías, marcos de trabajo y una base de conocimiento de apoyo a la toma de decisiones para facilitar la formación en la programación...
- **I05** (✅ Sim) [Nível: **Bom** - O estudo extrai e analisa dados práticos de desempenho e interação (número de intentos incorrectos) no ambiente digital correlacionando-os empiricamente no experimento realizado com os estudantes.]: El objetivo de los estudios es constatar cómo se afecta la variable cantidad de intentos incorrectos necesarios para resolver un problema al recibir la instrucción mediante el STI propuesto.

### Critérios de Exclusão (E01 - E04)
- **E01** (✅ Não): O estudo descreve uma proposta original com validação experimental própria ('Se realizó un experimento, sobre 115 estudiantes...').
- **E02** (✅ Não): Trata-se de um artigo científico publicado em periódico formal revisado por pares (IEEE Latin America Transactions).
- **E03** (✅ Não): O estudo apresenta validação empírica através de um experimento com 115 estudantes divididos em grupo experimental e controle.
- **E04** (✅ Não): O artigo possui DOI formal (DOI:10.1109/TLA.2018.8327423) e não apresenta avisos de retratação.

---

## 2. Passada 2: Critérios de Qualidade (Score: 10.00 / 10.0)

| Critério | Peso | Grau (0/0.5/1.0) | Nota Obtida | Justificativa e Evidência do Artigo |
| :--- | :---: | :---: | :---: | :--- |
| **CQ 1 – Implementação efetiva da TIM** | 2,5 | 1 | 2.50 | O estudo operacionaliza explicitamente a Teoria das Inteligências Múltiplas (TIM) no sistema proposto (STI), utilizando questionários de tipos de inteligência, técnicas de mineração de dados e gerando um 'Mapa dinâmico de Inteligências Múltiplas en base a conceptos' para a personalização da aprendizagem em Programação Orientada a Objetos. |
| **CQ 2 – Abrangência teórica** | 2,5 | 1 | 2.50 | A fundamentação teórica baseia-se na literatura de Gardner e na TIM, conceituando a existência de inteligências múltiplas para alcançar melhorias na definición de perfiles no modelado de Sistemas Tutores Inteligentes (STI), detalhando os modelos do aluno, do tutor, do domínio e de inteligência artificial. |
| **CQ 3 – Qualidade metodológica da avaliação** | 2,0 | 1 | 2.00 | O rigor metodológico da avaliação empírica é evidente através de um experimento com 115 estudantes (divididos em grupo experimental de 61 e grupo controle de 54), utilizando métricas quantitativas de intentos incorrectos, testes de normalidade de Kolmogorov-Smirnov e a aplicação da prova não paramétrica U de Mann-Whitney. |
| **CQ 4 – Aplicação em contexto educacional real (AVA)** | 1,5 | 1 | 1.50 | A aplicação prática ocorreu com estudantes reais de um contexto educacional formal (universidade, curso de Engenharia Informática da Universidad José Martí Pérez), utilizando laboratórios de computação habilitados e a plataforma de ensino voltada para a programação orientada a objetos. |
| **CQ 5 – Personalização ou adaptação ao aluno** | 1,5 | 1 | 1.50 | O ambiente adapta ativamente a experiência do aluno por meio do modelo do tutor e da inteligência artificial, que determinam o método pedagógico de ensino adaptativo, a correta secuenciación dos recursos de aprendizagem e a planificación da rota de aprendizagem ideal baseada no perfil e modelo de aprendizagem de cada estudante. |
| **TOTAL PONDERADO** | **10,0** | - | **10.00** | **Atingiu Corte: Sim** |

---

## 3. Passada 3: Extração de Dados Aprofundada

### 3.1 Tabela Unificada (Q1): Métricas, Uso Prático e Relação Explícita com a TIM

| Nome Original (Artigo) | Nome (PT) | Tipo | Descrição | Como foi Utilizada | RQs | Relação TIM Explícita? | Inteligências TIM | Como se Relaciona & Evidência |
| :--- | :--- | :--- | :--- | :--- | :---: | :---: | :--- | :--- |
| `Intentos incorrectos necessários para resolver um problema` | **Intentos incorrectos necessários para resolver um problema** | - | Métrica que quantifica o número de vezes que um estudante erra antes de conseguir solucionar com sucesso um exercício de programação. | Monitorada e coletada por meio de logs do sistema durante a resolução de 10 exercícios práticos ao longo de um semestre, servindo como critério de sucesso e eficácia da instrução. | Q1 | Legado (não classificado) | - | - |
| `Perfil de estilos de aprendizagem e tipos de inteligência` | **Perfil de estilos de aprendizagem e tipos de inteligência** | - | Identificação das preferências cognitivas e dos tipos predominantes de inteligência de acordo com a Teoria das Inteligências Múltiplas. | Coletada através de questionários iniciais aplicados aos estudantes no registro da plataforma (cuestionario de estilos de aprendizaje e cuestionario de tipos de inteligencia). | Q1 | Legado (não classificado) | Linguística, Lógico-Matemática, Espacial/Visual, Musical, Corporal-Cinestésica, Interpessoal, Intrapessoal, Naturalista | O sistema utiliza o questionário de tipos de inteligência para mapear o perfil do aluno e gerar um mapa dinâmico de inteligências múltiplas baseado em conceitos, direcionando recursos multimídia ou colaborativos adequados às inteligências predominantes de cada estudante. |
| `Interações dos estudantes na plataforma (Trazas de uso)` | **Interações dos estudantes na plataforma (Trazas de uso)** | - | Registro de atividades como leitura de documentação, realização de tarefas, download de arquivos, participação em fóruns, chats e redes sociais. | Coletada por meio de rastreamento de interações (logs do sistema) para alimentar o modelo do aluno e o mapa dinâmico. | Q1 | Legado (não classificado) | - | - |

### 3.2 Tabela Q2: Processo de Adaptação Orientado a Métricas

| Métrica(s) de Entrada (Nome Original) | Técnica Computacional / IA | Mecanismo de Adaptação no Ambiente |
| :--- | :--- | :--- |
| **Perfil de estilos de aprendizagem e tipos de inteligência, Interações dos estudantes na plataforma** | Técnicas de mineração de dados, redes neurale e sistemas híbridos de inteligência artificial com base de conhecimento em regras | O modelo do tutor seleciona o método pedagógico de ensino adaptativo, sequencia os recursos ou objetos de aprendizagem adequados e define o modo de apresentação (recursos multimídia ou colaborativos) para planejar a rota ótima de aprendizagem. |

### 3.3 Melhores Adaptações / Resultados Identificados no Artigo

- **Seleção dinâmica do método pedagógico e sequenciamento de recursos com base nas Inteligências Múltiplas e no desempenho do aluno**: O grupo experimental exposto ao STI adaptativo necessitou, em média, de um menor número de intentos incorrectos para solucionar os problemas em comparação ao grupo de controle, comprovado estatisticamente pelo teste U de Mann-Whitney (rejeitando a hipótese de igualdade de médias).

### 3.4 Q3 — Síntese Pedagógica e Técnica (Reportada pelo Artigo)

* **Benefícios Reportados pelos Autores:** O STI proporcionou ensino personalizado, maior flexibilidade e adaptação a novos domínios, auxiliando a potenciar as inteligências dos estudantes, a capacidade criativa e a diminuição de erros na resolução de problemas de Programação Orientada a Objetos.
* **Desafios e Limitações Reconhecidos pelos Autores:** Participação colaborativa deficiente relatada pelos sujeitos, reticência por parte dos professores em relação ao uso de STI, e falta de habilidades para o trabalho em equipe por parte de alguns docentes.

### 3.5 Avaliação Crítica do Avaliador (Problemas e Limitações Percebidos no Artigo)

_Nenhum problema verificável adicional identificado pelo avaliador._

### 3.6 Q4 — Neurodivergência e Acessibilidade Cognitiva

Não abordado
