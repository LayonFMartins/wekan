# Proposta de evolução — prévia da edição em lote de checklists

## 1. Problema e oportunidade

O WeKan permite editar os itens de uma checklist como um bloco de texto. O
planejamento dessa operação associa itens antigos e novos pelo título exato.
Quando um título muda, o comportamento existente pode remover o item anterior
e inserir outro, sem transportar automaticamente prazo e responsável.

No fluxo anterior à nossa intervenção, identificamos que o formulário aplicava
as operações ao salvar, sem uma prévia das remoções e inserções. Propusemos tornar esse impacto visível
antes da confirmação, especialmente quando itens removidos possuem metadados.

Tratamos essa oportunidade como uma melhoria de usabilidade e prevenção de alterações
inesperadas, não como uma vulnerabilidade ou um defeito confirmado de toda
edição de títulos. O comportamento de substituição faz parte da implementação
atual e é explicitamente coberto pelos testes existentes.

## 2. Usuário afetado e benefício esperado

**Usuário afetado:** membro com permissão para modificar um cartão, que utiliza
a edição em lote para reorganizar ou revisar os passos de uma tarefa.

**Necessidade identificada:** compreender se uma alteração de texto vai
preservar o item ou substituí-lo, antes de aceitar a remoção de informações.
Interpretamos essa necessidade a partir da reprodução e da análise assistida
do código, não de entrevistas ou de uma pesquisa quantitativa.

**Benefício esperado:** permitir uma decisão informada e reduzir remoções
acidentais de contexto. Não medimos uma redução de erros nem afirmamos que a
prévia preserve automaticamente os metadados.

**Prioridade proposta:** atribuímos prioridade média. O recurso atual funciona conforme sua regra de substituição, mas o impacto não é evidente na interface. Existe a alternativa de editar um item individualmente; a prévia melhora a segurança de uso do fluxo em lote sem exigir a reformulação do modelo de dados.

## 3. Reprodução e comparação pela interface

### Ambiente e preparação

- Software analisado: WeKan, commit-base
  `fd37e7984373671c3bb33da95b1f058af2574d26`, Meteor `3.6-rc.1`.
- Execução local pelo Dev server nobuild, com correções locais do carregador
  descritas em [06-implementacao/implementacao.md](../06-implementacao/implementacao.md).
- Registramos nessas capturas o comportamento anterior à nossa intervenção.
- Quadro: **Evidências da proposta de Evolução**.
- Lista: **Experimentos**.
- Cartão: **Edição em lote de Checklists**.
- Checklist: **Preparação da Entrega**.
- Itens: **Preparar slides** e **Revisar Referências**, ambos inicialmente com
  prazo e avatar de responsável visíveis.

### Procedimento registrado

1. Preparamos os dois itens com prazo e responsável.
2. Abrimos o menu da checklist e escolhemos **Editar como texto**.
3. Substituímos o título **Preparar slides** por **Preparar relatório final**,
   mantendo o texto de **Revisar Referências**.
4. Salvamos e comparamos os indicadores dos dois itens.
5. Editamos individualmente o título do item de controle, sem usar o editor em
   lote, mudando-o para **Revisar Referências Bibliográficas**.
6. Salvamos a edição individual e comparamos novamente os indicadores.

### Antes da melhoria — capturas e interpretação

Organizamos as sete capturas do experimento em `evidencias/Antes da melhoria/`.
E01–E07 identificam o comportamento anterior, não a implementação da melhoria.

| Evidência                                                                      | Conteúdo observado                                                                                                                                                         | Limite da interpretação                                                                                        |
| ------------------------------------------------------------------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------- |
| [E01 — Estado inicial](evidencias/Antes%20da%20melhoria/1.png)                 | Os dois itens têm título, indicador de prazo preenchido e avatar A                                                                                                         | O avatar indica responsável visível, mas a imagem não informa seu ID                                           |
| [E02 — Acesso ao recurso](evidencias/Antes%20da%20melhoria/2.png)              | Menu da checklist com a opção “Editar como texto”                                                                                                                          | Identifica o caminho de interface usado                                                                        |
| [E03 — Texto modificado](evidencias/Antes%20da%20melhoria/3.png)               | Editor com “Preparar relatório final” e “Revisar Referências”; botão Salvar e controle de fechar                                                                           | Não há resumo de impacto visível nesse formulário; a captura isolada não prova o que acontece depois do clique |
| [E04 — Resultado da edição em lote](evidencias/Antes%20da%20melhoria/4.png)    | O primeiro item mostra o título novo e controles para adicionar prazo/responsável, sem o prazo preenchido ou avatar anteriores; o item de controle mantém seus indicadores | Demonstra a diferença visual, mas não mostra os IDs dos documentos nem comprova um recarregamento da página    |
| [E05 — Edição individual](evidencias/Antes%20da%20melhoria/5.png)              | O título “Revisar Referências” aparece no formulário de edição de um único item                                                                                            | A ausência temporária de indicadores durante a edição não deve ser interpretada como remoção dos metadados     |
| [E06 — Alteração individual preparada](evidencias/Antes%20da%20melhoria/6.png) | O campo contém “Revisar Referências Bibliográficas” antes de salvar                                                                                                        | Registra a mudança realizada no controle                                                                       |
| [E07 — Resultado da edição individual](evidencias/Antes%20da%20melhoria/7.png) | O título do segundo item mudou e seus indicadores de prazo e responsável permanecem visíveis; o primeiro continua sem os indicadores preenchidos                           | Sustenta o contraste entre os dois caminhos; não constitui inspeção direta do banco                            |

### Resultados do experimento anterior

| Item                                                     | Operação                        | Prazo visível após salvar             | Responsável visível após salvar |
| -------------------------------------------------------- | ------------------------------- | ------------------------------------- | ------------------------------- |
| Preparar slides → Preparar relatório final               | Alteração pelo editor em lote   | Indicador preenchido anterior ausente | Avatar anterior ausente         |
| Revisar Referências                                      | Sem alteração no editor em lote | Mantido                               | Mantido                         |
| Revisar Referências → Revisar Referências Bibliográficas | Edição individual               | Mantido                               | Mantido                         |

Identificamos na sequência um problema de previsibilidade do editor em lote.
Fundamentamos a conclusão de que um item é removido e outro inserido também na
análise assistida do código e no teste, não somente nas capturas.

### Depois da melhoria — capturas e interpretação

Reunimos as quatro capturas da intervenção local na pasta
`evidencias/Após  a melhoria/`. Mantemos nos links os nomes exatos dos arquivos
e da pasta, inclusive acentos, maiúsculas e os dois espaços depois de “Após”.

Nessa sequência, alteramos o segundo item, de **Revisar Referências
Bibliográficas** para **Revisar Referências Bibliográficas e arquivos .md**.
O primeiro item permanece como **Preparar relatório final**. Assim, não
apresentamos as duas sequências como uma repetição com títulos idênticos, mas
como demonstrações da mesma regra de substituição e da nova etapa de revisão.

| Evidência                                                                                    | Conteúdo observado                                                                                                                                                              | Limite da interpretação                                                                                                                        |
| -------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------- |
| [E08 — Acesso ao editor](evidencias/Ap%C3%B3s%20%20a%20melhoria/Evolu%C3%A7%C3%A3o1.png)     | Menu da checklist com “Editar como texto”; o segundo item ainda mostra o título anterior e o prazo preenchido                                                                   | Registra o acesso ao recurso, não a confirmação de alterações                                                                                  |
| [E09 — Rascunho antes da revisão](evidencias/Ap%C3%B3s%20%20a%20melhoria/Evolu%C3%A7ao2.png) | Editor com o segundo título alterado e botões “Review changes” e “Cancelar”                                                                                                     | Demonstra a ação de solicitar revisão no lugar da aplicação direta por Salvar; a captura não inspeciona o banco                                |
| [E10 — Prévia e aviso de metadados](evidencias/Ap%C3%B3s%20%20a%20melhoria/evolucao3.png)    | Resumo de 1 mantido, 1 novo e 1 removido; lista “Revisar Referências Bibliográficas” para remoção, indica prazo e responsável e apresenta aviso, confirmação, voltar e cancelar | É a evidência principal da melhoria: o impacto fica visível antes da confirmação; a ausência de gravação é verificada separadamente nos testes |
| [E11 — Resultado com o título novo](evidencias/Ap%C3%B3s%20%20a%20melhoria/Evolucao4.png)    | O segundo item mostra “Revisar Referências Bibliográficas e arquivos .md”, sem prazo preenchido ou avatar anterior                                                              | É consistente com o impacto anunciado, não com cancelamento; a imagem isolada não comprova o clique em confirmar, IDs ou recarregamento        |

### O que mudou no fluxo

| Antes da melhoria                                                | Depois da melhoria                                                                                                                 |
| ---------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------- |
| Editar o texto e salvar diretamente, sem resumo de impacto (E03) | Editar o texto e solicitar revisão (E09)                                                                                           |
| Perceber a ausência dos indicadores somente no resultado (E04)   | Visualizar remoções e avisos de prazo e responsável antes de decidir (E10)                                                         |
| Substituição por título sem prévia dos efeitos                   | Mesma regra de substituição, agora sujeita à confirmação explícita; o resultado continua sem herança automática de metadados (E11) |

## 4. Evidências técnicas

Os caminhos são relativos à raiz do clone. Os links locais pressupõem a
disposição `eng-1/Salvo` e `eng-1/tp/wekan`.
Para o handler e o template anteriores, apontamos ao commit-base no fork;
os arquivos locais já contêm a prévia implementada.

| Evidência                                                                                                                                                                                                              | Conclusão sustentada                                                                                                                                                         |
| ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| [models/lib/checklistItemsAsText.js](../../tp/wekan/models/lib/checklistItemsAsText.js), `planChecklistItemsTextUpdate`                                                                                                | A igualdade exata de título mantém o ID; títulos sem correspondência entram em `insert`; itens antigos não correspondidos entram em `remove`                                 |
| [Handler anterior em checklists.js](https://github.com/LayonFMartins/wekan/blob/fd37e7984373671c3bb33da95b1f058af2574d26/client/components/cards/checklists.js), evento `submit .js-edit-checklist-items-as-text-form` | O plano era aplicado por atualização, inserção e remoção; novos itens recebiam título, estado, checklist, cartão e ordem, sem copiar prazo e responsável do item substituído |
| [Template anterior em checklists.jade](https://github.com/LayonFMartins/wekan/blob/fd37e7984373671c3bb33da95b1f058af2574d26/client/components/cards/checklists.jade), template `editChecklistItemsAsTextPopup`         | O formulário apresentava texto, Salvar e fechar, sem prévia das operações, conforme E03                                                                                      |
| [models/checklistItems.js](../../tp/wekan/models/checklistItems.js), `dueAt`, `assigneeId` e `setTitle`                                                                                                                | Prazo e responsável são campos dos itens; a edição individual de título usa atualização do documento, não o planejamento por texto                                           |
| [tests/checklistItemsAsText.test.cjs](../../tp/wekan/tests/checklistItemsAsText.test.cjs)                                                                                                                              | Os testes cobrem manutenção de identidade, duplicatas e o caso em que alteração do título gera remoção e inserção                                                            |

Executamos, com apoio de IA, `node tests/checklistItemsAsText.test.cjs`:
**22 testes passaram**. Em uma verificação isolada do helper, também confirmamos que
o item com título alterado entra em `remove`, enquanto a nova entrada não
contém prazo ou responsável. Isso não substitui teste de persistência completo.

Não vinculamos uma issue específica como solicitação dessa prévia; baseamos
nossa justificativa na limitação reproduzida. Identificamos #4218 como referência
à origem do editor, não como uma issue que possamos declarar resolvida.

## 5. Solução proposta

Propusemos e implementamos localmente uma etapa **Revisar alterações** antes de
executar o plano de edição. Nela, apresentamos as quantidades de itens mantidos,
novos e removidos, destacando remoções de itens com prazo ou responsável.

Para o experimento documentado, definimos o seguinte exemplo de prévia:

> **Revise as alterações**
> 
> 1 item preservado, 1 item novo e 1 item removido.
> 
> O item “Preparar slides”, previsto para remoção, possui prazo e responsável.
> Alterar um título neste editor pode substituir o item por outro; o novo item
> não recebe automaticamente esses dados.
> 
> **Voltar à edição** · **Confirmar alterações**

A interface não deve dizer que identificou uma renomeação: ela conhece o plano
de operações, mas não pode inferir com certeza a intenção da pessoa.
“Preservado” significa identidade mantida; ordem e conclusão podem ser alteradas.

### História da evolução — HU05

"Como membro que edita uma checklist, quero revisar o impacto das alterações
antes de confirmá-las, para evitar remoções e substituições inesperadas de itens."

Definimos essa história para nossa intervenção local, sem modificar HU01–HU04.

## 6. MVP

### Incluído

1. Helper puro para resumir o planejamento existente e identificar metadados
   dos itens previstos para remoção.
2. Prévia com quantidades de itens preservados, novos e removidos.
3. Avisos para remoções de itens com prazo ou responsável.
4. Voltar ao texto mantendo o rascunho, sem efetuar gravações.
5. Confirmar explicitamente antes de aplicar o plano apresentado.
6. Evitar confirmação duplicada, aguardar os resultados e tratar erros sem
   anunciar sucesso indevido.
7. Conferir se os dados da prévia mudaram antes de aplicar; se mudaram, solicitar
   nova revisão. Essa conferência não é uma transação nem elimina toda corrida
   de concorrência.

### Fora do MVP

- Reconhecer automaticamente renomeações e transferir metadados entre itens.
- Alterar o algoritmo atual de correspondência por título.
- Implementar desfazer geral, transação de edição ou resolução completa de
  concorrência.
- Modificar o esquema do banco, introduzir permissões novas ou criar um novo
  serviço externo.
- Prometer recuperação automática de itens ou efeitos parcialmente aplicados.

### Valor e justificativa das escolhas

Reutilizamos um planejamento já testado e atuamos no ponto em que o usuário
decide confirmar. Priorizamos visibilidade e controle, sem tentar resolver a
ambiguidade de identidade do formato de texto. Preservamos as permissões
existentes do servidor.

## 7. Critérios de aceitação propostos

| ID     | Condição e resultado esperado                                                                                                   |
| ------ | ------------------------------------------------------------------------------------------------------------------------------- |
| CA05.1 | Ao solicitar revisão, mostrar contagens coerentes com o plano, sem gravar alterações                                            |
| CA05.2 | Ao voltar à edição ou cancelar a revisão, preservar o rascunho e não alterar os itens                                           |
| CA05.3 | Quando um item previsto para remoção possuir prazo ou responsável, apresentar aviso antes da confirmação                        |
| CA05.4 | Ao confirmar uma prévia válida, aplicar as operações correspondentes, sem duplicá-las em cliques repetidos                      |
| CA05.5 | Ao apenas reordenar ou marcar itens com títulos mantidos, indicar preservação de identidade, sem informar remoções inexistentes |
| CA05.6 | Ao esvaziar o texto, informar todas as remoções antes de permitir sua aplicação                                                 |
| CA05.7 | Quando os dados relevantes mudarem desde a prévia, exigir nova revisão antes de aplicar o plano                                 |

Utilizamos esses critérios para orientar a implementação e os novos testes.

## 8. Análise de impacto

| Área                                      | Impacto previsto                                                                                     |
| ----------------------------------------- | ---------------------------------------------------------------------------------------------------- |
| `models/lib/`                             | Helper puro adicional ou extensão controlada para resumir o plano, sem mudar sua semântica           |
| `client/components/cards/checklists.js`   | Separar revisão de aplicação; manter estado, rascunho, confirmação e erros                           |
| `client/components/cards/checklists.jade` | Interface da prévia, avisos e ações de voltar/confirmar                                              |
| Estilos de checklist                      | Ajustes pontuais de legibilidade, sem reformatação geral                                             |
| Internacionalização                       | Novas mensagens; a PR original deve seguir a orientação de acrescentar fontes em inglês              |
| `tests/` e testes de interface            | Contagens, metadados, duplicatas, ausência de gravação antes da confirmação e interação do usuário   |
| `docs/Features/Cards/Checklists.md`       | Explicar o novo fluxo, seus avisos e limites                                                         |
| Banco e APIs                              | Não há migração ou alteração de API prevista; são reutilizadas operações existentes                  |
| Permissões                                | Continuam sob verificação do servidor; a prévia não substitui autorização                            |
| UML                                       | Representar separadamente o fluxo proposto e o sistema existente, mantendo a rastreabilidade de HU05 |

# 
