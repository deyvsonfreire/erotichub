Backlog funcional – Conteúdo digital, assinaturas e compliance legal (Eros Hub)
==============================================================================

Visão geral
-----------

Este documento traduz em **requisitos funcionais** e **backlog de desenvolvimento**:

- A visão de expansão para **conteúdo digital por assinatura** descrita em:
  - 2026-02-22-relatorio-expansao-conteudo-digital.md
- As estratégias de mitigação de risco jurídico descritas em:
  - 2026-02-22-relatorio-mitigacao-riscos-legislacao-digital.md

Objetivos:

- Criar um módulo de conteúdo digital que permita à profissional:
  - Oferecer planos de assinatura.
  - Publicar fotos e vídeos exclusivos.
  - Monetizar sua base de fãs além do atendimento presencial.
- Garantir que o desenho do produto já nasça alinhado com:
  - Lei 15.211/2025 (ECA Digital / combate à adultização).
  - Lei 15.280/2025 (crimes sexuais contra vulneráveis e divulgação de cenas de estupro).
  - Lei 15.325/2026 (profissão de influenciador digital / multimídia).

A estrutura abaixo está organizada em **épicos**, cada um com **requisitos funcionais (RF)** e **sugestões de user stories** para uso em sprints.


Épico A – Módulo de Conteúdo Digital e Assinaturas
--------------------------------------------------

Objetivo: permitir que a profissional publique conteúdo digital exclusivo e cobre assinaturas de fãs, mantendo separação clara entre:

- Bloco “Atendimento Presencial”.
- Bloco “Conteúdo Digital”.

### RF-A1 – Aba “Conteúdo Digital” no perfil público

Descrição:

- Criar uma aba dedicada “Conteúdo Digital” no perfil da profissional, distinta da aba “Atendimento Presencial”.

Telas e elementos:

- Perfil público:
  - Aba “Atendimento”.
  - Aba “Conteúdo Digital”.
- Aba “Conteúdo Digital”:
  - Resumo do plano de assinatura ativo (preço, periodicidade, benefícios).
  - Contador de assinantes.
  - Teaser de posts (miniaturas borradas ou com blur).
  - Botão “Assinar” (visível somente a usuários logados e 18+ verificados).

User story exemplo:

- Como cliente maior de 18 anos, quero ver claramente o que faz parte da assinatura de conteúdo digital, separado do atendimento presencial, para entender melhor o que estou comprando.

### RF-A2 – Cadastro e gestão de planos de assinatura

Descrição:

- Permitir que a profissional crie e gerencie 1 plano de assinatura inicial (MVP), com possibilidade futura de múltiplos planos.

Telas:

- Painel da profissional:
  - Seção “Conteúdo Digital” → “Plano de Assinatura”.

Campos mínimos:

- Nome do plano (ex.: “Conteúdo VIP”, “Clube Exclusivo”).
- Descrição curta (benefícios principais).
- Valor mensal.
- Moeda.
- Flag de status: ativo/inativo.

Regras:

- Não permitir valor zero (isso seria conteúdo gratuito; se necessário, tratar como “posts públicos”).
- Plano só é exibido no perfil se estiver ativo e a conta estiver validada (idade, documentos).

User story exemplo:

- Como profissional, quero definir preço e benefícios do meu plano de assinatura, para monetizar meu conteúdo digital de forma clara e sustentável.

### RF-A3 – Publicação de posts de fotos e vídeos exclusivos

Descrição:

- Permitir que a profissional publique posts exclusivos, disponíveis apenas para assinantes.

Telas:

- Painel da profissional → “Conteúdo Digital” → “Meus Posts”.

Campos mínimos por post:

- Título ou legenda curta.
- Tipo de mídia: foto ou vídeo.
- Upload de arquivo (mídia armazenada em bucket seguro).
- Tag de classificação básica:
  - Sensual leve.
  - Nudez explícita.
  - Fetichista (alto risco, requer revisão).
- Flag “Conteúdo apenas para assinantes”.

Regras:

- No MVP, todos os posts da aba digital são apenas para assinantes (sem posts pagos avulsos).
- Conteúdo só fica visível após passar por validação automática básica (tamanho, formato, tipo) e, se necessário, fila de moderação.

User story exemplo:

- Como profissional, quero subir fotos e vídeos exclusivos para meus assinantes, mantendo tudo organizado em um feed próprio dentro do meu perfil.

### RF-A4 – Feed de assinante e acesso ao conteúdo

Descrição:

- Após assinar, o cliente deve ter um feed de posts da profissional assinada.

Telas:

- Tela de assinatura concluída (confirmação).
- Aba “Conteúdo Digital” do perfil, agora desbloqueada.

Comportamento:

- Antes de assinar:
  - Mostrar miniaturas borradas e cadeado nos posts.
- Depois de assinar:
  - Mostrar conteúdo em resolução normal, com histórico de posts.

User story exemplo:

- Como assinante, quero acessar facilmente todos os posts da profissional que assinei, em ordem cronológica, para aproveitar o conteúdo pelo qual estou pagando.

### RF-A5 – Relatórios simples de ganhos e assinantes (MVP)

Descrição:

- Entregar à profissional uma visão básica de desempenho do conteúdo digital.

Telas:

- Painel da profissional → “Conteúdo Digital” → “Relatórios”.

Indicadores mínimos:

- Número atual de assinantes.
- Variação de assinantes nas últimas semanas.
- Receita estimada do mês (antes de taxas).

User story exemplo:

- Como profissional, quero ver quantos assinantes tenho e quanto estou faturando com conteúdo digital, para acompanhar o crescimento do meu trabalho.


Épico B – Verificação de Idade e KYC (Age-Gate Forte)
-----------------------------------------------------

Objetivo: alinhar acesso e monetização com as exigências da Lei 15.211/2025 (ECA Digital), que proíbe autodeclaração simples para conteúdos impróprios para menores.

### RF-B1 – Tela de bloqueio 18+ ao acessar o site

Descrição:

- Implementar uma camada inicial de bloqueio informando que o site contém conteúdo adulto.

Telas:

- Tela “Aviso 18+”:
  - Texto explicando que o conteúdo é destinado apenas a maiores de 18 anos.
  - Botão “Sou maior de 18 anos e desejo entrar”.
  - Link para Termos de Uso e Política de Conteúdo.

Comportamento:

- Exibição única por navegador com cookie de aceite (mas sem confiar nessa etapa como verificação definitiva).

User story exemplo:

- Como plataforma, preciso deixar claro logo na entrada que o conteúdo é adulto, para reforçar a proteção legal e educar os usuários sobre as regras.

### RF-B2 – Verificação de idade para criadores/profissionais

Descrição:

- Exigir verificação de idade robusta para toda conta de profissional que ofereça:
  - Atendimento presencial.
  - Conteúdo digital por assinatura.

Telas:

- Painel da profissional → “Verificação de Conta”.

Campos e passos:

- Upload de documento oficial (frente e verso).
- Selfie com prova de vida.
- Captura e validação via parceiro KYC.

Estados da conta:

- Pendente de verificação.
- Verificada 18+.
- Reprovada (com motivo e orientações).

User story exemplo:

- Como plataforma, preciso ter certeza de que todo criador de conteúdo é maior de idade, para cumprir a lei e reduzir riscos de responsabilidade criminal.

### RF-B3 – Verificação de idade para assinantes pagantes

Descrição:

- Para acesso à assinatura de conteúdo digital, exigir verificação mínima adicional em relação ao mero cadastro.

Possíveis abordagens (MVP):

- Validação de dados do documento durante o fluxo de pagamento.
- Confirmação via integração com meios de pagamento que já realizem checagens de idade.

User story exemplo:

- Como plataforma, quero implementar uma camada extra de verificação de idade para assinantes pagantes, de forma a reduzir o risco de menores adquirirem conteúdo adulto.


Épico C – Moderação de Conteúdo e Flags de Risco
------------------------------------------------

Objetivo: estruturar um sistema de moderação coerente com ECA Digital e com o aumento das penas para crimes sexuais (Lei 15.280/2025).

### RF-C1 – Flags internos de classificação de conteúdo

Descrição:

- Para cada post de conteúdo digital, armazenar flags internas que ajudem a classificar o risco jurídico.

Campos internos:

- Categoria de nudez:
  - Sensual (sem nudez).
  - Nudez parcial.
  - Nudez explícita.
- Categoria temática:
  - Comum (sem fetiche).
  - Fetichista (alto risco, exige revisão).
- Flag de risco:
  - Normal.
  - Revisão obrigatória.
  - Proibido/removido.

Uso:

- Alimentar filas de moderação e relatórios internos.

### RF-C2 – Fila de moderação e painel interno (admin)

Descrição:

- Criar no painel admin uma fila de moderação contendo:
  - Novos posts de conteúdo digital.
  - Conteúdos denunciados.
  - Conteúdos marcados com flag de alto risco.

Campos exibidos:

- ID do post.
- Profissional.
- Tags e categorias.
- Data de upload.
- Status atual (aprovado, pendente, removido).

Ações possíveis:

- Aprovar post.
- Remover post (com registro de motivo).
- Banir temporariamente ou definitivamente a profissional.

User story exemplo:

- Como moderador, quero ter uma fila clara com os conteúdos que exigem análise, para aprovar ou remover com base em critérios padronizados.

### RF-C3 – Política de consentimento no fluxo de upload

Descrição:

- Incluir, na tela de upload de mídia, uma seção de confirmação legal.

Elementos:

- Checkbox obrigatório com texto do tipo:
  - “Declaro que todas as pessoas neste conteúdo são maiores de 18 anos e consentiram com a gravação e publicação deste material.”
- Link para política de conteúdo e explicação resumida.

Regra:

- Sem marcar o checkbox, o upload não é concluído.

User story exemplo:

- Como plataforma, quero que cada upload de conteúdo inclua uma declaração explícita de consentimento e maioridade, para reforçar a responsabilidade do criador e a nossa diligência.


Épico D – Fluxo de Denúncia, Resposta a Incidentes e Cooperação
---------------------------------------------------------------

Objetivo: garantir que qualquer suspeita de exploração de menores, conteúdo não consentido ou cena de estupro seja tratada com prioridade máxima.

### RF-D1 – Botão de denúncia em posts e perfis

Descrição:

- Adicionar botão “Denunciar”:
  - Em cada post de conteúdo digital.
  - No perfil público da profissional.

Campos da denúncia:

- Motivo (lista de opções):
  - Suspeita de menor de idade.
  - Conteúdo não consentido ou violento.
  - Exploração sexual ou tráfico.
  - Conteúdo enganoso/spam.
  - Outro.
- Campo de texto opcional para detalhes.

Comportamento:

- Gerar ticket interno vinculado ao post/perfil.
- Enviar notificação para a fila de moderação prioritária.

### RF-D2 – Priorização automática de denúncias críticas

Descrição:

- Denúncias com motivos:
  - Suspeita de menor de idade.
  - Conteúdo não consentido ou violento.
  - Exploração sexual ou tráfico.

devem:

- Ser destacadas na fila de moderação como prioridade máxima.
- Disparar alerta para canal interno (e-mail ou sistema interno).

### RF-D3 – Registro de ações e trilha de auditoria

Descrição:

- Para cada denúncia, registrar:
  - Data/hora de recebimento.
  - Identificação (anonimizada) do denunciante, se logado.
  - Post/perfil alvo.
  - Decisão tomada (removido, mantido, conta banida etc.).
  - Tempo entre denúncia e decisão.

Uso:

- Produzir relatórios internos.
- Atender pedidos de autoridades ou órgãos reguladores.


Épico E – Contratos, Termos de Uso e Transparência
--------------------------------------------------

Objetivo: alinhar a relação com profissionais e assinantes à Lei 15.325/2026 (profissão de influenciador digital) e às demais normas.

### RF-E1 – Aceite de termos específicos para profissionais de conteúdo digital

Descrição:

- Criar um fluxo de aceite de termos específicos para profissionais que ativarem o módulo de conteúdo digital.

Telas:

- Painel da profissional → “Ativar Conteúdo Digital”.

Passos:

- Exibição de resumo das principais cláusulas:
  - Proibição de conteúdo envolvendo menores.
  - Responsabilidade por tributos e obrigações trabalhistas com terceiros.
  - Regras de uso de imagem e direitos autorais.
  - Consequências de violação (banimento, retenção de valores em investigação etc.).
- Botão de aceite com registro de data/hora e IP.

### RF-E2 – Indicação clara de natureza publicitária

Descrição:

- Permitir que a profissional marque se determinado post é:
  - Conteúdo autoral comum.
  - Conteúdo publicitário/patrocinado.

Campos adicionais:

- Flag “Conteúdo publicitário”.
- Nome do anunciante (opcional no MVP).

Comportamento:

- Exibir rótulo visual (“Conteúdo publicitário”) no post quando a flag estiver ativa.


Épico F – Backlog por fases (MVP e evolução)
--------------------------------------------

Para organizar as sprints de implementação, uma proposta de fatiamento:

### Fase 1 – MVP Estrutural (sprints iniciais)

- RF-A1 – Aba “Conteúdo Digital” no perfil.
- RF-A2 – Cadastro de plano de assinatura (1 plano).
- RF-A3 – Upload de posts (foto/vídeo) exclusivos.
- RF-B1 – Tela de bloqueio 18+ na entrada.
- RF-C3 – Checkbox de consentimento no upload.
- RF-D1 – Botão de denúncia básico em posts.

### Fase 2 – Compliance mínimo viável

- RF-B2 – Verificação de idade para profissionais (KYC).
- RF-C1 – Flags internos de classificação de conteúdo.
- RF-C2 – Fila de moderação em painel admin.
- RF-D2 – Priorização automática de denúncias críticas.
- RF-D3 – Trilha de auditoria de denúncias.
- RF-E1 – Fluxo de aceite de termos específicos para conteúdo digital.

### Fase 3 – Evolução de produto e profissionalização

- RF-A4 – Feed de assinante e experiência pós-compra.
- RF-A5 – Relatórios simples de assinantes e receitas.
- RF-B3 – Camada adicional de verificação de idade para assinantes pagantes.
- RF-E2 – Indicação de conteúdo publicitário.
- Ajustes de UX, performance e métricas de uso.


Próximos passos
---------------

- Refinar, em conjunto com a equipe, as user stories de cada RF com critérios de aceite detalhados.
- Atribuir prioridades e dependências técnicas entre os épicos.
- A partir deste documento, montar o board de sprints (ex.: separando claramente o que é “MVP de risco” e o que é “melhoria de experiência”).

