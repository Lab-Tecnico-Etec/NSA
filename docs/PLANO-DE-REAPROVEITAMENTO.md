# Plano de reaproveitamento — NSA 2.0

## Referência analisada
[Lvc4br/NSA-teste](https://github.com/Lvc4br/NSA-teste), branch `main`. A base contém React 18, JavaScript, Vite, React Router, lucide-react, telas SPA, layout responsivo, contexto de sessão demonstrativo, dados mockados, helper HTTP inicial, documentação e CI.

## Inventário e decisão

| Parte existente | Decisão | Tratamento |
|---|---|---|
| React + Vite + JavaScript | Reaproveitar | Ponto de partida do frontend. |
| React Router | Reaproveitar e revisar | Rever rotas, fallback e acessibilidade. |
| AppLayout/sidebar responsiva | Reaproveitar e evoluir | Preservar estrutura visual útil; rever navegação por papel. |
| Dashboard, Notas, Frequência, Horário, Disciplinas | Reaproveitar como protótipos | Não presumir escopo final aprovado. |
| Documentos e Solicitações | Reaproveitar com cautela | Rever privacidade, permissões e estados. |
| Notificações | Reavaliar | A origem descreve área desativada/demonstrativa. |
| AuthContext e seleção Aluno/Professor | Não usar como autenticação real | Substituir por integração com API. |
| sessionStorage como sessão | Não usar em produção | Projetar sessão segura no servidor. |
| mockData.js | Somente fixtures | Remover dados pessoais identificáveis; marcar como fictício. |
| services/api/api.js | Reescrever | URL configurável, cancelamento, erros tipados e tratamento consistente. |
| CSS global | Reaproveitar e refatorar | Criar tokens, responsividade e acessibilidade. |
| Documentação antiga | Reaproveitar e atualizar | Separar estado implementado de arquitetura-alvo. |
| CI | Reaproveitar e ampliar | Testes por camada, lint e verificações adequadas. |
| package.json/lock | Reavaliar | Dependências reproduzíveis e revisadas. |

## Limites do protótipo
O README de origem declara que login, perfis, dados acadêmicos e proteção de rotas são demonstrativos. Não há backend acadêmico conectado, banco persistente, autorização de servidor ou auditoria de notas/frequência. Não usar dados reais.

## Estratégia
1. Registrar a origem e preservar o repositório de referência.
2. Migrar em branch oficial, sem commits diretos em main.
3. Migrar estrutura e componentes em unidades pequenas.
4. Corrigir dados demonstrativos e remover nomes que pareçam reais.
5. Criar testes para componentes, rotas, serviços e regras.
6. Definir contratos de API antes de conectar páginas.
7. Construir backend e persistência por módulos, com migrations.
8. Revisar segurança e acessibilidade antes de qualquer piloto.

A origem do código reaproveitado deve permanecer rastreável no histórico Git. Não copiar segredos, dados reais, node_modules ou configurações específicas de publicação sem revisão.
