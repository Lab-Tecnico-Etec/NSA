# Requisitos funcionais — NSA 2.0

Este documento consolida capacidades pretendidas. A presença de um requisito nesta lista significa que ele faz parte da proposta, não que esteja implementado ou aprovado institucionalmente. Regras específicas devem ser levantadas com cada perfil e confrontadas com os processos vigentes.

## 1. Perfis e controle de acesso

- Estudante.
- Responsável legal/autorizado, vinculado apenas aos estudantes sob sua autorização.
- Professor.
- Secretaria.
- Coordenação pedagógica/curso.
- Direção.
- Administrador técnico/institucional.
- Participantes externos convidados, como mentores, egressos ou parceiros, apenas em espaços delimitados.

O acesso deve ser baseado em papéis e permissões granulares, unidade, vínculo, turma e contexto. Um perfil não deve visualizar dados de outro apenas por compartilhar a mesma unidade.

## 2. Identidade, autenticação e identificação

- Cadastro e gerenciamento de credenciais de acesso.
- Estudar autenticação por passkeys/WebAuthn/FIDO2.
- Permitir que o dispositivo faça verificação local por digital, rosto ou PIN; o NSA valida a assinatura/resposta criptográfica e não recebe nem armazena dados biométricos.
- Cadastrar mais de uma credencial e permitir revogação de dispositivo perdido.
- Fluxo seguro de recuperação de conta.
- Alternativas para dispositivos sem biometria, passkey ou conectividade compatível.
- Estudar credencial móvel NFC, cartão físico e QR para identificação.
- Estudar emissão de credenciais em carteiras digitais.
- Separar autenticação, autorização de acesso físico e registro de presença.
- Registrar eventos de acesso somente conforme finalidade, política e autorização aplicáveis.

## 3. Estudante

### Vida acadêmica
- Painel de situação acadêmica e avisos.
- Boletim/menções e resultados publicados.
- Frequência e histórico de presença/faltas.
- Horário, componentes curriculares e informações de turma.
- Conteúdos, registros de aula e materiais disponibilizados.
- Consulta a professores e canais institucionais.
- Perfil e dados cadastrais permitidos.
- Consulta de documentos e solicitações.
- Rematrícula quando o processo estiver habilitado pela instituição.
- Mensagens, sugestões, reclamações e pesquisas institucionais.

### Jornada de aprendizagem
- Visão cronológica e organizada das atividades e experiências.
- Metas e planos pessoais de aprendizagem.
- Registro de práticas, reflexões, entregas e evidências.
- Acompanhamento de projetos individuais e em grupo.
- Portfólio com controle de visibilidade.
- Passaporte acadêmico para registrar experiências e competências, sujeito a critérios transparentes.
- Descoberta de cursos, materiais, desafios, eventos e oportunidades.

## 4. Responsável autorizado

- Consultar informações acadêmicas permitidas do estudante vinculado.
- Acompanhar frequência, resultados, comunicados e calendário.
- Acompanhar solicitações e documentos quando autorizado.
- Atualizar dados permitidos e encaminhar dúvidas à unidade.
- Receber notificações com preferências e controles de privacidade.

## 5. Professor

- Consultar turmas, horários e componentes sob sua responsabilidade.
- Registrar frequência/chamada.
- Registrar menções/notas conforme regras oficiais.
- Consultar e preencher PTD/planejamento e registros pedagógicos.
- Organizar planejamento semestral, unidades/temas e vínculos com aulas efetivamente ministradas.
- Reutilizar/adaptar planejamentos e materiais quando compatíveis, preservando autoria, versões e histórico.
- Registrar aulas, conteúdos e atividades.
- Compartilhar materiais.
- Registrar ocorrências conforme permissões e políticas.
- Acompanhar entregas, projetos e evidências de aprendizagem.
- Comunicar-se com estudantes e equipes por canais autorizados.
- Consultar histórico de alterações e status de envio/publicação.

## 6. Secretaria

- Gerenciar solicitações e processos acadêmicos autorizados.
- Consultar registros e histórico escolar conforme atribuições.
- Emitir/encaminhar documentos segundo regras institucionais.
- Acompanhar pendências, prazos, filas e protocolos.
- Gerar relatórios e exportações autorizadas.
- Registrar andamento, responsável, justificativa e conclusão de cada processo.

## 7. Coordenação e direção

- Painel de acompanhamento da unidade, com indicadores agregados e acesso nominal somente quando necessário e autorizado.
- Acompanhar pendências, solicitações, prazos e fluxos.
- Acompanhar processos pedagógicos e projetos.
- Organizar calendário, eventos, feiras e iniciativas.
- Acompanhar recursos, laboratórios e infraestrutura, se adotado pela unidade.
- Consultar relatórios auditáveis e contextualizados.
- Configurar comunicações e fluxos dentro das permissões institucionais.

## 8. Atendimento e fluxos institucionais

- Central de atendimento com categorias, protocolo, prioridade justificada, responsável, prazo e status.
- Solicitações de documentos, declarações e serviços.
- Dúvidas, sugestões, reclamações e encaminhamentos.
- Histórico acessível ao solicitante e aos agentes autorizados.
- Notificações de mudança de status.
- Base de conhecimento para dúvidas frequentes.
- Pesquisa de satisfação e avaliação contínua do serviço.

## 9. Comunicação e colaboração

- Comunicados institucionais e por turma/grupo.
- Mensagens e menções conforme permissões.
- Compartilhamento de materiais, arquivos e comentários.
- Atividades, tarefas e entregas quando aplicável.
- Calendário, eventos e possibilidade de reuniões.
- Busca e histórico de comunicação.
- Controles de notificação, moderação e denúncia.
- Portabilidade e integrações desacopladas quando autorizadas; não pressupor dependência de plataforma externa.

## 10. Projetos, TCC e feiras

- Cadastro de projetos, equipes, orientadores e etapas.
- Objetivos, escopo, cronograma, entregas e registros de evolução.
- Repositório de evidências e versões/artefatos.
- Feedback e acompanhamento do orientador.
- Submissão para eventos, mostras e feiras.
- Avaliação por rubricas transparentes, quando aplicável.
- Catálogo de projetos com visibilidade definida por seus autores e regras da instituição.
- Registro de premiações e reconhecimentos verificáveis.

## 11. Biblioteca e conhecimento

- Catálogo de materiais didáticos, tutoriais, referências e conteúdos.
- Busca e filtros por curso, área, tema e nível.
- Curadoria e indicação de materiais.
- Controle de acesso e direitos de uso.
- Coleções de conhecimento da unidade e da comunidade, com moderação.

## 12. Portfólio, currículo, competências e reconhecimento

- Portfólio de projetos, competências, experiências e produções.
- Registro de autoria, colaboradores, orientadores, contexto e evidências.
- Linha do tempo de evolução com versões.
- Controle granular de visibilidade: privado, compartilhado ou público quando permitido.
- Construtor de currículo com informações selecionadas e revisadas pelo estudante.
- Geração/exportação de currículo em PDF.
- Diferentes versões de currículo por objetivo, sem inventar experiência ou competência.
- Diferenciar dados autodeclarados de evidências validadas.
- Integração por links com portfólios externos, repositórios e sites.
- Passaporte de competências com origem, evidência e critérios de validação.
- Memorial institucional de contribuições de estudantes e professores.
- Critérios publicados, revisáveis e inclusivos para reconhecimentos.
- Correção, contestação e retirada de conteúdo quando cabível.
- Evitar ranking simplista, competição baseada apenas em notas ou exposição compulsória.

## 13. Oportunidades, mentoria, networking e internacionalização

- Divulgação de estágios, bolsas, eventos, desafios e oportunidades.
- Cadastro de mentores e programas, sujeito a validação.
- Rede de egressos e conexões profissionais, com adesão voluntária e privacidade.
- Comunidades por curso, área, projeto e interesse.
- Colaboração entre estudantes de diferentes unidades.
- Divulgação de intercâmbios, idiomas e experiências internacionais.
- Moderação, denúncia, bloqueio e salvaguardas para menores.
- Exibição de origem, elegibilidade, prazo e responsável por oportunidade.

## 14. IA assistiva

- Busca semântica e orientação contextual sobre conteúdos autorizados.
- Apoio ao estudo, explicações e recomendações de materiais.
- Apoio à organização de tarefas e projetos.
- Assistência a docentes em tarefas administrativas, com revisão humana.
- Respostas com indicação de fontes e limites de confiança.
- Possibilidade de reportar erro e consultar atendimento humano.

A IA não atribui menções, aprova rematrículas, decide sanções, classifica risco disciplinar, define mérito ou substitui avaliação e decisão profissional.

## 15. Administração, auditoria e requisitos transversais

- Notificações configuráveis e não excessivas.
- Pesquisa global respeitando permissões.
- Histórico de atividades e auditoria.
- Exportação e impressão conforme direitos de acesso.
- Preferências de acessibilidade e interface.
- Ajuda contextual e suporte.
- Estados vazios, carregamento, erro, indisponibilidade parcial e recuperação.
- Administração de usuários, vínculos, permissões, unidades e configurações autorizadas.
- Gestão de credenciais, dispositivos e sessões.
- Relatórios com acesso controlado e trilha de auditoria.