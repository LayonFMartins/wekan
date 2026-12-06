# Implementação e preparação do ambiente

## Ambiente de execução

Executamos o clone localmente pelo modo **Dev server nobuild**, com apoio de IA.
Distinguimos os ajustes de ambiente da evolução funcional e documentamos nossa
intervenção na checklist em uma seção própria deste arquivo.

- Clone: `tp/wekan`, relativo à pasta `eng-1`.
- Fork: [LayonFMartins/wekan](https://github.com/LayonFMartins/wekan).
- Commit-base: `fd37e7984373671c3bb33da95b1f058af2574d26`.
- Branch de origem das correções de ambiente: `fix/nobuild-meteor-submodules`.
- Meteor: `3.6-rc.1`.
- Endereço da aplicação local: `http://localhost:3000`.
- Banco de desenvolvimento: porta `3001`.

## Correções técnicas realizadas

Com apoio de IA, aplicamos as seguintes correções para executar o ambiente:

1. Resolução de submódulos de pacotes Meteor, como
   `meteor/aldeed:collection2/main`, por meio do registro interno do Meteor,
   preservando sua inicialização e as validações.
2. Resolução de módulos seguros para navegador, como `util`, utilizando as
   implementações já instaladas em `meteor-node-stubs`.
3. Liberação específica do arquivo compartilhado `sandstorm.js` no carregador
   do cliente, sem liberar genericamente os arquivos da raiz ou do servidor.
4. Ajuste, no carregador de estilos, de URLs relativas a arquivos públicos.

Arquivos principais, relativos à raiz do clone:

- `scripts/dev-source/runtime.cjs`;
- `scripts/dev-source/meteor-package-modules.cjs`;
- `scripts/dev-source/browser.cjs`;
- `scripts/dev-source/browser-assets.cjs`;
- `scripts/dev-source/module-access.cjs`.

## Verificações executadas

Executamos com apoio de IA os seguintes testes focados, que passaram:

- `tests/devSourceMeteorPackageModules.test.cjs`;
- `tests/devSourceBrowserAssets.test.cjs`;
- `tests/devSourceLoader.test.cjs`.

Também realizamos verificações assistidas de sintaxe e `git diff --check`.
Não executamos a suíte completa do WeKan.

Utilizamos automação assistida no Chrome para verificar cadastro, login por senha
e criação de quadro, lista, cartão e checklist. Após reiniciar o servidor,
verificamos por essa automação um novo login sem sessão e a preservação dos
dados. Não equiparamos essa execução à validação de todos os recursos ou cenários
de aceitação, nem à revisão humana dos resultados.

Artefatos locais de apoio, não versionados:

- `.tools/validate-source-workflow.cjs`: automação da verificação;
- `.tools/log/source-workflow-board.png`: captura do cartão e da checklist;
- `.tools/log/nobuild-local-*.log`: logs de inicialização; o arquivo da execução
  correspondente registra a verificação após reinício.

## Iniciar e parar

Para iniciar o ambiente que utilizamos, executamos na raiz do clone:

```bash
bash .tools/start-wekan-local.sh
```

Precisamos aguardar `Ready` no log indicado pelo script antes de acessar
`http://localhost:3000`. Para parar, utilizamos:

```bash
systemctl --user stop wekan-source-resume
```

O serviço possui limite de execução de 30 minutos, CPU limitada a 100%, limite
máximo de memória de 3500 MiB e limite de swap de 512 MiB. Os dados ficam em
`.tools/dev-source/3000/` e são preservados entre execuções. O script está em
`.tools/`, área local ignorada pelo Git, portanto não acompanha o fork sozinho.

## Intervenção — prévia da edição em lote

### Escopo e branch

Implementamos localmente a proposta e a HU05 que descrevemos em
[05-evolucao/evolucao.md](../05-evolucao/evolucao.md).

- Branch: `feat/checklist-bulk-edit-preview`.
- Base: `fd37e7984373671c3bb33da95b1f058af2574d26`
  
  
  

### Comportamento implementado

Implementamos, com apoio de IA, o seguinte fluxo de revisão e confirmação:

1. **Review changes** calcula a prévia, sem gravar alterações.
2. A tela informa itens preservados, novos e removidos e lista as remoções,
   destacando a presença de prazo e responsável.
3. O texto permanece no editor, somente para leitura durante a revisão.
   **Back to editing** preserva o rascunho; cancelar não aplica o plano.
4. A confirmação compara os dados atuais com o snapshot da prévia. Se itens,
   metadados relevantes, contexto do cartão ou texto mudaram, exige nova revisão.
5. O plano apresentado é aplicado com operações assíncronas aguardadas em
   sequência. A interface bloqueia confirmações duplicadas durante a aplicação.
6. Falhas mantêm o editor aberto, mostram um erro e exigem nova revisão antes
   de tentar novamente, informando a possibilidade de operações já aplicadas.

A checagem de snapshot é local e não é uma transação. Não elimina alterações
concorrentes entre as gravações nem oferece rollback. As regras de permissão
do servidor foram mantidas: não as removemos nem substituímos.

### Arquivos da funcionalidade

| Arquivo no clone                           | Alteração                                                                                          |
| ------------------------------------------ | -------------------------------------------------------------------------------------------------- |
| `models/lib/checklistTextEditPreview.js`   | Helper puro de resumo, avisos e snapshot; reutiliza o planejamento existente                       |
| `client/components/cards/checklists.js`    | Estado da revisão por instância Blaze, confirmação, verificação de mudanças e aplicação assíncrona |
| `client/components/cards/checklists.jade`  | Resumo, remoções, avisos, navegação e mensagens de erro                                            |
| `client/components/cards/checklists.css`   | Estilos pontuais da revisão e dos avisos                                                           |
| `imports/i18n/data/en.i18n.json`           | Mensagens novas em inglês, conforme as regras de contribuição                                      |
| `tests/checklistTextEditPreview.test.cjs`  | Testes do helper e dos handlers reais do formulário em ambiente isolado                            |
| `tests/e2e/checklist-text-edit-preview.js` | Regressão no navegador com fixtures próprias e verificação no banco                                |
| `package.json`                             | Comando `test:e2e:checklist-preview` para executar a regressão de interface                        |
| `docs/Features/Cards/Checklists.md`        | Fluxo e limites documentados para o usuário e o contribuidor                                       |

Não alteramos o esquema do banco, o algoritmo de correspondência por título,
as permissões do servidor ou os catálogos de outros idiomas.

### Verificações e reprodução

Executamos os testes focados de checklist pelo runner do projeto, com apoio de IA:

```bash
node tests/run-node-suites.cjs checklist
```

Resultado: **18 suítes executadas, nenhuma falha**. A nova suíte verifica
prévia sem mutação, metadados, duplicatas, rascunho, confirmação aguardada,
submissão duplicada, snapshot desatualizado, checklist ausente, recusa de escrita
e falha parcial. Os testes de handlers utilizam substitutos das APIs para
isolar as decisões; não equivalem a um banco real.

Também verificamos, com apoio de IA, a sintaxe e a compilação do JavaScript e
do template Jade. `git diff --check` passou. Não executamos a suíte completa
de todas as áreas do WeKan.

O teste de navegador usa o Chrome instalado e a aplicação local, sem instalar
novas dependências. Cria usuário, quadro, checklist e itens exclusivos e remove
essas fixtures ao terminar, sem usar nosso quadro de evidências.

```bash
CHROMIUM_PATH=/opt/google/chrome/chrome \
  npm run test:e2e:checklist-preview
```

`WEKAN_BASE_URL` e `WEKAN_MONGO_URL` permitem selecionar outro servidor e banco
de teste. A regressão **passou no Chrome**, com a mensagem final
`Checklist text edit preview browser regression passed.`. Por essa automação, verificamos:

- Prévia, avisos de metadados, voltar e cancelar sem gravações no banco.
- Rascunho vazio com revisão de todas as remoções antes da aplicação.
- Reordenação e conclusão preservando IDs, prazos e responsáveis.
- Alteração externa tornando a prévia desatualizada e exigindo reconfirmação.
- Substituição confirmada criando outro ID, sem herança automática de metadados.
- Recusa real de permissão pelo servidor, com erro visível e sem falso sucesso.

A nova suíte isolada contém nove testes, incluindo submissão duplicada e falha
parcial. Exercitamos esses dois casos com substitutos das APIs, não como falhas
induzidas no banco pelo navegador. Não executamos a suíte completa nem testes
em Firefox/WebKit. A captura da revisão está em
`tp/wekan/.tools/log/checklist-text-preview/review-with-warning.png`, relativa a
`eng-1`; é um artefato local ignorado pelo Git, não uma das sete evidências
originais. A revisão em viewport menor e com muitas remoções permanece
recomendada: na captura, os controles inferiores ficam próximos ao limite da
tela. Não alteramos a infraestrutura geral de popups.
