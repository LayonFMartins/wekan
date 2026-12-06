# Processo de desenvolvimento e evolução histórica do WeKan

## 1. Objetivo e método de investigação

Nesta análise, relacionamos acontecimentos documentados da história do WeKan
com práticas observáveis de desenvolvimento. Consultamos, com apoio de IA,
changelogs, uma issue com discussão de implementação, uma PR incorporada, um
commit de adaptação e arquivos de contribuição, testes e automação. 
Registramos esse apoio e seus limites em [08-ia/ia.md](../08-ia/ia.md).

Adotamos como referência o commit-base de nosso fork acadêmico
`fd37e7984373671c3bb33da95b1f058af2574d26`, cuja versão declarada é `v13.04.0`.


## 2. Três acontecimentos relevantes

### M01 — Primeira release identificada como sendo do fork: v0.11.0

**Data histórica:** 16/12/2016.

**Evidência principal:** o [changelog de 2016][historico-2016] identifica a versão
como **“Wekan fork first release”**. Lista datas de início e prazo em cartões,
opções de apresentação e filtragem, melhorias de desempenho, traduções e correções.

**O que mudou:** o registro marca uma entrega do fork que dá continuidade ao
projeto existente, combinando novas funções e manutenção. A reportagem do
[OSOR sobre Alingsås][osor] contextualiza o episódio: Lauri Ojansivu, xet7,
relata que discutiu com a comunidade a criação do fork após um período sem
incorporação de PRs, enquanto o mantenedor original trabalhava em uma reescrita.
A reportagem também relata a posterior reunião dos esforços e a transferência
da manutenção.

**Por que é relevante:** identificamos nesse caso que a evolução depende tanto de decisões de implementação quanto da continuidade da integração das contribuições.
O código aberto e sua licença permitem continuar o projeto por um fork, mas
isso não elimina o esforço de coordenar a comunidade e manter compatibilidade.

**Limite:** identificamos essa versão como a primeira release **do fork assim
registrada no changelog**, não como a origem inicial de todo o WeKan. Obtivemos
a explicação do contexto em uma reportagem retrospectiva; o changelog comprova o registro da entrega, não todos os motivos e diálogos que levaram à decisão.

### M02 — Introdução incremental de raias: v0.65

**Data histórica da release:** 28/01/2018.

**Evidências:** [issue #955][raias-issue], [comentário com o rascunho da implementação][raias-rascunho]
e [changelog da v0.65][historico-2018].

**Necessidade:** a issue solicita linhas adicionais no quadro para agrupar
tarefas por história, componente ou equipe, complementando as colunas usadas
para representar o andamento.

**Evolução observada:** no comentário que selecionamos, o contribuidor apresenta um
rascunho que já permite criar uma raia padrão, adicionar raias e mover cartões
entre elas. Explicita o que ainda faltava, como remover e renomear raias e tratar
a migração dos quadros existentes. A release v0.65 registra **“Swimlanes, part 1”**
e credita a contribuição a andresmanelli.

**Por que é relevante:** identificamos uma relação rastreável entre necessidade, proposta parcial de implementação e entrega de uma primeira parte. O recurso amplia
a organização visual sem exigir substituir o conceito de listas e cartões.
A necessidade de migração também mostra que novos recursos afetam dados e
instalações existentes, não apenas a tela nova.

**Limite:** não tratamos os itens pendentes do rascunho como limitações da versão
atual nem como prova de que todos permaneceram ausentes na release. Utilizamos
o registro “part 1” como evidência de entrega incremental, sem inferir um
cronograma completo das partes posteriores.

### M03 — Migração de Meteor 2.16 para Meteor 3.4

**Data histórica de incorporação da PR:** 24/03/2026.

**Evidências:** [PR #6205][migracao], [diff dos arquivos da PR][migracao-arquivos]
e [commit de adaptações relacionadas][migracao-commit].

**O que mudou:** o diff de `.meteor/release` troca `METEOR@2.16` por
`METEOR@3.4`. A descrição da PR documenta reorganização dos pontos de entrada
do cliente, separação de responsabilidades compartilhadas e do servidor,
importações explícitas e conversão de operações para APIs assíncronas.
Também descreve integração com Rspack e substituição de pacotes incompatíveis.

No commit relacionado, identificamos uma evidência concreta da propagação do impacto:
em `models/lib/attachmentBackwardCompatibility.js`, funções passam a ser
assíncronas e chamadas como `findOne` são substituídas por `await findOneAsync`.
Assim, identificamos uma mudança que vai além de editar a versão do framework.

**Por que é relevante:** identificamos alterações arquiteturais, de dependências
e de fluxo de execução exigidas pela manutenção da plataforma. Relacionamos
essas mudanças à organização que encontramos em `client/features`,
`server/models` e `server/permissions` e à importância de aguardar operações
assíncronas.

**Análise crítica:** a própria descrição reconhece que etapas poderiam ter sido
divididas em PRs separadas. Os metadados da PR registram 23 commits e 682 arquivos
alterados. Consideramos esse exemplo um contraponto ao objetivo de contribuições
pequenas: concentrar uma migração abrangente dificulta a revisão e a identificação
de regressões, ainda que as mudanças sejam relacionadas.

**Limite:** não interpretamos a incorporação da PR como prova de ausência de
regressões ou execução de todos os testes. Distinguimos Meteor 3.4, destino
da migração histórica, de Meteor 3.6-rc.1, declarado em nosso clone.

## 3. Como o desenvolvimento é organizado

### Contribuições públicas e revisão centralizada

O [CONTRIBUTING.md][contribuicao] orienta enviar uma funcionalidade ou correção
por PR, alterar somente linhas relacionadas e evitar reformatação alheia ao
objetivo. Também declara que xet7 revisa as PRs antes de incorporá-las e é quem
possui acesso de escrita na organização.

Identificamos na PR #6205 um exemplo concreto de contribuição externa
incorporada: foi aberta por harryadel e integrada por xet7. Interpretamos esse
caso como evidência de revisão e integração centralizadas, sem medir a
profundidade de cada revisão ou afirmar ausência de defeitos após a aprovação.

### Necessidades e feedback registrados em artefatos

A issue #955 explicita a motivação de um recurso e recebe uma proposta de
implementação para avaliação. O README também direciona pedidos de recursos e
relatos de problemas às issues, onde os detalhes ficam registrados. Esse
mecanismo permite relacionar necessidade, discussão e alteração, embora nem
toda mudança tenha necessariamente uma issue associada.

O relato de Alingsås acrescenta outra origem possível de demanda: usuários
institucionais financiam funcionalidades e melhorias que atendem ao seu fluxo.
Consideramos esse caso uma origem documentada de demanda, não uma explicação
única para a priorização de todo o projeto.

### Testes e automação de entrega

O guia de contribuição recomenda executar os testes com `build.sh` antes de
enviar uma PR. O [package.json][pacote] declara testes Node, Mocha/Meteor e
testes de navegador. O [runner das suítes Node][runner] descobre arquivos de
teste e executa as suítes separadamente, registrando falhas.

O [workflow de release][release] contém etapas automatizadas de preparação,
empacotamento e publicação para diferentes plataformas. Seu disparo é manual
por `workflow_dispatch`. Por isso, **não utilizamos a presença desse arquivo
como prova de uma barreira automática de testes para cada PR**. Distinguimos
automação de entrega de integração contínua, embora sejam conceitos relacionados.

Identificamos nesses arquivos ferramentas e orientações de qualidade, sem
concluir que toda contribuição executou a suíte completa, que todos os workflows
foram bem-sucedidos ou que o projeto trabalha com TDD. Na intervenção do TP,
executamos testes focados e uma regressão no Chrome com apoio de automação
assistida por IA, sem substituir a revisão humana. Registramos os limites
em [06-implementacao/implementacao.md](../06-implementacao/implementacao.md).

### Dependências e internacionalização

O projeto combina componentes externos e código próprio. Meteor, Blaze,
bibliotecas npm e o loader Jade são exemplos dessa composição. A migração
para Meteor 3 mostra que reutilizar componentes reduz a necessidade de
implementar tudo, mas introduz custos de atualização e compatibilidade.

Para traduções, o guia determina que novas mensagens de funcionalidades sejam
adicionadas ao catálogo-fonte inglês e que os demais idiomas usem o Transifex.
Isso separa a contribuição de código do fluxo de tradução e explica os novos
controles ainda em inglês em nossa intervenção.

## 4. Relação com conceitos de processos de software

Relacionamos a seguir as práticas que identificamos aos conceitos da disciplina.
Apresentamos interpretações fundamentadas, não certificações de adoção de uma
metodologia pelo WeKan.

| Conceito                                          | Evidência observada                                                               | Relação e benefício                                                                                                                        | Limite da conclusão                                                                                                                                   |
| ------------------------------------------------- | --------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Desenvolvimento incremental**                   | Rascunho de raias com escopo parcial e release “Swimlanes, part 1”                | Uma capacidade é introduzida em partes, permitindo disponibilizar valor e receber avaliação antes de completar todas as operações          | Não revela o planejamento de todas as iterações nem prova que cada mudança seja pequena; a migração de Meteor é um contraponto                        |
| **Reuso**                                         | Dependências Meteor/npm e substituições documentadas na PR #6205                  | O sistema combina componentes existentes para contas, interface e compilação, concentrando esforço nas necessidades do projeto             | O reuso exige avaliar compatibilidade, manutenção e licenças; não significa integração sem custo                                                      |
| **Manifesto Ágil**                                | Discussão de necessidade na issue #955 e demanda institucional relatada pelo OSOR | Há aproximação com colaboração com usuários e resposta a necessidades de mudança, em vez de tratar uma especificação inicial como imutável | Feedback público e entregas frequentes não comprovam adoção integral dos valores ou princípios ágeis                                                  |
| **XP — testes automatizados e entregas pequenas** | Testes declarados, recomendação de executá-los e regra de uma mudança por PR      | Há práticas compatíveis com feedback técnico e alterações focadas, reduzindo o risco de regressões e facilitando revisão                   | Testes existentes não provam TDD, programação em pares ou integração contínua por PR; a PR de migração limita a generalização sobre entregas pequenas |

**O que não podemos afirmar:** não identificamos, nas fontes selecionadas,
evidências suficientes de papéis e cerimônias de Scrum, fases
formais de RUP, organização em squads/tribes do Modelo Spotify ou um processo
Cascata sequencial. A existência de visualizações Scrum ou de um quadro Kanban
no projeto descreve funcionalidades oferecidas, não o método utilizado por sua
equipe de desenvolvimento.

## 5. Síntese crítica e relação com a intervenção

Nos três marcos, identificamos continuidade do projeto, ampliação funcional e
adaptação da infraestrutura técnica. Observamos um processo que combina colaboração aberta,
integração concentrada no mantenedor, testes e automação de distribuição.
Isso favorece rastreabilidade e entregas frequentes, mas a concentração de
revisão e mudanças extensas pode aumentar o esforço de manutenção.

Para nossa evolução da checklist, extraímos as seguintes lições:

1. **Entregar um incremento delimitado:** priorizamos a visibilidade antes
   da confirmação, sem tentar resolver renomeação automática, transações ou
   toda a concorrência.
2. **Reutilizar com cuidado:** mantivemos o helper existente responsável pelo
   planejamento por título; resumimos seu impacto no novo código em vez de redefinir
   a identidade dos itens.
3. **Manter a contribuição revisável:** planejamos separar as correções locais
   do loader da funcionalidade e não misturar materiais acadêmicos em uma
   eventual PR ao projeto original. Ainda precisamos concluir essa organização.
4. **Registrar evidências e limites:** distinguimos o que verificamos do que
   permanece fora da cobertura. Ainda precisamos realizar e registrar a revisão
   pelo outro integrante, sem tratá-la como concluída.

Não concluímos que o WeKan siga um único modelo de processo. Identificamos
práticas concretas que relacionamos criticamente aos conceitos da disciplina
e utilizamos para justificar nossas decisões no experimento.

## Fontes

- [Changelog de 2016][historico-2016], seção v0.11.0: primeiro marco.
- [Issue #955][raias-issue], [rascunho de raias][raias-rascunho] e
  [changelog da v0.65][historico-2018]: necessidade, proposta parcial e entrega.
- [PR #6205][migracao], [arquivos alterados][migracao-arquivos] e
  [commit relacionado][migracao-commit]: migração de plataforma e código.
- [CONTRIBUTING.md][contribuicao]: escopo de PR, revisão e tradução.
- [package.json][pacote] e [runner Node][runner]: testes declarados.
- [Workflow de release][release]: automação de entrega documentada
  e implementada no repositório; não o disparamos durante nossa análise.
- [Reportagem do OSOR][osor]: contexto retrospectivo do fork e
  participação de uma instituição usuária.

[historico-2016]: https://github.com/LayonFMartins/wekan/blob/fd37e7984373671c3bb33da95b1f058af2574d26/old-CHANGELOG/2016.md#v0110-2016-12-16-wekan-fork-first-release
[raias-issue]: https://github.com/wekan/wekan/issues/955
[raias-rascunho]: https://github.com/wekan/wekan/issues/955#issuecomment-359061994
[historico-2018]: https://github.com/LayonFMartins/wekan/blob/fd37e7984373671c3bb33da95b1f058af2574d26/old-CHANGELOG/2018.md#v065-2018-01-28-wekan-release
[migracao]: https://github.com/wekan/wekan/pull/6205
[migracao-arquivos]: https://github.com/wekan/wekan/pull/6205/files
[migracao-commit]: https://github.com/wekan/wekan/commit/7584afda6d28b75ae7bfa5388f71e8bcb5ab50a7
[contribuicao]: https://github.com/LayonFMartins/wekan/blob/fd37e7984373671c3bb33da95b1f058af2574d26/CONTRIBUTING.md
[pacote]: https://github.com/LayonFMartins/wekan/blob/fd37e7984373671c3bb33da95b1f058af2574d26/package.json
[runner]: https://github.com/LayonFMartins/wekan/blob/fd37e7984373671c3bb33da95b1f058af2574d26/tests/run-node-suites.cjs
[release]: https://github.com/LayonFMartins/wekan/blob/fd37e7984373671c3bb33da95b1f058af2574d26/.github/workflows/release-all.yml
[osor]: https://interoperable-europe.ec.europa.eu/collection/open-source-observatory-osor/news/wekan-success-alingsas
