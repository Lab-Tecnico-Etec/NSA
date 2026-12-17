# Análise técnica do protótipo NSA-teste

> **Escopo:** análise estática dos arquivos preservados em `prototipo/NSA-teste/` na branch `main`. O protótipo é uma referência experimental de interface, não o NSA institucional em produção e não uma implementação pronta do NSA 2.0.

## 1. Resumo executivo

O protótipo apresenta uma aplicação SPA em React 18, JavaScript e Vite, com React Router, layout compartilhado, telas acadêmicas e dados locais de demonstração. A separação entre páginas, componentes, contexto, serviços e estilos é um ponto positivo para estudo e reaproveitamento conceitual.

Entretanto, a aplicação não possui autenticação real, autorização no servidor, backend conectado, banco de dados, persistência acadêmica ou integração institucional. Diversas ações são apenas visuais ou simuladas. Portanto, nenhum dado real de estudante, professor ou unidade deve ser inserido.

**Conclusão:** preservar a referência visual e os fluxos que forem úteis, mas não evoluir o protótipo diretamente para produção. O NSA 2.0 deve ter requisitos, arquitetura e experiência revisados antes da implementação principal.

## 2. Inventário técnico observado

| Área | Estado encontrado |
|---|---|
| Frontend | React 18 + JavaScript + Vite |
| Navegação | React Router, rotas SPA |
| Estilo | CSS global em `src/styles/globals.css` |
| Ícones | lucide-react |
| Perfis | Aluno e professor simulados |
| Sessão | `sessionStorage`, sem identidade verificada |
| Dados | Objetos e listas locais em `src/services/mock/mockData.js` |
| API | Helpers iniciais em `src/services/api/`, sem serviço conectado |
| Backend | Não implementado |
| Banco de dados | Não implementado |
| Testes | Node test runner; testes de fixtures e verificações estáticas |
| CI | Workflow documentado para build e testes; precisa ser executado novamente no ambiente de destino |

### Organização

- `src/pages/`: Login, Dashboard, Grades, Attendance, Schedule, Subjects, Documents, Requests, Notifications e Profile.
- `src/components/layout/`: layout principal.
- `src/components/common/`: componentes visuais reutilizáveis, como cabeçalho de seção e cartão de estatística.
- `src/context/`: contexto de perfil/sessão demonstrativa.
- `src/services/mock/`: fixtures acadêmicas.
- `src/services/api/`: ponto inicial para futuras chamadas HTTP.
- `src/routes/`: definição das rotas e guarda de interface.

## 3. Funcionalidades encontradas e classificação

| Funcionalidade | O que existe | Classificação |
|---|---|---|
| Login | Seleção de perfil aluno/professor; campos de usuário e senha não são validados | Simulação |
| Dashboard do aluno | Resumo, frequência, menções, próxima aula e atalhos | Visual com dados mockados |
| Dashboard do professor | Agenda e pendências de exemplo | Visual com dados mockados |
| Notas | Lista de disciplinas, menções e percentuais | Visual com dados mockados |
| Frequência | Percentual geral e por disciplina | Visual com dados mockados |
| Horário | Lista semanal estática | Visual com dados mockados |
| Disciplinas | Cartões de componentes curriculares | Visual com dados mockados |
| Documentos | Lista de documentos e botões de baixar | Parcial; ação de download não conectada |
| Solicitações | Formulário, validação local de arquivo e protocolo demonstrativo | Simulação local |
| Notificações | Tela informa que o recurso está desativado | Não implementado |
| Perfil | Exibe dados do fixture e permite sair da sessão local | Visual/sessão demonstrativa |

## 4. Problemas técnicos e riscos identificados

### 4.1 Inicialização da sessão pode liberar rota sem login

Em `src/context/AuthContext.jsx`, quando não existe a chave `nsa2-logged-out` com valor `true`, o estado inicial seleciona automaticamente o perfil de aluno se não houver papel salvo. Como consequência, uma sessão nova pode iniciar como autenticada e acessar as rotas protegidas sem passar pela tela de login.

**Prioridade: crítica para qualquer evolução do fluxo de autenticação.** Corrigir a lógica demonstrativa antes de reutilizar o fluxo em um protótipo de validação. Em produção, a autenticação e a autorização precisam ser verificadas no servidor; uma guarda React nunca será uma fronteira de segurança.

### 4.2 Campos de credenciais não participam do login

O formulário de login mantém os estados de usuário e senha, mas `handleSubmit` chama somente `logIn(role)`. Assim, qualquer conteúdo nos campos permite entrar no perfil escolhido. A própria interface identifica isso como acesso demonstrativo.

**Prioridade: alta.** Não reutilizar o formulário como evidência de autenticação funcional.

### 4.3 Ações de documentos não estão conectadas

A tela de documentos apresenta botões “Baixar”, mas não há manipulador que obtenha ou baixe um documento. A lista é fixa.

**Prioridade: média no protótipo; alta no produto real.** Definir emissão, autorização, validade, formato, histórico e trilha de auditoria antes de implementar documentos oficiais.

### 4.4 Solicitações são mantidas somente em memória

A tela de solicitações valida extensão/tipo MIME e tamanho do arquivo no navegador, cria um protocolo local e atualiza o estado React. O arquivo não é enviado nem armazenado, e os dados desaparecem ao recarregar a página. A validação no cliente, isoladamente, não é suficiente para segurança de upload.

**Prioridade: alta.** Uma implementação real precisará de API, armazenamento seguro, validação no servidor, controle de acesso, proteção contra arquivos maliciosos, retenção e trilha de auditoria.

### 4.5 Dados de demonstração parecem dados acadêmicos reais

Os fixtures usam nomes, curso, turma, horários, menções, percentuais e datas concretas. Isso é aceitável para uma demonstração claramente identificada, mas pode confundir avaliadores se os dados não forem rotulados em todas as telas.

**Prioridade: alta para apresentação pública.** Usar dados sintéticos identificados como demonstração e não incluir dados pessoais reais.

### 4.6 Informação temporal inconsistente

O dashboard do aluno contém uma data escrita diretamente no JSX (“04 de outubro de 2026”), enquanto o dashboard do professor calcula a data dinamicamente. Isso pode deixar a interface desatualizada.

**Prioridade: baixa.** Centralizar a formatação de datas e horários e, quando aplicável, usar dados de calendário da unidade.

### 4.7 Testes não cobrem comportamento de interface

Os testes existentes verificam fixtures e procuram textos/trechos de código para garantir que a demonstração esteja identificada. Não validam navegação real, autenticação, responsividade, acessibilidade, formulários em navegador ou fluxos ponta a ponta.

**Prioridade: alta antes de qualquer lançamento.** Acrescentar testes de componentes, integração e navegador, incluindo sessão nova, logout, permissões, upload, estados de erro e uso mobile.

### 4.8 Camada de API é somente um esqueleto

Os arquivos `services/api/api.js` e `auth.js` oferecem uma base para chamadas HTTP, mas as telas continuam usando fixtures. A presença desses arquivos não significa que haja backend ou integração funcionando.

**Prioridade: média nesta etapa.** Definir contratos OpenAPI, tratamento de erros, timeout, renovação de sessão, proteção contra CSRF conforme o mecanismo de autenticação, observabilidade e política de dados antes da integração.

## 5. O que pode ser reaproveitado

- A divisão geral de páginas e componentes.
- O conceito de layout compartilhado e navegação lateral.
- Os padrões de tabelas, cartões, listas e cabeçalhos, após revisão visual e de acessibilidade.
- A separação entre dados de demonstração e chamadas de API.
- A configuração inicial React/Vite e os scripts de build/teste, após atualização e validação.
- Os fluxos de consulta de notas, frequência, horário e disciplinas como ponto de partida para descoberta de requisitos.

Reaproveitamento significa referência ou refatoração controlada; não significa copiar tudo para a arquitetura definitiva.

## 6. O que precisa ser redesenhado ou refeito

- Autenticação, recuperação de acesso, gestão de sessão e autorização por papel/contexto.
- Modelo de dados, API, persistência, auditoria e regras acadêmicas.
- Experiência específica por perfil: estudante, responsável autorizado, professor, secretaria, coordenação e direção.
- Notificações e comunicação.
- Documentos, solicitações e atendimento com protocolos reais.
- Fluxos de professor para chamada, diário, lançamento/retificação de menções e planejamento, sujeitos à validação das regras institucionais.
- Estados de carregamento, vazio, erro, indisponibilidade e sucesso.
- Acessibilidade, responsividade e segurança de ponta a ponta.

## 7. Lacunas em relação à visão do NSA 2.0

O protótipo cobre apenas um recorte de consulta acadêmica. Não apresenta implementação das capacidades ampliadas discutidas para o NSA 2.0, incluindo:

- Jornada de aprendizagem e acompanhamento contextual.
- Projetos, TCC, equipes, orientação, marcos, submissões e feiras.
- Portfólio estudantil com controle de visibilidade.
- Memorial de contribuições e evolução de alunos e professores, com critérios transparentes.
- Biblioteca e repositório de conhecimento.
- Passaporte acadêmico e evidências de competências.
- Painéis de acompanhamento explicáveis e não punitivos.
- Mentoria, alumni, oportunidades e internacionalização.
- Gestão operacional de unidade, laboratórios, equipamentos e manutenção.
- Central de atendimento com status, prazos e responsáveis.
- Assistência por IA com fontes, limites e supervisão humana.

Essas lacunas não devem ser preenchidas indiscriminadamente antes de validar problemas, usuários, políticas e prioridades. O primeiro objetivo é preservar e melhorar os fluxos essenciais do NSA atual.

## 8. Plano recomendado de evolução

1. **Descoberta e validação:** mapear os fluxos do NSA atual, perfis, variações por unidade e necessidades reais com usuários e documentação disponível.
2. **Requisitos e critérios de aceite:** transformar cada fluxo prioritário em regras, permissões, estados, exceções e testes verificáveis.
3. **UX e protótipo aprovado:** redesenhar as jornadas por perfil, mantendo reconhecimento do NSA e elevando clareza, acessibilidade e uso mobile.
4. **Arquitetura e dados:** definir domínios, contratos, modelo de dados, RBAC/ABAC, auditoria, segurança, migrações e estratégia de disponibilidade.
5. **Implementação incremental:** começar por uma fatia vertical pequena, com frontend, API, banco, testes e observabilidade integrados.
6. **Validação controlada:** usar dados sintéticos e ambiente isolado; não conectar sistemas institucionais sem autorização formal.
7. **Expansão:** adicionar módulos novos somente depois que o núcleo essencial estiver validado.

## 9. Limites desta análise

Esta é uma leitura estática dos arquivos versionados no repositório. Não foi executado o projeto em navegador nem rodados `npm ci`, `npm run build` ou `npm test` nesta análise. Portanto, não há conclusão sobre o estado atual do build, comportamento visual real, compatibilidade entre navegadores ou vulnerabilidades de dependências. Essas verificações devem ser feitas em ambiente local/CI antes de qualquer decisão de implementação.

## 10. Referências internas

- [Protótipo preservado](../prototipo/NSA-teste/)
- [README do protótipo](../prototipo/NSA-teste/README.md)
- [Mapa de navegação do protótipo](../prototipo/NSA-teste/README-NAVEGACAO.md)
- [Visão do NSA 2.0](VISAO-DO-PROJETO.md)
- [Requisitos funcionais](REQUISITOS-FUNCIONAIS.md)
- [Requisitos não funcionais](REQUISITOS-NAO-FUNCIONAIS.md)
- [Experiência e design](EXPERIENCIA-E-DESIGN.md)
- [Arquitetura do projeto](ARQUITETURA.md)
- [NSA atual e migração](NSA-ATUAL-E-MIGRACAO.md)
- [Ideias e funcionalidades](IDEIAS-E-FUNCIONALIDADES.md)
- [Decisões e pendências](DECISOES-E-PENDENCIAS.md)
