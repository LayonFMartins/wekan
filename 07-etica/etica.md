# Ética e responsabilidade no WeKan

## Escopo

Selecionamos duas questões relacionadas ao WeKan como um sistema de trabalho
colaborativo: **privacidade e controle de acesso** e **integridade dos dados e
transparência nas alterações**. Relacionamos a primeira às informações
compartilhadas nos quadros e a segunda ao comportamento que investigamos na
edição em lote de checklists.

## 1. Privacidade e controle de acesso

### Problema

Identificamos que o WeKan permite compartilhar quadros e registrar tarefas,
participantes, comentários e anexos. Essas informações podem revelar atividades
pessoais ou institucionais, responsabilidades e documentos que não deveriam
ser acessíveis a qualquer pessoa.

Nesse contexto, uma configuração inadequada de visibilidade ou uma falha de
autorização pode expor informações além do público pretendido. Também precisamos
distinguir permissão de leitura de permissão de alteração: poder consultar um
quadro não deve significar poder modificar ou excluir todo o seu conteúdo.

Analisamos essa questão como responsabilidade de proteger as pessoas e
organizações que confiam seus dados ao sistema, não apenas como um requisito
técnico de autenticação. **Ter uma conta não implica autorização para acessar, manipular ou distribuir qualquer informação.**

Nossas simulações mostraram que o projeto possui mecanismos para controlar
alterações conforme as permissões: ao retirarmos a permissão de escrita do
usuário, a alteração foi recusada, conforme o [registro da implementação](../06-implementacao/implementacao.md). 

### Responsabilidade do engenheiro de software nesse contexto

- Verificar autorização no servidor, tanto na consulta quanto na
  alteração, sem confiar apenas em controles ocultos na interface.
- Tornar visibilidade, compartilhamento e permissões compreensíveis,
  para que administradores e usuários possam tomar decisões informadas.
- Limitar o acesso ao necessário para cada papel e testar tentativas
  não autorizadas, inclusive caminhos diretos de acesso aos dados.
- Evitar informações pessoais desnecessárias em testes, capturas e
  logs e orientar a configuração adequada da instalação.
- Não anunciar que hospedar o WeKan em infraestrutura própria garante
  privacidade: configuração, manutenção e controle de acesso continuam necessários.

## 2. Integridade dos dados e transparência nas alterações

### Problema

Na edição em lote de checklists, identificamos que alterar o título pode fazer
o sistema remover o item anterior e inserir outro sem herdar prazo e responsável.
No fluxo anterior, o usuário salvava sem uma prévia desses efeitos.

O comportamento segue a regra implementada, mas pode contrariar a expectativa
de quem acredita estar apenas renomeando um item. Consideramos uma questão ética
a possibilidade de remover contexto relevante sem comunicar claramente as
consequências antes da decisão. Não basta executar uma operação corretamente
se a pessoa não consegue compreender o que está autorizando.

Em nossos testes para conhecer o projeto, observamos que a edição em lote podia substituir um item
sem preservar prazo e responsável. Com nossa proposta de melhoria, passamos a apresentar esse impacto antes da confirmação, permitindo revisar ou cancelar a operação.

### Responsabilidade do engenheiro de software nesse contexto

- Explicar os efeitos relevantes das operações, especialmente remoções
  e substituições, antes de pedir confirmação.
- Permitir que o usuário revise ou desista antes da aplicação, em
  vez de depender de que perceba o problema depois de salvar.
- Distinguir uma mudança de título da preservação da identidade do
  item e não prometer transferência de metadados que o sistema não realiza.
- Aguardar o resultado das operações e informar falhas sem anunciar
  sucesso indevido, inclusive quando parte das alterações pode ter sido aplicada.
- Avaliar mudanças concorrentes, repetição de submissões e possibilidades
  de recuperação, deixando claras as limitações da solução escolhida.
