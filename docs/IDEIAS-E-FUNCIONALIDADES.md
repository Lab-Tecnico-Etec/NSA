# Ideias e funcionalidades ampliadas

Este documento reúne propostas debatidas para ampliar o NSA para além da consulta acadêmica tradicional. São ideias de produto sujeitas a validação, priorização, viabilidade, governança e autorização. A presença de uma ideia aqui não significa implementação ou aprovação institucional.

## 1. Jornada de Aprendizagem

Modelo Discover → Explore → Practice → Create → Share → Connect:
- Descobrir áreas, temas, eventos e possibilidades.
- Explorar conteúdos e referências.
- Praticar com exercícios, laboratórios e experiências.
- Criar projetos, protótipos, pesquisas e TCCs.
- Compartilhar produções, receber feedback e apresentar resultados.
- Conectar-se com colegas, professores, mentores, egressos e oportunidades.

Não deve se tornar ranking compulsório nem gamificação punitiva.

## 2. Portfólio acadêmico e profissional

- Registrar projetos, artefatos, competências e experiências.
- Organizar por trajetória, curso, disciplina e contexto curricular.
- Vincular evidências, autoria, colaboradores e orientadores.
- Permitir curadoria e revisão pelo estudante.
- Definir visibilidade: privado, compartilhado por convite ou público quando permitido.
- Exportar apresentação ou currículo acadêmico/profissional.
- Preservar direitos autorais e consentimento de participantes.
- Vincular referências externas, como GitHub, Behance e sites pessoais, sem exigir que o NSA replique essas plataformas.
- Manter histórico de evolução dos projetos e versões de apresentação.

## 3. Construtor de currículo

- Gerar rascunho de currículo com dados que o estudante escolheu disponibilizar.
- Reutilizar informações de formação, cursos, projetos, experiências, competências, idiomas e certificações.
- Permitir edição manual e diferentes versões por objetivo profissional.
- Oferecer modelos claros e acessíveis.
- Exportar em PDF e revisar antes de compartilhar.
- Nunca inventar experiência, habilidade, certificação ou resultado.
- Permitir ocultar dados pessoais desnecessários e controlar compartilhamento.
- Diferenciar informações autodeclaradas de evidências validadas.

## 4. Passaporte de competências

Registro de experiências e competências além da nota: cursos, projetos, monitoria, pesquisa, extensão, eventos, idiomas, desafios e certificações. Cada item deve ter origem, evidência, critério de validação e possibilidade de correção. Não confundir com documento oficial ou certificação reconhecida sem autorização.

Exemplos de evidências: projeto publicado, apresentação em feira, contribuição em equipe, artigo, protótipo, certificado ou validação de orientador. A plataforma não deve atribuir automaticamente uma competência só pela presença em uma aula.

## 5. Memorial de estudantes e professores

Uma memória institucional que valorize criação, contribuição, evolução e impacto, não apenas notas ou popularidade.

Critérios a desenvolver:
- Critérios públicos e transparentes.
- Diferentes categorias de contribuição.
- Evidências verificáveis.
- Representatividade entre áreas, cursos e unidades.
- Consentimento para exposição pública.
- Revisão, contestação e correção.
- Evitar competição tóxica, vieses e exposição de menores.
- Reconhecer colaboração, mentoria, inovação, pesquisa e contribuição comunitária.

## 6. Projetos, TCCs e feiras

Espaço de ponta a ponta para ideias, equipes, orientação, cronogramas, versões, entregas, banca, rubricas, exposição e memória. Possibilitar galerias de projetos e feiras presenciais/digitais com controle de publicação.

## 7. Biblioteca de conhecimento

Biblioteca unificada para materiais, guias, aulas, tutoriais, referências, documentação e acervos de projetos. Busca, filtros, coleções, curadoria, direitos de uso e acessibilidade.

## 8. Mentoria, rede de egressos e networking

- Perfis profissionais/acadêmicos com informações escolhidas pelo titular.
- Rede de egressos com adesão voluntária.
- Conexão entre estudantes de diferentes Etecs e Fatecs.
- Programas moderados de mentoria com docentes, ex-alunos e profissionais.
- Comunidades por curso, área de interesse e projeto.
- Divulgação de projetos, eventos e oportunidades.
- Colaboração entre unidades e equipes interdisciplinares.
- Controles de contato, denúncia, bloqueio e moderação.
- Salvaguardas específicas para menores de idade e limites claros para contato externo.
- Não expor dados pessoais nem permitir prospecção indiscriminada.

## 9. Central de oportunidades

- Divulgação de estágios, bolsas, eventos, desafios, cursos e programas.
- Informações de elegibilidade, prazo, fonte e responsável.
- Vagas e oportunidades compartilhadas por parceiros autorizados.
- Recomendações relacionadas aos interesses declarados pelo estudante, sem perfilamento opaco.
- Histórico de inscrições e acompanhamento, quando a integração for possível e autorizada.

## 10. Identidade digital, autenticação e identificação física

### 10.1 Autenticação biométrica local / passkeys

- Estudar WebAuthn/FIDO2 e passkeys.
- O celular ou computador gerencia a verificação local por digital, reconhecimento facial ou PIN do dispositivo.
- O NSA valida a resposta criptográfica e mantém a chave pública/identificador da credencial, não imagens faciais, digitais ou modelos biométricos.
- Permitir múltiplas credenciais por pessoa, revogação de dispositivo perdido e recuperação segura.
- Oferecer alternativas para dispositivos sem biometria ou incompatíveis.
- Distinguir autenticação da pessoa, autorização de acesso e registro de presença.

O NSA não deve presumir que sempre conseguirá identificar se o usuário usou rosto, digital ou PIN. O método local pode não ser informado ao serviço; o objetivo principal é validar a credencial.

### 10.2 NFC e catracas

- Estudar uso de celular como credencial de aproximação em leitores/catracas compatíveis.
- Avaliar cartões físicos NFC como alternativa.
- Avaliar QR Code como alternativa operacional, sem tratá-lo como equivalente de segurança ao NFC.
- Definir padrões de credencial, provisionamento, revogação, proteção contra clonagem/replay e rotação.
- Definir regras de acesso por vínculo, unidade, horário, situação e autorização institucional.
- Prever modo offline com listas/credenciais temporárias e sincronização auditável, se tecnicamente seguro.
- Não confundir leitura NFC com autorização: o controle de acesso deve validar a permissão aplicável.
- Não presumir que todo aparelho Android/iOS emula qualquer cartão ou que qualquer catraca aceite credenciais móveis.

A integração depende de levantamento dos equipamentos existentes, fornecedores, padrões suportados, rede, segurança física, políticas da unidade e autorização institucional.

### 10.3 Carteiras digitais

- Estudar credencial de identificação estudantil em Apple Wallet e Google Wallet.
- Avaliar requisitos de emissão, atualização, revogação, elegibilidade e compatibilidade.
- Não assumir disponibilidade de APIs, parceria, aprovação ou suporte universal.
- Manter alternativa física/digital acessível.

## 11. Gestão de unidade e infraestrutura

- Visão de saúde operacional da unidade.
- Atendimento, solicitações, prazos e gargalos.
- Inventário/uso de laboratórios e recursos, se validado.
- Manutenção e ocorrências de infraestrutura.
- Calendário de eventos e disponibilidade.
- Indicadores operacionais com contexto e trilha de auditoria.

O painel não deve virar ferramenta de vigilância individual. Recursos e infraestrutura dependem de integração e processos reais.

## 12. Central de atendimento e avaliação contínua

Centralizar solicitações, dúvidas, sugestões e reclamações; apresentar protocolo, etapas, prazos e responsáveis; avaliar satisfação e identificar melhorias. Requer governança de encaminhamento e atendimento humano.

## 13. IA como apoio

- Tutor de estudo e busca de conteúdo.
- Assistente para localizar procedimentos e materiais.
- Apoio à organização de projetos e tarefas.
- Apoio administrativo a docentes e equipes, sempre revisável.
- Respostas com referências e indicação de incerteza.

Proibições de produto: não decidir notas, aprovação, sanções, rematrícula, mérito ou encaminhamentos disciplinares; não gerar perfis secretos de risco; não substituir professor ou secretaria.

## 14. Comunicação e colaboração

Estudar mensagens individuais e em grupo, comunicados, canais, menções, tarefas, entregas, arquivos, comentários, calendário e reuniões. Priorizar necessidades acadêmicas próprias, padrões abertos e portabilidade. Não assumir integração com Microsoft Teams nem construir de imediato um concorrente integral.

## 15. Outras ideias debatidas

- Experiência móvel, web e eventual desktop, conforme necessidade comprovada.
- Mecanismos de valorização de unidades e comunidade escolar em escala estadual.
- Gamificação leve, com metas e reconhecimento não punitivo.
- Telas de carregamento/erro com identidade visual, sem prejudicar acessibilidade ou desempenho.
- Busca unificada com respeito às permissões.
- Notificações configuráveis e sem excesso.

## 16. Referências comparativas

O NSA atual é o principal objeto de análise e evolução. SED, Teams, Google Classroom, LinkedIn, GitHub, Behance, padrões de autenticação, carteiras digitais e sistemas de catracas são referências pontuais para observar soluções, limitações e oportunidades. Não são escopo de aprofundamento nem sistemas a copiar ou substituir. A SED, em particular, é apenas um exemplo de estudo de sistema acadêmico.

## 17. Priorização sugerida

Primeiro preservar e melhorar o núcleo acadêmico, identidade/acesso, segurança e fluxos de atendimento. Em seguida validar jornada, trabalho docente, comunicação, projetos e portfólio. Depois considerar currículo, biblioteca, passaporte, oportunidades, memorial, mentoria, internacionalização, NFC/Wallet e inteligência acadêmica avançada. A ordem final depende de pesquisa, esforço, risco, dependências e autorização.