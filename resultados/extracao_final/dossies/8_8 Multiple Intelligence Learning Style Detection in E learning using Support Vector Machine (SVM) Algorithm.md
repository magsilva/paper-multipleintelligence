# Extração Consolidada (Pós-Veredito) — Artigo 8

* **ID:** 8
* **Arquivo PDF:** `8 Multiple Intelligence Learning Style Detection in E learning using Support Vector Machine (SVM) Algorithm.pdf`
* **Título:** Multiple Intelligence Learning Style Detection in E-learning using Support Vector Machine (SVM) Algorithm
* **Autores:** Gerzon Jokomen Maulany, Paulus Insap Santosa, Indriana Hidayah
* **Ano:** 2024
* **Origem Anthropic:** CACHE_PASSADA3 | **Origem Gemini:** CACHE_PASSADA3
* **Complementado pelo Gemini:** Sim — Base principal: Anthropic, mantendo todos os parâmetros técnicos, tamanhos de amostra, testes estatísticos e limitações. Do Gemini foram adicionadas as acurácias por kernel não reportadas pela Anthropic (Polynomial 72,20%, Anova 64,70%, Dot 40,83%), que complementam o comparativo do kernel Radial. Também foi confirmada a contagem de 22 atributos (11 pares de tempo e número de acessos), que a Anthropic já apresentava de forma agregada. Não foram incluídas as entradas separadas por variável (Att01_t, Att01_n etc.) do Gemini, por duplicarem o inventário consolidado da Anthropic. Demais campos do Gemini (técnica, benefícios, desafios e rótulos de inteligência) já estavam contemplados na base e foram mantidos somente na versão mais detalhada.

---

## Q1 — Métricas, Logs e Relação com a TIM

### Inventário de Métricas
- **Att01_t e Att01_n: tempo e número de acessos em Assignment (resolução de problemas):** Tempo despendido e frequência de acessos a tarefas de resolução de conceitos e soluções de problemas, associadas ao domínio lógico-matemático. *(Uso: Coletada a partir de arquivos de log do Moodle (LMS) de 66 estudantes do Programa PPG da Universidade Musamus, por três meses. Usada como atributo de entrada do SVM.)*
- **Att02_t e Att02_n: tempo e número de acessos em Fórum (desenvolvimento de modelos de resolução de problemas):** Tempo e frequência de interação em fóruns voltados à construção de modelos e soluções para problemas. *(Uso: Extraída dos logs do Moodle e usada como atributo de entrada do SVM para o domínio lógico-matemático.)*
- **Att03_t e Att03_n: tempo e número de acessos em Book/Material (aprofundamento de material):** Tempo e frequência de estudo de materiais de aprofundamento, associados ao domínio verbal-linguístico. *(Uso: Extraída dos logs do Moodle e usada como atributo de entrada do SVM.)*
- **Att04_t e Att04_n: tempo e número de acessos em URL (guias de estudo e arquivos de áudio):** Tempo e frequência de leitura de guias de estudo e acesso a arquivos de áudio, relacionados à linguagem verbal e auditiva. *(Uso: Extraída dos logs do Moodle e usada como atributo de entrada do SVM.)*
- **Att05_t e Att05_n: tempo e número de acessos em Folder/Material (arquivos PPT e PDF):** Tempo e frequência de acesso a materiais em formatos PPT e PDF, associados ao domínio visual-espacial. *(Uso: Extraída dos logs do Moodle e usada como atributo de entrada do SVM.)*
- **Att06_t e Att06_n: tempo e número de acessos em Fórum, OU Blog e Questionário (simulações de aprendizagem):** Tempo e frequência de interação com atividades de simulação de aprendizagem, associadas ao domínio visual-espacial. *(Uso: Extraída dos logs do Moodle e usada como atributo de entrada do SVM.)*
- **Att07_t e Att07_n: tempo e número de acessos em URL (gravações de aulas):** Tempo e frequência de estudo e acesso a gravações de aprendizagem, associados ao domínio visual-espacial. *(Uso: Extraída dos logs do Moodle e usada como atributo de entrada do SVM.)*
- **Att08_t e Att08_n: tempo e número de acessos em Fórum (colaboração e discussão sobre causas de problemas):** Tempo e frequência de colaboração e discussão para explorar causas de problemas, associados ao domínio interpessoal. *(Uso: Extraída dos logs do Moodle e usada como atributo de entrada do SVM.)*
- **Att09_t e Att09_n: tempo e número de acessos em URL (resultados de discussões e reforço):** Tempo e frequência de estudo dos resultados de discussões e de reforço da aprendizagem, associados ao domínio interpessoal. *(Uso: Extraída dos logs do Moodle e usada como atributo de entrada do SVM.)*
- **Att10_t e Att10_n: tempo e número de acessos em Assignment (conclusão de tarefas, planos de ação e reflexão):** Tempo e frequência dedicados à conclusão de tarefas, elaboração de planos de ação e reflexão, associados ao domínio intrapessoal. *(Uso: Extraída dos logs do Moodle e usada como atributo de entrada do SVM.)*
- **Att11_t e Att11_n: tempo e número de acessos em UO Blog (autoavaliação):** Tempo despendido e número de vezes em atividades de autoavaliação, associadas ao domínio intrapessoal. *(Uso: Extraída dos logs do Moodle e usada como atributo de entrada do SVM.)*
- **Inventário de Inteligências Múltiplas (questionário psicométrico):** Instrumento de autorrelato para identificar a inteligência dominante do estudante. *(Uso: Usado para determinar a inteligência dominante (rótulo de classe) dos estudantes, servindo como ground truth. Não é variável de entrada do modelo.)*

### Relação com as Inteligências Múltiplas (TIM)
- **Att01_t e Att01_n (Assignment: resolução de problemas)** → *Lógico-Matemática*: A resolução de problemas e conceitos corresponde ao raciocínio lógico e quantitativo, que o artigo associa à inteligência lógico-matemática.
- **Att02_t e Att02_n (Fórum: modelos de resolução de problemas)** → *Lógico-Matemática*: A construção de modelos de solução em fórum reflete raciocínio lógico estruturado, alinhado à inteligência lógico-matemática.
- **Att03_t e Att03_n (Book/Material: aprofundamento de material)** → *Linguística*: O estudo de materiais textuais aprofundados indica preferência pela palavra escrita, característica da inteligência verbal-linguística.
- **Att04_t e Att04_n (URL: guias de estudo e áudio)** → *Linguística*: A leitura de guias e o acesso a áudios envolvem processamento verbal, escrito e auditivo, associados à inteligência verbal-linguística.
- **Att05_t e Att05_n (Folder/Material: PPT e PDF)** → *Espacial/Visual*: Materiais em slides e PDF com recursos visuais se alinham à preferência por imagens e diagramas da inteligência visual-espacial.
- **Att06_t e Att06_n (Fórum, OU Blog, Questionário: simulações)** → *Espacial/Visual, Corporal-Cinestésica*: Atividades de simulação envolvem representação visual e manipulação de cenários. O artigo cita a simulação como aprendizagem concreta, embora a cinestesia tenha sido excluída do modelo.
- **Att07_t e Att07_n (URL: gravações de aprendizagem)** → *Espacial/Visual, Linguística*: Gravações combinam canal visual e auditivo-verbal. O artigo não define uma associação exclusiva, mas a relação com a visualidade é a mais direta.
- **Att08_t e Att08_n (Fórum: colaboração e discussão)** → *Interpessoal*: A colaboração e a discussão em grupo correspondem à preferência por aprender em grupo e pensar em voz alta, característica da inteligência interpessoal.
- **Att09_t e Att09_n (URL: resultados de discussões e reforço)** → *Interpessoal*: O estudo dos resultados das discussões coletivas e o reforço da aprendizagem a partir delas se vinculam à aprendizagem social.
- **Att10_t e Att10_n (Assignment: tarefas, planos de ação e reflexão)** → *Intrapessoal*: Planejamento individual e reflexão sobre a própria aprendizagem correspondem ao perfil intrapessoal, que prefere trabalhar sozinho e refletir sobre conceitos.
- **Att11_t e Att11_n (UO Blog: autoavaliação)** → *Intrapessoal*: A autoavaliação é uma forma de metacognição e introspecção, central na inteligência intrapessoal.

## Q2 — Processamento para Personalização e Adaptação

- **[Support Vector Machine (SVM) com seis kernels testados (Dot, Radial, Polynomial, Anova, Epanechnikov e Multiquadric), com oversampling aleatório para balanceamento e validação por 10-fold cross-validation. Processamento em RapidMiner e Python.]** *(Métricas: Att01_t a Att11_n (22 atributos de tempo e número de acessos extraídos dos logs do Moodle))*: Não descrito pelo artigo. O estudo se limita à classificação da inteligência dominante e à predição para novos dados de teste (três estudantes, IDs 150, 151 e 152). Não há implementação de adaptação de conteúdo, interface ou trilha de aprendizagem no LMS.
- **[Rotulagem supervisionada das classes de inteligência dominante (lógico-matemática, verbal-linguística, visual-espacial, interpessoal e intrapessoal).]** *(Métricas: Inventário de Inteligências Múltiplas (rótulos de classe))*: Não descrito pelo artigo. Os rótulos servem apenas para treinamento e avaliação do classificador, sem uso direto na personalização do ambiente.

### Melhores Adaptações e Resultados
- **Classificador SVM com kernel Radial (RBF) para detecção da inteligência dominante, com oversampling aleatório (dados de treino balanceados para 21 instâncias por classe).:** Acurácia de 83,64%, precisão de 87%, recall de 84% e F1 de 83%. O teste t pareado não mostrou diferença significativa entre Radial e Epanechnikov (p = 0,841) nem entre Radial e Polynomial (p = 0,086). O Radial superou Dot, Anova e Multiquadric (p < 0,01). Comparativo de acurácia por kernel: Polynomial 72,20%, Anova 64,70% e Dot 40,83% (dados complementares). Os autores afirmam que o desempenho acima de 76% (valor reportado por Rasheed e Wahid, 2021) representa melhoria, mas não medem ganhos de aprendizagem, engajamento ou desempenho dos estudantes.
- **Kernel Epanechnikov como alternativa ao Radial.:** Acurácia de 82,65%, sem diferença estatisticamente significativa em relação ao Radial. Os autores o apontam como segunda melhor opção.

## Q3 — Benefícios, Desafios e Limitações

* **Benefícios:** Os autores relatam que o uso de SVM com kernel Radial alcançou acurácia de 83,64% na detecção de inteligências múltiplas a partir de logs do LMS, superando a faixa de cerca de 76% de estudos anteriores. Apontam que a abordagem baseada em dados de interação pode viabilizar a detecção automática de estilos de aprendizagem em e-learning, sem depender exclusivamente de questionários. Também relatam que a metodologia de comparação de kernels e de testes estatísticos pareados oferece base para escolher o classificador adequado a cada conjunto de dados. Não há ganhos pedagógicos mensurados (aprendizagem, engajamento ou desempenho).
* **Desafios e Limitações:** Amostra pequena (66 estudantes de 69 matriculados, 54 de treino e 12 de teste) e número reduzido de instâncias, reconhecido pelos próprios autores. Desbalanceamento de classes (intrapessoal com 21 instâncias e visual com 6), tratado por oversampling aleatório, que pode gerar sobreajuste. Exclusão da inteligência corporal-cinestésica por dificuldade de detecção em ambiente online. Dependência de questionário para os rótulos. Ambiguidade metodológica: o texto descreve divisão 80/20 e também validação 10-fold, e o parâmetro C = 0,0 é reportado para todos os kernels, o que é incomum e pouco explicado. Inconsistências na Tabela VI, em que a precisão da classe intrapessoal (55%) não corresponde à descrição do texto (100% para várias classes). O kernel Multiquadric obteve 22,27% de acurácia, o que indica baixa adequação. Os resultados partem de três estudantes de teste para a predição final. Os próprios autores indicam necessidade de mais dados reais, de testes com conjunto de teste proporcionalmente balanceado e de análise da relação entre atributos e inteligências.

## Q4 — Neurodivergência e Acessibilidade

Não abordado
