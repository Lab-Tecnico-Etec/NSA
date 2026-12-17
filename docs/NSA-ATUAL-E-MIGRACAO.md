# Relação com o NSA atual e estratégia de evolução

## 1. Regra de continuidade

O NSA 2.0 é concebido como evolução do NSA utilizado nas Etecs. Deve compreender os processos existentes e preservar os fluxos essenciais antes de propor substituições. Não presumir que a interface, regras ou dados do sistema atual possam ser reproduzidos sem autorização e levantamento técnico.

## 2. Capacidades do NSA atual relatadas nas discussões

As funcionalidades abaixo foram consolidadas a partir de referências e descrições públicas consultadas nas conversas. A disponibilidade pode variar conforme unidade, perfil, habilitação e processo vigente; precisa ser confirmada com documentação atualizada e usuários.

### Estudante e responsável
- Consulta de menções/resultados e boletim.
- Frequência e faltas.
- Conteúdo/diário de aula e materiais.
- PTD e informações de planejamento disponibilizadas.
- Horários e informações de professores.
- Perfil e informações acadêmicas.
- Rematrícula quando habilitada.
- Solicitação de documentos.
- Mensagens, sugestões, reclamações e pesquisas.

### Professor
- Chamada/registro de frequência.
- Registro de menções.
- PTD e planejamento.
- Diário/registro de aulas e conteúdos.
- Materiais.
- Ocorrências e registros permitidos.

### Secretaria
- Processos e registros acadêmicos.
- Histórico e documentos.
- Relatórios e rotinas administrativas autorizadas.

## 3. Fontes públicas citadas durante a pesquisa

Referências a revisar antes de uso institucional:
- Manual NSA hospedado em domínio CPS, edição 2025, consultado na conversa de 03/12.
- Páginas de Etecs (incluindo Guarulhos, Itapevi e ETESP) descrevendo recursos e orientações de uso.
- Site do fornecedor NSA Online, que apresenta módulos/áreas NSA Secretaria, Professor, Online e Mobile.
- Página de Etec apontando para o endereço nsaetec.com.br.

Essas referências são pistas documentais, não substituem validação com a administração do sistema, documentação oficial vigente ou entrevistas. Links e metadados bibliográficos completos devem ser adicionados quando a equipe revisar as fontes originais.

## 4. NSA-teste

Existe um protótipo exploratório em repositório separado, referido como `Lvc4br/NSA-teste`. Nas conversas foi descrito como aplicação React/Vite com dados simulados e sessionStorage, contendo exemplos de dashboard, notas, frequência, horário, disciplinas, documentos, solicitações, notificações, perfil e seletor de perfil.

Limitações conhecidas: não é o NSA oficial; não possui backend/autenticação institucional real; dados são simulados; não comprova regras de negócio ou integração. Deve ser analisado como referência de ideias e fluxos, não copiado sem revisão.

## 5. Estratégia de evolução proposta

### Etapa A — descoberta
- Inventariar funções atuais por perfil e unidade.
- Obter manuais e regras atualizadas.
- Mapear jornadas, exceções, integrações e dados.
- Entrevistar estudantes, responsáveis, professores e secretaria.
- Identificar tarefas críticas, sazonalidade e requisitos legais.

### Etapa B — equivalência funcional
- Criar matriz função atual → requisito NSA 2.0 → teste de aceitação.
- Identificar lacunas e diferenças de regra.
- Validar resultados, permissões, relatórios e documentos.
- Não desativar fluxo existente antes de comprovar equivalência e autorização.

### Etapa C — integração e migração
- Confirmar com responsáveis institucionais se existem APIs, exportações ou contratos permitidos.
- Identificar sistema de registro oficial e fonte de verdade.
- Definir mapeamento, qualidade, deduplicação e proveniência.
- Executar migração piloto com dados autorizados e ambiente controlado.
- Validar contagens, amostras, totais e reconciliação.
- Planejar coexistência, sincronização, rollback e suporte.
- Migrar por etapas e por unidade somente com autorização formal.

### Etapa D — transição
- Comunicação e treinamento.
- Operação paralela quando necessária.
- Monitoramento de erros e atendimento reforçado.
- Critérios de saída e reversão.
- Desativação de legado apenas por decisão institucional.

## 6. Restrições

- Nenhuma integração oficial foi estabelecida.
- Não há autorização confirmada para acessar banco, APIs ou dados reais.
- Não afirmar que o NSA 2.0 substitui oficialmente o sistema em produção.
- Não usar dados reais de alunos em demonstrações.
- Não copiar código, marca ou ativos de terceiros sem verificar direitos e autorização.
- A autoridade sobre registros acadêmicos deve permanecer claramente definida.

## 7. Resultado esperado

Uma evolução que preserve a confiança e a continuidade dos processos, reduza fricção e introduza novos recursos de forma gradual, auditável e reversível.