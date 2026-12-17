# Arquitetura — princípios e hipóteses técnicas

## 1. Estado

Este documento registra princípios e uma direção técnica preliminar. Nenhuma arquitetura está aprovada como definitiva. A seleção depende de requisitos institucionais, infraestrutura disponível, integrações autorizadas, capacidade da equipe, segurança e custos.

## 2. Princípios arquiteturais

- Evolução incremental, sem reescrita cega do sistema atual.
- Modularidade por domínio acadêmico e institucional.
- Contratos explícitos entre módulos e integrações.
- Segurança e autorização no servidor, não apenas na interface.
- Dados consistentes, rastreáveis e auditáveis.
- Separação de ambientes e segredos.
- Resiliência a falhas de serviços externos.
- Compatibilidade durante migrações e atualizações.
- Observabilidade sem coleta excessiva de dados.
- Portabilidade e documentação para reduzir dependência de fornecedor.

## 3. Direção inicialmente considerada

Em discussões anteriores foram consideradas tecnologias como:
- Frontend web: React com Vite.
- Backend/API: Python com FastAPI.
- Banco relacional: PostgreSQL.
- APIs REST documentadas com OpenAPI.
- PWA para experiência móvel/instalável.
- CI/CD, GitHub e infraestrutura em nuvem (foram citadas Vercel e Oracle Cloud como possibilidades).

Isso é uma hipótese de stack, não uma decisão fechada. Deve ser reavaliada antes da implementação. A escolha de hospedagem depende de requisitos de segurança, governança, disponibilidade, localização e tratamento de dados.

## 4. Organização por domínios

Domínios candidatos:
- Identidade, autenticação e autorização.
- Matrícula e vínculos acadêmicos.
- Turmas, componentes, horários e calendário.
- Frequência e registros de aula.
- Avaliações, menções e boletim.
- Planejamento docente e PTD.
- Conteúdos e materiais.
- Solicitações e atendimento.
- Projetos, TCCs e eventos.
- Portfólio, passaporte e memorial.
- Biblioteca e oportunidades.
- Gestão da unidade e recursos.
- Notificações e comunicação.
- Auditoria, relatórios e integrações.

Começar com monólito modular pode reduzir complexidade operacional; separar serviços só quando escala, isolamento ou governança justificarem.

## 5. Identidade e autorização

- Autenticação centralizada e segura, com possibilidade futura de SSO/passkeys se houver suporte institucional.
- Autorização RBAC combinada com atributos/contexto (unidade, vínculo, turma, propriedade do conteúdo).
- Privilégio mínimo e negação por padrão.
- Gestão de sessões, recuperação de conta e revogação.
- Auditoria de ações sensíveis.
- Responsáveis acessam apenas vínculos ativos e autorizados.

## 6. Dados e integração

- Definir entidades, identificadores e fontes oficiais antes de importar dados.
- Não duplicar cadastros institucionais sem estratégia de sincronização.
- APIs versionadas e documentadas.
- Webhooks ou filas para processos assíncronos quando necessário.
- Idempotência, retries controlados e reconciliação.
- Mapeamento de dados, qualidade e proveniência.
- Ambientes demonstrativos com dados sintéticos.

## 7. Resiliência e atualizações

- Implantação progressiva e compatível.
- Migrações em etapas: expandir esquema, sincronizar, validar, mudar leitura/escrita, remover legado somente após segurança.
- Feature flags para liberar por unidade ou grupo autorizado.
- Rollback de aplicação e plano de recuperação de dados.
- Isolamento de dependências externas.
- Não fazer atualização de um módulo exigir indisponibilidade global.

## 8. Segurança operacional

- Segredos apenas em gerenciadores apropriados, nunca no repositório.
- TLS, criptografia, backups protegidos e controle de acesso.
- Logs sem senhas, tokens ou dados sensíveis desnecessários.
- Análise de dependências, SAST/DAST conforme maturidade.
- Plano de incidentes e testes de restauração.
- Revisões periódicas de acesso e vulnerabilidades.

## 9. IA

A IA deve operar sobre fontes autorizadas, respeitar permissões, registrar proveniência e oferecer respostas verificáveis. Não deve obter acesso amplo ao banco nem contornar controles. Para respostas acadêmicas, apresentar fonte, data e limites. A decisão final permanece humana.

## 10. Decisões ainda necessárias

- Stack e hospedagem definitivas.
- Modelo de identidade e SSO.
- Sistema de registro oficial e autoridade dos dados.
- Estratégia de integração com NSA existente.
- Requisitos de disponibilidade e recuperação.
- Política de retenção, auditoria e exportação.
- Estratégia para aplicativo móvel/desktop.
- Governança e operação institucional.