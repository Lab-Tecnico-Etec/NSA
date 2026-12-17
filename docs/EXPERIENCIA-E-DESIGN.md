# Experiência e design

## 1. Direção

A experiência do NSA 2.0 deve transmitir confiança institucional, clareza, modernidade e acolhimento. O design não pode parecer um painel administrativo genérico nem um template montado sem compreender as tarefas reais da escola.

A linguagem visual deve equilibrar identidade pública/institucional e uma experiência digital contemporânea. O sistema deve ser reconhecível como evolução do NSA, sem copiar limitações visuais da interface atual.

## 2. Princípios de interface

- Priorizar tarefas frequentes e informação acionável.
- Organizar navegação por contexto e perfil.
- Reduzir sobrecarga visual e excesso de cartões.
- Mostrar claramente estado, prazo, responsável e próxima ação.
- Utilizar linguagem direta em português do Brasil.
- Preservar padrões consistentes entre módulos.
- Projetar estados de erro e indisponibilidade como parte da experiência.
- Não esconder funções essenciais em menus difíceis de descobrir.

## 3. Direção estética discutida

- Referência conceitual Bauhaus: estrutura, hierarquia, geometria, funcionalidade e composição intencional — não decoração gratuita.
- Base de grafite e branco/lunar, com cores de acento institucionais usadas com moderação.
- Cores devem comunicar estado com contraste e redundância textual.
- Elementos gráficos podem explorar formas geométricas, linhas e fitas/movimentos de marca.
- A ideia de fitas animadas inspiradas em aberturas audiovisuais foi discutida para telas de carregamento e erro, com uso contido, desempenho e respeito a `prefers-reduced-motion`.
- Animações não devem bloquear tarefas nem atrasar acesso ao conteúdo.

## 4. Arquitetura de informação

A navegação deverá variar conforme o perfil. O mesmo produto não deve exibir a mesma tela inicial para estudante, professor e secretaria.

Áreas candidatas:
- Início / visão geral.
- Vida acadêmica.
- Aulas e planejamento.
- Atividades e projetos.
- Atendimento e solicitações.
- Biblioteca e conhecimento.
- Portfólio e passaporte.
- Oportunidades e eventos.
- Gestão da unidade.
- Administração e configurações.

A ordem e os nomes finais dependem de pesquisa e testes.

## 5. Jornada de Aprendizagem

Modelo conceitual discutido:
1. **Discover — Descobrir:** encontrar temas, áreas, projetos, eventos e oportunidades.
2. **Explore — Explorar:** aprofundar conteúdos, referências e caminhos.
3. **Practice — Praticar:** realizar exercícios, experiências e atividades.
4. **Create — Criar:** desenvolver projetos, TCCs, protótipos e produções.
5. **Share — Compartilhar:** apresentar, documentar e receber feedback.
6. **Connect — Conectar:** aproximar-se de colegas, professores, mentores, egressos e oportunidades.

A jornada é uma orientação de aprendizagem, não uma sequência rígida nem um sistema de pontuação punitivo. Deve permitir trajetórias diferentes e acessíveis.

## 6. Telas essenciais a desenhar

- Entrada/autenticação e recuperação de acesso.
- Seleção/representação de contexto quando houver mais de um vínculo.
- Dashboard específico por perfil.
- Boletim, frequência, horário e conteúdo.
- Chamada e diário docente.
- PTD/planejamento e registro de aula.
- Central de atendimento e acompanhamento de protocolo.
- Solicitações/documentos.
- Projeto/TCC com etapas e evidências.
- Portfólio e controles de privacidade.
- Biblioteca e busca.
- Painel de unidade com indicadores agregados.
- Administração de usuários, papéis e configurações.
- Estados de carregamento, erro, sessão expirada e indisponibilidade parcial.

## 7. Responsividade e acessibilidade

Mobile não deve ser uma versão comprimida do desktop. Priorizar ações rápidas, leitura e navegação por toque. Em desktop, aproveitar espaço para tabelas e fluxos complexos. Ambas as experiências devem manter consistência e acessibilidade WCAG 2.2 AA como meta.

## 8. Processo visual

Antes de retomar o desenvolvimento:
1. Mapear tarefas e fluxos do NSA atual.
2. Criar mapa de navegação por perfil.
3. Desenvolver design system e componentes.
4. Produzir protótipo de alta fidelidade cobrindo fluxos completos.
5. Revisar com o usuário e potenciais usuários das unidades.
6. Testar em celular e desktop, com teclado e leitor de tela.
7. Só então transformar o protótipo validado em implementação.

## 9. Critério de qualidade

Não considerar uma tela pronta apenas porque renderiza. Deve ter hierarquia, conteúdo plausível, ações funcionais no protótipo, estados alternativos, comportamento responsivo e coerência com os fluxos reais.