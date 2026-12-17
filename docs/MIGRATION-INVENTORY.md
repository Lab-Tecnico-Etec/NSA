# Inventário e plano de migração — NSA-teste

## Origem e destino

- Origem: [Lvc4br/NSA-teste](https://github.com/Lvc4br/NSA-teste), branch main.
- Destino: [Lab-Tecnico-Etec/NSA](https://github.com/Lab-Tecnico-Etec/NSA), repositório oficial da organização.
- Estratégia: migração seletiva e revisão técnica; não copiar cegamente nem tratar mocks como dados reais.

## Inventário observado na origem

| Área | Conteúdo identificado | Tratamento |
|---|---|---|
| Base web | React 18, Vite 6, JavaScript, React Router 7 | Reaproveitar como ponto de partida, revisar versões e configuração |
| Layout | Sidebar responsiva, topbar e navegação | Reaproveitar padrões visuais após revisão de acessibilidade |
| Páginas | Dashboard, Login demonstrativo, Notas, Frequência, Horário, Disciplinas, Documentos, Solicitações, Notificações e Perfil | Reaproveitar componentes e fluxos apenas como protótipo |
| Estado | AuthContext baseado em sessionStorage e escolha de perfil | Não reutilizar como autenticação real; substituir por integração segura |
| Dados | mockData.js com aluno, professor, notas, frequência, agenda e disciplinas | Manter apenas fixtures fictícias e revisar/remover dados identificáveis |
| API | apiRequest e função inicial de login | Revisar tratamento de erros, URL, headers, timeout e contratos |
| Estilos | globals.css | Reaproveitar seletivamente após auditoria de responsividade e acessibilidade |
| Testes | Node test runner | Preservar a intenção e ampliar cobertura |
| CI | GitHub Actions com npm ci, build e test | Reaproveitar, atualizar e expandir |
| Documentação | README, mapa de navegação e arquitetura | Consolidar e corrigir referências para o repositório oficial |

## Limitações conhecidas

- Login antigo permite escolher aluno/professor sem validar credenciais.
- sessionStorage apenas guarda estado demonstrativo.
- Proteção de rotas é somente frontend.
- Dados são estáticos e não possuem persistência real.
- Backend FastAPI e PostgreSQL não estão implementados na origem.
- Não existe autorização de servidor, auditoria acadêmica nem integração oficial.
- O antigo README aponta para caminhos e base URL específicos do protótipo; devem ser revistos.

## Ordem de migração

1. Preservar o estado atual da origem e concluir inventário de arquivos.
2. Criar a fundação documental e fluxo de branches no repositório da organização.
3. Migrar frontend por grupos: configuração, layout, componentes comuns, páginas e estilos.
4. Remover dados pessoais ou exemplos que pareçam reais; substituir por fixtures explicitamente fictícias.
5. Reescrever autenticação demonstrativa para que não seja confundida com segurança real.
6. Criar backend FastAPI modular e contratos OpenAPI revisados.
7. Definir persistência, migrações, autorização e auditoria antes de qualquer dado persistente.
8. Integrar frontend e backend por contratos testados.
9. Validar build, testes, acessibilidade, segurança e documentação.
10. Somente após confirmar que todo conteúdo necessário foi migrado e revisado, considerar a exclusão do repositório pessoal antigo.

## Critério para encerrar o NSA-teste

Não excluir a origem enquanto houver código, assets, histórico, documentação ou decisões ainda não preservados. A conclusão da migração será registrada no destino, com lista do que foi aproveitado, refeito e descartado e validação explícita do repositório final.


## Conferência da migração inicial (17/12/2026)

- A auditoria da árvore `main` da origem identificou 26 arquivos não vazios relevantes em `src/`, `tests/`, `index.html`, `package.json` e `vite.config.js`; os 26 estão representados sob `frontend/` no destino.
- Dez entradas `.gitkeep` da origem eram apenas marcadores de diretórios vazios; não foram copiadas como código. Os diretórios podem ser recriados quando os módulos forem implementados.
- O `package-lock.json` foi preservado em `frontend/` e o nome do pacote ajustado para `nsa-frontend`; a CI usa `npm ci` para instalação reproduzível.
- `README-NAVEGACAO.md` foi preservado em `frontend/README-NAVEGACAO.md`.
- A arquitetura do protótipo foi preservada em `docs/PROTOTYPE-ARCHITECTURE.md`, enquanto `docs/PRODUCT-SCOPE.md` e `docs/FOUNDATION.md` registram a direção oficial do TCC.
- A configuração Dependabot foi adaptada para monitorar `/frontend` e GitHub Actions. O `.gitignore` do destino já contempla Node, Python, caches e arquivos de ambiente.
- A branch de origem `Lvc4br/NSA-teste` continua intacta. A migração ainda requer revisão visual/funcional e validação final da CI antes de qualquer exclusão da origem.
