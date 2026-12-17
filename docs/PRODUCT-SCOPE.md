# Escopo de produto e requisitos obrigatórios do NSA 2.0

> Documento de alinhamento com o planejamento do TCC. Requisitos aqui registrados orientam a implementação, mas não significam que as funcionalidades já estejam construídas ou aprovadas institucionalmente.

## 1. Visão do ecossistema

O TCC propõe o **Ecossistema Digital de Gestão, Inovação e Conexão Educacional: NSA 2.0 e Portal CPS**. São dois produtos oficiais, em repositórios separados na organização Lab-Tecnico-Etec, com responsabilidades complementares e integração futura.

### NSA 2.0 — ambiente autenticado

O NSA é o ambiente de serviços e acompanhamento escolar. Sua experiência será direcionada ao perfil e aos vínculos da pessoa autenticada. O escopo funcional candidato inclui:

- acesso e sessão segura;
- painel pessoal com visão do dia, avisos e ações relevantes;
- perfil e vínculos escolares;
- disciplinas, horários, calendário e atividades;
- consulta de notas, frequência e registros acadêmicos conforme permissão;
- notificações e comunicados direcionados;
- abertura e acompanhamento de solicitações;
- documentos e fluxos administrativos, com acesso restrito;
- área de professor para informações das turmas vinculadas e ações autorizadas;
- área de secretaria/coordenação para filas e processos sob sua responsabilidade;
- criação e acompanhamento de projetos/portfólios em estado privado ou de rascunho, com fluxo de revisão antes de qualquer divulgação pública.

A lista é escopo planejado a detalhar em casos de uso e critérios de aceite; não é declaração de funcionalidades prontas.

### Portal CPS Web — ambiente público

O Portal CPS Web é a presença pública e institucional do ecossistema. É o lugar para descoberta e valorização pública, não para consultar dados escolares privados. Seu planejamento inclui:

- identidade institucional reconhecível, preservando a identidade do CPS e a direção visual aprovada no protótipo Canva;
- descoberta de unidades, cursos, iniciativas, projetos e oportunidades;
- páginas e vitrines de projetos e portfólios;
- divulgação de eventos, ações e resultados;
- valorização da produção educacional em diferentes regiões, sem limitar a narrativa à capital ou ao estado de São Paulo;
- espaço de reconhecimento/memorial de alunos e professores pela trajetória de evolução, contribuição, criação e impacto;
- possibilidade de rankings e destaques para feiras e eventos, com critérios transparentes, contexto, revisão e salvaguardas para não reduzir pessoas a métricas simplistas;
- fluxo editorial para submissão, revisão, autorização de uso de imagem/obra, publicação e retirada de conteúdo.

O **memorial, ranking público, vitrine e descoberta institucional pertencem ao Portal CPS**, não devem transformar o NSA em rede social pública nem expor dados acadêmicos. O NSA pode fornecer um fluxo privado de submissão e revisão; somente uma projeção pública explicitamente aprovada pode atravessar a integração.

## 2. Limite e integração entre produtos

- Repositórios e ciclos de deploy independentes.
- Não compartilhar banco de dados nem consultar tabelas internas do outro produto.
- Integração somente por APIs versionadas, autenticadas quando necessário, com allowlist de campos e finalidade definida.
- O NSA é a origem de registros privados acadêmicos; o Portal mantém conteúdo editorial público próprio.
- Nenhuma nota, frequência, matrícula, documento, contato privado ou dado sensível será publicado pelo Portal.
- Rascunho, submissão ou aprovação interna não equivalem a publicação pública.
- SSO e identidade compartilhada não fazem parte do primeiro incremento sem decisão formal.

## 3. Perfis e autorização

Perfis candidatos: estudante, professor, secretaria, coordenação/gestão, administrador técnico e visitante público. O perfil técnico não recebe automaticamente acesso a dados acadêmicos. As permissões precisam combinar papel, vínculo, unidade, recurso, estado e finalidade; negar por padrão e validar no backend em cada operação. A matriz completa e os critérios por unidade precisam de validação institucional.

## 4. Experiência, identidade e acessibilidade

- Manter coerência com a identidade visual institucional do CPS e com o protótipo aprovado no Canva, evoluindo hierarquia, tipografia, cores e componentes sem descaracterização.
- Linguagem visual contemporânea, autoral e organizada; explorar a referência Bauhaus (registrada nas conversas também como “Ballhaus”) sem transformar a interface em decoração ou prejudicar legibilidade.
- Layout responsivo para celular, tablet e desktop; NSA também prevê distribuição como aplicação executável para desktop, cuja tecnologia de empacotamento será decidida por protótipo e testes.
- Estados de carregamento, vazio, sucesso, offline e erro devem ser desenhados, acessíveis e consistentes. No Portal CPS, estudar a ideia de fita animada construída a partir do logo CPS para loading e erro, com alternativa estática/redução de movimento.
- Respeitar prefers-reduced-motion, navegação por teclado, foco visível, contraste, textos alternativos e formulários rotulados.
- Não copiar a animação ou identidade de outra marca; a referência Netflix foi apenas uma comparação de comportamento/impacto de transição, não de marca.

## 5. Arquitetura e continuidade operacional

- NSA: React + Vite + JavaScript na experiência web; backend Python + FastAPI em monólito modular; PostgreSQL como persistência-alvo.
- O cliente web e a futura versão executável devem compartilhar componentes e contratos sempre que tecnicamente adequado, mantendo diferenças de integração com o sistema operacional isoladas.
- Separar UI, casos de uso, políticas de autorização, persistência e integrações.
- Atualizações não devem exigir desligar toda a aplicação como procedimento normal: preparar deploy gradual/rolling ou blue-green conforme a infraestrutura, health checks, rollback e migrations compatíveis (expand/contract).
- Falhas do Portal, CMS ou serviços externos não podem derrubar o núcleo do NSA; timeouts, retries limitados, circuit breakers quando necessário e degradação graciosa.
- CI valida testes e build; deploy de demonstração só com aprovação e dados sintéticos.
- Não prometer SLA institucional, alta disponibilidade multi-região ou escala de produção antes de existir infraestrutura, orçamento e aprovação.

## 6. Segurança, privacidade e governança

- Dados sintéticos no desenvolvimento e na demonstração.
- Autenticação no servidor; autorização por objeto e escopo em cada endpoint.
- Senhas com hash forte (Argon2id), sessões revogáveis, proteção contra abuso, CORS restrito, HTTPS e validação de uploads.
- Auditoria de ações sensíveis sem gravar segredos ou conteúdo privado desnecessário.
- Minimização, finalidade, retenção, correção e descarte de dados definidos antes de qualquer piloto real.
- Publicação de projetos, imagens e nomes exige fluxo de autorização, atribuição de autoria e licenças.
- Integração institucional e uso de dados reais dependem de autorização formal da ETEC/CPS e orientação do TCC.

## 7. Escopo incremental sugerido

### Fundação técnica

Repositório, documentação, UI shell, navegação, contratos, health check, CI e fixtures sintéticas.

### MVP de demonstração

Fluxos demonstrativos de autenticação (sem credenciais reais), painel, perfil, agenda/disciplinas, consulta acadêmica sintética, solicitação simples e submissão de projeto para revisão. Backend, banco e autorização devem ser implementados e testados antes de tratar os dados como persistentes ou confiáveis.

### Evolução

Módulos adicionais de secretaria/coordenação, notificações, documentos, relatórios, desktop executável, integração pública com Portal CPS, CMS, showcase, memorial e ranking. Cada etapa depende de critérios de aceite, validação e capacidade real.

## 8. Fora do primeiro incremento / decisões pendentes

- Integração real com sistemas oficiais do CPS/ETEC.
- SSO institucional.
- Publicação automática de dados do NSA no Portal.
- Ranking público sem critérios validados.
- Memorial com dados pessoais sem autorização.
- NFC, catracas, biometria, mensageria institucional ou aplicativo móvel nativo.
- Microsserviços, multi-região e promessas de SLA.
- Tecnologia definitiva para empacotar o executável desktop.

## 9. Critérios para considerar uma funcionalidade concluída

Toda funcionalidade deve ter: requisito rastreável, ator e permissões, estados de erro/vazio/loading, critérios de aceite, testes positivos e negativos, documentação, acessibilidade básica e classificação explícita como implementada, simulada ou planejada. Nenhum mock poderá ser apresentado como dado real ou integração oficial.

## 10. Referências de planejamento

A arquitetura transversal e os diagramas C4, componentes, dados, RBAC, deploy, API, ADRs e testes estão no [Lab-Tecnico-Etec/lab-central — arquitetura do TCC](https://github.com/Lab-Tecnico-Etec/lab-central/tree/main/projetos/tcc-etec/arquitetura). Este documento traduz esses artefatos e as decisões de produto discutidas para requisitos de trabalho do NSA; divergências devem ser registradas e resolvidas no planejamento do TCC, não silenciosamente ignoradas.
