# Dossiê RSL: Artigo ID 04 - Boosting performance classification of Multiple Intelligence Learning Styles in Learning Management System using Feature Extraction Technique

* **Arquivo:** `04 Boosting_Performance_Classification_of_Multiple_Intelligence_Learning_Styles_in_Learning_Management_System_Using_Feature_Extraction_Technique.pdf`
* **Título Oficial:** Boosting performance classification of Multiple Intelligence Learning Styles in Learning Management System using Feature Extraction Technique
* **Autores:** -
* **Ano:** 2024
* **Data do Processamento:** 2026-11-06T21:30:14.805Z

---

## 1. Passada 1: Triagem de Inclusão e Exclusão

* **Veredito da Triagem:** **Aprovado**

### Critérios de Inclusão (I01 - I05)
- **I01** (✅ Sim): "2024 International Conference on ICT for Smart Society (ICISS) | 979-8-3503-8965-4/24/$31.00 ©2024 IEEE | DOI: 10.1109/ICISS62896.2024.10751454"
- **I02** (✅ Sim): Texto integralmente redigido em inglês (ex.: "The experimental results show that the SVM classification performance accuracy reaches 83.33% on the dataset using SVD").
- **I03** (✅ Sim): "2024 International Conference on ICT for Smart Society (ICISS)" citado no cabeçalho e nas margens do documento; publicação com DOI e vinculada ao IEEE Xplore.
- **I04** (✅ Sim) [Nível: **Excelente** - O estudo utiliza um AVA formal consolidado (Moodle), em contexto real de ensino: dados de logs de interação de estudantes do Programa de Formação de Professores (PPG) da Universitas Musamus, ao longo de três meses de curso online. Enquadra-se em AVA formal consolidado, conforme a categoria Excelente.]: "The first step was to create a multiple intelligence dataset based on identifying students' activities in e-learning (activity log files in Moodle)." e "The LMS is used by students of the Professional Teacher Education Study Programme (PPG) at Musamus University in Merauke, Papua. The learning was conducted over three months."
- **I05** (✅ Sim) [Nível: **Bom** - Os dados de logs de interação no LMS (tempo e quantidade de acessos por componente: Assignment, Forum, Book/Material, URL, etc.) são analisados e correlacionados às cinco classes de inteligências múltiplas, com classificadores de aprendizado de máquina. Porém, não há logs contínuos em tempo real nem algoritmo adaptativo modelado na TIM; os rótulos vêm de um questionário (MII). Assim, enquadra-se em análise de dados práticos de interação correlacionados à TIM, sem os elementos que caracterizariam Excelente.]: "Table I shows that the data processing dataset contains sixty-six instances with twenty-two attributes supporting five classes of multiple intelligences." e "Att01_T | Assignment | The time that is allocated for formulating concepts and problem-solving strategies; Att01_N | Quantity of access resolves Concepts and solutions for solving problems"

### Critérios de Exclusão (E01 - E04)
- **E01** (✅ Não): Trata-se de estudo primário: "This research aims to improve the classification performance of multiple intelligence learning styles detection in online learning by applying feature extraction techniques to the dataset." Não se trata de revisão sistemática, mapeamento ou levantamento bibliográfico.
- **E02** (✅ Não): Publicação em anais de conferência com DOI ("2024 International Conference on ICT for Smart Society (ICISS)... DOI: 10.1109/ICISS62896.2024.10751454"), com estrutura de artigo completo (abstract, metodologia, resultados, referências). Não há menção explícita a relatório técnico, artigo de opinião ou workshop. O texto não contém declaração explícita de revisão por pares.
- **E03** (✅ Não): "The experimental results show that the SVM classification performance accuracy reaches 83.33% on the dataset using SVD, 80.56% on the dataset using ICA, and RF reaches 80.11% on the dataset using SVD"; além disso, há coleta de dados de logs do LMS e "10-fold cross-validation" para avaliação dos modelos.
- **E04** (✅ Não): Não há aviso de retratação ou marca 'RETRACTED' no documento. Publicação identificada com DOI 10.1109/ICISS62896.2024.10751454 e disponibilizada no IEEE Xplore ("Downloaded on November 06,2026 ... from IEEE Xplore"). O texto não contém menção explícita a processo de peer-review.

---

## 2. Passada 2: Critérios de Qualidade (Score: 4.75 / 10.0)

| Critério | Peso | Grau (0/0.5/1.0) | Nota Obtida | Justificativa e Evidência do Artigo |
| :--- | :---: | :---: | :---: | :--- |
| **CQ 1 – Implementação efetiva da TIM** | 2,5 | 0 | 0.00 | O artigo não operacionaliza a Teoria das Inteligências Múltiplas como funcionalidade do sistema. O foco é a classificação, a posteriori, do perfil dominante de inteligência a partir de logs de interação no Moodle (LMS módulo-based), usando o Multiple Intelligences Inventory (MII) como rótulo. Não há modelagem de dimensões da TIM como elementos de interface, conteúdo, dinâmica ou recomendação dentro do ambiente. A TIM aparece como variável-alvo de classificação, e não como mecanismo implementado no software. As 11 atributos (Att01_T a Att11_N) são proxies de tempo e acesso por componente (Assignment, Forum, Book, URL, Folder etc.), que são mapeados às inteligências de forma conceitual, sem que o ambiente seja alterado com base nessa teoria. Ainda assim, há uma tentativa de vincular atividades a dimensões da TIM (Tabela I), o que impede atribuir grau zero à modelagem conceitual, mas não há implementação efetiva no sistema. |
| **CQ 2 – Abrangência teórica** | 2,5 | 0.5 | 1.25 | A fundamentação em Gardner é apresentada de forma explícita: cita-se Howard Gardner [15] como proponente da teoria, descrevem-se as nove inteligências e seus estilos de aprendizagem preferidos ("Visual-spatial", "Verbal-linguistic", "Logical-mathematical" etc.) com base em Armstrong [16]. Contudo, a fundamentação é introdutória e não discute criticamente a teoria nem justifica por que apenas cinco classes foram usadas (logical-mathematical, verbal-linguistic, visual-spatial, interpersonal, intrapersonal), embora a própria seção de dados afirme que o cinestésico foi substituído. Há uma inconsistência: a introdução fala em nove inteligências, mas o modelo usa cinco, sem fundamentação teórica explícita para a exclusão das demais. A modelagem é descrita na Tabela I, porém sem ancoragem conceitual profunda em Gardner para cada atributo. |
| **CQ 3 – Qualidade metodológica da avaliação** | 2,0 | 1 | 2.00 | A avaliação empírica é bem descrita: 69 alunos do curso PPG da Universidade Musamus, dos quais 66 formaram a amostra; três meses de curso; divisão 80/20 treino/teste; SMOTE-Tomek para balanceamento (Tabela II); validação por 10-fold cross-validation estratificada; comparação entre K-NN, RF e SVM com métricas de acurácia, precisão, recall e F1-score (Tabela V). Há ainda testes estatísticos formais: Shapiro-Wilk com correção de Bonferroni, teste de postos sinalizados de Wilcoxon e post-hoc com correção de Bonferroni (Tabela VI). Limitações como o tamanho reduzido da amostra (66 instâncias) e a ausência de grupo controle não invalidam o rigor geral, mas a ausência de grupo controle/pré-pós-teste impede considerar o critério como plenamente atendido em todos os seus aspectos; ainda assim, o rigor metodológico da avaliação é explícito e comprovado. |
| **CQ 4 – Aplicação em contexto educacional real (AVA)** | 1,5 | 1 | 1.50 | A aplicação é feita com estudantes reais, em curso formal de Formação Pedagógica (PPG) da Universidade Musamus, em Merauke, Papua, utilizando um LMS baseado em módulos (Moodle), do Ministério da Educação, Cultura, Pesquisa e Tecnologia da Indonésia. Os dados são extraídos de logs reais de interação (tempo, contexto de evento, componente, IP) durante três meses de curso online. Trata-se, portanto, de um AVA funcional com contexto educacional autêntico. |
| **CQ 5 – Personalização ou adaptação ao aluno** | 1,5 | 0 | 0.00 | O estudo não implementa nenhum mecanismo de personalização ou adaptação ativa da experiência do aluno (recomendação de conteúdos, alteração de rotas ou interfaces, ajuste dinâmico de dificuldade ou tutoria personalizada). A proposta é de detecção e classificação do estilo de aprendizagem para pesquisa futura, sem que o sistema responda ao perfil identificado. Menções na introdução a adaptive learning e personalização são de contexto geral e não correspondem à contribuição do estudo. |
| **TOTAL PONDERADO** | **10,0** | - | **4.75** | **Atingiu Corte: Não** |

---

