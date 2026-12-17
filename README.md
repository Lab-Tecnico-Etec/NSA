# NSA 2.0

**Sistema acadêmico do ecossistema do TCC — Lab Técnico ETEC**

O NSA 2.0 será a plataforma autenticada de gestão e acompanhamento escolar do ecossistema desenvolvido pela organização **Lab-Tecnico-Etec**. Será mantido neste repositório e terá experiências web e executável. O **Portal CPS** permanece em seu próprio repositório; os dois produtos serão integrados na apresentação e entrega do TCC.

> **Estado:** fundação em preparação. Este repositório está recebendo a base técnica e a documentação reaproveitadas do protótipo pessoal `Lvc4br/NSA-teste`. Isso não significa que o sistema acadêmico esteja pronto ou conectado a serviços oficiais.

## Objetivos

- Organizar a experiência acadêmica de estudantes, docentes e equipes escolares.
- Reunir acompanhamento escolar e serviços acadêmicos em uma experiência coerente.
- Evoluir com separação entre interface, regras de negócio, API e persistência.
- Integrar-se conceitualmente ao Portal CPS, sem acoplar os repositórios.
- Priorizar segurança, acessibilidade, confiabilidade, rastreabilidade e manutenção.

O escopo funcional definitivo, papéis, fluxos e integrações dependem de validação com a equipe e a orientação da ETEC.

## Repositórios do ecossistema

- **NSA 2.0:** https://github.com/Lab-Tecnico-Etec/NSA
- **Portal CPS Web:** https://github.com/Lab-Tecnico-Etec/Portal-CPS-Web
- **Protótipo de referência:** https://github.com/Lvc4br/NSA-teste

O protótipo pessoal é uma referência de código e interface, não o produto oficial nem fonte de dados reais.

## Reaproveitamento

A base anterior contém React/Vite em JavaScript, navegação SPA, layout compartilhado, telas demonstrativas, estilos responsivos, dados mockados, helper HTTP inicial, documentação e CI. Esses elementos serão avaliados e migrados por partes. Login demonstrativo, sessão local e dados fictícios não são autenticação, autorização ou persistência reais.

Consulte [Plano de reaproveitamento](docs/PLANO-DE-REAPROVEITAMENTO.md), [Base técnica](docs/BASE-TECNICA.md) e [Contribuição](CONTRIBUTING.md).

## Tecnologias de referência

- Frontend: React, JavaScript e Vite.
- Backend proposto: Python/FastAPI.
- Persistência proposta: PostgreSQL e Alembic.
- Redis para rate limiting/cache quando justificado.
- Testes e CI por camada.

A seleção final e o desenho de implantação serão confirmados por decisões arquiteturais (ADRs).

## Segurança e dados

Não inserir dados reais de estudantes, responsáveis, docentes ou unidades neste estágio. O protótipo antigo usa dados locais demonstrativos e seleção de perfil simulada. Proteção de rotas no navegador não substitui autorização no servidor.

Antes de qualquer piloto com dados reais, serão necessários autenticação e autorização no servidor, proteção de sessão, auditoria de operações sensíveis, política de acesso a documentos, proteção de dados pessoais, revisão de segurança e aprovação institucional.

## Status

Este repositório está em fase de fundação. Funcionalidades, integrações e disponibilidade institucional não devem ser presumidas apenas pela existência de telas ou documentação.
