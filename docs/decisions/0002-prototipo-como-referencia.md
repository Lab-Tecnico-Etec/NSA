# ADR 0002 — Uso do protótipo NSA-teste como referência

- **Status:** Aceito.
- **Contexto:** existe uma implementação experimental em `Lvc4br/NSA-teste`.
- **Decisão:** usar o protótipo como fonte de reaproveitamento de interface, organização React/Vite, componentes, páginas demonstrativas, documentação e testes, após revisão. Ele não é o produto oficial e seus mocks/sessão não serão tratados como recursos de produção.
- **Consequências:** migração incremental e rastreável; refatoração obrigatória de autenticação, dados e serviços; preservar histórico da origem; validar cada parte antes de integrar.
