# Estudos Qualitativos, Levantamentos, Replicações e Pacotes de Laboratório na Engenharia de Software Empírica: Um Relato Técnico-Metodológico

## Disclaimer sobre o Uso de IA

Este repositório contém o código e o experimento reproduzível de triagem, avaliação de qualidade e extração de dados de uma Revisão Sistemática da Literatura utilizando IA generativa. Para validar o conteúdo gerado pela IA, selecionamos uma amostra de artigos para fazer a triagem e a extração manualmente e comparar os resultados. Além disso, em todas as respostas da IA, exigimos campos de evidência e justificativa explicando a lógica usada para facilitar a auditoria e a validação humana.

Abaixo está o resumo do que foi feito com apoio de IA e do que foi feito manualmente ou por código determinístico:

### O que foi feito com IA generativa
* **Triagem inicial (Passada 1):** análise do texto completo dos artigos frente aos critérios de inclusão (`I01`–`I05`) e exclusão (`E01`–`E04`), retornando trechos literais de evidência e justificativa de nível.
* **Avaliação de qualidade (Passada 2):** atribuição de grau (`0.0`, `0.5` ou `1.0`) e justificativa baseada no texto para cada critério de qualidade (`CQ1`–`CQ5`).
* **Extração de dados (Passada 3):** levantamento estruturado das métricas utilizadas, distância em relação ao dado bruto, relação explícita com a Teoria das Inteligências Múltiplas (TIM), mecanismos de adaptação e aspectos de neurodivergência/acessibilidade.
* **Apoio no snowballing e arbitragem:** triagem preliminar de referências coletadas (`scripts/snowballing.ts`) e scripts de comparação/arbitragem entre modelos (`scripts/compararIas.ts`, `scripts/juizVeredito.ts`).

### O que foi feito manualmente e de forma determinística
* **Definição do protocolo e dos prompts:** elaboração das questões de pesquisa, critérios de inclusão/exclusão, pesos de qualidade e regras de rigor nos prompts (`prompts/`).
* **Gabarito e validação manual:** leitura e triagem manual de uma amostra de artigos (`referencia/gabarito_danilo.csv` e `referencia/extracoes_manuais/`) para comparar a concordância e identificar falhas da IA (`scripts/compararGabarito.ts`, `scripts/compararExtracao.ts`).
* **Decisão lógica e cálculo de notas (sem IA):** a regra booleana do veredito final (`Aprovado`/`Rejeitado`) e os cálculos das notas ponderadas de qualidade são executados de forma determinística em código (`src/regrasService.ts`), nunca pela IA.
* **Revisão e ajustes manuais:** correções e decisões finais do pesquisador sobre casos específicos são registradas explicitamente em `ajustes_manuais.json` e sobrepõem o resultado da IA.