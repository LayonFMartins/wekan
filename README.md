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

### Preparação

Utilizamos Linux e o modo **Dev server nobuild**. Esse modo lê o código do
checkout e utiliza a distribuição instalada do Meteor, sem gerar um bundle
completo da aplicação. Não é um modo de implantação em produção.

A branch local que reúne a entrega é `entrega/tp-final`. Após sua publicação
no fork, o clone pode ser obtido com:

```bash
git clone --branch entrega/tp-final https://github.com/LayonFMartins/wekan.git
cd wekan
```

Na raiz do clone, prepare o ambiente de ferramentas:

```bash
mkdir -p .tools/tmp
export TMPDIR="$PWD/.tools/tmp"
source releases/tools-env.sh
```

São necessários as dependências npm e o Meteor da versão indicada em
`.meteor/release`. Para uma instalação nova, siga **Setup → Install dependencies**
no menu `bash build.sh` e a [documentação do Dev server nobuild](docs/DeveloperDocs/Dev-server-nobuild.md).
As ferramentas locais ficam em `.tools/`, que não acompanha o Git. A preparação
pode exigir downloads e recursos de compilação; não executamos novamente esse
bootstrap em uma máquina limpa para validar este README.

### Inicialização com limites de recursos

No Linux com sessão de usuário do systemd, o comando abaixo reproduz os limites
utilizados em nosso ambiente, sem depender do script local não versionado.
Execute após preparar as ferramentas e carregar `releases/tools-env.sh`.
As portas `3000` e `3001` devem estar livres; não inicie duas instâncias nelas.

```bash
systemd-run --user --unit=wekan-tp --collect \
  -p "WorkingDirectory=$PWD" \
  -p MemoryHigh=3G -p MemoryMax=3500M -p MemorySwapMax=512M \
  -p OOMPolicy=stop -p CPUQuota=100% -p TasksMax=512 -p Nice=10 \
  -p RuntimeMaxSec=30min -p TimeoutStopSec=20s \
  /usr/bin/env "PATH=$PATH" "TMPDIR=$TMPDIR" \
  "METEOR_WAREHOUSE_DIR=${METEOR_WAREHOUSE_DIR:-$HOME/.meteor}" \
  SANDBOX=true "SWC_NATIVE_BINDING_CACHE=$HOME/.cache/wekan-swc" \
  ROOT_URL=http://localhost:3000 BIND_IP=127.0.0.1 \
  NODE_OPTIONS=--max-old-space-size=2048 \
  RAYON_NUM_THREADS=1 TOKIO_WORKER_THREADS=1 UV_THREADPOOL_SIZE=2 \
  LANG=en_US.UTF-8 node scripts/dev-source/start.cjs --port 3000
```

Para acompanhar a inicialização:

```bash
journalctl --user -u wekan-tp -f
```

Após aparecer `Ready`, acesse **http://localhost:3000**. A aplicação usa o banco
de desenvolvimento na porta `3001`, com dados em `.tools/dev-source/3000/`.
O serviço é encerrado automaticamente após 30 minutos. Para parar antes:

```bash
systemctl --user stop wekan-tp
```

O encerramento não apaga os dados. Em sistemas sem systemd de usuário, consulte
o modo de inicialização da documentação do projeto e estabeleça limites
adequados antes de executar. No computador utilizado, tentativas anteriores
provocaram pressão de memória; não recomendamos iniciar uma compilação completa
ou remover os limites sem avaliar os recursos disponíveis.

### Observar a melhoria

Em um cartão de teste, crie uma checklist e configure prazo e responsável em
um item. Abra **Editar como texto**, altere seu título e selecione
**Review changes**. A prévia mostra o impacto antes de **Confirm changes**;
também é possível escolher **Back to editing** ou **Cancelar**.

As mensagens novas estão no catálogo-fonte inglês, conforme o fluxo de
contribuição do projeto, e podem aparecer em inglês na interface portuguesa.
Utilize dados de teste, não informações sensíveis ou quadros de produção.

## Testes e resultados

Com as ferramentas preparadas, execute na raiz do clone:

```bash
node tests/run-node-suites.cjs checklist devSource
```

Na preparação dos commits, executamos **21 suítes focadas, sem falhas**:
18 de checklist e três do carregador local.

Para executar a regressão no navegador, mantenha a aplicação e seu banco de
desenvolvimento ativos. Em outro terminal, carregue `releases/tools-env.sh` e
informe o executável do Chrome instalado. Exemplo do ambiente utilizado:

```bash
source releases/tools-env.sh
CHROMIUM_PATH=/opt/google/chrome/chrome npm run test:e2e:checklist-preview
```

`WEKAN_BASE_URL` e `WEKAN_MONGO_URL` permitem selecionar outro ambiente de teste.
Os padrões são `http://localhost:3000` e `mongodb://127.0.0.1:3001/meteor`.
O teste cria fixtures próprias, verifica dados no banco e as remove ao terminar.
Não execute contra um ambiente de produção.

A regressão passou no Chrome, incluindo revisão/cancelamento sem gravações,
preservação de identidade e metadados ao reordenar, prévia desatualizada,
substituição confirmada e recusa de permissão. Não executamos a suíte completa
do WeKan nem os testes em Firefox/WebKit. Os limites estão detalhados no
[registro da implementação](06-implementacao/implementacao.md).

## Organização dos commits e revisão

Na branch `entrega/tp-final`, separamos:

- `495e117645`: funcionalidade da prévia, testes e documentação técnica.
- `f093be1397`: correções do carregador para o ambiente de desenvolvimento.
- `9ce9810b19`: materiais e evidências acadêmicas copiados de `Salvo`.

A PR no nosso fork e a revisão pela outra integrante ainda estão pendentes.
Uma eventual PR ao projeto original deve partir de uma branch limpa e conter
somente a funcionalidade, sem os materiais acadêmicos, este README adaptado
ou as correções locais do carregador.

## Pendências da entrega

- Concluir a revisão dos artefatos pela dupla e registrá-la na PR.
- Preparar os slides e disponibilizar seu link.

O uso de IA está registrado em [08-ia/ia.md](08-ia/ia.md). Mantemos a
responsabilidade por conferir as fontes e compreender os resultados apresentados.
