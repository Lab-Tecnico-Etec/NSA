# Estudo de arquitetura e design — NSA 2.0

> **Natureza:** estudo de produto e proposta técnica. Não é arquitetura institucional aprovada, especificação final nem autorização de integração com o NSA em produção. O objetivo é orientar a próxima etapa de descoberta, UX e decisão técnica.

## 1. Síntese executiva

O NSA 2.0 deve ser concebido como uma **plataforma acadêmica modular com uma camada de aprendizagem e participação institucional**, não como um dashboard que acumula funcionalidades.

A arquitetura recomendada para começar é um **monólito modular**, com domínios explícitos, API versionada e banco relacional, preparado para extração futura de serviços apenas quando houver motivo comprovado. A experiência deve ser organizada por perfil e contexto, com um núcleo acadêmico confiável e módulos ampliados conectados por contratos claros.

A proposta combina cinco decisões:

1. Preservar e mapear os processos essenciais do NSA atual antes de substituir qualquer fluxo.
2. Separar o núcleo acadêmico oficial das experiências ampliadas de aprendizagem, projetos, portfólio, memorial e oportunidades.
3. Aplicar autorização por papel **e** contexto (unidade, vínculo, turma, propriedade e finalidade), sempre no servidor.
4. Organizar a interface em áreas de trabalho específicas por perfil, não em um menu universal.
5. Construir e validar uma fatia vertical completa antes de ampliar o escopo.

## 2. Base de evidências e limites

### 2.1 O que as referências públicas indicam

O manual NSA hospedado em domínio do CPS descreve o NSA como sistema acadêmico das Etecs e cita acesso de estudantes e responsáveis a menções, frequência, PTD, ficha individual e horário. Manuais de unidades também descrevem módulos e tarefas docentes/administrativas, como chamada, lançamento de menções, registro de aulas, materiais, ocorrências e rotinas de secretaria.

As referências variam por unidade e data. Portanto, a matriz final de funcionalidades deverá ser validada com documentação institucional vigente e usuários reais. Não se deve inferir que todos os módulos, regras ou permissões estejam habilitados em todas as escolas.

### 2.2 O que o protótipo NSA-teste realmente demonstra

O protótipo preservado contém uma SPA React/Vite, páginas de consulta acadêmica, um painel demonstrativo de professor, navegação lateral e fixtures locais. Ele ajuda a estudar hierarquia, componentes e fluxos de consulta, mas não comprova autenticação, persistência, regras acadêmicas, integração ou autorização.

A análise técnica detalhada está em [ANALISE-NSA-TESTE.md](ANALISE-NSA-TESTE.md).

### 2.3 O que ainda não sabemos

- Fonte oficial de verdade para cada dado acadêmico.
- APIs, exportações e integrações permitidas.
- Regras completas e exceções por curso, modalidade e unidade.
- Volumes, picos, requisitos de disponibilidade e operação.
- Identidade visual oficial e restrições de marca aplicáveis.
- Processos administrativos que podem ser digitalizados ou integrados.
- Autoridade institucional para aprovar, operar e manter a solução.

Nenhuma decisão técnica abaixo pressupõe acesso autorizado ao banco ou às APIs do NSA atual.

## 3. Arquitetura de produto: três camadas

A experiência deve separar claramente três grandes responsabilidades, conectadas por identidade, contexto e navegação:

### Camada A — Núcleo acadêmico

É a parte crítica e prioritária. Deve preservar a continuidade dos registros e processos escolares.

Domínios:
- Identidade, perfis, vínculos e contexto escolar.
- Unidades, cursos, turmas e matrículas.
- Calendário, componentes curriculares e horários.
- Diário, aulas, conteúdos e PTD.
- Frequência e justificativas/ocorrências relacionadas.
- Avaliações, menções, boletim e histórico.
- Documentos, rematrícula e processos acadêmicos habilitados.
- Atendimento e solicitações da secretaria.

Princípio: qualquer alteração em registros oficiais deve ser autorizada, rastreável, validável e reversível conforme a regra institucional. A interface não define a regra acadêmica.

### Camada B — Aprendizagem e desenvolvimento

É a camada que amplia o NSA para apoiar a trajetória do estudante e o trabalho pedagógico.

Domínios:
- Jornada Discover → Explore → Practice → Create → Share → Connect.
- Atividades, projetos, TCCs, equipes, orientação e feiras.
- Portfólio e evidências de autoria.
- Biblioteca e repositório de conhecimento.
- Competências e passaporte acadêmico.
- Desafios, mentoria, egressos e oportunidades.
- Memorial e reconhecimento institucional.

Princípio: essa camada não deve competir com o núcleo acadêmico nem converter toda aprendizagem em pontos, medalhas ou ranking. Deve permitir trajetórias diversas, autoria, colaboração e privacidade.

### Camada C — Operação e inteligência institucional

Apoia a unidade e a gestão, com acesso contextual e indicadores úteis.

Domínios:
- Filas de atendimento, prazos, responsáveis e gargalos.
- Calendários, eventos e feiras.
- Laboratórios, equipamentos, manutenção e infraestrutura, se validados.
- Relatórios e painéis agregados.
- Comunicação e notificações.
- Administração, auditoria e configurações.

Princípio: indicadores devem servir à melhoria dos serviços, não à vigilância individual ou à classificação opaca de estudantes e professores.

## 4. Arquitetura técnica recomendada

### 4.1 Forma inicial: monólito modular

Não recomendo começar com microserviços. O escopo é amplo, a equipe é pequena e ainda há incertezas sobre integração, volume e operação. Microserviços antecipados aumentariam o custo de deploy, observabilidade, segurança, consistência e suporte.

Começar com:
- Uma aplicação web/PWA.
- Uma API backend organizada por domínios.
- Um banco PostgreSQL.
- Um processo de tarefas assíncronas separado logicamente, quando necessário.
- Contratos OpenAPI.
- Módulos com limites e dependências explícitos.

O monólito modular não significa código misturado. Cada domínio deve possuir suas regras, serviços, schemas, persistência e testes; outros domínios acessam suas capacidades por interfaces internas, não por manipulação direta de tabelas alheias.

### 4.2 Diagrama de contexto

```mermaid
flowchart TB
  subgraph Pessoas
    aluno[Estudante]
    resp[Responsável autorizado]
    prof[Professor]
    sec[Secretaria]
    coord[Coordenação e direção]
    admin[Administração técnica]
    externo[Mentor ou parceiro convidado]
  end

  web[Aplicação web responsiva / PWA]
  api[API versionada]
  identity[Identidade e autorização]
  academic[Núcleo acadêmico]
  learning[Aprendizagem e projetos]
  operations[Operação institucional]
  data[(PostgreSQL)]
  jobs[Processos assíncronos]
  notify[Notificações]
  integrations[Integrações autorizadas]

  Pessoas --> web
  web --> api
  api --> identity
  api --> academic
  api --> learning
  api --> operations
  academic --> data
  learning --> data
  operations --> data
  academic --> jobs
  learning --> jobs
  operations --> jobs
  jobs --> notify
  api <--> integrations
```

### 4.3 Organização do backend

Estrutura lógica sugerida para FastAPI/Python, caso a stack seja confirmada:

```text
backend/
  app/
    main.py
    platform/
      config/
      database/
      security/
      observability/
      events/
      permissions/
    modules/
      identity/
      organization/
      enrollment/
      timetable/
      attendance/
      academic_records/
      teaching/
      content/
      documents/
      service_desk/
      projects/
      portfolio/
      knowledge/
      credentials/
      opportunities/
      facilities/
      notifications/
      reporting/
      audit/
    api/
      v1/
    workers/
  migrations/
  tests/
```

Cada módulo deve separar, conforme a complexidade:
- domain: entidades, invariantes e regras.
- application: casos de uso e orquestração.
- infrastructure: repositórios, integrações e persistência.
- presentation/API: rotas e schemas de entrada/saída.

Não criar camadas vazias por formalismo. A estrutura deve crescer com os casos de uso reais.

### 4.4 Organização do frontend

Estrutura sugerida para React + JavaScript, preservando a preferência atual por JS:

```text
frontend/
  src/
    app/
      router/
      providers/
      shell/
    design-system/
      tokens/
      components/
      patterns/
    modules/
      identity/
      student-home/
      teacher-workspace/
      academic-records/
      attendance/
      timetable/
      teaching/
      service-desk/
      documents/
      projects/
      portfolio/
      knowledge/
      opportunities/
      unit-management/
    shared/
      api/
      hooks/
      utils/
      assets/
```

As telas devem consumir casos de uso por APIs e não importar fixtures diretamente. Dados mockados ficam em adaptadores de desenvolvimento e nunca são confundidos com dados oficiais.

### 4.5 Banco e consistência

PostgreSQL é uma hipótese adequada para dados relacionais e transacionais, mas o modelo só deve ser fechado após mapear a fonte oficial e as regras.

Princípios:
- Identificadores estáveis e chaves estrangeiras explícitas.
- Histórico de alterações em registros sensíveis.
- Datas, períodos letivos e fuso horário modelados corretamente.
- Restrições e transações para operações acadêmicas críticas.
- Migrações versionadas, compatíveis e testadas.
- Dados de portfólio/projetos separados logicamente dos registros oficiais.
- Armazenamento de arquivos fora das tabelas transacionais, com metadados, autorização e política de retenção.
- Não duplicar cadastros mestres sem estratégia de sincronização e reconciliação.

### 4.6 Unidade, contexto e autorização

O NSA atende uma rede de unidades e pessoas com múltiplos vínculos possíveis. O contexto de unidade/curso/turma precisa ser explícito.

Modelo de autorização:
- RBAC: papel (estudante, professor, secretaria, coordenação etc.).
- ABAC: atributos/contexto (unidade, vínculo ativo, turma, componente, propriedade, período e finalidade).
- Privilégio mínimo e negação por padrão.
- Verificação em cada endpoint e caso de uso no backend.
- Restrições de acesso também aplicadas nas consultas de dados.
- Responsável só acessa estudantes com vínculo autorizado e vigente.
- Mentor/parceiro só acessa espaços e dados explicitamente compartilhados.
- Ações sensíveis exigem justificativa ou confirmação conforme política.

A UI oculta opções não permitidas para reduzir confusão, mas isso é apenas apresentação; a autorização real sempre ocorre no servidor.

### 4.7 Eventos e integrações

Usar eventos internos para desacoplar efeitos secundários:
- Menção publicada → notificar estudante/responsável conforme preferência.
- Solicitação atualizada → atualizar protocolo e notificar solicitante.
- Projeto submetido → avisar orientador/avaliadores autorizados.
- Prazo próximo → gerar lembrete conforme configuração.

Para confiabilidade, considerar padrão transactional outbox antes de depender de filas externas. Consumidores devem ser idempotentes e possuir retries controlados. Falha de e-mail/notificação não pode desfazer uma gravação acadêmica válida.

Integrações externas devem ser adaptadores com contratos, credenciais segregadas, timeout, circuit breaker quando necessário, rastreabilidade e tratamento de indisponibilidade. Não presumir integração com NSA, CPS, Teams, Google Wallet ou Apple Wallet sem autorização e viabilidade comprovadas.

## 5. Segurança, privacidade e governança

A plataforma lidará com dados acadêmicos e pessoais, inclusive de menores. Segurança não pode ser uma etapa final.

Controles necessários:
- Inventário de dados, finalidade, base legal, retenção e responsáveis.
- Autenticação robusta, recuperação segura, revogação de sessões e MFA/passkeys quando suportado.
- Autorização contextual em todas as operações.
- Proteção contra enumeração de RM/contas e abuso de recuperação de senha.
- TLS, gestão de segredos e criptografia adequada.
- Auditoria de leitura/alteração de dados sensíveis conforme necessidade e política.
- Logs sem senhas, tokens ou conteúdo pessoal desnecessário.
- Upload seguro com validação de conteúdo no servidor, limites, quarentena/antimalware e autorização.
- Backups criptografados, testes de restauração e plano de incidentes.
- Ambientes isolados e dados sintéticos para desenvolvimento.
- Revisão de permissões e trilha de acesso de agentes administrativos.

A IA deve respeitar a autorização da pessoa que consulta, apresentar fontes e limites, e nunca decidir menções, aprovação, sanções, rematrícula ou mérito.

## 6. Disponibilidade, desempenho e evolução

A exigência de não derrubar o sistema inteiro em cada atualização deve orientar a arquitetura desde o início.

Recomendações:
- Implantação automatizada com ambientes separados.
- Feature flags por módulo e, se autorizado, por unidade/grupo piloto.
- Migrações expand/contract: adicionar estrutura compatível, migrar e validar, trocar leituras/escritas e só depois remover legado.
- Rollback de aplicação e plano separado para reversão de dados.
- Health checks e observabilidade por domínio.
- Timeouts e limites entre módulos/integrações.
- Cache somente onde a consistência e a privacidade permitirem.
- Paginação e consultas indexadas.
- Filas para tarefas demoradas, sem bloquear requisições de usuário.
- Objetivos de disponibilidade, RTO e RPO definidos com a instituição, não inventados pelo projeto.

Começar com deploy simples e modular. Separar serviços quando uma necessidade mensurável de escala, isolamento, equipe ou governança justificar.

## 7. Arquitetura de informação e experiência

### 7.1 Navegação por espaço de trabalho

Não usar um menu idêntico para todos. A navegação deve combinar:
- Contexto ativo (unidade, curso, turma ou vínculo quando aplicável).
- Área principal de trabalho.
- Tarefas e pendências relevantes.
- Busca global respeitando permissões.
- Central de notificações e ajuda.

Áreas candidatas:
1. Início.
2. Vida acadêmica.
3. Aulas e planejamento.
4. Atendimento.
5. Projetos e atividades.
6. Biblioteca.
7. Portfólio e passaporte.
8. Oportunidades e eventos.
9. Gestão da unidade.
10. Administração.

A ordem e a nomenclatura variam por perfil e precisam ser testadas.

### 7.2 Experiência por perfil

**Estudante**
- Início: situação acadêmica, próximas aulas, prazos e ações importantes.
- Vida acadêmica: notas/menções publicadas, frequência, horário, diário, materiais e documentos.
- Jornada: atividades, projetos, evidências e metas escolhidas.
- Portfólio: autoria, competências e controles de privacidade.
- Atendimento: solicitações, protocolos, prazos e respostas.

**Responsável autorizado**
- Resumo do estudante vinculado.
- Frequência, resultados e comunicados permitidos.
- Calendário, prazos e rematrícula quando habilitada.
- Solicitações e atendimento.
- Alternância entre estudantes somente quando o vínculo permitir.

**Professor**
- Agenda do dia e turmas vinculadas.
- Chamada com confirmação clara, salvamento e tratamento de conexão instável.
- Diário, conteúdos e materiais.
- PTD/planejamento e avaliações.
- Lançamento de menções com validação, revisão e histórico.
- Projetos e orientação.
- Pendências ordenadas por prazo e contexto.

**Secretaria**
- Caixa de entrada de solicitações e processos.
- Filtros por tipo, status, prazo, unidade e responsável.
- Detalhe do protocolo com histórico, anexos e próximos passos.
- Emissão de documentos autorizados.
- Ações em lote somente quando seguras e auditáveis.
- Indicadores de fila e prazo sem expor além do necessário.

**Coordenação e direção**
- Visão agregada da unidade e processos pedagógicos/operacionais.
- Alertas explicáveis e ações de acompanhamento.
- Drill-down nominal apenas com permissão e finalidade.
- Gestão de calendário, projetos, eventos e recursos autorizados.

**Administração técnica**
- Identidade, papéis, vínculos e políticas.
- Configurações e feature flags.
- Saúde dos serviços, auditoria e integrações.
- Não misturar administração técnica com gestão pedagógica.

### 7.3 Padrões de tela

Toda tela importante deve conter:
- Título que descreva a tarefa e o contexto.
- Estado atual e última atualização quando relevante.
- Ação primária evidente.
- Informações secundárias em hierarquia inferior.
- Feedback após salvar/enviar.
- Estados vazios com explicação e próximo passo.
- Erro com recuperação possível e código de suporte quando necessário.
- Carregamento com skeleton ou indicador não bloqueante.
- Confirmação para operações sensíveis.
- Ajuda contextual sem interromper o fluxo.

Evitar dashboards com muitos cartões sem ação. Usar tabelas para trabalho denso, listas para acompanhamento e cartões apenas quando resumem entidades ou decisões distintas.

## 8. Direção visual recomendada

### 8.1 Identidade

Adotar a direção já discutida:
- Grafite como cor estrutural.
- Branco lunar e superfícies claras para leitura e trabalho prolongado.
- Acentos institucionais controlados para ação, seleção e estados.
- Geometria e composição inspiradas em princípios Bauhaus: função, proporção, hierarquia e ritmo.

Não transformar Bauhaus em decoração nem usar grafite em todas as superfícies. O conteúdo acadêmico precisa de alto contraste e leitura confortável.

### 8.2 Design tokens

Definir tokens semânticos, não cores espalhadas por CSS:

- `color.canvas`, `color.surface`, `color.surface.raised`.
- `color.text.primary`, `color.text.secondary`, `color.border`.
- `color.action.primary`, `color.action.focus`.
- `color.status.success`, `warning`, `danger`, `info`.
- Escala tipográfica, espaçamentos, raios, sombras e camadas.
- Estados hover, focus-visible, pressed, disabled, loading e selected.

A cor nunca deve ser o único sinal de estado; combinar texto, ícone e semântica.

### 8.3 Tipografia e composição

- Tipografia sem serifa, altamente legível e com suporte a português.
- Hierarquia consistente entre título, seção, rótulo, dado e ajuda.
- Números tabulares para notas, frequências, datas e indicadores.
- Linhas e tabelas com espaçamento suficiente.
- Limitar largura de leitura em textos longos.
- Densidade configurada conforme tarefa: baixa para estudante, maior para secretaria e gestão.

### 8.4 Movimento e identidade animada

A ideia de fitas animadas pode aparecer na inicialização, transições institucionais ou falhas recuperáveis, mas:
- nunca atrasar o acesso à tarefa;
- respeitar `prefers-reduced-motion`;
- possuir alternativa estática;
- não competir com alertas ou conteúdo;
- evitar animações pesadas em dispositivos modestos.

### 8.5 Responsividade

**Desktop:** tabelas, filas, comparação de dados, múltiplos painéis e ferramentas de gestão.

**Mobile:** consulta rápida, chamada, notificações, envio de solicitação, leitura de materiais e acompanhamento de projeto.

Não comprimir a tela desktop. Simplificar hierarquia, transformar tabelas em listas/cartões informativos quando apropriado e manter ações prioritárias acessíveis.

### 8.6 Acessibilidade

Meta de projeto: WCAG 2.2 AA, com testes reais:
- teclado e foco visível;
- leitores de tela e landmarks;
- contraste e zoom;
- reflow;
- alvos de toque adequados;
- mensagens de validação associadas aos campos;
- legendas/transcrições para mídia;
- movimento reduzido;
- linguagem clara.

## 9. Jornada visual proposta

A experiência do estudante deve unir o que é urgente com o que constrói trajetória:

```mermaid
flowchart LR
  home[Início] --> academic[Vida acadêmica]
  home --> journey[Jornada de aprendizagem]
  academic --> grades[Notas e frequência]
  academic --> classes[Horário e diário]
  academic --> service[Atendimento]
  journey --> discover[Descobrir]
  discover --> explore[Explorar]
  explore --> practice[Praticar]
  practice --> create[Criar]
  create --> share[Compartilhar]
  share --> connect[Conectar]
  create --> portfolio[Portfólio]
  share --> memorial[Memorial, com critérios e consentimento]
```

A jornada é não linear. O usuário pode começar por qualquer etapa; não há punição por não seguir uma sequência.

## 10. MVP e ordem de implementação

### Fundação — antes do MVP
- Descoberta e matriz de equivalência com NSA atual.
- Perfis, vínculos, regras e fonte oficial dos dados.
- Design system e navegação testados.
- Modelo de segurança, auditoria e dados.
- Contratos de API e ambientes.

### MVP 1 — continuidade acadêmica e atendimento
1. Identidade/contexto e permissões.
2. Painel por perfil.
3. Consulta acadêmica: horário, componentes, frequência e resultados publicados.
4. Professor: agenda, chamada, diário e planejamento, conforme regra validada.
5. Solicitações, documentos e protocolos.
6. Notificações e histórico.
7. Auditoria, observabilidade e testes de ponta a ponta.

### MVP 2 — aprendizagem e produção
- Projetos, TCC, equipes, orientadores, entregas e feiras.
- Portfólio com autoria e privacidade.
- Biblioteca e busca.
- Jornada de aprendizagem.

### MVP 3 — comunidade e inteligência
- Passaporte acadêmico.
- Memorial e reconhecimento plural.
- Mentoria, egressos, desafios e oportunidades.
- Painéis institucionais e gestão de infraestrutura, conforme validação.
- IA assistiva com fontes e controles.

A ordem pode mudar com evidências, mas o núcleo acadêmico e o atendimento vêm primeiro.

## 11. Decisões técnicas que precisam de ADR

Antes de codificar em escala, registrar decisões formais para:
1. Stack final de frontend/backend.
2. Hospedagem, residência e governança de dados.
3. Identidade, autenticação, SSO e MFA.
4. Sistema de registro oficial e estratégia de coexistência.
5. Modelo de unidade/contexto e autorização.
6. Armazenamento de documentos e anexos.
7. Notificações e processamento assíncrono.
8. Auditoria, retenção e observabilidade.
9. PWA versus aplicativo nativo/desktop.
10. Estratégia de migração e rollback.

## 12. Critérios de validação do estudo

A arquitetura/design só deve avançar para implementação ampla quando:
- cada fluxo essencial tiver usuário, objetivo, pré-condições, permissões e exceções;
- a matriz de equivalência do NSA atual estiver revisada;
- os principais fluxos tiverem protótipo navegável de alta fidelidade;
- tarefas forem testadas com estudantes, professores e secretaria;
- os controles de acesso tiverem testes negativos;
- houver estratégia de disponibilidade, backup e recuperação;
- as dependências institucionais estiverem documentadas.

## 13. Referências

- [Manual NSA — CPS (PDF)](https://bkpsitecpsnew.blob.core.windows.net/uploadsitecps/sites/76/2025/02/NSA-Manual.pdf)
- [NSA Online — informações do sistema](https://nsaonline.com.br/)
- [Etec de Guarulhos — Sistema Acadêmico NSA](https://etecguarulhos.cps.sp.gov.br/nsa/)
- [Etec Itapevi — NSA aluno, responsável e professor](https://etecitapevi.cps.sp.gov.br/nsa/)
- [Etec Jandira — NSA Professor](https://etecjandira.cps.sp.gov.br/nsa-professor/)
- [RIC CPS — Redesign do novo sistema acadêmico (NSA), 2024](https://ric.cps.sp.gov.br/handle/123456789/21694)
- [Análise técnica do protótipo NSA-teste](ANALISE-NSA-TESTE.md)
- [Visão do projeto](VISAO-DO-PROJETO.md)
- [Requisitos funcionais](REQUISITOS-FUNCIONAIS.md)
- [Requisitos não funcionais](REQUISITOS-NAO-FUNCIONAIS.md)
- [Experiência e design](EXPERIENCIA-E-DESIGN.md)
