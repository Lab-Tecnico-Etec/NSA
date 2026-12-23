# Relatório completo — Estado do NSA 2.0
## Data de referência: 18/12/2026

## 1. Resumo executivo

O NSA 2.0 está na fase de **estudo, descoberta e consolidação de visão e requisitos**. A proposta é evoluir o NSA utilizado nas Etecs para uma plataforma de apoio à vida acadêmica, ao ensino, à operação das unidades, à comunidade escolar e ao desenvolvimento profissional dos estudantes.

O escopo foi ampliado para incluir identidade digital, autenticação por passkeys com verificação local, estudo de NFC para identificação em catracas, carteiras digitais, portfólio, currículo, competências, networking, egressos, mentoria e oportunidades.

Este relatório registra a visão discutida até a data indicada. Não representa produto implementado, aprovação institucional, validação de campo concluída ou decisão técnica definitiva.

## 2. Direção e fronteiras do produto

### 2.1 O que o NSA 2.0 é

- Evolução do NSA atual, não um sistema acadêmico genérico.
- Plataforma de apoio a estudantes, responsáveis autorizados, professores, secretaria, coordenação, direção e equipes técnicas.
- Ambiente para organizar informações, reduzir retrabalho, facilitar processos, conectar aprendizagem e valorizar trajetórias.
- Plataforma que pode continuar útil após a conclusão do curso, por meio de portfólio, currículo, egressos e oportunidades.

### 2.2 O que não é

- Não é substituto da SED nem de sistemas oficiais.
- Não é substituto das responsabilidades de professores, secretaria, coordenação ou direção.
- Não é uma cópia do Teams, Google Classroom, LinkedIn ou de qualquer outra plataforma.
- Não é o site institucional da Etec de Itaquera. O site institucional da Etec de Itaquera é um projeto separado.
- Não é uma implementação pronta nem uma autorização para acessar dados ou sistemas institucionais.

### 2.3 Referências de estudo

O NSA atual é o principal objeto de análise e evolução. A SED é apenas um exemplo de estudo comparativo de sistema acadêmico, não foco de aprofundamento, integração ou substituição. Teams, Google Classroom, LinkedIn, GitHub, Behance, padrões de autenticação, carteiras digitais e sistemas de catracas podem ser consultados pontualmente para observar soluções e limitações, sem copiar seus produtos.

## 3. Objetivos estratégicos

1. Melhorar os fluxos essenciais do NSA atual.
2. Reduzir repetição, retrabalho e fragmentação.
3. Facilitar a vida acadêmica de estudantes e responsáveis autorizados.
4. Simplificar o trabalho docente e o planejamento pedagógico.
5. Melhorar atendimento, encaminhamento e gestão de serviços.
6. Conectar conteúdos, atividades, projetos, TCCs, feiras e biblioteca.
7. Valorizar autoria, colaboração, competências e evolução.
8. Permitir a construção de portfólio e currículo.
9. Conectar estudantes, egressos, mentores e oportunidades.
10. Estudar identificação digital e física com segurança.
11. Garantir privacidade, acessibilidade, disponibilidade e rastreabilidade.

## 4. Públicos e perfis

- Estudante.
- Responsável legal ou autorizado.
- Professor.
- Secretaria.
- Coordenação pedagógica ou de curso.
- Direção e gestão.
- Equipe técnica e administradores.
- Egressos.
- Mentores, empresas e convidados em espaços específicos e controlados.

Os perfis externos não terão acesso geral ao ambiente acadêmico. A participação deve ser voluntária, delimitada por finalidade e protegida por moderação e permissões.

## 5. Escopo funcional consolidado

### 5.1 Núcleo acadêmico

- Identidade, contas, vínculos e permissões.
- Matrículas e rematrículas, quando aplicável.
- Cursos, turmas, componentes curriculares e horários.
- Calendário acadêmico.
- Frequência, notas, menções e avaliações.
- Boletim, ficha individual e histórico, conforme regras e fontes autorizadas.
- Documentos, atestados, declarações e processos.
- Consulta de situação acadêmica.

### 5.2 Ambiente do estudante

- Painel acadêmico.
- Aulas, conteúdos e materiais.
- Atividades, entregas e acompanhamento.
- Calendário e notificações.
- Documentos e solicitações.
- Projetos individuais e em grupo.
- Portfólio e passaporte de competências.
- Descoberta de cursos, eventos e oportunidades.

### 5.3 Ambiente docente

Quatro áreas conceituais:
1. **Meu dia:** agenda, turmas, aulas e pendências.
2. **Ensino:** diário, frequência, conteúdos, materiais e atividades.
3. **Planejamento:** PTD, avaliações, recuperação e acompanhamento.
4. **Gestão pedagógica:** comunicação, ocorrências, relatórios e encaminhamentos.

Princípio para PTD: estudar um planejamento semestral estruturado, com unidades e temas vinculados às aulas efetivamente ministradas, reutilização/adaptação de conteúdo, autoria, versões e histórico. Os campos e formatos oficiais ainda precisam ser validados. O sistema deve apoiar o docente, não transferir para ele tarefas administrativas de outras áreas.

### 5.4 Responsáveis

- Acompanhamento acadêmico permitido.
- Frequência, resultados e comunicados.
- Calendário e processos autorizados.
- Solicitações e notificações.
- Vínculo e permissões verificáveis.

### 5.5 Secretaria e processos

- Central de solicitações.
- Atestados e documentos.
- Protocolos, status, prazos e responsáveis.
- Histórico e encaminhamentos.
- Emissão e consulta de documentos conforme atribuições.
- Redução de repetição de dados e perda de contexto.

### 5.6 Coordenação, direção e gestão

- Indicadores contextualizados.
- Acompanhamento de processos e pendências.
- Gestão de calendário e eventos.
- Acompanhamento pedagógico autorizado.
- Relatórios e auditoria.
- Configuração de fluxos da unidade.

### 5.7 Comunicação e colaboração

- Comunicados, mensagens, grupos e menções.
- Materiais, arquivos, comentários e tarefas.
- Calendário e reuniões quando justificadas.
- Moderação, notificações e histórico.
- Portabilidade e integrações desacopladas.
- Não criar dependência obrigatória de uma plataforma externa.

### 5.8 Central de Serviços e infraestrutura

- Solicitações de manutenção, suporte e infraestrutura.
- Identificação de ativos por código/QR quando possível.
- Encaminhamento por categoria e unidade.
- Protocolo, responsável, prazo e status.
- Diagnóstico, solução e confirmação.
- Equipamentos, laboratórios, empréstimos, reservas e inventário conforme processo validado.

### 5.9 Projetos, TCCs e eventos

- Cadastro de projeto, equipe e orientador.
- Objetivos, etapas, cronograma e entregas.
- Evidências, versões e feedback.
- Feiras, mostras, desafios e apresentações.
- Avaliação transparente quando aplicável.
- Publicação controlada e reconhecimento verificável.

### 5.10 Portfólio

- Projetos, trabalhos, TCCs e pesquisas.
- Autoria e participação de colaboradores.
- Tecnologias e competências demonstradas.
- Certificados, eventos e conquistas.
- Evidências e versões.
- Links externos como GitHub, Behance e sites pessoais.
- Controle de visibilidade privada, compartilhada ou pública quando permitido.
- Revisão e curadoria pelo estudante.

### 5.11 Currículo

- Geração de currículo a partir de dados escolhidos pelo estudante.
- Formação, cursos, experiências, projetos, competências, idiomas e certificados.
- Edição manual e múltiplas versões por objetivo.
- Exportação em PDF.
- Revisão antes de compartilhar.
- Diferenciação entre informação autodeclarada e evidência validada.
- Proibição de inventar experiência, competência ou certificação.

### 5.12 Passaporte de competências

Registro de experiências e competências demonstradas por evidências, tais como projetos, monitoria, pesquisa, eventos, desafios, certificados e apresentações. Cada registro deve ter origem, autoria, critérios, validação quando aplicável e mecanismo de correção. Não deve ser confundido com certificado oficial sem autorização.

### 5.13 Comunidade, networking e egressos

- Perfis acadêmicos/profissionais controlados pelo titular.
- Comunidades por curso, área, unidade e interesse.
- Conexão entre estudantes de Etecs e Fatecs.
- Rede voluntária de egressos.
- Mentoria moderada.
- Colaboração em projetos.
- Divulgação de talentos, eventos e oportunidades.
- Salvaguardas para menores, controles de contato, denúncia e bloqueio.

### 5.14 Biblioteca e conhecimento

- Materiais didáticos, tutoriais, artigos, TCCs e pesquisas.
- Busca por assunto, curso, autor e orientador.
- Coleções e curadoria.
- Direitos de uso, acesso e acessibilidade.
- Repositório de conhecimento da comunidade.

### 5.15 Oportunidades

- Estágios, vagas, bolsas e programas.
- Cursos, eventos e workshops.
- Competições e desafios.
- Oportunidades de pesquisa e internacionalização.
- Fonte, prazo, elegibilidade e responsável identificados.
- Recomendações baseadas em interesses declarados, sem perfilamento opaco.

### 5.16 IA assistiva

- Busca contextual.
- Apoio ao estudo e explicação de conteúdos.
- Localização de procedimentos e documentos.
- Organização de tarefas e projetos.
- Apoio administrativo a docentes com revisão humana.
- Respostas com referências e indicação de incerteza.

A IA não decide notas, aprovação, sanções, rematrícula, mérito, disciplina ou encaminhamentos institucionais.

## 6. Identidade digital: biometria, passkeys, NFC e Wallet

### 6.1 Autenticação biométrica local

A ideia é que o celular ou computador gerencie a verificação local de digital, rosto ou PIN. O NSA recebe e valida uma resposta criptográfica da credencial, sem receber imagens, digitais ou modelos biométricos.

Diretrizes:
- Estudar WebAuthn/FIDO2 e passkeys.
- Guardar chave pública e identificadores necessários da credencial.
- Permitir múltiplas credenciais.
- Revogar dispositivos perdidos.
- Criar recuperação segura.
- Oferecer alternativas de autenticação.
- Não exigir biometria em todos os acessos.
- Não presumir que o NSA sempre saberá se a verificação local foi feita por rosto, digital ou PIN.

### 6.2 NFC para identificação e catracas

Objetivo: permitir identificação prática por aproximação em unidades com leitores compatíveis.

Fluxo conceitual:
1. Credencial móvel ou cartão físico é apresentado ao leitor.
2. Leitor/controlador verifica a credencial segundo o padrão adotado.
3. Sistema de acesso consulta/valida a autorização aplicável.
4. A catraca libera ou nega o acesso.
5. Evento é registrado conforme política e finalidade.

Pontos pendentes:
- Inventariar leitores e catracas existentes.
- Identificar padrões e fornecedores.
- Avaliar emulação e suporte em Android/iOS.
- Definir provisionamento, renovação e revogação.
- Prevenir clonagem, replay e compartilhamento indevido.
- Definir modo offline seguro.
- Definir alternativas: cartão, QR ou procedimento assistido.
- Separar autenticação, autorização de acesso e registro de presença.

NFC não é apenas mostrar um código na tela. Compatibilidade e integração física precisam ser comprovadas.

### 6.3 Apple Wallet e Google Wallet

Estudar credenciais estudantis em carteiras digitais, considerando requisitos de emissão, elegibilidade, atualização, revogação, compatibilidade e autorização. Não há integração, parceria ou suporte universal confirmado.

## 7. Princípios transversais de produto

- Reutilizar dados já disponíveis quando permitido e seguro.
- Evitar pedir a mesma informação repetidamente.
- Preservar contexto e histórico ao trocar de tela ou responsável.
- Não fundir registros distintos indevidamente.
- Não automatizar decisões que pertencem a pessoas e órgãos institucionais.
- Permitir conferência antes de enviar, publicar ou alterar.
- Manter autoria, versão, trilha de auditoria e correção.
- Interface responsiva, acessível e compreensível.
- Respeitar privacidade e consentimento.
- Oferecer estados claros de erro, carregamento, indisponibilidade e recuperação.

## 8. Operação, disponibilidade e segurança

Requisitos em estudo:
- Implantação gradual e rollback.
- Health checks e isolamento de falhas.
- Migrações compatíveis.
- Filas e operações assíncronas.
- Backups e restauração testada.
- Logs, métricas, tracing e alertas.
- RTO/RPO e SLO definidos após análise de capacidade.
- Modo offline limitado a operações seguras, com rascunhos e sincronização explícita.
- Falha de integração externa não deve derrubar o núcleo independente.
- WCAG 2.2 AA como referência de acessibilidade.
- Segurança e governança compatíveis com a LGPD.

Não prometer disponibilidade absoluta nem fixar metas sem dados, orçamento e responsabilidades operacionais.

## 9. Priorização preliminar

- **P0 — Fundação:** identidade, núcleo acadêmico, processos, segurança, permissões, auditoria e confiabilidade.
- **P1 — Operação:** área docente, aprendizagem, comunicação, Central de Serviços e equipamentos.
- **P2 — Expansão:** projetos, TCC, portfólio, currículo, biblioteca, eventos, competências, comunidade e oportunidades.
- **P3 — Avançado/dependente:** NFC em escala, Wallet, integrações complexas, IA avançada e analytics avançado.

É uma priorização inicial, não cronograma fechado. Pode mudar após pesquisa e análise de dependências.

## 10. Plano de trabalho

1. **Estudo e descoberta:** NSA atual, usuários, processos, problemas, evidências e referências comparativas.
2. **Consolidação de produto:** matriz por perfil, requisitos, regras, exceções e critérios de aceite.
3. **Arquitetura geral:** domínios, limites, responsabilidades e fluxos.
4. **Arquitetura técnica:** avaliação comparativa de linguagens, frameworks, bancos, integrações e dispositivos.
5. **Engenharia e operação:** ferramentas, testes, CI/CD, segurança, observabilidade, atualização e recuperação.
6. **Design e experiência:** arquitetura de informação, design system, navegação e protótipos desktop/mobile.
7. **Implementação:** desenvolvimento incremental, revisões e testes.
8. **Homologação e evolução:** validação com usuários, implantação gradual e melhoria contínua.

Não pular etapas nem transformar uma hipótese técnica em decisão antes de concluir os estudos.

## 11. Estado do trabalho em 18/12/2026

### Consolidado na documentação
- Visão ampliada do NSA 2.0.
- Separação entre NSA e site institucional da Etec de Itaquera.
- Delimitação da SED como referência de estudo, não foco.
- Perfis e áreas funcionais gerais.
- Propostas de portfólio, currículo, competências, networking e egressos.
- Propostas de autenticação local/passkeys, NFC, QR e Wallet.
- Princípios de privacidade, acessibilidade, segurança e decisão humana.
- Ordem de trabalho antes da implementação.

### Parcial ou ainda sujeito a detalhamento
- Requisitos completos por perfil.
- Matriz de equivalência com o NSA atual.
- Fluxos ponta a ponta.
- Regras de PTD e diário.
- Responsabilidades e permissões detalhadas.
- Governança de portfólio, currículo, competências e comunidade.
- Requisitos físicos e técnicos de catracas/NFC.
- Métricas e critérios de aceite.

### Não realizado ou não confirmado
- Pesquisa de campo concluída.
- Homologação de requisitos com CPS/unidades.
- Integrações oficiais ou APIs confirmadas.
- Migração de dados.
- Escolha final de stack ou arquitetura.
- Design system e protótipo final aprovados.
- Implementação funcional aprovada.
- Testes completos de segurança, acessibilidade, desempenho ou operação.
- Inventário de hardware NFC/catracas.

## 12. Próxima etapa imediata

Construir a **matriz mestre de funcionalidades por perfil e processo**, com os campos:
- área e funcionalidade;
- perfil usuário;
- problema atendido;
- tarefa e resultado esperado;
- dados necessários;
- origem e responsável pelos dados;
- dependências;
- permissões;
- criticidade;
- evidência disponível;
- estado: confirmado, relatado, proposta, hipótese ou pendente;
- prioridade preliminar;
- questões abertas e critério de aceite.

Em seguida, comparar a matriz com a auditoria do NSA atual e classificar cada capacidade como: atende, atende parcialmente, não atende ou não foi possível confirmar.

## 13. Correção de escopo registrada em 23/12/2026

A referência anteriormente chamada de “Portal CPS” neste relatório corresponde ao **site institucional da Etec de Itaquera**. Não é um portal geral do Centro Paula Souza e não representa todas as Etecs e Fatecs. Seu propósito é apresentar publicamente a unidade, seus cursos, notícias, eventos, projetos, produções e realizações. O site e o NSA 2.0 são projetos independentes, com responsabilidades, dados e operação próprios; qualquer integração futura depende de autorização e contratos definidos. Esta correção atualiza a interpretação do relatório sem alterar a data de referência do estado histórico descrito acima.

## 14. Conclusão

A direção do NSA 2.0 é uma plataforma que acompanha o estudante na vida acadêmica, na criação de projetos, na construção de competências, na preparação profissional e na conexão com uma comunidade que continua existindo após a formação. Ao mesmo tempo, deve facilitar o trabalho docente, os processos administrativos e a operação das unidades.

O valor do produto não está em acumular funcionalidades, mas em conectar tarefas e informações de maneira segura, simples, acessível e verificável. O foco imediato continua sendo estudar, mapear e validar antes de escolher tecnologias ou implementar.

---
Relatório de planejamento. Não representa aprovação institucional, implementação concluída ou decisão técnica definitiva.
