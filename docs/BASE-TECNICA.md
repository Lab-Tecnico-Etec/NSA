# Base técnica e arquitetura em evolução

## Princípios

1. **Separação de responsabilidades:** interface, API, domínio, persistência e integrações não devem ficar acoplados.
2. **Segurança por padrão:** autorização é aplicada no backend em cada operação e recurso; esconder botões no frontend não é controle de acesso.
3. **Privacidade:** dados acadêmicos são sensíveis no contexto da instituição; usar fixtures fictícias durante o desenvolvimento.
4. **Rastreabilidade:** alterações críticas, especialmente em registros acadêmicos, precisam de histórico auditável.
5. **Resiliência:** falhas de serviços externos não devem derrubar toda a experiência; atualizações devem permitir implantação controlada e rollback.
6. **Acessibilidade e responsividade:** interface deve funcionar com teclado, leitores de tela, zoom e telas pequenas.
7. **Evolução incremental:** contratos e módulos pequenos, testes automatizados e documentação atualizada.

## Arquitetura de referência — proposta, não implementação

### Frontend
- React + JavaScript + Vite, reaproveitando a base do protótipo.
- React Router para navegação.
- Componentes comuns e layouts separados das páginas.
- Camada de serviços HTTP para comunicação com API.
- Dados simulados isolados em fixtures de teste/desenvolvimento, nunca misturados com dados oficiais.

### Backend
A proposta anterior de arquitetura considera **FastAPI**, APIs públicas e administrativas separadas conforme necessidade, validação com schemas, serviços de domínio e persistência isolada. O desenho definitivo deve evitar duplicação de regras entre rotas e páginas.

### Dados
- **PostgreSQL** como banco relacional proposto.
- **Alembic** para migrações versionadas.
- Chaves e relacionamentos explícitos para estudantes, turmas, matrículas, disciplinas, registros acadêmicos e solicitações, após validação do domínio.
- Histórico/auditoria para operações sensíveis.
- Estratégia de backup, restauração e retenção a definir antes de dados reais.

### Segurança
A proposta histórica inclui hash de senha com Argon2, tokens/sessões, MFA TOTP quando aplicável, limitação de requisições com Redis e auditoria. São referências de desenho a validar, não recursos existentes neste repositório.

Requisitos mínimos a detalhar:
- autenticação e autorização no servidor;
- controle por papel e por vínculo com unidade/turma/registro;
- proteção contra enumeração, força bruta e abuso;
- gestão e revogação de sessões;
- cookies seguros quando a arquitetura web permitir, proteção CSRF e CORS restrito;
- segredos fora do código e do bundle frontend;
- trilha de auditoria protegida;
- proteção de arquivos/documentos e URLs temporárias;
- testes de segurança e revisão de dependências.

### Redis
Redis é uma opção para rate limiting, cache ou tarefas assíncronas se a necessidade for comprovada. Não deve ser adicionado por padrão sem requisitos, métricas e plano operacional.

### Web e executável
O produto deverá oferecer experiência web e executável. A estratégia de distribuição do executável (empacotamento do frontend, atualizações, assinatura, armazenamento local e comunicação com API) permanece em aberto e precisa de ADR próprio. Não duplicar regras de negócio no cliente desktop.

## Separação do Portal CPS

O NSA é o ambiente autenticado de gestão/acompanhamento escolar. O Portal CPS é a experiência pública de descoberta, apresentação institucional, projetos, portfólios, eventos e oportunidades. A integração entre eles deve ocorrer por contratos explícitos, identidade visual coerente e links/serviços autorizados, sem acoplamento de repositórios.

## Fases sugeridas

- F0 — governança, requisitos, riscos e decisões arquiteturais.
- F1 — fundação frontend, design system, navegação e testes.
- F2 — contratos de API e backend mínimo.
- F3 — identidade, autenticação e autorização.
- F4 — módulos acadêmicos priorizados e auditoria.
- F5 — experiência executável, integração CPS e implantação.
- F6 — testes de aceitação, acessibilidade, segurança e documentação.

A ordem e o escopo de cada fase serão confirmados com a equipe e orientação.
