# Descoberta do software — WeKan

## 1. Identificação e recorte da investigação

O **WeKan** é uma aplicação web livre de organização colaborativa do trabalho
por quadros Kanban. Permite representar tarefas em cartões, distribuí-las em
listas e acompanhar visualmente seu estado. O projeto pode ser instalado em
infraestrutura própria, sem exigir que os dados sejam hospedados pelo projeto.
Identificamos essas características ao consultar o [README do projeto][projeto].
Realizamos a investigação com apoio de IA, conforme registramos em
[08-ia/ia.md](../08-ia/ia.md).

| Item                                                                    | Referência adotada                                            |
| ----------------------------------------------------------------------- | ------------------------------------------------------------- |
| Projeto original                                                        | [wekan/wekan](https://github.com/wekan/wekan)                 |
| Site                                                                    | [WeKan](https://wekan.fi/)                                    |
| Fork que utilizamos                                                     | [LayonFMartins/wekan](https://github.com/LayonFMartins/wekan) |
| Versão declarada no código analisado                                    | `v13.04.0`, em [package.json][pacote]                         |
| Commit-base do clone acadêmico                                          | `fd37e7984373671c3bb33da95b1f058af2574d26`                    |
| Framework declarado                                                     | `METEOR@3.6-rc.1`, em [.meteor/release][meteor]               |
| Licença do projeto                                                      | MIT, conforme [LICENSE][licenca]                              |
| Recorte utilizados para os requisitos, modelagem e proposta de evolução | Quadro → Lista → Cartão → Checklist                           |

Adotamos esse identificador para fixar o código investigado; não executamos
todos os artefatos publicados com o nome v13.04. Em nosso clone, adaptamos o
README ao trabalho e, com apoio da IA, aplicamos correções locais do carregador
para execução pelo modo **Dev server nobuild**. Nossa intervenção está na branch
`feat/checklist-bulk-edit-preview`.

Direcionamos os links de código deste documento ao commit-base no fork, para
que mudanças futuras na branch principal não alterem a referência da análise.

## 2. Problema que o software resolve

Em atividades individuais ou coletivas, tarefas podem ficar dispersas entre
mensagens, anotações e arquivos, dificultando perceber o que precisa ser feito,
o que está em andamento e quem participa de cada atividade. O WeKan oferece uma
representação compartilhada desse trabalho, com detalhamento das tarefas e
atualização da interface em tempo real, conforme identificamos no
[README do projeto][projeto].

Como exemplo de uso, consideramos organizar listas como **A fazer**, **Em andamento** e
**Concluído**, mover cartões entre essas etapas e detalhar uma tarefa em itens
de checklist. 

## 3. Público-alvo e principais usuários

Além dos usos pessoais e em equipe descritos no README, buscamos fontes sobre
adoções reais e identificamos dois contextos documentados:

- **Universidade de Hamburgo:** na [página institucional][hamburgo], identificamos o serviço para
  estudantes e funcionários com identificação universitária. Descreve listas pessoais, organização de equipes, compartilhamento de quadros, atribuição e agendamento de tarefas.
- **Município de Alingsås:** na [reportagem do OSOR][alingsas], encontramos o relato de adoção por profissionais de GIS e funcionários de escolas, inicialmente para substituir o Trello. Também registra financiamento de funcionalidades e interesse em melhorar checklists e conexões SAML.

Com base nessas fontes, identificamos um público que inclui pessoas que organizam tarefas pessoais e membros de equipes acadêmicas, administrativas ou técnicas. **Usuários operacionais** criam e acompanham trabalho; **administradores de quadros** gerenciam a colaboração conforme as permissões; **administradores da instância** cuidam da instalação e das configurações globais. Esses papéis não são necessariamente pessoas distintas. Examinamos as diferenças de autorização nos [requisitos](../03-requisitos/requisito.md) e no [diagrama de contexto](../04-uml/uml.md).

## 4. Principais funcionalidades

| Funcionalidade                       | Finalidade                                                                     | Evidência e alcance                                                                                                     |
| ------------------------------------ | ------------------------------------------------------------------------------ | ----------------------------------------------------------------------------------------------------------------------- |
| Quadros e listas                     | Agrupar tarefas e representar etapas de trabalho                               | [README do projeto][projeto] e fluxos RF01/RF02 que reconstruímos nos requisitos                                        |
| Cartões                              | Registrar e detalhar tarefas em uma lista                                      | [README][projeto], [modelo de cartões][cartoes] e fluxo RF03                                                            |
| Checklists e itens                   | Decompor tarefas em passos menores e acompanhar sua conclusão                  | [Template][template], [documentação de checklists][checklists] e fluxo RF04                                             |
| Colaboração, responsáveis e prazos   | Compartilhar o acompanhamento e explicitar atribuições e datas                 | [README][projeto] e [modelo de itens][itens]; observamos os indicadores de prazo e responsável nas capturas da evolução |
| Raias e visualizações                | Organizar agrupamentos adicionais e diferentes formas de visualizar o trabalho | [README][projeto]; não testamos todas as visualizações                                                                  |
| Comentários, anexos e etiquetas      | Acrescentar contexto e classificação às tarefas                                | [README][projeto] e modelos que rastreamos na UML; fora dos quatro RF do recorte                                        |
| Importação, exportação e integrações | Trocar dados e integrar outros serviços                                        | [README][projeto]; identificamos os recursos documentalmente, sem validação integral                                    |

Utilizamos essa lista para situar o Wekan, sem ampliar automaticamente o
escopo dos requisitos ou da proposta de evolução. Com o apoio de automação assistida por IA, exercitamos cadastro, login e criação de quadro, lista, cartão e checklist.


Avaliamos a evolução com testes focados e no Chrome, conforme nosso
[registro da implementação](../06-implementacao/implementacao.md). 

## 5. Tecnologias e organização técnica

| Tecnologia ou componente                 | Papel identificado                                                  | Fonte                                                                                                |
| ---------------------------------------- | ------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------- |
| JavaScript e Node.js                     | Código da aplicação e execução no servidor                          | [package.json][pacote] e pontos de entrada declarados                                                |
| Meteor                                   | Integração cliente/servidor, contas, coleções e comunicação reativa | [.meteor/release][meteor] e [.meteor/packages][pacotes-meteor]                                       |
| Blaze                                    | Templates e interface reativa do navegador                          | Pacote `blaze` em [.meteor/packages][pacotes-meteor]                                                 |
| Jade, CSS e jQuery                       | Estrutura dos templates, apresentação e interação                   | [Templates][template], dependência `jquery` em [package.json][pacote] e [loaders][rspack]            |
| Rspack e SWC                             | Empacotamento e ferramentas de compilação da stack moderna          | [rspack.config.js][rspack] e dependências `@meteorjs/rspack` e `@swc/core` em [package.json][pacote] |
| Banco compatível com MongoDB             | Persistência de documentos acessada pelas coleções Meteor           | [Guia de bancos suportados][bancos]                                                                  |
| npm e pacotes Meteor                     | Gerenciamento de dependências                                       | [package.json][pacote] e [.meteor/packages][pacotes-meteor]                                          |
| Testes Node, Mocha e testes de navegador | Verificação automatizada de lógica e comportamento                  | Scripts de teste em [package.json][pacote]                                                           |

Em nosso ambiente local, utilizamos MongoDB de desenvolvimento na porta `3001`.
No [guia de bancos suportados][bancos], também identificamos FerretDB v1 com
SQLite e outros backends, com diferentes níveis de suporte. Não executamos
todas essas alternativas e não as tratamos como dependências simultâneas.

Identificamos no README distribuições para Windows, macOS e Linux, além de
Docker, Kubernetes, Snap e AppImage. Registramos essas formas de distribuição
como declarações do projeto e não realizamos validação multiplataforma no TP.

## 6. Licença

Ao consultar o [arquivo LICENSE][licenca], identificamos a **licença MIT**. O texto também informa que o software é fornecido sem garantia.

## 7. Personas e Jobs to Be Done

Elaboramos as personas abaixo como **perfis analisados**, fundamentados no
público declarado pela [Universidade de Hamburgo][hamburgo]. 

### P01 — Estudante que organiza um trabalho em grupo

- **Contexto:** participa de uma atividade acadêmica com tarefas divididas entre
  colegas; precisa conciliar suas entregas com o andamento do grupo.
- **Objetivo:** visualizar etapas, responsáveis e passos restantes sem depender
  exclusivamente de mensagens dispersas.
- **JTBD:** “Quando estiver realizando um trabalho em grupo, quero reunir as
  tarefas e seus passos em um quadro compartilhado, para coordenar minha parte
  com os colegas e acompanhar o que falta entregar.”

### P02 — Funcionário universitário que coordena atividades de equipe

- **Contexto:** acompanha demandas compartilhadas de uma equipe universitária,
  com atividades em diferentes etapas e participação de várias pessoas.
- **Objetivo:** manter uma visão comum do andamento e facilitar a continuidade
  das tarefas quando outra pessoa assume uma atividade.
- **JTBD:** “Quando precisar acompanhar demandas de uma equipe, quero visualizar
  o estado das tarefas, seus responsáveis e pendências em um quadro comum, para
  coordenar o trabalho e facilitar sua continuidade entre os integrantes.”

## 8. Relação com o restante do trabalho

Escolhemos o recorte **Quadro → Lista → Cartão → Checklist** para acompanhar uma
sequência de uso existente e relacionar interface, modelos e permissões. Nossa proposta de melhoria é  uma evolução em uma operação desse recorte: apresentar a prévia da edição em lote antes da confirmação ao editar um Checklist.

- [Processo e evolução histórica](../02-processo/processo.md).
- [Requisitos, histórias e cenários](../03-requisitos/requisito.md).
- [UML e correspondências com código](../04-uml/uml.md).
- [Problema, evidências e MVP](../05-evolucao/evolucao.md).
- [Intervenção, testes e limites](../06-implementacao/implementacao.md).

## Fontes

- [README do projeto][projeto]: finalidade, recursos e plataformas.
- [package.json][pacote]: versão, entradas, dependências e testes.
- [.meteor/release][meteor] e [.meteor/packages][pacotes-meteor]:
  framework e pacotes declarados.
- [rspack.config.js][rspack]: integração e loaders de Jade/CSS.
- [Bancos suportados][bancos] e [documentação de checklists][checklists]:
  características documentadas no commit-base, antes da intervenção.
- [Modelo de cartões][cartoes], [template de checklists][template] e
  [modelo de itens][itens]: elementos concretos do recorte.
- [WeKan — Universidade de Hamburgo][hamburgo]: público e serviço
  institucional; fonte dos dois perfis analíticos.
- [WeKan Success in Alingsås — OSOR][alingsas]: adoção municipal,
  publicada em 22/08/2024; contexto histórico, não retrato de toda a comunidade.
- [LICENSE][licenca]: condições da licença MIT do projeto.

[projeto]: https://github.com/LayonFMartins/wekan/blob/fd37e7984373671c3bb33da95b1f058af2574d26/READMEWekan.md
[pacote]: https://github.com/LayonFMartins/wekan/blob/fd37e7984373671c3bb33da95b1f058af2574d26/package.json
[meteor]: https://github.com/LayonFMartins/wekan/blob/fd37e7984373671c3bb33da95b1f058af2574d26/.meteor/release
[pacotes-meteor]: https://github.com/LayonFMartins/wekan/blob/fd37e7984373671c3bb33da95b1f058af2574d26/.meteor/packages
[rspack]: https://github.com/LayonFMartins/wekan/blob/fd37e7984373671c3bb33da95b1f058af2574d26/rspack.config.js
[bancos]: https://github.com/LayonFMartins/wekan/blob/fd37e7984373671c3bb33da95b1f058af2574d26/docs/Databases/Supported.md
[checklists]: https://github.com/LayonFMartins/wekan/blob/fd37e7984373671c3bb33da95b1f058af2574d26/docs/Features/Cards/Checklists.md
[cartoes]: https://github.com/LayonFMartins/wekan/blob/fd37e7984373671c3bb33da95b1f058af2574d26/models/cards.js
[template]: https://github.com/LayonFMartins/wekan/blob/fd37e7984373671c3bb33da95b1f058af2574d26/client/components/cards/checklists.jade
[itens]: https://github.com/LayonFMartins/wekan/blob/fd37e7984373671c3bb33da95b1f058af2574d26/models/checklistItems.js
[licenca]: https://github.com/LayonFMartins/wekan/blob/fd37e7984373671c3bb33da95b1f058af2574d26/LICENSE
[hamburgo]: https://www.rrz.uni-hamburg.de/en/services/kollaboration/wekan.html
[alingsas]: https://interoperable-europe.ec.europa.eu/collection/open-source-observatory-osor/news/wekan-success-alingsas
