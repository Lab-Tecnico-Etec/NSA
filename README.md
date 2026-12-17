# NSA — Núcleo de Serviços Acadêmicos

> Plataforma acadêmica em planejamento e desenvolvimento pelo Lab Técnico ETEC.

O NSA é o produto autenticado do ecossistema educacional do TCC. Seu objetivo é apoiar a organização e os processos da comunidade escolar, com experiências específicas por perfil e uma base técnica preparada para evoluir com segurança.

O NSA e o **Portal CPS Web** são produtos complementares, mantidos em repositórios próprios da organização:

- **NSA:** ambiente autenticado para serviços e acompanhamento da comunidade escolar.
- **Portal CPS Web:** portal público para descoberta, divulgação de projetos, portfólios, eventos e oportunidades.

A integração entre os produtos será feita posteriormente por contratos e APIs autorizadas. O NSA não deve acessar diretamente os dados internos do Portal CPS, nem o contrário.

## Estado do projeto

Este repositório está na fase de fundação. O protótipo anterior em [Lvc4br/NSA-teste](https://github.com/Lvc4br/NSA-teste) será tratado como referência de código e interface, não como arquitetura definitiva.

**Ainda não é um sistema acadêmico operacional. Autenticação real não está implementada. No protótipo, a proteção de rotas é somente lógica de interface e não constitui controle de acesso.** Não conecte dados reais de estudantes, professores ou unidades escolares. Funcionalidades, regras institucionais e escopo final dependem de validação com a ETEC e orientação do TCC.

## Diretrizes técnicas

- Frontend: React + Vite + JavaScript.
- Backend: Python + FastAPI, organizado como monólito modular inicialmente.
- Persistência: PostgreSQL como alvo; SQLite apenas para desenvolvimento/testes locais quando apropriado.
- Contratos: API REST documentada com OpenAPI.
- Segurança: autenticação e autorização no servidor, permissões por papel e escopo, senhas com Argon2id, validação, trilhas de auditoria e proteção de dados.
- Qualidade: testes automatizados, CI, revisão por pull request e documentação das decisões.
- Evolução: módulos desacoplados, migrações compatíveis, observabilidade e implantação com rollback.

## Documentação

- [Escopo de produto e requisitos obrigatórios do TCC](docs/PRODUCT-SCOPE.md)
- [Fundação e princípios](docs/FOUNDATION.md)
- [Inventário e plano de migração](docs/MIGRATION-INVENTORY.md)

## Fluxo de contribuição

1. Trabalhe em uma branch específica.
2. Abra um Pull Request para main.
3. Inclua testes e documentação pertinentes.
4. Não envie segredos, dados pessoais ou dados acadêmicos reais.
5. Não implemente integrações institucionais sem autorização formal.

## Relação com o TCC

O NSA é um dos dois produtos do ecossistema proposto no TCC **“Ecossistema Digital de Gestão, Inovação e Conexão Educacional: NSA 2.0 e Portal CPS”**. A arquitetura detalhada, os diagramas e os contratos transversais permanecem centralizados no repositório [Lab-Tecnico-Etec/lab-central](https://github.com/Lab-Tecnico-Etec/lab-central/tree/main/projetos/tcc-etec/arquitetura).

O escopo, a aprovação formal e o cronograma acadêmico ainda precisam ser validados com a instituição.

## Estrutura atual

```text
frontend/   aplicação React/Vite migrada do protótipo, com dados fictícios
backend/    API FastAPI inicial, com endpoint de health check
 docs/      fundação técnica e plano de migração
.github/   automação de CI
```

## Executar localmente

Frontend:

```bash
cd frontend
npm install
npm run dev
npm test
npm run build
```

Backend (em outro terminal):

```bash
cd backend
python -m venv .venv
pip install -r requirements.txt
uvicorn app.main:app --reload
pytest
```

A API inicial responde em `/api/v1/health`. Isso verifica somente a disponibilidade do serviço; não representa autenticação ou funcionalidades acadêmicas implementadas.
