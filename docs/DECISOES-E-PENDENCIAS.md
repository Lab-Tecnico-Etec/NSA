# Decisões, riscos e pendências

## 1. Diretrizes confirmadas nas conversas

- O NSA 2.0 é a evolução do NSA utilizado nas Etecs, não um sistema acadêmico genérico.
- Preservar fluxos essenciais e modernizar a experiência, a arquitetura e a capacidade do produto.
- NSA 2.0 e site institucional da Etec de Itaquera são projetos separados. O site é público e apresenta a unidade; o NSA atende à experiência e aos processos da comunidade escolar. Este repositório trata apenas do NSA.
- O NSA deve auxiliar a comunidade e os processos educacionais, não substituir sistemas oficiais, responsabilidades humanas ou decisões institucionais.
- O NSA atual é o principal objeto de análise e evolução.
- A SED é apenas um exemplo/referência de estudo comparativo. Não é o foco de aprofundamento, integração ou substituição. Outras plataformas também serão referências pontuais, não modelos a copiar.
- O projeto deve considerar estudantes, responsáveis autorizados, professores, secretaria, coordenação, direção, administração técnica e, em áreas restritas, egressos, mentores e parceiros.
- Jornada de Aprendizagem, projetos/TCCs/feiras, portfólio, currículo, passaporte acadêmico, biblioteca, inteligência acadêmica, desafios, mentoria, internacionalização, networking e memorial fazem parte da visão ampliada discutida.
- Central de atendimento, fluxos institucionais, painel de saúde da unidade, acessibilidade/inclusão e avaliação contínua são frentes propostas.
- Identificação digital deve estudar passkeys/biometria local, NFC, QR e carteiras digitais, sem presumir compatibilidade ou integração com catracas.
- A experiência deve ser planejada com design consistente e protótipo completo antes de voltar à implementação.
- A tentativa inicial no Lovable foi considerada insatisfatória pelo usuário. Não deve ser tomada como direção visual aprovada nem como base de produto validada.
- A ordem de trabalho deve respeitar estudo e descoberta, requisitos, arquitetura, seleção técnica, engenharia, design, implementação e homologação.

## 2. Propostas incorporadas à visão, ainda sem decisão técnica final

- Autenticação por passkeys/WebAuthn/FIDO2 com verificação biométrica local no dispositivo. O serviço deve validar credenciais criptográficas e não armazenar dados biométricos.
- Identificação por NFC para acesso físico em unidades com leitores compatíveis, com alternativa de cartão e QR conforme análise de segurança e acessibilidade.
- Credenciais em Apple Wallet/Google Wallet, sujeitas a requisitos, disponibilidade e autorização.
- Construtor de currículo que reutiliza apenas informações escolhidas pelo estudante, permite revisão e exporta PDF sem inventar experiências.
- Portfólio com autoria, evidências, versões e controle de visibilidade.
- Rede de egressos, networking, mentoria, comunidades e oportunidades com adesão voluntária, moderação e proteção de menores.
- Passaporte de competências com evidências e critérios verificáveis.
- Central de oportunidades, projetos colaborativos e vitrine de talentos.

## 3. Hipóteses técnicas, não decisões finais

- React/Vite, FastAPI, PostgreSQL, REST/OpenAPI e PWA foram considerados como direção técnica.
- Vercel, Oracle Cloud e GitHub foram mencionados como opções de infraestrutura e fluxo de trabalho.
- Passkeys, NFC, carteira digital, integração com ferramentas de colaboração e serviços externos são possibilidades a avaliar.
- Painéis de infraestrutura e recursos precisam de descoberta e validação com as unidades.
- Critérios de memorial, portfólio, passaporte e validação de competências ainda precisam de governança formal.
- Não foi escolhida arquitetura final, stack, estrutura de pastas, provedor de identidade, fornecedor de catracas ou tecnologia de Wallet.

## 4. Não realizado / não confirmado

- Nenhuma integração oficial com o NSA em produção.
- Nenhuma migração de dados.
- Nenhum acesso autorizado ao banco ou APIs oficiais.
- Nenhuma aprovação institucional da Etec de Itaquera ou do Centro Paula Souza.
- Nenhuma regra acadêmica completa validada.
- Nenhuma pesquisa de campo concluída.
- Nenhum inventário de catracas/leitores NFC concluído.
- Nenhuma prova de compatibilidade NFC/Wallet com equipamentos reais.
- Nenhum design final aprovado.
- Nenhuma implementação Lovable funcional ou validada.
- Nenhum teste de segurança, acessibilidade ou desempenho do produto completo.

## 5. Riscos

| Risco | Tratamento |
|---|---|
| Recriar regras acadêmicas incorretas | Descoberta com usuários, manuais vigentes e validação institucional |
| Interromper rotinas existentes | Migração gradual, coexistência, rollback e critérios de saída |
| Exposição indevida de dados | Privacidade por padrão, RBAC, auditoria e dados sintéticos |
| Uso indevido de biometria | Verificação local; não armazenar templates, imagens ou digitais |
| Clonagem/uso indevido de credenciais NFC | Padrões seguros, criptografia, revogação e avaliação física |
| Catracas incompatíveis | Inventário de hardware e prova de conceito autorizada |
| Exposição de menores em networking | Moderação, limites de contato, privacidade e salvaguardas |
| Currículos ou competências incorretos | Origem, evidência, revisão e distinção entre autodeclaração e validação |
| IA enviesada ou decisória | Limites explícitos, explicabilidade e decisão humana |
| Rankings prejudiciais | Reconhecimento plural, critérios transparentes e sem punição |
| Escopo excessivo | Priorização por valor, risco e capacidade |
| Dependência de fornecedor | Padrões abertos, documentação, portabilidade |

## 6. Pendências prioritárias

1. Criar matriz mestre de funcionalidades por perfil e processo.
2. Auditar o NSA atual: o que existe, funciona, falha, é parcial ou ainda não foi confirmado.
3. Mapear jornadas e processos reais de aluno, professor, secretaria, coordenação, responsáveis e gestão.
4. Validar problemas prioritários com usuários de diferentes unidades.
5. Mapear PTD, diário, aulas, conteúdos, materiais, frequência e processos documentais sem presumir regras não verificadas.
6. Definir responsabilidades, permissões e exceções.
7. Levantar dependências e fontes de dados de cada funcionalidade.
8. Estudar identidade, passkeys, NFC, QR, Wallet e controle de acesso físico, sem escolher fornecedor prematuramente.
9. Definir governança de portfólio, currículo, competências, egressos, mentoria e oportunidades.
10. Validar métricas de sucesso e critérios de aceite.
11. Definir mapa de navegação e fluxos ponta a ponta.
12. Criar design system e protótipo de alta fidelidade em desktop e mobile.
13. Revisar acessibilidade e testar com usuários.
14. Definir arquitetura e stack com base em requisitos reais.
15. Investigar possibilidades oficiais de integração e governança de dados.
16. Definir modelo de segurança, LGPD, auditoria, backup e operação.
17. Priorizar MVP com critérios de aceite e plano de evolução.

## 7. Critério para retomar implementação

Não retomar construção ampla no Lovable ou em outra plataforma apenas com um prompt geral. Antes:
- escopo priorizado e documentado;
- fluxos principais aprovados;
- matriz de responsabilidades e permissões;
- protótipo visual revisado;
- modelo de dados e integrações delimitados;
- arquitetura e ambiente escolhidos;
- critérios de aceite e testes definidos.

## 8. Registro de decisões futuras

Cada decisão relevante deve registrar data, contexto, opções consideradas, decisão, justificativa, impacto, responsável e estado (proposta, aprovada, rejeitada ou substituída).