# Modelagem UML do WeKan

## Objetivo e orientação

Organizamos a modelagem em torno das histórias de usuário, seguindo a orientação
do professor. Com apoio de IA, elaboramos os cinco tipos exigidos: contexto,
classes, pacotes, atividades e sequência. Ainda precisamos concluir nossa revisão
semântica; não apresentamos os artefatos como aprovados pelo professor.

A seção 5 do enunciado `csi412_tp.pdf`, página 3, exige diagramas de contexto,
classes, pacotes, atividades e sequência, além de pelo menos cinco
correspondências entre elementos dos diagramas e elementos concretos do código.
O diagrama de casos de uso é complementar; não substitui o de contexto.

Utilizamos como fonte dos requisitos, histórias e cenários
[03-requisitos/requisito.md](../03-requisitos/requisito.md).

## Recorte

**Quadro → Lista → Cartão → Checklist.**

Focamos quatro funcionalidades existentes, não a proposta de evolução. Incluímos
no diagrama de classes estruturas de colaboração, classificação e detalhamento
das tarefas para compreender melhor o domínio. Não acrescentamos automaticamente
requisitos ou histórias com essa ampliação. Mantemos os mesmos nomes e
identificadores nos requisitos, histórias, diagramas e evidências.

| Requisito              | História | Cenários        | Caso de uso planejado  |
| ---------------------- | -------- | --------------- | ---------------------- |
| RF01 — Criar quadro    | HU01     | CA01.1 e CA01.2 | UC01 — Criar quadro    |
| RF02 — Criar lista     | HU02     | CA02.1 e CA02.2 | UC02 — Criar lista     |
| RF03 — Criar cartão    | HU03     | CA03.1 e CA03.2 | UC03 — Criar cartão    |
| RF04 — Criar checklist | HU04     | CA04.1 e CA04.2 | UC04 — Criar checklist |

## Diretrizes por tipo de diagrama

Detalhamos HU03 e seus dois cenários em atividades e sequência. 

### Contexto

- Delimitar o WeKan e suas interações com pessoas e sistemas externos relevantes.
- Não confundir o contexto do sistema com a lista de casos de uso.
- Selecionar integrações que possam ser justificadas por evidências do projeto.
- Fonte e explicações na seção “Diagrama de contexto”.

### Pacotes

- Representar módulos e dependências reais do código.
- Não transformar os agrupamentos visuais do diagrama de classes em pacotes
  arquiteturais sem evidências.
- Fonte e explicações na seção “Diagrama de pacotes”.

### Atividades

- Representar abertura do formulário, preenchimento, validação e criação.
- Incluir a decisão “Título válido?”, com caminho sem criação para título vazio
  ou contendo somente espaços.
- Manter explícitos o contexto e o vínculo: quadro/raia, lista ou cartão,
  conforme a história.
- Fonte e explicações na seção “Atividades e sequência — HU03”.

### Sequência

- Identificar o cenário representado, por exemplo `HU03 / CA03.1`.
- Acompanhar usuário, interface, processamento no servidor e persistência.
- Antes de desenhar as mensagens, seguir as chamadas reais no código; não
  inventar controllers, services ou métodos que o projeto não possui.
- Os arquivos de interface listados em requisitos são pontos de partida, não
  evidência suficiente de todo o fluxo do servidor.
- Fonte e explicações na seção “Atividades e sequência — HU03”.

## Atividades e sequência — HU03

### Arquivos e rastreabilidade

| Artefato   | Fonte editável                                               | Visualização                                               |
| ---------- | ------------------------------------------------------------ | ---------------------------------------------------------- |
| Atividades | [atividades-criar-cartao.puml](atividades-criar-cartao.puml) | [atividades-criar-cartao.svg](atividades-criar-cartao.svg) |
| Sequência  | [sequencia-criar-cartao.puml](sequencia-criar-cartao.puml)   | [sequencia-criar-cartao.svg](sequencia-criar-cartao.svg)   |

Nos dois desenhos, representamos **RF03 / HU03 — Criar cartão**, relacionando:

- **CA03.1:** criação de um cartão com título válido em uma lista existente;
- **CA03.2:** tentativa com título vazio ou contendo somente espaços, sem
  criação de cartão.

Adotamos como precondições usuário autenticado e autorizado, quadro, lista e raia
existentes, contexto de formulário válido e ausência de submissão concorrente.
Delimitamos o recorte a um cartão comum, em lista não vinculada, sem templates, desenho,
criação em lote ou opções especiais de interpretação do título. Esses recursos
existem, mas não são necessários para explicar os dois cenários.

O diagrama de atividades apresenta decisões e responsabilidades. O de sequência
apresenta a colaboração entre formulário, helpers, documento do quadro, coleção
no cliente, escrita no servidor e persistência. Os participantes são abstrações
de responsabilidades e instâncias existentes, não novas classes implementadas.

### Fluxo rastreado no código

1. O formulário de cartão está em `client/components/lists/listBody.jade`, com
   `textarea.js-card-title` e botão de confirmação.
2. O evento `submit` de `Template.listBody` chama `tpl.addCard(evt)`.
3. `titlesFromComposer` chama `creationTitles`, que aplica `trim` e retorna um
   array vazio quando não existe título. Nesse caminho não é executado o laço
   de inserção e não é enviada uma solicitação de gravação do cartão.
4. Com um título válido, o código obtém o contexto, limpa o campo do formulário,
   calcula a ordenação e prepara `cardFields`. O objeto inclui `title`, `listId`,
   `boardId`, `swimlaneId`, `sort` e outros campos do formulário.
5. `board.getNextCardNumber()` fornece um número sugerido no navegador, baseado
   nos dados locais. Não representa uma chamada remota própria; o servidor
   verifica e ajusta a numeração nos hooks de inserção.
6. O formulário executa `await Cards.insertAsync(cardFields)`. Não há um método
   da aplicação chamado `criarCartao` nesse caminho. A coleção usa o mecanismo
   de mutação do Meteor/DDP.
7. O processamento do servidor envolve autorização, esquema e hooks. As regras
   de inserção verificam permissão de escrita e podem recusar referências
   indevidas. O desenho resume esse processamento; não estabelece a ordem
   exata de todos os wrappers e interceptadores.
8. Com sucesso, o formulário recebe o `_id`, atualiza o rascunho e o limite de
   exibição e chama `Filter.addException(_id)`. O bloco `finally` reabilita o
   campo. O fechamento depende da preferência de manter o formulário aberto.
9. No caminho de erro, o `catch` restaura os títulos não salvos e propaga o erro;
    o `finally` reabilita os controles. Não acrescentamos ao desenho uma mensagem
    visual de erro inexistente nesse trecho.

### Correspondências com a implementação

Os links seguem a disposição local `eng-1/Salvo` e `eng-1/tp/wekan`. A referência
é o mesmo commit-base dos demais diagramas.

| Elemento ou mensagem                          | Evidência concreta                                                                                                                                                                                                                                                                               |
| --------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Formulário e ação de confirmar                | [client/components/lists/listBody.jade](../../tp/wekan/client/components/lists/listBody.jade): template `addCardForm`, `textarea.js-card-title` e botão `type="submit"`                                                                                                                          |
| Evento e comportamento do formulário          | [client/components/lists/listBody.js](../../tp/wekan/client/components/lists/listBody.js): `Template.listBody.events`, `submit(evt, tpl)` e `this.addCard = async (evt)`                                                                                                                         |
| Normalização do título                        | [client/components/forms/multilineTitleChoice.js](../../tp/wekan/client/components/forms/multilineTitleChoice.js): `titlesFromComposer`; [models/lib/multilineTitles.js](../../tp/wekan/models/lib/multilineTitles.js): `creationTitles` e `titleSortIndexes`                                    |
| Dados e inserção do cartão                    | [client/components/lists/listBody.js](../../tp/wekan/client/components/lists/listBody.js): `cardFields` e `await Cards.insertAsync(cardFields)`                                                                                                                                                  |
| Número sugerido no cliente                    | [models/boards.js](../../tp/wekan/models/boards.js): `getNextCardNumber`, com ramo `!Meteor.isServer` baseado nos dados locais                                                                                                                                                                   |
| Nome da mutação Meteor e resultado assíncrono | [packages/allow-deny/allow-deny.js](../../tp/wekan/packages/allow-deny/allow-deny.js): `_prefix = '/' + self._name + '/'`, `_callMutatorMethodAsync`, `applyAsync` e `returnServerResultPromise`; [models/cards.js](../../tp/wekan/models/cards.js): coleção `cards`                             |
| Permissão de inserção                         | [server/permissions/cards.js](../../tp/wekan/server/permissions/cards.js): `Cards.allow` e `Cards.deny`; [server/lib/utils.js](../../tp/wekan/server/lib/utils.js): `allowIsBoardMemberWithWriteAccess`                                                                                          |
| Esquema do documento                          | [models/cards.js](../../tp/wekan/models/cards.js): `Cards.attachSchema` e atributos do cartão; [server/main.js](../../tp/wekan/server/main.js): inicialização do Collection2                                                                                                                     |
| Hooks e efeitos da criação                    | [server/models/cards.js](../../tp/wekan/server/models/cards.js): `Cards.before.insert`, controle da numeração e `Cards.after.insert`, com chamada a `cardCreation`                                                                                                                               |
| Atualização visual e tratamento do formulário | [client/components/lists/listBody.js](../../tp/wekan/client/components/lists/listBody.js): `Filter.addException(_id)`, `saveTitleDraft`, `catch`, `finally` e `keepAddCardFormOpen`                                                                                                              |
| Renderização reativa                          | [client/components/lists/listBody.jade](../../tp/wekan/client/components/lists/listBody.jade): `cardsWithLimit` e `minicard`; [server/publications/boards.js](../../tp/wekan/server/publications/boards.js): publicação `board` e seleção de cartões, com alternativa de carregamento por janela |

## Diagrama de contexto

- Fonte editável: [contexto.puml](contexto.puml).
- Visualização: [contexto.svg](contexto.svg).
- Objetivo: delimitar o WeKan e identificar pessoas e sistemas externos que
  interagem com o projeto, sem detalhar sua arquitetura interna.

### Fronteira do sistema

Tratamos o navegador como meio de acesso do usuário, não como ator independente.
Representamos código e módulos internos no diagrama de pacotes e nas sequências.

### Elementos e comunicações

| Elemento externo                 | Interação com o WeKan                                             | Relação com as histórias                                               |
| -------------------------------- | ----------------------------------------------------------------- | ---------------------------------------------------------------------- |
| Usuário                          | Envia solicitações pela interface web e visualiza o trabalho      | Executa HU01–HU04 conforme autenticação e autorização                  |
| Administrador da instância       | Configura a instalação e consulta configurações restritas         | Contexto operacional; não acrescenta uma história funcional            |
| Servidor SMTP                    | Recebe solicitações de envio de notificações e mensagens de conta | Integração complementar; não é precondição geral das quatro criações   |
| Diretório LDAP                   | Participa da autenticação e fornece dados de usuários             | Forma opcional de obter uma identidade autenticada                     |
| Provedor OpenID Connect          | Participa da autenticação federada e fornece dados de identidade  | Alternativa opcional à autenticação local                              |
| Sistema destinatário de webhooks | Recebe eventos configurados por HTTP POST                         | Integração complementar aos eventos do trabalho, não uma nova história |

Usuário e administrador são papéis, não pessoas necessariamente distintas.
Administrador da instância é identificado por privilégios globais; não deve ser
confundido com o indicador `isAdmin` de uma participação em um quadro.

### Evidências no código

Os caminhos são relativos à raiz do clone; os links locais seguem a disposição
`eng-1/Salvo` e `eng-1/tp/wekan`. A referência é o mesmo commit-base da análise
de classes. Para a entrega, os caminhos podem ser convertidos em links
permanentes do repositório analisado.

| Comunicação ou decisão                 | Evidência                                                                                                                                                                                                                                                                                                                 |
| -------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Usuário solicita criação de quadro     | [client/components/boards/boardHeader.js](../../tp/wekan/client/components/boards/boardHeader.js): `createBoardSubmit` e chamadas de criação                                                                                                                                                                              |
| Usuário cria lista, cartão e checklist | [client/components/swimlanes/swimlanes.js](../../tp/wekan/client/components/swimlanes/swimlanes.js), [client/components/lists/listBody.js](../../tp/wekan/client/components/lists/listBody.js) e [client/components/cards/checklists.js](../../tp/wekan/client/components/cards/checklists.js): formulários das histórias |
| Administração da instância             | [server/permissions/settings.js](../../tp/wekan/server/permissions/settings.js): atualização condicionada a `user.isAdmin`; [server/publications/settings.js](../../tp/wekan/server/publications/settings.js): publicação `globalwebhooks` restrita ao administrador                                                      |
| Preparação e envio de e-mail           | [server/notifications/emailQueue.js](../../tp/wekan/server/notifications/emailQueue.js): `emailOutbox` usa `EmailLocalization.sendEmail`; [server/lib/emailLocalization.js](../../tp/wekan/server/lib/emailLocalization.js): chamada a `Email.sendAsync`                                                                  |
| Transporte SMTP configurável           | [server/lib/mailTransport.js](../../tp/wekan/server/lib/mailTransport.js): `smtpOptionsFromUrl` e `installMailTransport`; [server/models/settings.js](../../tp/wekan/server/models/settings.js): configuração de `mailServer` e `MAIL_URL`                                                                                |
| Autenticação LDAP opcional             | [packages/wekan-ldap/server/loginHandler.js](../../tp/wekan/packages/wekan-ldap/server/loginHandler.js): `Accounts.registerLoginHandler('ldap', ...)`, verificação de `LDAP_ENABLE`, conexão, bind e busca no diretório                                                                                                   |
| Autenticação OpenID Connect            | [packages/wekan-accounts-oidc/oidc.js](../../tp/wekan/packages/wekan-accounts-oidc/oidc.js): registro do serviço e `Meteor.loginWithOidc`; [packages/wekan-oidc/oidc_server.js](../../tp/wekan/packages/wekan-oidc/oidc_server.js): `OAuth.registerService` e troca do código por token                                   |
| Preparação de webhook                  | [server/notifications/outgoing.js](../../tp/wekan/server/notifications/outgoing.js): `prepareOutgoingWebhook` prepara o conteúdo da integração                                                                                                                                                                            |
| Entrega HTTP do webhook                | [server/notifications/storedWebhookHttp.js](../../tp/wekan/server/notifications/storedWebhookHttp.js): adaptador `sendStoredWebhook`; [server/lib/syncWebhookHttp.js](../../tp/wekan/server/lib/syncWebhookHttp.js): envio por `requestHttp` com método `POST`                                                            |

## Diagrama de pacotes

- Fonte editável: [pacotes.puml](pacotes.puml).
- Visualização: [pacotes.svg](pacotes.svg).
- Objetivo: representar a organização do código e uma seleção de dependências
  entre diretórios que participam do funcionamento das histórias.

### Pacotes selecionados

| Pacote     | Responsabilidade e exemplos reais                                                                                                  |
| ---------- | ---------------------------------------------------------------------------------------------------------------------------------- |
| `client/`  | Interface e inicialização do navegador: `main.js`, `imports.js`, `features/`, `components/` e `lib/`                               |
| `server/`  | Inicialização e código predominantemente do servidor: `main.js`, `imports.js`, `models/`, `publications/`, `permissions/` e `lib/` |
| `models/`  | Coleções, esquemas, helpers de documentos e módulos de domínio; inclui subdiretórios e extensões específicas do servidor           |
| `imports/` | Módulos reutilizados, inicialização de modelos, `reactiveCache.js`, `lib/` e `i18n/`                                               |
| `config/`  | Configuração de contas, constantes, modelos e rotas; nem todos os arquivos executam nos dois ambientes                             |

### Dependências e evidências

Os links seguem a disposição local `eng-1/Salvo` e `eng-1/tp/wekan`. A referência
é o mesmo commit-base dos outros diagramas. Cada linha apresenta um testemunho
concreto da dependência, não um levantamento exaustivo de todos os imports.

| ID  | Dependência            | Arquivo de origem e módulo utilizado                                                                                                                                                                                                                                                   |
| --- | ---------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| D01 | `client/` → `models/`  | [client/components/boards/boardHeader.js](../../tp/wekan/client/components/boards/boardHeader.js) importa `/models/boards`                                                                                                                                                             |
| D02 | `client/` → `imports/` | [client/components/cards/checklists.js](../../tp/wekan/client/components/cards/checklists.js) importa `/imports/reactiveCache` e `/imports/i18n`                                                                                                                                       |
| D03 | `client/` → `config/`  | [client/imports.js](../../tp/wekan/client/imports.js) importa `/config/accounts`, `/config/const` e `/config/router`                                                                                                                                                                   |
| D04 | `server/` → `models/`  | [server/models/boards.js](../../tp/wekan/server/models/boards.js) importa `/models/boards`, `/models/cards`, `/models/lists` e `/models/swimlanes`                                                                                                                                     |
| D05 | `server/` → `imports/` | [server/imports.js](../../tp/wekan/server/imports.js) importa `/imports/startup/shared-models` e `/imports/reactiveCache`                                                                                                                                                              |
| D06 | `server/` → `config/`  | [server/imports.js](../../tp/wekan/server/imports.js) importa `/config/accounts`, `/config/const` e `/config/models`                                                                                                                                                                   |
| D07 | `models/` → `imports/` | [models/boards.js](../../tp/wekan/models/boards.js) importa `/imports/reactiveCache`                                                                                                                                                                                                   |
| D08 | `imports/` → `models/` | [imports/startup/shared-models.js](../../tp/wekan/imports/startup/shared-models.js) importa `/models/boards`, `/models/lists`, `/models/cards` e `/models/checklists`; [imports/reactiveCache.js](../../tp/wekan/imports/reactiveCache.js) também acessa coleções por `require` adiado |
| D09 | `models/` → `config/`  | [models/boards.js](../../tp/wekan/models/boards.js) importa constantes de `/config/const`                                                                                                                                                                                              |
| D10 | `config/` → `models/`  | [config/router.js](../../tp/wekan/config/router.js) importa `/models/settings` e políticas de `/models/lib/`                                                                                                                                                                           |
| D11 | `config/` → `imports/` | [config/router.js](../../tp/wekan/config/router.js) importa `/imports/reactiveCache` e `/imports/i18n`                                                                                                                                                                                 |
| D12 | `config/` → `client/`  | [config/router.js](../../tp/wekan/config/router.js) importa `/client/lib/escapeActions`, `/client/lib/filter` e `/client/lib/utils`                                                                                                                                                    |
| D13 | `models/` → `server/`  | [models/boards.js](../../tp/wekan/models/boards.js) importa `pullMemberById` de [server/lib/removeMember.js](../../tp/wekan/server/lib/removeMember.js), um helper puro sem imports Meteor ou de coleções                                                                              |

### Relação com as histórias

| História               | Caminhos relevantes para compreender o código                                                                                                                                                                      |
| ---------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| HU01 — Criar quadro    | `client/components/boards/boardHeader.js` chama `createBoardWithInitialSwimlanes`, registrado em `server/models/boards.js`; o servidor usa coleções em `models/` e validação em `server/lib/boardCreationGuard.js` |
| HU02 — Criar lista     | `client/components/swimlanes/swimlanes.js` chama `createListAfter`, registrado em `server/models/lists.js`; os dados são representados pelos modelos de listas, quadros e raias                                    |
| HU03 — Criar cartão    | `client/components/lists/listBody.js` utiliza os modelos e helpers de interface; políticas de escrita ficam em `server/permissions/cards.js`                                                                       |
| HU04 — Criar checklist | `client/components/cards/checklists.js` importa os modelos de cartões, checklists e itens; as regras do servidor são registradas por módulos como `server/permissions/checklists.js`                               |

### Inicialização e composição

- `package.json`, em `meteor.mainModule`, aponta para `client/main.js` e
  `server/main.js`.
- `client/main.js` carrega o bootstrap e `client/imports.js`; este importa
  configurações, modelos compartilhados e entradas de funcionalidades em
  `client/features/`.
- `client/features/cards.js`, por exemplo, reúne templates Jade, lógica
  JavaScript e estilos de `client/components/cards/`. Os arquivos de componentes
  também usam helpers de `client/lib/`.
- `server/main.js` prepara o ambiente e carrega `server/imports.js`; este registra
  extensões em `server/models/`, publicações em `server/publications/` e regras
  de escrita em `server/permissions/`.
- `imports/startup/shared-models.js` é importado pelos dois pontos de composição
  e lista módulos apropriados para inicialização compartilhada.

## Diagrama de classes de domínio

- Fonte editável: [classes.puml](classes.puml).
- Visualização: [classes.svg](classes.svg).
- Natureza: abstração de domínio fundamentada em documentos, estruturas
  incorporadas e helpers reais. Não representa classes JavaScript tradicionais,
  um esquema completo do banco ou todas as funcionalidades do WeKan.
- Referência: commit-base `fd37e7984373671c3bb33da95b1f058af2574d26` do clone
  `tp/wekan`. As alterações locais do carregador não são a proposta funcional
  representada pelo diagrama.

### Elementos e ligação com as histórias

| Elemento               | Papel                                                         | Ligação com o recorte                                               |
| ---------------------- | ------------------------------------------------------------- | ------------------------------------------------------------------- |
| Usuário                | Pessoa cadastrada no sistema                                  | Contexto de autenticação e participação de HU01–HU04                |
| Participação no quadro | Vínculo e indicadores de permissão de um usuário em um quadro | Contexto de autorização; não equivale à atribuição de um cartão     |
| Quadro                 | Espaço de organização do projeto                              | HU01 / RF01                                                         |
| Raia                   | Agrupamento do trabalho dentro do quadro                      | Contexto real de HU02 e HU03                                        |
| Lista                  | Organização dos cartões                                       | HU02 / RF02                                                         |
| Cartão                 | Registro da tarefa                                            | HU03 / RF03; contexto de HU04                                       |
| Checklist              | Agrupamento dos passos da tarefa                              | HU04 / RF04                                                         |
| Item de checklist      | Passo que pode ser concluído                                  | Estrutura complementar; adicionar e concluir itens não integra RF04 |
| Etiqueta               | Classificação dos cartões                                     | Contexto complementar                                               |
| Comentário             | Comunicação sobre um cartão                                   | Contexto complementar                                               |
| Anexo                  | Arquivo associado ao cartão ou imagem do próprio quadro       | Contexto complementar                                               |

### Correspondências com o código

Os links abaixo pressupõem a disposição local `eng-1/Salvo` e `eng-1/tp/wekan`.
Ao organizar nosso repositório de entrega, precisamos ajustar os caminhos ou substituí-los por
links permanentes para o commit analisado. Os símbolos indicados são a principal
referência; números de linha podem mudar.

| Elemento ou relação    | Evidência concreta                                                                                                                                                                                                | Interpretação no diagrama                                                                                 |
| ---------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------- |
| Usuário                | [models/users.js](../../tp/wekan/models/users.js): `const Users = Meteor.users`, esquema `username` e `createdAt`                                                                                                 | Documento da coleção de usuários do Meteor                                                                |
| Quadro                 | [models/boards.js](../../tp/wekan/models/boards.js): `Mongo.Collection('boards')`, `title`, `permission`, `archived`                                                                                              | Documento central do quadro                                                                               |
| Participação no quadro | [models/boards.js](../../tp/wekan/models/boards.js): `members`, `members.$.userId`, `isAdmin`, `isActive`, `isReadOnly`, `isCommentOnly`                                                                          | Cada participação é um objeto incorporado ao quadro, relacionado a um usuário; não possui coleção própria |
| Etiqueta               | [models/boards.js](../../tp/wekan/models/boards.js): `labels.$._id`, `labels.$.name`, `labels.$.color`                                                                                                            | Etiqueta local incorporada ao quadro; `name` é opcional                                                   |
| Raia                   | [models/swimlanes.js](../../tp/wekan/models/swimlanes.js): coleção `swimlanes` e campo `boardId`                                                                                                                  | Uma raia pertence a um quadro                                                                             |
| Lista                  | [models/lists.js](../../tp/wekan/models/lists.js): coleção `lists`, `boardId`, `swimlaneId`                                                                                                                       | Pertence ao quadro; referência explícita à raia é opcional por compatibilidade                            |
| Cartão                 | [models/cards.js](../../tp/wekan/models/cards.js): coleção `cards`, `listId`, `swimlaneId`, `title`                                                                                                               | Referência à lista é opcional no esquema; a raia é exigida; `title` é opcional no esquema                 |
| Usuário–Cartão         | [models/cards.js](../../tp/wekan/models/cards.js): `members` é um array de IDs de usuários                                                                                                                        | Associação muitos-para-muitos de membros do cartão, distinta da participação no quadro                    |
| Cartão–Etiqueta        | [models/cards.js](../../tp/wekan/models/cards.js): `labelIds`                                                                                                                                                     | Cartão pode receber várias etiquetas e uma etiqueta pode classificar vários cartões                       |
| Checklist              | [models/checklists.js](../../tp/wekan/models/checklists.js): coleção `checklists`, `cardId`, `title`, `sort`                                                                                                      | Cada checklist pertence a um cartão                                                                       |
| Item de checklist      | [models/checklistItems.js](../../tp/wekan/models/checklistItems.js): coleção `checklistItems`, `checklistId`, `isFinished`, `assigneeId`                                                                          | Cada item pertence a uma checklist e pode ter um responsável                                              |
| Comentário             | [models/cardComments.js](../../tp/wekan/models/cardComments.js): coleção `card_comments`, `cardId`, `text`, `createdAt`, `userId`                                                                                 | Comentário vinculado ao cartão, com referência ao autor                                                   |
| Autor ausente          | [models/lib/userDeletionCleanup.js](../../tp/wekan/models/lib/userDeletionCleanup.js): comentários são preservados quando o usuário é excluído                                                                    | O vínculo com um usuário existente tem multiplicidade `0..1`, ainda que o `userId` permaneça armazenado   |
| Anexo                  | [models/attachments.js](../../tp/wekan/models/attachments.js): `FilesCollection`, `collectionName: 'attachments'`, `fileObj.name` e `fileObj.userId`                                                              | Documento de metadados gerenciado por Meteor-Files; não confundir com os bytes do arquivo                 |
| Quadro/Cartão–Anexo    | [models/lib/attachmentMeta.js](../../tp/wekan/models/lib/attachmentMeta.js): `buildCardAttachmentMeta`; [models/lib/attachmentUploadAuth.js](../../tp/wekan/models/lib/attachmentUploadAuth.js): `uploadDecision` | `meta.boardId` identifica o quadro; `meta.cardId` pode faltar em imagens do próprio quadro                |

### Operações selecionadas

| Classe conceitual | Helpers reais usados no diagrama                                          |
| ----------------- | ------------------------------------------------------------------------- |
| Quadro            | `setVisibility(visibility)`, `addMember(memberId)`, em `models/boards.js` |
| Lista             | `cards(swimlaneId)`, `rename(title)`, em `models/lists.js`                |
| Cartão            | `checklists()`, `addLabel(labelId)`, em `models/cards.js`                 |
| Checklist         | `items()`, `finishedPercent()`, em `models/checklists.js`                 |
| Item de checklist | `check()`, `uncheck()`, em `models/checklistItems.js`                     |

Essas operações são helpers dos documentos, não métodos de classes JavaScript
declaradas com `class`. Não acrescentamos métodos de criação fictícios.
As operações ilustram comportamentos existentes; sua presença não amplia os
critérios de aceitação dos quatro requisitos definidos.

### Multiplicidades e decisões de modelagem

1. Um quadro possui zero ou mais raias, listas, participações, etiquetas e
   anexos. Para referências válidas, cada um desses elementos pertence a um
   quadro. O mínimo zero é uma abstração estrutural e não afirma que o fluxo
   normal crie quadros sem administrador ou sem raia inicial.
2. Uma lista pode não ter uma referência explícita à raia; `swimlaneId` é
   opcional e pode ser vazio por compatibilidade. Isso não significa que a
   interface necessariamente a mostre fora de todas as raias.
3. Um cartão pode não ter `listId` preenchido no esquema, por isso o vínculo com
   Lista é `0..1`. No fluxo de HU03, o cartão é criado em uma lista específica.
   `swimlaneId` é obrigatório no esquema; dados antigos órfãos não são modelados
   como uma relação válida com uma raia inexistente.
4. Cartão–Checklist e Checklist–Item usam `1` no lado do elemento pai e `0..*`
   no lado dos filhos. Uma checklist recém-criada pode não possuir itens.
5. Usuário–Cartão e Cartão–Etiqueta são muitos-para-muitos. As etiquetas
   representadas são as cópias locais dos quadros; o catálogo de etiquetas
   compartilhadas não foi incluído em nosso recorte.
6. Comentário pode sobreviver à exclusão do autor. A relação identifica o
   usuário existente, não apenas a presença de um campo `userId`.
7. O remetente do anexo e o responsável pelo item são representados por vínculos
   opcionais com usuários existentes; a existência de um ID não é uma garantia
   de integridade referencial. A criação normal de anexos exige autenticação,
   como mostra `uploadDecision`.
8. Um anexo pode estar ligado apenas ao quadro, como imagem de fundo ou mapa;
   não deve ser obrigatório associá-lo a um cartão.
9. Usamos associações simples, sem herança ou composição. Omitimos referências
   como `boardId` em cartões e checklists e `cardId` em itens para reduzir
   redundância no desenho; elas continuam existindo no código.
10. Não há um campo genérico `papel` na participação modelada. O código utiliza
    indicadores de permissão; o diagrama mostra uma seleção deles, sem presumir
    que sejam os únicos nem que todos sejam mutuamente exclusivos.

`_id` é o identificador dos documentos MongoDB e da etiqueta incorporada.
Não atribuímos um `_id` fictício à participação. `[0..1]` nos atributos indica
opcionalidade. As multiplicidades descrevem relações de domínio para dados
consistentes; MongoDB não impõe chaves estrangeiras entre essas coleções.
A exigência de título nos formulários não deve ser confundida com obrigatoriedade
universal no esquema, especialmente em `Cards.title`.

### 
