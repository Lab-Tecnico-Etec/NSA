# NSA 2.0 — Nova experiência acadêmica

> **Projeto de evolução do NSA utilizado nas Escolas Técnicas Estaduais (Etecs), desenvolvido no contexto do TCC do Lab Técnico ETEC.**

O NSA 2.0 propõe evoluir a experiência acadêmica e institucional e ampliar o apoio à aprendizagem, à comunidade escolar e ao desenvolvimento profissional. A plataforma deverá conectar estudantes, responsáveis autorizados, docentes, secretaria, coordenação, direção, equipes técnicas e, em espaços delimitados, egressos, mentores e parceiros.

## Princípio fundamental

**Evoluir o NSA existente — não substituí-lo por um sistema acadêmico genérico.**

O NSA 2.0 deve auxiliar a comunidade e os processos institucionais, sem substituir sistemas oficiais, responsabilidades humanas ou decisões acadêmicas. O NSA atual é o principal objeto de análise. SED, Teams, Google Classroom, LinkedIn, GitHub, Behance, soluções de autenticação, carteiras digitais e sistemas de catracas são referências comparativas pontuais; não são o foco do projeto nem modelos a copiar.

Nenhuma integração oficial, migração de dados, autorização institucional ou acesso a sistemas de produção está confirmado.

## O que é este repositório

Este repositório é a fonte documental do projeto: visão, requisitos, jornadas, decisões, arquitetura, experiência, riscos, pesquisas e pendências. A documentação distingue fatos conhecidos, relatos, propostas, hipóteses e itens que dependem de validação.

## Documentos

- [Visão do projeto](docs/VISAO-DO-PROJETO.md)
- [Requisitos funcionais](docs/REQUISITOS-FUNCIONAIS.md)
- [Requisitos não funcionais](docs/REQUISITOS-NAO-FUNCIONAIS.md)
- [Experiência e design](docs/EXPERIENCIA-E-DESIGN.md)
- [Arquitetura e integrações](docs/ARQUITETURA.md)
- [NSA atual e estratégia de migração](docs/NSA-ATUAL-E-MIGRACAO.md)
- [Auditoria funcional do NSA existente](docs/AUDITORIA-FUNCIONAL-NSA-EXISTENTE.md)
- [Modelo de trabalho docente e apoio do NSA 2.0](docs/MODELO-TRABALHO-DOCENTE-E-APOIO-NSA20.md)
- [Ideias e funcionalidades ampliadas](docs/IDEIAS-E-FUNCIONALIDADES.md)
- [Decisões, riscos e pendências](docs/DECISOES-E-PENDENCIAS.md)
- [Histórico e rastreabilidade](docs/HISTORICO.md)
- [Análise técnica do protótipo NSA-teste](docs/ANALISE-NSA-TESTE.md)
- [Estudo de arquitetura e design do NSA 2.0](docs/ESTUDO-ARQUITETURA-E-DESIGN.md)
- [Relatório completo do estado em 18/12/2026](docs/RELATORIO-ESTADO-ATUAL-2026-12-18.md)

## Escopo consolidado

A visão atual contempla: identidade e acesso; núcleo acadêmico; ambientes de aluno, responsáveis e docentes; planejamento pedagógico; secretaria e processos; coordenação e gestão; comunicação e colaboração; Central de Serviços; laboratórios e equipamentos; projetos e TCC; portfólio; currículo; biblioteca; eventos e feiras; comunidade e egressos; mentoria, networking e oportunidades; identificação digital com estudo de passkeys, NFC, QR e carteiras digitais; administração, auditoria e inteligência institucional.

## Estado atual

- **Fase:** estudo, descoberta e consolidação de visão/requisitos. Ainda não é fase de implementação.
- **NSA atual:** principal referência funcional a investigar e comparar.
- **SED e demais plataformas:** referências de estudo pontuais, não escopo de aprofundamento nem sistemas a reproduzir.
- **Protótipo NSA-teste:** referência exploratória existente, não sistema oficial nem base de produção aprovada.
- **Implementação Lovable:** tentativa inicial insatisfatória, incompleta e não validada; não deve ser tratada como base aprovada.
- **Biometria local, NFC, carteiras digitais, portfólio, currículo e networking:** propostas incorporadas à visão; detalhes técnicos, governança e viabilidade ainda pendentes.
- **Integrações oficiais:** não estabelecidas.
- **Próxima prioridade:** matriz mestre de funcionalidades por perfil e processo, análise de lacunas em relação ao NSA atual e validação dos fluxos com usuários.

## Método e limites

O trabalho seguirá: descoberta → consolidação de requisitos → arquitetura geral → arquitetura técnica e seleção de tecnologias → engenharia e operação → design e protótipos → implementação → homologação e evolução. Não escolher stack, estrutura de pastas ou solução técnica definitiva antes das etapas de estudo correspondentes.

O projeto NSA 2.0 é independente do site institucional da Etec de Itaquera (repositório Portal-CPS-Web). O site é voltado à apresentação pública da unidade; o NSA é voltado à experiência e aos processos da comunidade escolar. Não utilizar dados pessoais reais de estudantes no protótipo. Dados demonstrativos devem ser sintéticos e identificados como fictícios. Decisões acadêmicas oficiais permanecem sob responsabilidade humana e das regras institucionais aplicáveis.

## Protótipo anterior preservado

O conteúdo versionado do antigo repositório **NSA-teste** foi copiado para [prototipo/NSA-teste/](prototipo/NSA-teste/README-IMPORTACAO.md), mantendo-o separado da implementação principal. A cópia contém 45 arquivos da branch `main`; consulte o [registro de importação](prototipo/NSA-teste/README-IMPORTACAO.md) para conhecer os limites e cuidados. O protótipo é referência de estudo, não uma implementação aprovada ou integrada ao NSA oficial.

---
Documentação viva. Alterações de escopo e decisões relevantes devem ser registradas em `docs/DECISOES-E-PENDENCIAS.md` e `docs/HISTORICO.md`.