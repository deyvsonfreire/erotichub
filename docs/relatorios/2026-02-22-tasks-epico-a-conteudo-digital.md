Tasks detalhadas – Épico A: Módulo de Conteúdo Digital e Assinaturas
====================================================================

Contexto
--------

Este arquivo detalha as tasks de desenvolvimento derivadas dos requisitos funcionais do:

- Épico A – Módulo de Conteúdo Digital e Assinaturas
- Definido em: 2026-02-22-backlog-expansao-conteudo-digital-e-compliance.md

As tasks são pensadas para o stack atual do Eros Hub (Next.js App Router, React, TypeScript, mock data) e devem ser refinadas em subtarefas técnicas conforme a sprint.


Bloco A1 – Aba “Conteúdo Digital” no perfil público
---------------------------------------------------

1. Criar estrutura de rotas e layout para aba “Conteúdo Digital”
- Adicionar lógica na página de perfil ([slug]) para suportar abas (“Atendimento” x “Conteúdo Digital”).
- Criar seção de layout para a aba “Conteúdo Digital” reutilizando o grid atual (main + sidebar).
- Garantir que a nova aba conviva bem com perfis de massagistas e acompanhantes.

2. Implementar componentes base da aba “Conteúdo Digital”
- Criar componente para cabeçalho da aba, exibindo:
  - Resumo do plano de assinatura ativo (mock).
  - Contador de assinantes (mock).
  - Chamada para ação “Assinar”.
- Criar componente para “teasers” de posts (miniaturas com blur e cadeado).

3. Integrar exibição condicional conforme autenticação/idade
- Definir, em nível de UI, estados para:
  - Usuário não logado (mostrar call-to-action genérica).
  - Usuário logado não assinante (teasers com botão “Assinar”).
  - Usuário assinante (conteúdo desbloqueado – a ser conectado em fases posteriores).
- Preparar hooks ou contexto de autenticação/mock para simular esses estados na ausência de backend real.


Bloco A2 – Cadastro e gestão de plano de assinatura (profissional)
------------------------------------------------------------------

4. Criar seção “Conteúdo Digital” no painel da profissional
- No painel da profissional, adicionar nova entrada de menu “Conteúdo Digital”.
- Criar página inicial dessa seção com resumo:
  - Status do módulo (ativo/inativo).
  - Plano atual ou convite para criar o primeiro plano.

5. Implementar formulário de criação/edição de plano
- Criar formulário com campos:
  - Nome do plano.
  - Descrição curta.
  - Valor mensal.
  - Moeda.
  - Status ativo/inativo.
- Implementar validações básicas (campo obrigatório, valor numérico, valor > 0).
- Salvar dados em mock state/local (ou contexto) para MVP.

6. Conectar plano da profissional ao perfil público
- No perfil público, consumir o plano definido no painel da profissional para:
  - Exibir nome do plano.
  - Exibir preço.
  - Exibir descrição curta.
- Garantir fallback visual quando a profissional ainda não tiver plano configurado.


Bloco A3 – Publicação de posts de fotos e vídeos exclusivos
-----------------------------------------------------------

7. Criar modelo de dados para posts de conteúdo digital
- Definir tipo TypeScript para post digital (id, título, tipo de mídia, URL, tags, flags).
- Adicionar estrutura de mock data para posts vinculados a um profileId.

8. Implementar tela “Meus Posts” no painel da profissional
- Na seção “Conteúdo Digital”, criar subaba “Meus Posts”.
- Exibir lista de posts com:
  - Miniatura.
  - Título.
  - Tipo (foto/vídeo).
  - Data de publicação.
  - Status (ativo/inativo).
- Incluir ações básicas:
  - Criar novo post.
  - Editar título/descrição.
  - Desativar/reativar post.

9. Implementar fluxo de criação de novo post com upload
- Criar formulário de novo post com campos:
  - Título/legenda.
  - Upload de foto ou vídeo (no MVP, aceitar apenas upload local com mock de URL).
  - Tag de classificação básica (sensual, nudez explícita, fetichista).
  - Flag “conteúdo apenas para assinantes”.
- Integrar o checkbox de consentimento legal descrito no backlog (reuso de texto).
- Persistir dados em mock state, pronto para futura integração com backend/armazenamento real.


Bloco A4 – Feed de assinante e acesso ao conteúdo
-------------------------------------------------

10. Implementar listagem de posts na aba “Conteúdo Digital” (perfil público)
- Consumir lista de posts digitais da profissional para montar o feed.
- Renderizar diferentes estados:
  - Visitante/não assinante: miniaturas borradas + ícone de cadeado.
  - Assinante (estado simulado): conteúdo em claro.

11. Criar tela de confirmação de assinatura (estado de sucesso)
- Criar template de tela/caixa de confirmação após “assinar”:
  - Mensagem de boas-vindas.
  - Dica de navegar pelo feed de conteúdo digital.
- Conectar esse estado com a lógica de desbloqueio da aba (mesmo que de forma mock).


Bloco A5 – Relatórios simples para a profissional (conteúdo digital)
--------------------------------------------------------------------

12. Construir página de relatórios de conteúdo digital
- Na seção “Conteúdo Digital” do painel, criar subaba “Relatórios”.
- Exibir, inicialmente com dados mock:
  - Número atual de assinantes.
  - Variação de assinantes nas últimas semanas (pequeno gráfico ou lista).
  - Receita estimada do mês com conteúdo digital (antes de taxas).

13. Preparar estrutura para evolução futura de métricas
- Definir tipos e interfaces para métricas de desempenho de conteúdo digital.
- Organizar o componente de relatórios de forma que seja fácil trocar mock data por dados reais.


Bloco A6 – Integrações de navegação e comunicação
-------------------------------------------------

14. Integrar entrada de “Conteúdo Digital” na IA de navegação
- Atualizar links de páginas como “Anuncie” e “Como funciona” para:
  - Mencionar a existência do módulo de conteúdo digital (quando disponível).
  - Direcionar profissionais para a nova área no painel.

15. Ajustar mensagens de marketing internas
- Atualizar textos estáticos que falam de planos/benefícios para refletir:
  - Que agora há monetização via conteúdo digital, além de atendimento presencial.


Sugestão de primeiros sprints focando no Épico A
------------------------------------------------

Sprint 1 (MVP visual do módulo)
- Entregar Bloco A1 completo (aba “Conteúdo Digital” no perfil).
- Entregar Bloco A2 itens 4 e 5 (seção e formulário de plano no painel).

Sprint 2 (Posts e feed)
- Entregar Bloco A3 completo (modelo de dados, “Meus Posts” e criação de post).
- Entregar Bloco A4 item 10 (feed de posts na aba “Conteúdo Digital”).

Sprint 3 (Experiência de assinante e métricas iniciais)
- Entregar Bloco A4 item 11 (confirmação de assinatura e estados).
- Entregar Bloco A5 completo (relatórios básicos).
- Entregar Bloco A6 (integração de navegação e mensagens).


Plano operacional em 4 fases (continuidade)
-------------------------------------------

Fase 1 – Fechamento do Sprint 1 (A1 + A2)
- [x] Estruturar abas no perfil público: Atendimento Presencial x Conteúdo Digital.
- [x] Criar seção Conteúdo Digital no painel da profissional.
- [x] Criar formulário do plano com campos mínimos (nome, descrição, valor, moeda, ativo/inativo).
- [x] Conectar plano do painel com o perfil público (nome, preço, descrição), com fallback quando não houver plano ativo.
- [x] Aplicar regra de exibição: plano só aparece quando módulo estiver ativo e perfil validado.
- [x] Simular estados de acesso da aba digital (visitante, logado não assinante, assinante).

Fase 2 – Conteúdo e feed (A3 + A4.10)
- [x] Criar tipo TypeScript para post digital.
- [x] Criar mock data de posts por profileId/profileSlug.
- [x] Criar subárea “Meus Posts” no painel Conteúdo Digital.
- [x] Implementar ações de CRUD leve no painel (criar, editar metadados, ativar/desativar).
- [x] Criar formulário de novo post com título, mídia, classificação e flag assinante.
- [x] Exibir feed na aba pública com teaser bloqueado para não assinante.

Fase 3 – Conversão e gestão (A4.11 + A5 + A6)
- [x] Implementar estado de confirmação após assinatura.
- [x] Conectar estado de assinatura simulada ao desbloqueio do feed.
- [x] Criar subaba “Relatórios” com assinantes, variação e receita estimada.
- [x] Definir interfaces de métricas para troca futura de mock por backend.
- [x] Atualizar mensagens e rotas institucionais (“Anuncie”, “Como funciona”) com monetização digital.
- [x] Ajustar cópias internas para posicionar o modelo híbrido (presencial + digital).

Fase 4 – Compliance mínimo viável (B1 + C1/C2/C3 + D1 base)
- [x] Implementar aviso 18+ de entrada.
- [x] Exigir confirmação de consentimento legal no upload de post digital.
- [x] Introduzir flags internas de classificação (nudez, temática, risco).
- [x] Criar base de fila de moderação para conteúdo digital no admin.
- [x] Incluir gatilho inicial de denúncia em posts digitais.
- [x] Registrar trilha mínima de auditoria das ações de moderação.


Roteiro de homologação interna (execução recomendada)
-----------------------------------------------------

Fluxo 1 – Entrada e segurança básica
- Acessar homepage em aba anônima e validar exibição do aviso 18+.
- Confirmar aceite e validar persistência do aceite após refresh.
- Acessar Termos e Privacidade a partir do modal.

Fluxo 2 – Plano digital no painel
- Acessar `/painel/conteudo-digital` e alternar cenário de homologação.
- Editar nome, descrição, valor e status do plano.
- Salvar e validar mensagem de sucesso.
- Abrir perfil público correspondente e validar refletindo os dados.

Fluxo 3 – Gestão de posts no painel
- Na aba “Meus Posts”, criar post com e sem “apenas assinantes”.
- Validar bloqueio da publicação quando consentimento não for marcado.
- Editar título de post existente.
- Desativar e reativar posts.
- Restaurar cenário e validar retorno aos mocks base.

Fluxo 4 – Feed público e conversão
- Abrir perfil em `tab=conteudo` com `access=visitante`.
- Validar conteúdo bloqueado para posts de assinante.
- Simular assinatura e validar estado `subscribed=1`.
- Confirmar conteúdo desbloqueado para assinante.
- Acionar “Denunciar conteúdo” e validar feedback visual.

Fluxo 5 – Relatórios e indicadores
- Acessar aba “Relatórios” no painel de conteúdo digital.
- Validar gráfico de assinantes e receita estimada mensal.
- Validar consistência com o valor e assinantes do plano ativo.

Fluxo 6 – Moderação admin
- Acessar `/admin/moderacao-conteudo`.
- Filtrar por status e buscar por slug/título/tag.
- Aprovar, remover e recolocar item como pendente.
- Validar incremento da trilha de auditoria para cada ação.
