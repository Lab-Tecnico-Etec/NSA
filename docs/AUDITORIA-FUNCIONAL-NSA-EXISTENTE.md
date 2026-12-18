# Auditoria funcional e de usabilidade do NSA existente

> **Natureza do documento:** diagnóstico preliminar baseado em documentação pública, materiais de orientação de Etecs, estudos acadêmicos disponíveis e relatos de uso compartilhados pela equipe do projeto. Não representa auditoria interna do fornecedor, teste autenticado no sistema em produção ou confirmação de defeitos em todas as unidades.

## 1. Objetivo

Investigar problemas do NSA atualmente utilizado pelas Etecs para orientar a evolução do NSA 2.0. O foco não é apenas aparência: é a capacidade de concluir tarefas acadêmicas com clareza, continuidade, poucos passos e retorno verificável.

O diagnóstico parte de quatro sinais prioritários relatados:
- dificuldade para enviar atestados e acompanhar sua análise;
- dificuldade para acompanhar as aulas, conteúdos e materiais de forma contínua;
- carga operacional do professor para registrar aulas, conteúdos, frequência e materiais;
- dependência de múltiplas áreas/telas/setores para concluir uma tarefa simples.

Esses relatos são tratados como **evidência de experiência a validar**, não como defeitos universais já reproduzidos.

## 2. Base de evidências e limites

### 2.1 O que as fontes públicas confirmam

O próprio fornecedor descreve quatro módulos: NSA Secretaria, NSA Professor, NSA Online e NSA Mobile. A descrição do módulo Professor inclui chamada, menções, conteúdo programático e outras informações; o Online permite consulta de faltas, menções, notícias e material didático, além de algumas ações de professor. Isso confirma a existência de múltiplos módulos e responsabilidades funcionais, mas não permite concluir como os sistemas se integram internamente.

Manuais e páginas de Etecs descrevem, conforme a unidade:
- consulta de frequência, menções, horários, PTD e ficha individual;
- consulta de aulas dadas e conteúdos ministrados;
- download de materiais disponibilizados por professores;
- comunicação, solicitações e rematrícula quando habilitadas;
- uso de menus distintos para diário, aulas e faltas, horários e outras funções.

Há variação entre os guias publicados: alguns apresentam funções que outros não mencionam, e alguns processos dependem de habilitação ou orientação da secretaria. Isso exige validar unidade, perfil, versão e configuração.

Estudos acadêmicos hospedados no repositório do CPS abordaram a usabilidade do NSA e propostas de redesign. Um trabalho de 2018 descreve o escopo amplo do sistema, incluindo diários, atestados, declarações e históricos; um estudo de redesign publicado em 2024 relata pesquisa com usuários sobre visual e usabilidade. Esses estudos são referências históricas, não prova do comportamento atual.

### 2.2 O que ainda não foi possível confirmar

- Se o envio de atestado está disponível diretamente ao estudante em todas as unidades.
- Se o fluxo atual de atestado é digital, presencial, por e-mail ou misto em cada escola.
- Quais estados e prazos de análise são apresentados ao solicitante.
- Se o diário do professor exige repetir dados já informados em outras telas.
- Se conteúdo, frequência, material e PTD compartilham dados ou exigem lançamentos separados.
- Quantos passos são necessários para cada tarefa na versão atual.
- Se lentidão, falhas de upload ou inconsistências ocorrem de forma recorrente.
- Quais problemas são do sistema e quais decorrem de configuração, política ou processo local.

Não foi realizado login no sistema institucional nem utilizado dado real de estudante/professor.

## 3. Matriz preliminar de problemas

| ID | Área | Sinal / problema a investigar | Impacto potencial | Situação da evidência |
|---|---|---|---|---|
| NSA-AUD-01 | Atestados | Envio difícil, indisponível ou sem orientação clara | Falta de comprovação, deslocamentos, retrabalho e ansiedade | Relato da equipe; fluxo atual precisa ser reproduzido |
| NSA-AUD-02 | Atestados | Ausência de acompanhamento claro do recebimento, análise e decisão | Aluno não sabe se precisa corrigir, aguardar ou procurar a secretaria | Hipótese derivada do relato; validar |
| NSA-AUD-03 | Vida acadêmica | Conteúdos e aulas dadas não são fáceis de localizar e acompanhar em sequência | Estudante perde contexto, tarefas e materiais | Relato + documentação confirma que consulta existe; usabilidade precisa ser testada |
| NSA-AUD-04 | Professor | Registro de aula, conteúdo, frequência e materiais pode exigir ações fragmentadas | Aumento de carga administrativa e atraso nos registros | Relato; confirmar por observação de tarefa |
| NSA-AUD-05 | Navegação | Tarefa simples depende de múltiplas áreas, menus ou setores | Mais cliques, erros, abandono e dúvidas | Relato; medir em testes |
| NSA-AUD-06 | Consistência | Informação pode aparecer em áreas diferentes com atualização ou nomenclatura não óbvia | Dúvida sobre qual tela é a fonte correta | Hipótese; testar consistência e atualização |
| NSA-AUD-07 | Comunicação | Mensagens e solicitações podem não formar um histórico único com protocolo e responsável | Usuário repete a solicitação e não sabe quem está tratando | Hipótese; mapear por unidade |
| NSA-AUD-08 | Mobile | Tarefas que exigem anexos, edição ou consulta extensa podem ser difíceis no celular | Exclusão de usuários sem computador e abandono | Hipótese; teste em dispositivos reais |
| NSA-AUD-09 | Acessibilidade | Formulários, feedback e navegação podem não atender diferentes necessidades | Barreiras para pessoas com deficiência ou baixa familiaridade digital | Não auditado; exige avaliação WCAG |
| NSA-AUD-10 | Confiabilidade | Falhas de sessão, upload, salvamento ou indisponibilidade podem interromper tarefas | Perda de trabalho e repetição de operações | Não testado; exige telemetria e testes autorizados |

## 4. Análise dos fluxos críticos

### 4.1 Envio e acompanhamento de atestado

**Objetivo do usuário:** comprovar uma ausência com segurança, sem precisar descobrir sozinho qual setor procurar ou repetir o envio.

Fluxo ideal proposto:
1. Estudante/responsável abre **Atestados e justificativas**.
2. Escolhe o estudante e o período relacionado à ausência, quando aplicável.
3. Anexa o documento por câmera, galeria ou arquivo.
4. Recebe validação clara de formato, tamanho e legibilidade.
5. Confirma o envio e recebe protocolo imediatamente.
6. Acompanha estados: Rascunho, Enviado, Recebido, Em análise, Aguardando complemento, Aceito, Recusado ou Encerrado.
7. Se houver pendência, vê o motivo, o prazo e a ação necessária.
8. Após a decisão, consegue consultar o resultado e o impacto acadêmico, respeitando a regra institucional.

Regras essenciais:
- O envio do documento não deve significar aceitação automática nem abono automático de falta.
- A decisão deve seguir política institucional vigente e ser realizada por pessoa autorizada.
- O sistema deve registrar quem analisou, quando, decisão e justificativa.
- Documento sensível deve ter acesso restrito, finalidade definida, retenção controlada e armazenamento protegido.
- O usuário não deve precisar enviar o mesmo arquivo por vários canais sem orientação explícita.
- Falha de rede não pode produzir falsa confirmação; o sistema deve indicar se o arquivo foi efetivamente recebido.
- Deve existir alternativa assistida para quem não consegue usar o upload digital.

**Falhas que os testes devem procurar:** upload que termina sem protocolo; arquivo perdido após fechar a tela; ausência de estado; decisão sem justificativa; duplicidade; falta de notificação; impossibilidade de corrigir anexo; dependência de e-mail/atendimento sem rastreabilidade.

### 4.2 Acompanhamento de aulas pelo estudante

**Objetivo do usuário:** entender o que aconteceu em cada aula e o que precisa fazer em seguida.

A tela deve apresentar uma linha do tempo por turma/componente:
- data e horário;
- professor;
- conteúdo efetivamente registrado;
- atividade ou tarefa associada;
- materiais e anexos;
- prazo, se houver;
- situação da aula e da publicação;
- vínculo com frequência, sem confundir conteúdo publicado com presença confirmada.

O estudante deve conseguir responder rapidamente:
- O que foi dado na aula de hoje?
- O que perdi quando faltei?
- Há material para estudar?
- Existe atividade pendente e qual o prazo?
- O conteúdo foi atualizado recentemente?
- A informação ainda não foi publicada ou não houve aula?

**Problema de desenho a evitar:** distribuir conteúdo em uma área, arquivo em outra, frequência em outra e tarefa em um canal externo sem contexto ou ligação entre eles.

O NSA 2.0 deve oferecer uma visão unificada, mas preservar a origem e a responsabilidade de cada registro. Integrações externas só entram mediante autorização e viabilidade.

### 4.3 Registro de aula pelo professor

**Objetivo do usuário:** registrar uma aula uma vez, com os dados necessários, sem repetir o mesmo trabalho em várias telas.

Fluxo ideal proposto:
1. Professor abre a agenda do dia.
2. Seleciona a aula já contextualizada por turma, componente, horário e vínculo docente.
3. Confirma/realiza a frequência.
4. Registra o conteúdo ministrado em campo simples, com opção de reutilizar planejamento aprovado como referência.
5. Associa material, atividade ou orientação, se houver.
6. Salva como rascunho ou conclui o registro.
7. Visualiza o resumo do que será disponibilizado ao estudante.
8. Publica ou envia conforme regra institucional.
9. Corrige registro posteriormente com justificativa e histórico de alteração, quando permitido.

**Princípio central: registrar uma vez, reaproveitar com contexto.**

A mesma informação não deve ser digitada novamente para diário, conteúdo, material e acompanhamento se for semanticamente o mesmo registro. Isso não significa misturar atos oficiais distintos: frequência, conteúdo ministrado e avaliação continuam sendo registros diferentes, com validações e permissões próprias.

Recursos que reduzem carga:
- agenda diária com aulas pendentes;
- seleção contextual automática de turma/componente;
- rascunho e salvamento seguro;
- modelos pessoais de conteúdo, sem preencher automaticamente fatos não ocorridos;
- anexar vários materiais de uma vez;
- publicação com confirmação e pré-visualização;
- indicação de pendências sem exigir navegação por vários módulos;
- correção auditável, sem apagar silenciosamente o histórico;
- uso mobile para ações rápidas e desktop para planejamento mais extenso.

### 4.4 Tarefas que atravessam várias áreas

Criar uma **Central de Tarefas e Processos** que una a experiência sem fundir responsabilidades institucionais.

Cada tarefa deve mostrar:
- o que precisa ser feito;
- quem pode fazer;
- dados e documentos necessários;
- setor responsável;
- prazo e prioridade, quando aplicáveis;
- estado atual;
- próxima ação;
- histórico e protocolo;
- canal de ajuda.

Exemplo: “Solicitar declaração” deve começar e terminar em um fluxo único para o usuário. A secretaria pode continuar usando sua fila operacional, mas o solicitante não deve precisar conhecer a estrutura interna dos setores.

A interface deve esconder a complexidade organizacional, não a governança: cada etapa continua atribuída ao papel autorizado e registrada na auditoria.

## 5. Causas-raiz possíveis a investigar

As causas abaixo são hipóteses, não afirmações sobre a implementação interna do NSA:

1. **Arquitetura organizada por módulo interno, não por jornada do usuário.** A divisão Secretaria/Professor/Online/Mobile pode refletir responsabilidades e histórico do produto, mas a experiência final pode ficar fragmentada.
2. **Dados e ações sem contexto compartilhado.** O usuário pode precisar selecionar turma, aluno, componente ou período novamente em cada tela.
3. **Processos digitais incompletos.** Um formulário pode iniciar uma solicitação sem cobrir análise, comunicação, correção e encerramento.
4. **Ausência de estado operacional visível.** O usuário envia algo, mas não consegue saber se foi recebido, lido, aprovado ou devolvido.
5. **Planejamento e execução separados.** PTD, conteúdo planejado, aula efetivamente ministrada, material e frequência podem estar em experiências diferentes.
6. **Variação por unidade e configuração.** O que está habilitado e o caminho de atendimento podem mudar conforme política local.
7. **Interface acumulada ao longo do tempo.** Evoluções sucessivas podem aumentar inconsistências de nomenclatura, navegação e padrões.
8. **Uso móvel não equivalente ao desktop.** Uma função pode existir no sistema, mas ser difícil ou impossível de concluir em determinado dispositivo.

## 6. Princípios obrigatórios para o NSA 2.0

- **Uma tarefa, um fluxo:** o usuário não deve montar mentalmente o processo navegando por módulos.
- **Uma informação, uma origem confiável:** evitar cópias divergentes e redigitação.
- **Contexto preservado:** turma, componente, estudante, período e unidade permanecem associados quando a tarefa avança.
- **Estado sempre visível:** enviado, salvo, pendente, em análise, publicado, recusado ou concluído.
- **Próxima ação explícita:** explicar o que falta, quem deve agir e como prosseguir.
- **Salvar com segurança:** rascunho, recuperação após falha e prevenção de duplicidade.
- **Mobile de verdade:** anexar, consultar, acompanhar e realizar ações essenciais pelo celular.
- **Acessibilidade desde o início:** linguagem simples, teclado, leitor de tela, contraste e mensagens de erro acionáveis.
- **Separação de permissões:** simplificar a jornada não significa permitir que qualquer perfil altere registros oficiais.
- **Auditoria e transparência:** mudanças importantes têm autoria, data, motivo e histórico.
- **Não automatizar decisões acadêmicas sensíveis:** automação organiza o processo; pessoas autorizadas decidem conforme as regras.
- **Não depender de integração presumida:** cada integração com sistemas institucionais ou externos exige validação técnica e autorização.

## 7. Plano de auditoria prática

A próxima etapa precisa reproduzir as tarefas com usuários autorizados, ambiente de teste e dados fictícios.

### Roteiro de observação

| Perfil | Tarefa | O que medir |
|---|---|---|
| Estudante | Encontrar o conteúdo da última aula | Tempo, passos, erros e compreensão |
| Estudante | Localizar material de aula perdida | Tempo, contexto e taxa de sucesso |
| Estudante/responsável | Enviar atestado de teste | Passos, validação, retorno e protocolo |
| Estudante/responsável | Consultar andamento do atestado | Descoberta do status e clareza da próxima ação |
| Professor | Registrar uma aula completa | Tempo, telas, redigitação e salvamento |
| Professor | Registrar frequência e conteúdo | Repetição, dependências e erros de contexto |
| Professor | Anexar material à aula | Facilidade, limites e confirmação |
| Secretaria | Analisar atestado e devolver pendência | Fila, histórico, justificativa e comunicação |
| Coordenação | Identificar registros pendentes | Visibilidade, filtros e permissões |

### Indicadores

- taxa de conclusão sem ajuda;
- tempo mediano por tarefa;
- número de telas, cliques e trocas de contexto;
- quantidade de campos preenchidos novamente;
- erros e tentativas repetidas;
- envios duplicados;
- solicitações sem atualização;
- abandono de formulários;
- taxa de sucesso no celular;
- satisfação após a tarefa;
- divergência entre o que o usuário acredita ter feito e o estado real registrado.

Não estabelecer metas numéricas sem linha de base. Primeiro medir o NSA atual; depois definir metas realistas para o NSA 2.0.

## 8. Priorização preliminar

| Prioridade | Entrega | Justificativa |
|---|---|---|
| P0 | Mapear e validar fluxo de atestado | Documento e justificativa de ausência podem afetar frequência e vida acadêmica |
| P0 | Jornada unificada de aula: agenda, chamada, conteúdo e publicação | Impacta professor e estudante diariamente |
| P0 | Estados, protocolos e histórico de solicitações | Evita incerteza, retrabalho e perda de continuidade |
| P1 | Central de tarefas por perfil | Reduz dependência de múltiplas áreas |
| P1 | Linha do tempo acadêmica por componente | Conecta aulas, conteúdos, materiais e atividades |
| P1 | Melhorias mobile e acessibilidade | Garante conclusão das tarefas em diferentes dispositivos |
| P2 | Notificações contextuais e preferências | Ajuda a acompanhar pendências sem excesso de mensagens |
| P2 | Relatórios de gargalos operacionais | Permite à unidade identificar atrasos e retrabalho |

## 9. Critérios de aceite para os novos fluxos

### Atestado
- O usuário sabe quais documentos e informações são necessários antes de começar.
- O sistema confirma recebimento real do arquivo e emite protocolo.
- O usuário acompanha status, responsável/setor e próxima ação permitida.
- Pendências e recusas apresentam justificativa compreensível.
- A decisão não é automática e respeita a política institucional.
- O histórico fica disponível a quem tem autorização.

### Aula e conteúdo
- O professor encontra a aula correta sem reconstruir o contexto.
- Frequência, conteúdo e materiais são registrados sem redigitação indevida.
- Rascunhos não são confundidos com registros publicados.
- O estudante encontra conteúdo, material e atividade em uma linha do tempo.
- Correções preservam histórico e autoria.
- A interface funciona em celular e desktop.

### Tarefa institucional
- O usuário inicia e acompanha o processo em um único lugar.
- O encaminhamento interno não exige que o usuário conheça a estrutura da escola.
- Cada etapa tem responsável, estado e histórico.
- O processo informa claramente quando depende de ação externa ou presencial.

## 10. Recomendações para a arquitetura

A solução deve manter os domínios acadêmicos separados internamente, mas conectados por jornadas e serviços compartilhados:
- identidade, vínculos e permissões;
- agenda e contexto acadêmico;
- registro de aula;
- frequência;
- conteúdo e materiais;
- documentos e anexos;
- solicitações e workflow;
- notificações;
- auditoria e histórico.

Um serviço de workflow deve controlar estados, transições, prazos e responsáveis. A interface consome uma visão unificada, mas cada domínio mantém sua regra e autoridade. A arquitetura inicial pode continuar como monólito modular; não é necessário adotar microserviços para resolver fragmentação de UX.

## 11. Referências públicas consultadas

- NSA Online — descrição dos módulos e funcionalidades: https://nsaonline.com.br/
- Manual do aluno da Etec Adolpho Berezin (2025): https://bkpsitecpsnew.blob.core.windows.net/uploadsitecps/sites/77/2025/03/Manual_aluno_final_2025.pdf
- Manual de utilização do NSA — Etec Carapicuíba: https://bkpsitecpsnew.blob.core.windows.net/uploadsitecps/sites/190/2025/01/INSTRUCOES-NSA-v2025-e144.pdf
- Etec Bento Quirino — funcionalidades anunciadas para alunos: https://etecbentoquirino.com.br/new/nsa/
- Etec de Cotia — descrição de funcionalidades: https://etecdecotia.cps.sp.gov.br/nsa/
- Etec de Guarulhos — acesso e funções do NSA: https://etecguarulhos.cps.sp.gov.br/nsa/
- RIC CPS — Redesign do novo sistema acadêmico (NSA): https://ric.cps.sp.gov.br/handle/123456789/21694
- RIC CPS — A usabilidade de software do novo sistema acadêmico, avaliada pela comunidade escolar: https://ric.cps.sp.gov.br/handle/123456789/26427

## 12. Conclusão

A oportunidade mais importante do NSA 2.0 não é adicionar dezenas de módulos. É fazer o núcleo acadêmico funcionar como uma experiência contínua.

O professor deve conseguir registrar uma aula com o mínimo de repetição. O estudante deve entender o que aconteceu, o que precisa estudar e onde encontrar o material. O envio de documentos deve gerar acompanhamento real. E a secretaria deve receber processos organizados sem obrigar o usuário a navegar pela estrutura interna da instituição.

A meta é reduzir o esforço total para concluir tarefas, sem retirar controles, responsabilidades, segurança ou validade dos registros oficiais.

**Próxima etapa recomendada:** produzir mapas de jornada AS-IS e TO-BE para atestado, registro de aula e acompanhamento do conteúdo, com passos, telas, atores, dados, estados, exceções e critérios de aceite.
