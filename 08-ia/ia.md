# Uso da Inteligência Artificial

## Ferramenta e objetivo

- **Ferramenta:** OpenCode.
- **Modelo:** GPT-6.1 Sol, da OpenAI.
- **Objetivo:** apoiar a compreensão do WeKan, a investigação de evidências,
  a elaboração de requisitos e diagramas, a implementação experimental e a
  organização da documentação do TP.
- **Nossa responsabilidade:** revisar as informações,
  compreender os artefatos e assumir as decisões utilizadas na entrega.

Não utilizamos respostas da IA como evidências do projeto. Precisamos sustentar
nossas conclusões com o enunciado, código, documentação, histórico, testes ou
observações do software.

## Critério de organização

Organizamos este registro pelas **principais interações em ordem de
desenvolvimento do trabalho**. Mantivemos os prompts entre aspas conforme
registrados; apresentamos as demais solicitações como resumos, não citações
literais.

## 1. Aprendizado do projeto e preparação do ambiente

**Principais solicitações:**

- “Consegue verificar o fluxo para se utilizar o wekan a partir do primeiro
  contato? Estamos com dificuldades de entender o funcionamento dele”.

**Resultados utilizados:** utilizamos as explicações sobre quadro, lista,
cartão, checklist e raia em um guia de uso, não incluído nesta versão do repositório.
Contamos com apoio da IA na instalação das ferramentas e no diagnóstico de
falhas de cache, carregamento e execução. Após tentativas sem sucesso e pressão
de memória, passamos a utilizar limites de CPU, memória e swap.

Posteriormente, executamos o clone com apoio de IA pelo modo **Dev server nobuild**, com
correções locais para submódulos Meteor, módulos de navegador, `sandstorm.js`
e caminhos de recursos CSS. Por automação assistida no Chrome, exercitamos
cadastro, login e criação de quadro, lista, cartão e checklist; verificamos
a persistência dos dados após reinício e novo login. Essa execução assistida
não substitui nossa revisão humana.

**Verificação:** documentação e código do carregador, saídas das ferramentas,
logs, testes focados e execução da aplicação. O ambiente e as correções estão
descritos em [06-implementacao/implementacao.md](../06-implementacao/implementacao.md).

**Alternativas não adotadas e limites:** não utilizamos reset do banco, limpeza
indiscriminada de cache ou atualização de dependências como soluções automáticas.
Distinguimos os ajustes do ambiente da evolução funcional, embora ainda
precisemos separar seus commits.

## 2. Tecnologias e investigação histórica

**Principais solicitações:**

- “Verifica por favor no readme do wekan as tecnologias utilizadas no projeto”.
- "Nos ajude a investigar pelo menos três acontecimentos relevantes no histórico, sustentados por commits, issues, PRs ou releases."
- Fornecemos à IA fontes sobre as adoções em Alingsås e na Universidade de Hamburgo.

**Resultados utilizados:** identificamos com apoio da IA Meteor, Node.js, Blaze,
Jade, CSS, jQuery, Rspack, SWC, opções de persistência e ferramentas de teste.
Distinguimos o README acadêmico do `READMEWekan.md`, que descreve o projeto.

Pesquisamos com apoio da IA três marcos históricos:

- **16/12/2016:** v0.11.0, identificada no changelog como primeira release do
  fork, não como origem inicial de todo o projeto.
- **28/01/2018:** v0.65, com a primeira parte de raias, relacionada à issue #955
  e ao comentário que apresenta uma implementação parcial.
- **24/03/2026:** incorporação da PR #6205, com migração de Meteor 2.16 para 3.4,
  reorganização do código e adaptação a APIs assíncronas.

**Verificação:** `package.json`, `.meteor/packages`, `.meteor/release`,
`rspack.config.js`, README do projeto, changelogs, issue, PR e diff de código.
As fontes externas foram a [página institucional de Hamburgo][hamburgo] e a
[reportagem do OSOR sobre Alingsås][alingsas].

**Alternativas refinadas e limites:** distinguimos dependências declaradas de
tecnologias efetivamente executadas; não apresentamos bancos alternativos como
dependências simultâneas.

## 3. Reconstrução dos requisitos e modelagem UML

**Principais solicitações:** solicitamos apoio para reconhecer requisitos nas
histórias e nos diagramas, seguindo a orientação do professor de organizar a
modelagem em torno das histórias. Também solicitamos ajuda para identificar
os elementos que usaríamos como base na modelagem UML.

**Prompt sobre UML:** “nos ajude também a gerar o código PlantUML para gerarmos os diagramas”.

**Resultados utilizados:**

- Recorte **Quadro → Lista → Cartão → Checklist**, com quatro requisitos
  funcionais, quatro não funcionais, HU01–HU04 e oito cenários de aceitação.

**Verificação:** leitura de templates, eventos, modelos, permissões, publicações
e do mecanismo de mutação de coleções do Meteor.

## 4. Escolha da evolução e interpretação das evidências

**Principal solicitação:** solicitamos investigar a prévia de impacto para edição
em lote de checklists e organizar a proposta a partir das capturas e do código.

**Resultados utilizados:** definimos com apoio da IA problema, usuário afetado,
benefício, prioridade, MVP, critérios de aceitação e análise de impacto em
[05-evolucao/evolucao.md](../05-evolucao/evolucao.md).

**Verificação para validação:** confrontamos as imagens com
`planChecklistItemsTextUpdate`, handler, template e modelo dos itens, com apoio
da IA. Executamos a suíte `tests/checklistItemsAsText.test.cjs`, que passou com
22 testes, incluindo alteração de título como remoção e inserção.

**Limites e resultados não adotados:**

- Registramos o relato de Layon de que o resultado persistiu após recarregar,
  sem apresentá-lo como observação direta da IA ou inspeção do banco.
- Caracterizamos a melhoria como previsibilidade e controle, não como
  vulnerabilidade ou falha de toda edição de títulos.
- Não propusemos prazos e responsáveis como recursos novos, pois já existem.
  Não atribuímos a uma issue uma solicitação inexistente de prévia; #4218 explica
  a origem do editor, não uma solicitação que possamos declarar resolvida.
- Não incluímos no MVP inferir renomeações, transferir metadados, garantir
  transação ou resolver toda a concorrência.

## 5. Implementação experimental e avaliação

**Prompt principal:** “Vamos seguir com a implementação dessa proposta”.

**Resultados utilizados:** utilizamos o código produzido pela IA para o helper de prévia, estado por
instância Blaze, contagens e avisos, confirmação explícita, retorno à edição,
checagem de dados alterados e tratamento de erros. O planejamento por título
exato foi preservado. Também utilizamos testes e documentação técnica produzidos
com esse apoio; ainda precisamos concluir nossa revisão humana dos artefatos.

Mantivemos o trabalho na branch `feat/checklist-bulk-edit-preview`. Com apoio de
IA, preservamos os oito arquivos das correções anteriores do loader em backup
e comparamos seus hashes para mantê-los fora do commit da evolução.

**Verificação e correções:**

- Execução de **18 suítes focadas de checklist, sem falhas**, incluindo nove
  testes novos do helper e dos handlers.
- Verificação de JavaScript, compilação Jade, parsing do código gerado e
  `git diff --check`.
- Regressão aprovada no Chrome, com aplicação e banco reais: ausência de gravação
  na revisão/cancelamento, preservação de IDs e metadados na reordenação,
  tratamento de prévia desatualizada, substituição confirmada e recusa de permissão.
- O teste usou e removeu fixtures próprias, sem utilizar o quadro das evidências.
- Duas tentativas iniciais expuseram falhas no roteiro automatizado: seleção
  incompleta do texto e fechamento de menu já aberto. O roteiro foi corrigido;
  a execução seguinte passou sem exigir contornos na funcionalidade.

Posteriormente, apresentamos à IA quatro capturas da melhoria para conferência
da sequência de edição, prévia e resultado. O último print mostra o
título alterado e ausência de metadados preenchidos, não um cancelamento; a
imagem isolada também não comprova o clique em confirmar.

**Limites:** não executamos a suíte completa nem testes em Firefox/WebKit.
Verificamos submissão duplicada e falha parcial com substitutos das APIs, não
como falhas induzidas no banco pelo navegador. O snapshot é local, sem transação
ou rollback geral. Adicionamos as mensagens somente ao catálogo-fonte inglês,
conforme `CONTRIBUTING.md`, sem textos fixos fora da internacionalização.

O alcance da implementação e dos testes está em
[06-implementacao/implementacao.md](../06-implementacao/implementacao.md).

## 6. Consolidação da descoberta

**Prompt principal:** “Vamos conferir o que foi solicitado com o que foi implementado”.

**Verificação:** reconferimos com apoio da IA as fontes institucionais, arquivos
do commit-base, changelogs, metadados e diff da PR #6205, commit relacionado,
orientações de contribuição e workflow de release. Também conferimos links
internos e referências de código.

**Limites:** não utilizamos entregas frequentes, testes e feedback público para
afirmar adoção **integral** de Scrum, XP ou outro método. Não apresentamos
automação de release como prova de testes obrigatórios por PR.

## 7. Planejamento da entrega no GitHub

**Prompt principal:** “Precisamos de suporte para modelar o fluxo para atualizar o github e abrir a PR para o projeto original”.

**Resultado utilizado:** planejamos separar correções do ambiente, evolução da
checklist e materiais acadêmicos em commits e PRs com escopos próprios, com
destino ao nosso fork e revisão.

**Verificação e estado:** consultamos branch, alterações locais, estrutura
versionada e README com apoio da IA. Planejamos o fluxo, mas ainda não o executamos.

[hamburgo]: https://www.rrz.uni-hamburg.de/en/services/kollaboration/wekan.html
[alingsas]: https://interoperable-europe.ec.europa.eu/collection/open-source-observatory-osor/news/wekan-success-alingsas
