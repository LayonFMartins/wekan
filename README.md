# WeKan — investigação e evolução de um software livre

## Sobre o trabalho

Desenvolvemos este trabalho para a disciplina **CSI412 — Engenharia de Software I**,
da Universidade Federal de Ouro Preto (UFOP), sob orientação do professor
**Igor Muzetti Pereira**. Nosso objetivo é investigar um software livre existente,
compreender seus usuários, requisitos, arquitetura e processo de desenvolvimento
e implementar experimentalmente uma pequena evolução baseada em evidências.

### Integrantes

- Layon
- Hellen

## Projeto analisado

O **WeKan** é uma aplicação web livre para organizar tarefas e colaborar em
quadros Kanban, utilizando listas, cartões, checklists e outros recursos.

- **Projeto original:** [wekan/wekan](https://github.com/wekan/wekan).
- **Site:** [wekan.fi](https://wekan.fi/).
- **Nosso fork:** [LayonFMartins/wekan](https://github.com/LayonFMartins/wekan).
- **README do projeto:** [READMEWekan.md](READMEWekan.md).
- **Licença:** [MIT](LICENSE).
- **Versão declarada no código analisado:** `v13.04.0`.
- **Commit-base da investigação:** `fd37e7984373671c3bb33da95b1f058af2574d26`.
- **Meteor declarado no checkout:** `3.6-rc.1`.
- **Recorte:** Quadro → Lista → Cartão → Checklist.

## Evolução implementada

Identificamos que alterar um título na edição em lote de checklists pode remover
o item anterior e criar outro, sem herdar prazo e responsável. No fluxo anterior,
essa edição era aplicada ao salvar, sem uma prévia dos efeitos.

Implementamos uma etapa de **revisão antes da confirmação**, com:

- Contagens de itens mantidos, novos e removidos.
- Lista das remoções e avisos para itens com prazo ou responsável.
- Ações para voltar à edição, cancelar ou confirmar explicitamente.
- Checagem de prévia desatualizada, bloqueio de submissões durante a gravação
  e tratamento de falhas.

Mantivemos a correspondência por título e as permissões do servidor. A melhoria
não transfere metadados automaticamente, não oferece transação ou rollback geral
e não elimina todas as condições de concorrência.

## Organização da entrega

| Pasta | Conteúdo |
| --- | --- |
| [01-discovery](01-discovery/discovery.md) | Descrição, público, tecnologias, licença, personas e JTBD |
| [02-processo](02-processo/processo.md) | Histórico e análise das práticas de desenvolvimento |
| [03-requisitos](03-requisitos/requisito.md) | Requisitos, histórias de usuário e cenários |
| [04-uml](04-uml/uml.md) | Modelagem e correspondências com o código |
| [Diagramas UML](04-uml/Diagramas/) | Cinco diagramas em SVG |
| [05-evolucao](05-evolucao/evolucao.md) | Problema, proposta, MVP, impactos e evidências de antes/depois |
| [06-implementacao](06-implementacao/implementacao.md) | Intervenção, ambiente e verificações |
| [07-etica](07-etica/etica.md) | Privacidade, controle de acesso e integridade dos dados |
| [08-ia](08-ia/ia.md) | Histórico dos principais usos de IA e seus limites |

## Executar a intervenção

### 1. Obter o código e instalar as dependências

Utilizamos Linux e o modo **Dev server nobuild**, que executa o código-fonte
sem gerar um bundle completo. São necessários Git, Bash, ferramentas de
compilação e as versões de Node.js, npm e Meteor selecionadas pelo projeto.

```bash
git clone https://github.com/LayonFMartins/wekan.git
cd wekan
bash build.sh
```

No menu, selecione **Setup → Install dependencies**. A instalação pode solicitar
permissão de administrador e realizar downloads. Não selecione as opções de
release ou publicação para executar o trabalho.

> Antes da integração da PR, utilize a versão em revisão: a clonagem padrão
> obtém a `main`, que só terá a intervenção após o merge.

### 2. Iniciar a aplicação

Após instalar as dependências, execute os comandos abaixo na raiz do clone,
em um terminal Bash. Eles usam o launcher versionado do projeto, não o script
particular do nosso computador. As portas `3000` e `3001` devem estar livres.

```bash
mkdir -p .tools/tmp
export TMPDIR="$PWD/.tools/tmp"
source releases/tools-env.sh
export SWC_NATIVE_BINDING_CACHE="$HOME/.cache/wekan-swc"

systemd-run --user --scope \
  -p MemoryHigh=3G -p MemoryMax=3500M -p MemorySwapMax=512M -p CPUQuota=100% \
  env NODE_OPTIONS=--max-old-space-size=2048 \
  RAYON_NUM_THREADS=1 TOKIO_WORKER_THREADS=1 UV_THREADPOOL_SIZE=2 \
  node scripts/dev-source/start.cjs --port 3000
```

O comando mantém a aplicação no terminal e limita o consumo de recursos no
Linux com systemd de usuário. Aguarde **Ready** e acesse **http://localhost:3000**.
Para encerrar a aplicação e seu banco de desenvolvimento, pressione **Ctrl+C**.
Os dados permanecem em `.tools/dev-source/3000/`.

Para outros ambientes, consulte a [documentação de execução do projeto](docs/DeveloperDocs/Dev-server-nobuild.md).
A instalação inicial pode consumir recursos elevados; os limites acima se
aplicam à execução, não à instalação. Validamos a aplicação no ambiente descrito,
mas não repetimos toda a instalação em uma máquina limpa.

### 3. Conferir a evolução

Entre na aplicação e, em um cartão de teste, crie uma checklist com um item
que tenha prazo e responsável. Abra **Editar como texto**, altere o título
e selecione **Review changes**. A prévia informa as remoções e seus efeitos;
escolha **Confirm changes**, **Back to editing** ou **Cancelar**.

Os novos controles podem aparecer em inglês na interface portuguesa, pois
seguimos a orientação de adicionar mensagens ao catálogo-fonte inglês.

## Executar os testes

Em outro terminal Bash, na raiz do clone, execute:

```bash
source releases/tools-env.sh
node tests/run-node-suites.cjs checklist devSource
```

Para a regressão no navegador, mantenha a aplicação em execução e informe
o caminho do Chrome instalado. Neste exemplo, substitua o valor se necessário:

```bash
CHROMIUM_PATH=/opt/google/chrome/chrome npm run test:e2e:checklist-preview
```

O teste usa por padrão a aplicação em `http://localhost:3000` e o banco em
`mongodb://127.0.0.1:3001/meteor`. Cria e remove seus próprios dados de teste;
não deve ser executado contra produção.

Executamos **21 suítes focadas sem falhas** e a regressão passou no Chrome.
Não executamos a suíte completa do WeKan nem os testes em Firefox/WebKit.
Os detalhes e limites estão no [registro da implementação](06-implementacao/implementacao.md).

## Evidências e uso de IA

Reunimos a comparação antes/depois e as capturas em
[05-evolucao](05-evolucao/evolucao.md). Registramos os principais usos de IA em
[08-ia](08-ia/ia.md), mantendo nossa responsabilidade por conferir as fontes
e compreender os resultados apresentados.
