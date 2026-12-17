# Fundação do NSA

## 1. Papel no ecossistema

O NSA é a plataforma autenticada de organização e apoio aos processos da comunidade escolar. O Portal CPS Web é a camada pública de descoberta e divulgação. São aplicações distintas, com repositórios próprios, que poderão trocar informações somente por APIs autorizadas e contratos explícitos.

O NSA não é um substituto do sistema oficial da instituição e não deve se apresentar como integrado a sistemas do CPS enquanto não houver autorização e integração efetiva.

## 2. Princípios de produto

- Experiência coerente e acessível em desktop, tablet e celular.
- Fluxos claros para cada perfil, sem confiar em controles apenas visuais.
- Privacidade e minimização de dados desde o início.
- Separação entre interface, regras de negócio, persistência e integrações.
- Funcionalidades liberadas gradualmente após validação de requisitos.
- Nenhum dado acadêmico real nos ambientes de protótipo/desenvolvimento.
- Documentação e testes como parte da entrega, não como etapa posterior.

## 3. Arquitetura inicial proposta

Monólito modular, com frontend e backend separados:

- frontend/: React, Vite e JavaScript.
- backend/: Python e FastAPI.
- docs/: decisões, contratos, diagramas e guias.
- infra/: configurações locais e implantação, sem segredos versionados.

O backend será dividido por domínios/módulos, mas implantado como uma aplicação inicialmente. Evitar microserviços prematuros.

PostgreSQL é o banco-alvo. SQLite pode ser usado em testes e desenvolvimento local quando não mascarar diferenças relevantes. Migrações versionadas serão obrigatórias antes de persistência compartilhada.

## 4. Segurança e governança

- Autenticação real exclusivamente pelo backend; sessão demonstrativa não é identidade.
- Hash de senha com Argon2id quando houver autenticação por senha.
- Autorização por papel e por recurso/escopo no servidor.
- Princípio do menor privilégio.
- Validação de entrada e saída, proteção contra abuso e limitação de tentativas.
- Registro de auditoria para operações sensíveis, sem registrar segredos.
- Segredos somente em variáveis de ambiente/secret manager.
- Dados fictícios nos testes; nenhum dado real de aluno no protótipo.
- Políticas de retenção, acesso e tratamento de dados precisam ser validadas institucionalmente.

## 5. Disponibilidade e evolução

- Deploy gradual por ambiente.
- Health checks, logs estruturados e monitoramento.
- Rollback documentado.
- Migrações compatíveis com versões em execução.
- Feature flags quando uma ativação gradual reduzir risco.
- Falhas de integrações externas não devem derrubar funções centrais.
- Conteúdo e módulos devem evoluir sem exigir indisponibilidade total da aplicação.

## 6. Qualidade

Cada módulo deve ter testes unitários e de integração adequados. Fluxos críticos terão testes de ponta a ponta quando a interface estiver estabelecida. CI deve executar instalação reproduzível, lint, testes e build. Pull requests devem registrar impacto, evidências e limitações conhecidas.

## 7. Limites desta fundação

Este documento estabelece princípios e direção técnica, não declara funcionalidades acadêmicas prontas. Perfis, regras, permissões, fluxos, integrações e dados definitivos serão refinados com requisitos validados e documentação de arquitetura do TCC.
