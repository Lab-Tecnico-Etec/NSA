# Requisitos não funcionais

## 1. Segurança e privacidade

- Aplicar privacidade e proteção de dados desde o desenho.
- Mapear finalidade, base legal, necessidade e retenção de cada dado pessoal.
- Restringir acesso por papel, vínculo, unidade e contexto.
- Proteger sessões, credenciais, tokens e integrações.
- Criptografar tráfego e dados sensíveis em repouso quando aplicável.
- Registrar auditoria de acessos e alterações relevantes, sem armazenar segredos.
- Definir gestão de incidentes, backups, recuperação e descarte seguro.
- Não usar dados reais de estudantes em ambientes de demonstração.
- Não inserir informações pessoais em prompts ou serviços de IA sem avaliação, autorização e controles adequados.
- Prever direitos dos titulares e governança compatível com a LGPD.

## 2. Disponibilidade e resiliência

- Evitar que uma atualização de módulo derrube o sistema inteiro.
- Preferir implantação gradual, migrações compatíveis e rollback.
- Isolar falhas por domínio funcional sempre que viável.
- Ter monitoramento, alertas, logs estruturados e rastreabilidade.
- Definir objetivos de disponibilidade, RTO e RPO após levantamento institucional.
- Planejar backups testados e recuperação de desastre.
- Tratar indisponibilidade de integrações externas sem bloquear funcionalidades não dependentes delas.
- Exibir status de serviços e mensagens úteis sem expor detalhes internos.

## 3. Desempenho e escalabilidade

- Otimizar para dispositivos e redes de capacidade variável.
- Paginar listas e evitar consultas excessivas.
- Cachear apenas dados compatíveis com privacidade e consistência.
- Medir tempos de resposta por fluxo e perfil.
- Dimensionar infraestrutura com base em volume real e picos de uso.
- Não definir metas numéricas arbitrárias antes de medir linha de base e capacidade.

## 4. Acessibilidade e inclusão

- Buscar conformidade WCAG 2.2 nível AA como referência de projeto, sujeita a auditoria.
- Navegação integral por teclado, foco visível e ordem lógica.
- Compatibilidade com leitores de tela e semântica adequada.
- Contraste suficiente, ampliação e reflow.
- Não depender exclusivamente de cor, som ou movimento.
- Respeitar preferência por movimento reduzido.
- Linguagem simples, mensagens acionáveis e formulários compreensíveis.
- Considerar diversidade de dispositivos, conectividade e letramento digital.

## 5. Compatibilidade e experiência

- Interface responsiva para celular, tablet e desktop.
- Considerar experiência instalável/PWA e eventual aplicativo desktop somente após avaliação.
- Compatibilidade com navegadores suportados pela instituição.
- Preservar consistência de navegação entre módulos.
- Manter estados de carregamento, vazio, erro, sucesso e operação parcial bem desenhados.

## 6. Manutenibilidade e qualidade

- Arquitetura modular com limites claros.
- Contratos documentados e versionados.
- Testes unitários, integração, ponta a ponta, acessibilidade e segurança.
- CI/CD com revisão, verificações e ambientes separados.
- Migrações de banco versionadas e reversíveis quando possível.
- Documentação de operação e decisões arquiteturais.
- Observabilidade e telemetria minimizada.
- Dependências atualizadas e análise de vulnerabilidades.

## 7. Governança e conformidade

- Regras acadêmicas e administrativas configuráveis apenas por agentes autorizados.
- Toda decisão automatizada relevante deve ser explicável e contestável.
- Políticas de retenção, publicação e compartilhamento explícitas.
- Acesso externo limitado por consentimento/convite e finalidade.
- Auditoria periódica de permissões, acessibilidade e segurança.

## 8. Métricas a definir

Após diagnóstico: disponibilidade, latência por fluxo, taxa de erro, sucesso de tarefas, tempo de atendimento, satisfação, acessibilidade, incidentes, recuperação e adoção. As metas serão estabelecidas com responsáveis institucionais e dados de linha de base.