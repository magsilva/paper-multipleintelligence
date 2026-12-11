# Dossiê RSL: Artigo ID 91 - AN ANDROID BASED APPLICATION TO KNOW YOUR MULTIPLE INTELLIGENCES

* **Arquivo:** `91 An android based application to know your multiple intelligences.pdf`
* **Título Oficial:** AN ANDROID BASED APPLICATION TO KNOW YOUR MULTIPLE INTELLIGENCES
* **Autores:** Chunnu Khawas, Softya Sebastian
* **Ano:** 2016
* **Data do Processamento:** 2026-11-09T21:16:05.112Z

---

## 1. Passada 1: Triagem de Inclusão e Exclusão

* **Veredito da Triagem:** **Aprovado**

### Critérios de Inclusão (I01 - I05)
- **I01** (✅ Sim): International conference on Signal Processing, Communication, Power and Embedded System (SCOPES)-2016
- **I02** (✅ Sim): Trabalho redigido em inglês.
- **I03** (✅ Sim): International conference on Signal Processing, Communication, Power and Embedded System (SCOPES)-2016
- **I04** (✅ Sim) [Nível: **Bom** - Desenvolvimento de aplicativo educacional customizado voltado para a aplicação da Teoria das Inteligências Múltiplas.]: This paper presents an Android based application (app) that will offer a free platform to users to self evaluate and know their strongest intelligence area.
- **I05** (✅ Sim) [Nível: **Médio** - O aplicativo coleta dados dos usuários através de um inventário de inteligências múltiplas baseado em questionário estruturado, processando e armazenando os resultados.]: The app has utilized the standard Multiple Intelligence Inventory constructed by Walter McKenzie, Surfaquarium Consulting. The user’s response is captured and the final result is calculated as per the instructions in the tool used.

### Critérios de Exclusão (E01 - E04)
- **E01** (✅ Não): Trata-se de um estudo primário apresentando o desenvolvimento de um aplicativo original.
- **E02** (✅ Não): Artigo publicado em anais de conferência internacional com processo formal de avaliação por pares (IEEE).
- **E03** (✅ Não): O estudo apresenta o desenvolvimento prático, arquitetura e testes de um aplicativo real para dispositivos Android.
- **E04** (✅ Não): Artigo publicado formalmente nos anais da IEEE sem aviso de retratação.

---

## 2. Passada 2: Critérios de Qualidade (Score: 6.50 / 10.0)

| Critério | Peso | Grau (0/0.5/1.0) | Nota Obtida | Justificativa e Evidência do Artigo |
| :--- | :---: | :---: | :---: | :--- |
| **CQ 1 – Implementação efetiva da TIM** | 2,5 | 1 | 2.50 | O estudo implementa com sucesso um aplicativo Android chamado 'Know Your Multiple Intelligences', operacionalizando a Teoria das Inteligências Múltiplas por meio de nove seções, cobrindo as nove inteligências propostas (com dez statements por tipo) com base no inventário de Walter McKenzie. |
| **CQ 2 – Abrangência teórica** | 2,5 | 1 | 2.50 | A fundamentação teórica é sólida, referenciando explicitamente a obra clássica de Howard Gardner ('Frames of Mind: The Theory of Multiple Intelligences', 1983) e detalhando as nove dimensões da inteligência abordadas no modelo. |
| **CQ 3 – Qualidade metodológica da avaliação** | 2,0 | 0 | 0.00 | O estudo carece de rigor metodológico de avaliação empírica. O artigo descreve apenas o desenvolvimento técnico do aplicativo e testes de funcionalidade de software, sem envolver amostragem de usuários reais, testes estatísticos ou análises pré/pós-teste de impacto educacional. |
| **CQ 4 – Aplicação em contexto educacional real (AVA)** | 1,5 | 0.5 | 0.75 | Embora o aplicativo tenha sido desenvolvido para dispositivos móveis Android (smartphones e tablets) com potencial de uso geral, não houve uma aplicação prática real documentada com estudantes em ambiente educacional formal (escola ou universidade). |
| **CQ 5 – Personalização ou adaptação ao aluno** | 1,5 | 0.5 | 0.75 | O aplicativo calcula e armazena os resultados do teste e fornece interpretações textuais estáticas sobre as pontuações e perfis, mas não possui mecanismos de adaptação dinâmica avançada (como recomendação automatizada de trilhas de aprendizagem ou tutoria adaptativa). |
| **TOTAL PONDERADO** | **10,0** | - | **6.50** | **Atingiu Corte: Sim** |

---

## 3. Passada 3: Extração de Dados Aprofundada

### 3.1 Tabela Unificada (Q1): Métricas, Uso Prático e Relação Explícita com a TIM

| Nome Original (Artigo) | Nome (PT) | Tipo | Descrição | Como foi Utilizada | RQs | Relação TIM Explícita? | Inteligências TIM | Como se Relaciona & Evidência |
| :--- | :--- | :--- | :--- | :--- | :---: | :---: | :--- | :--- |
| `Inventário de Múltiplas Inteligências de Walter McKenzie` | **Inventário de Múltiplas Inteligências de Walter McKenzie** | - | Métrica baseada em questionário psicométrico que avalia a proporção de 9 tipos de inteligência em um indivíduo (Musical, Visual-Espacial, Verbal-Linguística, Lógico-Matemática, Corporal-Cinestésica, Interpessoal, Intrapessoal, Naturalista e Existencial). | Questionário psicométrico aplicado via aplicativo Android com 9 seções contendo 10 afirmações cada, totalizando 90 declarações onde o usuário marca caixas de seleção (checkboxes) para descrever suas características. | Q1 | Legado (não classificado) | Musical, Espacial/Visual, Linguística, Lógico-Matemática, Corporal-Cinestésica, Interpessoal, Intrapessoal, Naturalista, Existencial | O instrumento mapeia diretamente todas as nove dimensões da Teoria das Inteligências Múltiplas de Howard Gardner, calculando pontuações individuais para cada área para identificar qual delas representa o ponto forte do usuário. |

### 3.2 Tabela Q2: Processo de Adaptação Orientado a Métricas

| Métrica(s) de Entrada (Nome Original) | Técnica Computacional / IA | Mecanismo de Adaptação no Ambiente |
| :--- | :--- | :--- |
| **Inventário de Múltiplas Inteligências de Walter McKenzie** | Regras de pontuação baseadas no inventário padrão implementadas com lógica Java e banco de dados SQLite em ambiente Android | Cálculo automático dos escores das inteligências múltiplas do usuário, armazenamento local seguro no dispositivo móvel, geração de resultados semânticos e exibição de interpretações textuais personalizadas sobre as áreas fortes. |

### 3.3 Melhores Adaptações / Resultados Identificados no Artigo

- **Plataforma móvel automatizada de autoavaliação com inventário autêntico**: Eliminação de cálculos manuais complexos, armazenamento persistente dos resultados no dispositivo para acesso futuro e fornecimento de interpretações claras sobre cada tipo de inteligência e profissões relacionadas, superando limitações de ferramentas concorrentes que geravam desmotivação ou ocultavam pontuações parciais.

### 3.4 Q3 — Síntese Pedagógica e Técnica (Reportada pelo Artigo)

* **Benefícios Reportados pelos Autores:** O aplicativo democratiza o acesso à avaliação de inteligências múltiplas de forma totalmente gratuita, eliminando a necessidade de suporte psicológico caro, removendo a necessidade de cálculos manuais e fornecendo orientações práticas sobre como utilizar os resultados no cotidiano e na escolha de carreiras.
* **Desafios e Limitações Reconhecidos pelos Autores:** O aplicativo é estritamente dependente do sistema operacional Android, restrito a smartphones e tablets (não funcionando em PCs ou iOS), e o inventário limita-se aos nove tipos de inteligência conhecidos no escopo do estudo.

### 3.5 Avaliação Crítica do Avaliador (Problemas e Limitações Percebidos no Artigo)

_Nenhum problema verificável adicional identificado pelo avaliador._

### 3.6 Q4 — Neurodivergência e Acessibilidade Cognitiva

Não abordado
