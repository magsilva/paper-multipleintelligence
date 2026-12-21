# Relatório de Comparação: Gabarito Danilo vs. ANTHROPIC

* **Provedor Analisado:** ANTHROPIC
* **Data da Comparação:** 09/11/2026, 18:48:00
* **Gabarito Utilizado:** `referencia/gabarito_danilo.csv`
* **Arquivo Analisado:** `C:\Users\Danilus04\Documents\Faculdade\LeitorArtigo\resultados\anthropic\tabelas\tabela_revisao_sistematica.csv`
* **Total de Artigos Comparados:** 23

## 1. Resumo das Métricas de Validação

| Métrica | Valor Obtido |
| :--- | :---: |
| **Acurácia (Concordância Geral)** | **65.2%** (15/23) |
| **Precisão (Precision)** | **100.0%** |
| **Revocação (Recall / Sensibilidade)** | **38.5%** |
| **F1-Score** | **55.6%** |
| **Verdadeiros Positivos (TP)** | 5 |
| **Verdadeiros Negativos (TN)** | 10 |
| **Falsos Positivos (FP - IA aprovou o que foi excluído)** | 0 |
| **Falsos Negativos (FN - IA rejeitou o que foi aceito)** | 8 |

## 2. Detalhamento Artigo por Artigo

| ID | Título do Artigo | Gabarito Danilo | Sistema IA | Concorda? | Divergências nos Critérios | Observações / Motivo da IA |
| :---: | :--- | :---: | :---: | :---: | :--- | :--- |
| 1 | Adapting to intelligence profile in an adaptive educational system | Aceito | Aprovado | ✅ Sim | Nenhuma | Aprovado para RSL |
| 2 | A personalized adaptive e-learning system based on learner's feedback and learner's multiple intelligences | Aceito | Rejeitado | ❌ Não | I03: Gabarito=Sim vs IA=Não | Não atendeu ao critério inclusivo I03 |
| 7 | An adaptive e-learning system based on Gardner's eight intelligence theory | Aceito | Aprovado | ✅ Sim | Nenhuma | Aprovado para RSL |
| 8 | Multiple Intelligence Learning Style Detection in E-learning using Support Vector Machine (SVM) Algorithm | Aceito | Aprovado | ✅ Sim | Nenhuma | Aprovado para RSL |
| 9 | Multimedia Mathematics Courseware Based on the Multiple Intelligences Model (MI-MathS) | Excluído | Rejeitado | ✅ Sim | I03: Gabarito=Sim vs IA=Não; I05: Gabarito=Não vs IA=Sim [Bom] | Não atendeu ao critério inclusivo I03 |
| 10 | Design of a Hierarchical Intelligence Architecture Based on Multiple Intelligences | Excluído | Rejeitado | ✅ Sim | E01: Gabarito=Não vs IA=Sim | Não atendeu ao critério inclusivo I04 (Nível: Ruim); Não atendeu ao critério inclusivo I05 (Nível: Ruim); Violou critério exclusivo E01 |
| 11 | Identification of the Learning Behavior of the Students for Education Personalization | Aceito | Rejeitado | ❌ Não | I05: Gabarito=Sim vs IA=Não [Ruim] | Não atendeu ao critério inclusivo I05 (Nível: Ruim) |
| 14 | Can serious games measure your cognitive profile in adults? An innovative proposal to evaluate and stimulate cognitive skills | Aceito | Aprovado | ✅ Sim | Nenhuma | Aprovado para RSL |
| 17 | Educational Practices to Enhance Learners' Intrinsic Motivation — Based on the Learning Process of Medical Students in a Specialized Creative Integration Project | Excluído | Rejeitado | ✅ Sim | I05: Gabarito=Não vs IA=Sim [Médio] | Não atendeu ao critério inclusivo I04 (Nível: Ruim) |
| 25 | An intelligent tutoring system for new student model using fuzzy soft set-based hybrid optimization algorithm | Aceito | Rejeitado | ❌ Não | I04: Gabarito=Sim vs IA=Não [Ruim] | Não atendeu ao critério inclusivo I04 (Nível: Ruim) |
| 27 | Serious Games and Their Effect Improving Attention in Students with Learning Disabilities | Aceito | Rejeitado | ❌ Não | I05: Gabarito=Sim vs IA=Não [Ruim] | Não atendeu ao critério inclusivo I05 (Nível: Ruim) |
| 31 | Facilitating Multiple Intelligences Through Multimodal Learning Analytics | Excluído | Rejeitado | ✅ Sim | E03: Gabarito=Não vs IA=Sim | Não atendeu ao critério inclusivo I04 (Nível: Ruim); Não atendeu ao critério inclusivo I05 (Nível: Ruim); Violou critério exclusivo E03 |
| 34 | Multiple intelligences and video games: Assessment and intervention with software TOI | Aceito | Rejeitado | ❌ Não | I05: Gabarito=Sim vs IA=Não [Ruim] | Não atendeu ao critério inclusivo I05 (Nível: Ruim) |
| 36 | What do K-12 students feel when dealing with technology and engineering issues? Gardner's multiple intelligence theory implications in technology lessons for motivating engineering vocations at Spanish Secondary School | Excluído | Rejeitado | ✅ Sim | Nenhuma | Não atendeu ao critério inclusivo I04 (Nível: Ruim) |
| 44 | DESIGN OF A MOBILE E-LEARNING FORECASTING SYSTEM BASED ON A CASE STUDY USING MULTIPLE INTELLIGENCE ANALYSIS | Aceito | Aprovado | ✅ Sim | Nenhuma | Aprovado para RSL |
| 55 | Cybercartography for Education: The Case of the Cybercartographic Atlas of Antarctica | Excluído | Rejeitado | ✅ Sim | I03: Gabarito=Sim vs IA=Não; E03: Gabarito=Não vs IA=Sim | Não atendeu ao critério inclusivo I03; Não atendeu ao critério inclusivo I05 (Nível: Ruim); Violou critério exclusivo E03 |
| 58 | A teaching management system for physical education in colleges and universities using the theory of multiple intelligences and SVM | Excluído | Rejeitado | ✅ Sim | Nenhuma | Não atendeu ao critério inclusivo I05 (Nível: Ruim); Violou critério exclusivo E04 |
| 65 | A multiple intelligences theory-based 3D virtual lab environment for digital systems teaching. | Aceito | Rejeitado | ❌ Não | I05: Gabarito=Sim vs IA=Não [Ruim] | Não atendeu ao critério inclusivo I05 (Nível: Ruim) |
| 67 | Applying active learning by contextualizing robotic applications to historical heritage | Excluído | Rejeitado | ✅ Sim | Nenhuma | Não atendeu ao critério inclusivo I04 (Nível: Ruim); Não atendeu ao critério inclusivo I05 (Nível: Ruim) |
| 80 | Visually Impaired Children's Acceptances on Assistive Courseware | Excluído | Rejeitado | ✅ Sim | Nenhuma | Não atendeu ao critério inclusivo I05 (Nível: Ruim) |
| 82 | Self-Standardizing Cognitive Profile Based on Gardner's Multiple Intelligence Theory | Aceito | Rejeitado | ❌ Não | I05: Gabarito=Sim vs IA=Não [Ruim] | Não atendeu ao critério inclusivo I05 (Nível: Ruim) |
| 83 | Development of Learning Styles and Multiple Intelligences through Particle Swarm Optimization | Aceito | Rejeitado | ❌ Não | I04: Gabarito=Sim vs IA=Não [Ruim]; I05: Gabarito=Sim vs IA=Não [Ruim] | Não atendeu ao critério inclusivo I04 (Nível: Ruim); Não atendeu ao critério inclusivo I05 (Nível: Ruim) |
| 87 | Development of multiple intelligence test instrument for teen students in perspective of physics learning | Excluído | Rejeitado | ✅ Sim | I05: Gabarito=Não vs IA=Sim [Médio] | Não atendeu ao critério inclusivo I04 (Nível: Ruim) |
