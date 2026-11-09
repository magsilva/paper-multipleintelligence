# Dossiê RSL: Artigo ID 91 - AN ANDROID BASED APPLICATION TO KNOW YOUR MULTIPLE INTELLIGENCES

* **Arquivo:** `91 An android based application to know your multiple intelligences.pdf`
* **Título Oficial:** AN ANDROID BASED APPLICATION TO KNOW YOUR MULTIPLE INTELLIGENCES
* **Autores:** -
* **Ano:** 2016
* **Data do Processamento:** 2026-11-09T21:39:16.859Z

---

## 1. Passada 1: Triagem de Inclusão e Exclusão

* **Veredito da Triagem:** **Aprovado**

### Critérios de Inclusão (I01 - I05)
- **I01** (✅ Sim): "International conference on Signal Processing, Communication, Power and Embedded System (SCOPES)-2016" e "978-1-5090-4620-1/16/$31.00 ©2016 IEEE"
- **I02** (✅ Sim): Texto integralmente redigido em inglês (ex.: "Everybody is a genius. But if you judge a fish by its ability to climb a tree..."; "This paper presents an Android based application (app)...")
- **I03** (✅ Sim): Cabeçalho: "International conference on Signal Processing, Communication, Power and Embedded System (SCOPES)-2016"; publicação com identificação IEEE ("978-1-5090-4620-1/16/$31.00 ©2016 IEEE")
- **I04** (✅ Sim) [Nível: **Médio** - Trata-se de aplicativo Android com login, cadastro, recuperação de senha, instruções, teste de nove seções com dez afirmações cada e tela de resultados armazenados. Não é um AVA, jogo educacional ou plataforma adaptativa, nem há atividades pedagógicas ou fluxo de aprendizagem contínuo descritos; enquadra-se como teste online isolado/autoavaliação, com caráter educacional/orientador apenas declarado de forma geral.]: "The app-'Know Your Multiple Intelligences': offers a platform to users to know their Multiple Intelligence score." e "suggests to the user how to make proper use of the information got from the results."
- **I05** (✅ Sim) [Nível: **Médio** - O aplicativo coleta respostas autodeclaradas (marcação de checkboxes em afirmações) do Multiple Intelligence Inventory e calcula pontuações por tipo de inteligência, gerando interpretações. Não há logs de interação, tempo, navegação ou dados dinâmicos, nem análise empírica dos dados coletados ou validação estatística; trata-se de questionário autodeclarado sem dados dinâmicos de interação.]: "The user's response is captured and the final result is calculated as per the instructions in the tool used." e "covers nine types of intelligence by having nine sections and ten statements per intelligence type."

### Critérios de Exclusão (E01 - E04)
- **E01** (✅ Não): Trata-se de estudo primário que desenvolve e apresenta um aplicativo Android: "This paper presents an Android based application (app) that will offer a free platform to users..."
- **E02** (✅ Não): Publicação em anais de conferência internacional (SCOPES-2016, IEEE), não se identificando como workshop, relatório técnico ou artigo de opinião. Observação: o texto tem caráter descritivo de desenvolvimento de software, mas não há indicação de revisão por pares explícita no texto.
- **E03** (✅ Não): Há testes práticos descritos: "Testing was carried out in order to check if the app developed: meets the requirements..." e capturas de tela da execução no "Android Emulator (API 23)" e em dispositivo real (Fig. 3).
- **E04** (✅ Não): Não há aviso de retratação ou marca 'RETRACTED' no PDF. Publicação em anais IEEE ("©2016 IEEE"; "Downloaded ... from IEEE Xplore"). O texto não declara explicitamente o processo de revisão por pares.

---

## 2. Passada 2: Critérios de Qualidade (Score: 4.50 / 10.0)

| Critério | Peso | Grau (0/0.5/1.0) | Nota Obtida | Justificativa e Evidência do Artigo |
| :--- | :---: | :---: | :---: | :--- |
| **CQ 1 – Implementação efetiva da TIM** | 2,5 | 1 | 2.50 | O artigo operacionaliza concretamente a TIM no aplicativo. Segundo o texto, o app 'covers nine types of intelligence by having nine sections and ten statements per intelligence type' (p. 1171), ou seja, cada uma das nove inteligências de Gardner corresponde a uma seção do software. O usuário marca as afirmações que o descrevem, e o sistema calcula o escore por inteligência ('relieves the user of performing any calculation'; 'generates hassle free results'), apresentando também interpretações e profissões associadas a cada tipo (p. 1171-1172). A Figura 1 (diagrama de atividades) e a Figura 2 (arquitetura) documentam o fluxo do sistema. Há, portanto, modelagem explícita das múltiplas dimensões da TIM em variáveis de pontuação e conteúdos de interpretação. Ressalva: trata-se de um inventário de autoavaliação, e não de um ambiente de aprendizagem. |
| **CQ 2 – Abrangência teórica** | 2,5 | 0.5 | 1.25 | A fundamentação teórica é preliminar. O artigo cita Gardner (1983) e os livros de Mangal (2002) e Walia (2003) e enumera as nove inteligências ('1) Musical-rhythmic and harmonic intelligence ... 9) Existential Intelligence'), afirmando que cada indivíduo possui todas em proporções variadas (p. 1171). Essa conceituação é breve e se limita a uma descrição geral. Não há discussão aprofundada da literatura sobre a TIM, nem justificativa teórica detalhada para a escolha do inventário de Walter McKenzie, nem explicação de como cada conceito foi traduzido em itens. A base conceitual é apresentada de forma superficial, e a maior parte da revisão de literatura trata de Android e de apps concorrentes, não de TIM. |
| **CQ 3 – Qualidade metodológica da avaliação** | 2,0 | 0 | 0.00 | O estudo não apresenta avaliação empírica da TIM com participantes. Os testes descritos são funcionais e de engenharia de software ('meets the requirements', 'responds correctly to all kinds of inputs', 'performs its functions within an acceptable time'; p. 1173). Não há descrição de amostra, grupo controle ou experimental, pré/pós-teste, métricas de eficácia do instrumento ou testes estatísticos. As figuras são capturas de tela do emulador e de dispositivo real, sem dados avaliativos. |
| **CQ 4 – Aplicação em contexto educacional real (AVA)** | 1,5 | 0 | 0.00 | O aplicativo não é aplicado em contexto educacional formal. O público-alvo declarado são pessoas que 'cannot afford to go to a psychologist or a counselor' (p. 1170), e o uso é de autoavaliação individual. Não há estudantes reais em escola, universidade ou curso, nem uso de Ambiente Virtual de Aprendizagem (Moodle, Canvas etc.) ou plataforma de ensino. A avaliação ocorreu no emulador Android (API 23) e em um único aparelho, sem contexto de ensino. |
| **CQ 5 – Personalização ou adaptação ao aluno** | 1,5 | 0.5 | 0.75 | Há uma forma rudimentar de adaptação ao resultado do usuário, mas não personalização ativa. O app gera a interpretação do escore e 'suggests to the user how to make proper use of the information', incluindo profissões relacionadas à inteligência predominante (p. 1170-1172). Também armazena o resultado para consulta posterior. Contudo, a interpretação é baseada em regras fixas e idênticas para todos com o mesmo perfil de pontuação. Não há recomendação dinâmica de conteúdos, alteração de rotas ou interfaces, ajuste de dificuldade nem tutoria personalizada, que são os mecanismos previstos no critério. |
| **TOTAL PONDERADO** | **10,0** | - | **4.50** | **Atingiu Corte: Não** |

---

