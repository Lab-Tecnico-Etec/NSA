# Plano de reaproveitamento — NSA 2.0

## Referência analisada

Repositório de origem: [Lvc4br/NSA-teste](https://github.com/Lvc4br/NSA-teste), branch `main`.

O protótipo tem React 18, JavaScript, Vite, React Router, lucide-react, telas SPA, layout com sidebar responsiva, contexto de sessão demonstrativo, dados mockados, helper HTTP inicial, documentação de navegação, documentação arquitetural e CI com build/testes Node.

## Inventário e decisão

| Parte existente | Decisão | Tratamento |
|---|---|---|
| React + Vite + JavaScript | Reaproveitar | Manter como ponto de partida do frontend. |
| React Router | Reaproveitar e revisar | Rever rotas, fallback e acessibilidade. |
| AppLayout/sidebar responsiva | Reaproveitar e evoluir | Preservar estrutura visual útil, rever navegação por papel. |
| Páginas Dashboard, Notas, Frequência, Horário, Disciplinas | Reaproveitar como protótipos | Não assumir que o escopo final está aprovado. |
| Documentos e Solicitações | Reaproveitar com cautela | Rever fluxos, privacidade, permissões e estados. |
| Notificações | Reavaliar | A origem antiga já descreve a área como desativada/demonstrativa. |
| AuthContext e seleção Aluno/Professor | Não levar como autenticação real | Substituir por integração com API; preservar apenas componentes visuais úteis. |
| sessionStorage como sessão | Não usar em produção | Projetar sessão segura no servidor. |
| mockData.js | Reaproveitar somente como fixtures | Remover nomes e dados pessoais identificáveis; marcar todo dado como fictício. |
| services/api/api.js | Reescrever | Cliente HTTP com URL configurável, timeout/cancelamento, erros tipados e tratamento consistente. |
| CSS global | Reaproveitar e refatorar | Manter o que for útil e estabelecer tokens, responsividade e acessibilidade. |
| README-NAVEGACAO.md | Reaproveitar e atualizar | Converter em documentação do novo layout e rotas após migração. |
| docs/ARCHITECTURE.md | Reaproveitar como histórico | Separar estado implementado de arquitetura-alvo. |
| CI | Reaproveitar e ampliar | Adicionar testes por camada, lint e verificações de segurança apropriadas. |
| package.json/lock | Reavaliar | Instalar dependências de forma reproduzível e atualizar versões com revisão. |

## Limites do protótipo

O README original declara que login, perfis, dados acadêmicos e proteção de rotas são demonstrativos. Não há backend acadêmico conectado, banco persistente, autorização de servidor ou auditoria de notas/frequência. O protótipo não deve receber dados reais.

## Estratégia de migração

1. Preservar a origem e registrar a referência de commit.
2. Criar base oficial em branch própria, sem alterar `main` diretamente.
3. Migrar estrutura e elementos reutilizáveis em unidades pequenas.
4. Corrigir conteúdo demonstrativo e retirar dados pessoais fictícios que pareçam reais.
5. Criar testes para componentes, rotas, serviços e regras.
6. Definir contratos de API antes de conectar páginas.
7. Construir backend e persistência por módulos, com migrations.
8. Fazer revisão de segurança e acessibilidade antes de qualquer piloto.

## Rastreabilidade

A origem do código reaproveitado deve ser mantida no histórico Git e documentada nos commits/PRs. Não copiar segredos, dados reais, artefatos gerados, `node_modules` ou configurações de publicação específicas do repositório pessoal sem revisão.
