# Decisões, riscos e pendências

## 1. Decisões e restrições confirmadas nas conversas

- O NSA 2.0 é a evolução do NSA utilizado nas Etecs, não um sistema acadêmico genérico.
- Preservar fluxos essenciais e modernizar a experiência, a arquitetura e a capacidade do produto.
- NSA e Portal CPS são projetos separados. Este repositório trata apenas do NSA.
- O projeto deve considerar estudantes, responsáveis, professores, secretaria, coordenação, direção e administração técnica.
- Jornada de Aprendizagem, projetos/TCC/feiras, portfólio, biblioteca, passaporte acadêmico, inteligência acadêmica, desafios, mentoria, internacionalização e memorial fazem parte da visão ampliada discutida.
- Central de atendimento, fluxos institucionais, painel de saúde da unidade, acessibilidade/inclusão e avaliação contínua foram aceitos como melhorias a desenvolver.
- A experiência deve ser planejada com design consistente e protótipo completo antes de voltar à implementação.
- A tentativa inicial no Lovable foi considerada insatisfatória pelo usuário. Não deve ser tomada como direção visual aprovada nem como base de produto validada.

## 2. Hipóteses, não decisões finais

- React/Vite, FastAPI, PostgreSQL, REST/OpenAPI e PWA foram considerados como direção técnica.
- Vercel, Oracle Cloud e GitHub foram mencionados como opções de infraestrutura e fluxo de trabalho.
- Passkeys, carteira digital, integração com ferramentas de colaboração e serviços externos são possibilidades.
- Painéis de infraestrutura e recursos precisam de descoberta e validação com as unidades.
- Critérios de memorial, portfólio e passaporte ainda precisam de governança formal.

## 3. Não realizado / não confirmado

- Nenhuma integração oficial com o NSA em produção.
- Nenhuma migração de dados.
- Nenhum acesso autorizado ao banco ou APIs oficiais.
- Nenhuma aprovação institucional do CPS.
- Nenhuma regra acadêmica completa validada.
- Nenhuma pesquisa de campo concluída.
- Nenhum design final aprovado.
- Nenhuma implementação Lovable funcional ou validada.
- Nenhum teste de segurança, acessibilidade ou desempenho do produto completo.

## 4. Riscos

| Risco | Tratamento |
|---|---|
| Recriar regras acadêmicas incorretas | Descoberta com usuários, manuais vigentes e validação institucional |
| Interromper rotinas existentes | Migração gradual, coexistência, rollback e critérios de saída |
| Exposição indevida de dados | Privacidade por padrão, RBAC, auditoria e dados sintéticos |
| IA enviesada ou decisória | Limites explícitos, explicabilidade e decisão humana |
| Rankings prejudiciais | Reconhecimento plural, critérios transparentes e sem punição |
| Escopo excessivo | Priorização por valor, risco e capacidade |
| Design genérico/desconectado | Pesquisa, fluxos completos e revisão visual antes do código |
| Dependência de fornecedor | Padrões abertos, documentação, portabilidade |
| Baixa adoção | Testes com estudantes e equipes e melhoria contínua |

## 5. Pendências prioritárias

1. Auditar o NSA atual e obter documentação oficial atualizada.
2. Inspecionar o repositório NSA-teste e registrar telas, fluxos, dados simulados e limitações.
3. Criar matriz de equivalência funcional por perfil.
4. Entrevistar usuários de diferentes unidades e perfis.
5. Mapear processos, exceções, calendário e regras por unidade.
6. Validar problemas prioritários e métricas de sucesso.
7. Definir mapa de navegação e fluxos ponta a ponta.
8. Criar design system e protótipo de alta fidelidade em desktop e mobile.
9. Revisar acessibilidade e testar com usuários.
10. Definir arquitetura e stack com base em requisitos reais.
11. Investigar possibilidades oficiais de integração e governança de dados.
12. Definir modelo de segurança, LGPD, auditoria, backup e operação.
13. Priorizar MVP com critérios de aceite e plano de evolução.

## 6. Critério para retomar implementação

Não retomar construção ampla no Lovable ou em outra plataforma apenas com um prompt geral. Antes:
- escopo priorizado e documentado;
- fluxos principais aprovados;
- protótipo visual revisado;
- modelo de dados e permissões definidos;
- arquitetura e ambiente escolhidos;
- critérios de aceite e testes definidos.

## 7. Registro de decisões futuras

Cada decisão relevante deve registrar data, contexto, opções consideradas, decisão, justificativa, impacto, responsável e estado (proposta, aprovada, rejeitada ou substituída).