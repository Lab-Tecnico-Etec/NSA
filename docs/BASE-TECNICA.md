# Base técnica e arquitetura em evolução

## Princípios
1. Separar interface, API, domínio, persistência e integrações.
2. Aplicar autorização no backend em cada operação e recurso.
3. Usar fixtures fictícias durante o desenvolvimento.
4. Manter histórico/auditoria para alterações críticas.
5. Projetar resiliência, implantação controlada e rollback.
6. Garantir acessibilidade e responsividade.
7. Evoluir incrementalmente com contratos, testes e documentação.

## Arquitetura de referência — proposta, não implementação

### Frontend
React + JavaScript + Vite, reaproveitando a base do protótipo; React Router; componentes e layouts compartilhados; camada HTTP; fixtures isoladas de dados oficiais.

### Backend
A proposta anterior considera FastAPI, APIs públicas e administrativas separadas conforme necessidade, validação por schemas, serviços de domínio e persistência isolada. O desenho definitivo deve evitar regras duplicadas entre rotas e páginas.

### Dados
PostgreSQL e Alembic são a referência proposta. Entidades, chaves e relacionamentos para estudantes, turmas, matrículas, disciplinas, registros acadêmicos e solicitações precisam ser validados. Operações sensíveis exigem histórico auditável. Backup, restauração e retenção devem ser definidos antes de dados reais.

### Segurança
A proposta histórica inclui Argon2 para hash de senhas, tokens/sessões, MFA TOTP quando aplicável, rate limiting com Redis e auditoria. São referências de desenho, não recursos existentes.

Requisitos a detalhar: autenticação e autorização no servidor; controle por papel e vínculo com unidade/turma/registro; proteção contra abuso; gestão e revogação de sessões; cookies seguros, CSRF e CORS restrito; segredos fora do código; auditoria protegida; proteção de documentos e URLs temporárias; testes de segurança.

Redis será adotado para rate limiting, cache ou tarefas assíncronas se houver necessidade comprovada e plano operacional.

### Web e executável
O produto terá experiência web e executável. Distribuição, empacotamento, atualizações, assinatura e armazenamento local exigem ADR próprio. Regras de negócio não devem ser duplicadas no cliente desktop.

## Relação com o Portal CPS
O NSA é o ambiente autenticado de gestão/acompanhamento escolar. O Portal CPS é a experiência pública de descoberta, apresentação institucional, projetos, portfólios, eventos e oportunidades. Integração por contratos explícitos e serviços autorizados, sem acoplamento de repositórios.

## Fases sugeridas
F0 governança e requisitos; F1 frontend/design system; F2 contratos e backend; F3 identidade/autorização; F4 módulos acadêmicos e auditoria; F5 executável/integração/implantação; F6 testes de aceitação, acessibilidade, segurança e documentação.

Escopo e ordem serão validados com equipe e orientação.
