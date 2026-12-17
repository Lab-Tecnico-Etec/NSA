# ADR 0001 — Repositórios separados para NSA e Portal CPS

- **Status:** Aceito como organização do trabalho do TCC; integração técnica futura ainda a detalhar.
- **Contexto:** O ecossistema do TCC possui dois produtos com públicos e responsabilidades diferentes.
- **Decisão:** manter o NSA e o Portal CPS em repositórios próprios na organização Lab-Tecnico-Etec. O NSA terá experiências web e executável; o Portal CPS permanece como produto web público. A apresentação e integração do TCC conectará os dois.
- **Consequências:** ciclos de desenvolvimento e CI independentes; contratos explícitos para integração; identidade e documentação coerentes; evitar dependência direta de código-fonte entre repositórios.
