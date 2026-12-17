# ADR 0001 — Repositórios separados para NSA e Portal CPS

- **Status:** aceito como organização do trabalho; integração técnica futura a detalhar.
- **Contexto:** o TCC possui dois produtos com públicos e responsabilidades diferentes.
- **Decisão:** manter NSA e Portal CPS em repositórios próprios na organização Lab-Tecnico-Etec. O NSA terá experiências web e executável; Portal CPS permanece como produto web público. A apresentação e integração do TCC conectará os dois.
- **Consequências:** ciclos e CI independentes; contratos explícitos; identidade e documentação coerentes; evitar dependência direta de código-fonte entre repositórios.
