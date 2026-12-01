# Extração Consolidada (Pós-Veredito) — Artigo 91

* **ID:** 91
* **Arquivo PDF:** `91 An android based application to know your multiple intelligences.pdf`
* **Título:** AN ANDROID BASED APPLICATION TO KNOW YOUR MULTIPLE INTELLIGENCES
* **Autores:** Chunnu Khawas, Softya Sebastian
* **Ano:** 2016
* **Origem Anthropic:** NOVA_EXTRACAO | **Origem Gemini:** CACHE_PASSADA3
* **Complementado pelo Gemini:** Sim — Base principal: extração da Anthropic. Complementos do Gemini: (1) total de 90 declarações (9 seções × 10 afirmações) no inventário; (2) implementação das regras de pontuação em Java com SQLite no ambiente Android, em 'processo_adaptacao'; (3) inclusão de uma segunda 'melhor adaptação' descrita pelo Gemini (plataforma móvel automatizada de autoavaliação), com a ressalva de que não há validação empírica; (4) restrição a smartphones e tablets, em 'desafios_limitacoes'. Não foram incorporadas as afirmações do Gemini sobre 'interpretações personalizadas' e 'armazenamento seguro', por conflitarem com a Anthropic (que indica conteúdo idêntico para o mesmo perfil) ou não serem corroboradas pelo texto. Os demais campos do Gemini foram omitidos por duplicação.

---

## Q1 — Métricas, Logs e Relação com a TIM

### Inventário de Métricas
- **Pontuação por inteligência (Inventário de Inteligências Múltiplas):** Escore calculado para cada uma das nove inteligências, obtido a partir das afirmações marcadas pelo usuário como descritivas de si mesmo. Indica a inteligência mais forte do respondente. *(Uso: Coletada no próprio aplicativo por meio de questionário de autoavaliação (Inventário de Múltiplas Inteligências de Walter McKenzie, Surfaquarium Consulting), com 10 afirmações por inteligência em nove seções (Seção I Parte A até Seção IX Parte B), totalizando 90 declarações. O usuário marca caixas de seleção, sem múltipla escolha. O aplicativo calcula o escore automaticamente e armazena o resultado no dispositivo.)*
- **Número de afirmações marcadas por seção:** Contagem de caixas de seleção marcadas em cada uma das nove seções, que compõe o escore de cada inteligência. *(Uso: Registrada pela interface de checkboxes das telas de teste (Seções I a IX). O artigo não detalha a regra exata de conversão do número de marcações em escore final.)*
- **Resultado armazenado do usuário:** Registro persistente dos escores e do perfil de inteligências vinculado a um usuário cadastrado. *(Uso: Armazenado em banco de dados SQLite no próprio aparelho, permitindo consulta posterior pela opção Ver Resultado (Check Results), sem nova realização do teste.)*
- **Interpretação do resultado:** Texto explicativo sobre cada tipo de inteligência, suas profissões relacionadas e sugestões de uso do conhecimento no cotidiano. *(Uso: Exibida em telas de interpretação (Interpretation-1, -2 e -3, Read Interpretation Activity), apresentada como conteúdo estático após o cálculo do escore.)*
- **Desempenho funcional do aplicativo (testes de software):** Critérios de verificação da qualidade técnica: atendimento aos requisitos, resposta correta a entradas, tempo de execução aceitável, instalação e execução no ambiente pretendido e obtenção do resultado desejado. *(Uso: Testes realizados no Android Emulator (API 23) e em dispositivo Android real. São critérios de engenharia de software, não medidas de aprendizagem ou engajamento. O artigo não reporta valores numéricos.)*

### Relação com as Inteligências Múltiplas (TIM)
- **Pontuação por inteligência (Inventário de Inteligências Múltiplas)** → *Linguística, Lógico-Matemática, Espacial/Visual, Musical, Corporal-Cinestésica, Interpessoal, Intrapessoal, Naturalista, Existencial (não listada no modelo de referência desta RSL)*: Cada escore representa a autopercepção do usuário em uma das nove inteligências propostas por Gardner (1983) e ampliadas pelos autores. Segundo o artigo, a inteligência mais forte é identificada pelo maior escore relativo, e não por um valor absoluto. Assim, a métrica mapeia diretamente as nove dimensões da TIM, mas por autorrelato, sem validação comportamental.
- **Número de afirmações marcadas por seção** → *Linguística, Lógico-Matemática, Espacial/Visual, Musical, Corporal-Cinestésica, Interpessoal, Intrapessoal, Naturalista, Existencial (não listada no modelo de referência desta RSL)*: Cada seção corresponde a uma inteligência específica, de modo que a contagem de marcações é a operação que converte a autopercepção em evidência para aquela inteligência. A relação é estrutural: a métrica é o componente bruto do escore por tipo.
- **Resultado armazenado do usuário** → *Intrapersonal*: A possibilidade de consultar o próprio perfil em qualquer momento favorece a reflexão sobre si mesmo, o que se associa à inteligência intrapessoal. A relação é indireta, pois o artigo não avalia esse efeito reflexivo.
- **Interpretação do resultado** → *Intrapersonal, Interpessoal, Linguística*: O conteúdo textual orienta a autocompreensão do perfil (intrapessoal), sugere profissões e usos práticos do perfil (interpessoal, por relação com o contexto social) e se apoia em linguagem escrita para comunicar o significado das inteligências (linguística). A relação é conceitual e não foi testada empiricamente.
- **Desempenho funcional do aplicativo (testes de software)** → **: Métrica de qualidade de software, sem relação direta com as inteligências múltiplas. Não se mapeia a nenhuma inteligência da TIM.

## Q2 — Processamento para Personalização e Adaptação

- **[Regra de contagem determinística (soma das afirmações marcadas por seção e comparação dos escores entre as nove inteligências), implementada em Java no ambiente Android. O artigo não utiliza algoritmo de inteligência artificial, aprendizado de máquina nem modelo adaptativo.]** *(Métricas: Pontuação por inteligência (Inventário de Inteligências Múltiplas), Número de afirmações marcadas por seção)*: Não há adaptação dinâmica do ambiente. O sistema calcula o escore, identifica a inteligência de maior pontuação e exibe o resultado e a interpretação correspondente, idênticos para todos os usuários com o mesmo perfil. A personalização limita-se à apresentação individual do resultado.
- **[Armazenamento e recuperação de dados em banco SQLite local, sem processamento analítico.]** *(Métricas: Resultado armazenado do usuário)*: Disponibilização do histórico de resultados do usuário na opção Ver Resultado (Check Results), permitindo consulta futura sem refazer o teste.
- **[Associação estática entre a inteligência de maior escore e um texto pré-definido (regra fixa de seleção de conteúdo).]** *(Métricas: Interpretação do resultado)*: Apresentação de interpretações, profissões relacionadas e orientações de uso do perfil nas telas Read Interpretation Activity e Interpretation-1 a Interpretation-3, selecionadas conforme o resultado do usuário.

### Melhores Adaptações e Resultados
- **Não identificada no artigo:** Os autores não reportam estudo empírico, grupo de controle, medida de aprendizagem, engajamento ou desempenho. A avaliação restringe-se a testes funcionais de software no emulador e em dispositivo real. Não há ganhos comprovados segundo os autores.
- **Plataforma móvel automatizada de autoavaliação com inventário baseado em instrumento de referência (proposta descrita pelos autores):** Descrição qualitativa, sem validação empírica: elimina o cálculo manual do escore, armazena os resultados no dispositivo para acesso futuro e fornece interpretações sobre cada tipo de inteligência e profissões relacionadas. Segundo a revisão de trabalhos correlatos feita pelos autores, o aplicativo buscaria superar ferramentas concorrentes que apresentavam escalas com poucas questões, ausência de armazenamento, interpretação inadequada dos escores ou ocultação de pontuações parciais.

## Q3 — Benefícios, Desafios e Limitações

* **Benefícios:** Os autores relatam, de forma qualitativa e sem evidência empírica, que o aplicativo: oferece um inventário de inteligências múltiplas gratuito e acessível, sem necessidade de psicólogo ou conselheiro; reduz o cálculo manual do escore, presente no site oficial do Surfaquarium; gera resultados de compreensão simples; orienta o uso do perfil em decisões profissionais e no cotidiano; e armazena o resultado para consulta posterior. Como benefício técnico, indicam a adoção do Android por seu alcance e o uso de Android Studio, Java, XML e SQLite. O objetivo declarado é empoderar indivíduos, sem rotulá-los.
* **Desafios e Limitações:** Limitações reconhecidas pelos autores: o aplicativo é dependente do sistema Android e não funciona em iOS, Windows ou computadores pessoais, restringindo-se a smartphones e tablets; o inventário cobre apenas nove tipos de inteligência; não há avaliação empírica de efetividade, de aprendizagem ou de satisfação dos usuários; não há adaptação dinâmica baseada em dados de uso; e a regra de cálculo do escore e a validade psicométrica do inventário não são detalhadas no artigo. Na revisão de trabalhos correlatos, os autores apontam problemas de outros aplicativos e sites, como escalas com poucas questões, ausência de armazenamento e interpretação inadequada dos escores.

## Q4 — Neurodivergência e Acessibilidade

Não abordado
