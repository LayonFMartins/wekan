# Requisitos do WeKan

## Requisitos não funcionais

Reconstruímos os requisitos abaixo a partir da documentação, do código e dos
testes presentes no projeto, com apoio de IA. Apresentamos nossa interpretação,
não uma transcrição de uma especificação oficial do WeKan.

**Referência do checkout consultado:**
`fd37e7984373671c3bb33da95b1f058af2574d26`.

### RNF01 — Segurança: controle de alterações em cartões

**Requisito:** o sistema deve impedir alterações em cartões por usuários sem
autorização, aplicando as verificações no servidor e respeitando as permissões
atribuídas no quadro.

**Evidência:**
[server/permissions/cards.js](../server/permissions/cards.js), especialmente a
função `canUpdateCard` e as regras de autorização associadas.

O código recusa usuários não autenticados e consulta o quadro e suas permissões
para decidir sobre atualizações. As políticas também contemplam operações
específicas permitidas a determinados papéis; portanto, não se deve presumir que
todos os membros possuem as mesmas permissões.

### RNF02 — Eficiência: carregamento de traduções sob demanda

**Requisito:** o sistema deve carregar sob demanda o catálogo de traduções do
idioma selecionado, sem incluir antecipadamente todos os catálogos no
carregamento inicial, mantendo o inglês como fallback estático.

**Evidências:**

- [imports/i18n/languages.js](../imports/i18n/languages.js): registro de idiomas
  com carregadores dinâmicos.
- [tests/i18nLazyLoading.test.cjs](../tests/i18nLazyLoading.test.cjs): testes que
  verificam os carregadores, a ausência de importações estáticas indevidas e o
  carregamento do idioma resolvido, com exceção do inglês como fallback.

### RNF03 — Portabilidade: distribuições para diferentes sistemas

**Requisito:** o sistema deve disponibilizar distribuições executáveis nos
ambientes Windows, macOS e Linux suportados pelo projeto.

**Evidência:** [READMEWekan.md](../READMEWekan.md), seção de plataformas, que
declara bundles para Windows, macOS e Linux e outras formas de distribuição,
como Snap, AppImage, Docker e Kubernetes.

### RNF04 — Confiabilidade: recuperabilidade dos dados

**Requisito:** o sistema deve oferecer meios de recuperar os dados da aplicação
a partir de backups, respeitando o escopo e as condições documentadas para cada
modalidade.

**Evidências:**

- [docs/Backup/Backup.md](../docs/Backup/Backup.md): modalidades de backup,
  cobertura, condições de cópia e procedimentos de restauração.
- [server/methods/backup.js](../server/methods/backup.js): integração de
  ferramentas de backup e restauração da instância, incluindo
  `appendInstanceBackup`, `inspectInstanceBackup` e `restoreInstanceBackup`.

## Síntese e classificação

| ID    | Atributo de qualidade             | Evidência principal                             | Estado da validação                                    |
| ----- | --------------------------------- | ----------------------------------------------- | ------------------------------------------------------ |
| RNF01 | Segurança e integridade           | Política `canUpdateCard` no servidor            | Leitura de código; validação em execução pendente      |
| RNF02 | Eficiência no uso de recursos     | Carregadores de idiomas e teste de lazy loading | Leitura de código e teste; execução pendente           |
| RNF03 | Portabilidade                     | Plataformas declaradas no README do projeto     | Leitura documental; validação multiplataforma pendente |
| RNF04 | Confiabilidade e recuperabilidade | Guia e implementação de backup/restauração      | Leitura documental e de código; restauração pendente   |

## Requisitos funcionais

### Objetivo e escopo

Adotamos o seguinte recorte para organizar requisitos, histórias e modelagem:

**Quadro → Lista → Cartão → Checklist.**

Reconstruímos funcionalidades existentes por leitura de código e observação da
execução local assistidas por IA; não as propomos como recursos novos. Escolhemos
como evolução a prévia da edição em lote de checklists, que descrevemos em
[05-evolucao/evolucao.md](../05-evolucao/evolucao.md), com implementação local em
[06-implementacao/implementacao.md](../06-implementacao/implementacao.md).

A autenticação e a autorização são precondições das ações. Estar autenticado
não significa ter permissão para criar quadros ou modificar qualquer quadro.

### RF01 — Criar quadro

O sistema deve permitir que um usuário autenticado, com permissão para criar
quadros, crie um quadro informando um título e escolhendo sua visibilidade.

### RF02 — Criar lista

O sistema deve permitir que um membro autorizado crie uma lista com título em
um quadro, no contexto da raia selecionada.

### RF03 — Criar cartão

O sistema deve permitir que um membro autorizado crie um cartão com título em
uma lista do quadro.

### RF04 — Criar checklist

O sistema deve permitir que um membro autorizado crie uma checklist com título
vinculada a um cartão.

## Histórias de usuário

### HU01 — Criar quadro · RF01

Como integrante de uma equipe, quero criar um quadro para reunir e organizar
as tarefas de um projeto.

### HU02 — Criar lista · RF02

Como integrante de uma equipe, quero criar listas em um quadro para representar
as etapas do nosso trabalho.

### HU03 — Criar cartão · RF03

Como integrante de uma equipe, quero criar um cartão em uma lista para registrar
uma tarefa que precisa ser realizada.

### HU04 — Criar checklist · RF04

Como integrante de uma equipe, quero criar uma checklist em um cartão para
agrupar os passos necessários à realização da tarefa.

## Cenários de aceitação

| ID     | História | Dado                                            | Quando                                                                       | Então                                                           |
| ------ | -------- | ----------------------------------------------- | ---------------------------------------------------------------------------- | --------------------------------------------------------------- |
| CA01.1 | HU01     | Que estou no formulário de criação de quadro    | Informo “Projeto da disciplina”, seleciono a visibilidade privada e confirmo | Um quadro com esse título e essa visibilidade é criado e aberto |
| CA01.2 | HU01     | Que estou no formulário de criação de quadro    | Tento confirmar com o título vazio ou contendo somente espaços               | Nenhum quadro é criado                                          |
| CA02.1 | HU02     | Que abri um quadro e selecionei uma raia        | Crio uma lista chamada “A fazer”                                             | A lista aparece no quadro, no contexto da raia selecionada      |
| CA02.2 | HU02     | Que estou no formulário de criação de lista     | Tento confirmar com o título vazio ou contendo somente espaços               | Nenhuma lista é criada                                          |
| CA03.1 | HU03     | Que existe uma lista “A fazer” no quadro        | Crio um cartão chamado “Investigar requisitos” nessa lista                   | O cartão aparece na lista “A fazer”                             |
| CA03.2 | HU03     | Que estou no formulário de criação de cartão    | Tento confirmar com o título vazio ou contendo somente espaços               | Nenhum cartão é criado                                          |
| CA04.1 | HU04     | Que abri os detalhes de um cartão               | Crio uma checklist chamada “Investigação”                                    | A checklist aparece vinculada ao cartão                         |
| CA04.2 | HU04     | Que estou no formulário de criação de checklist | Tento confirmar com o título vazio ou contendo somente espaços               | Nenhuma checklist é criada                                      |

## Rastreabilidade para a modelagem

| Requisito | História | Cenários        | Caso de uso planejado  |
| --------- | -------- | --------------- | ---------------------- |
| RF01      | HU01     | CA01.1 e CA01.2 | UC01 — Criar quadro    |
| RF02      | HU02     | CA02.1 e CA02.2 | UC02 — Criar lista     |
| RF03      | HU03     | CA03.1 e CA03.2 | UC03 — Criar cartão    |
| RF04      | HU04     | CA04.1 e CA04.2 | UC04 — Criar checklist |

As diretrizes dos diagramas estão em [04-uml/uml.md](../04-uml/uml.md).
Incluímos no [diagrama de classes](../04-uml/Diagramas/Diagrama%20de%20Classes%20-%20Wekan.svg)
um contexto estrutural além das quatro histórias, sem alterar o escopo funcional.
HU03 e seus dois cenários também possuem detalhamento nos diagramas de
[atividades](../04-uml/Diagramas/Diagrama%20de%20Atividades%20-%20Criar%20cart%C3%A3o.svg) e [sequência](../04-uml/Diagramas/Diagrama%20de%20Sequ%C3%AAncia.svg), com correspondências e limites
explicados em `04-uml/uml.md`.

## Evidências e estado da validação

Os caminhos de código abaixo são relativos à raiz do clone em `tp/wekan`.

| Requisito | Ponto de partida no código                 | Comportamento consultado                                                                     |
| --------- | ------------------------------------------ | -------------------------------------------------------------------------------------------- |
| RF01      | `client/components/boards/boardHeader.js`  | `createBoardSubmit` e `createOneBoard`: leitura do título, visibilidade e chamada de criação |
| RF02      | `client/components/swimlanes/swimlanes.js` | `Template.addListInline.events`: título, quadro, raia e chamada `createListAfter`            |
| RF03      | `client/components/lists/listBody.js`      | Formulário de criação e leitura do título com `titlesFromComposer`                           |
| RF04      | `client/components/cards/checklists.js`    | Evento `submit .js-add-checklist`: título e inserção vinculada ao cartão                     |
