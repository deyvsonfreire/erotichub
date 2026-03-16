Estratégias de mitigação de riscos legais (ECA Digital, crimes sexuais e influenciadores)
========================================================================================

Contexto geral
--------------

Com a expansão do Eros Hub para integrar **atendimento presencial** e **conteúdo digital por assinatura**, a plataforma passa a operar em um ambiente regulatório mais sensível, especialmente após:

- **Lei 15.211/2025 – ECA Digital / Combate à adultização**
- **Lei 15.280/2025 – Aumento de penas em crimes sexuais contra vulneráveis**
- **Lei 15.325/2026 – Reconhecimento da profissão de influenciador digital / profissional multimídia**

Essas normas não substituem o Estatuto da Criança e do Adolescente (ECA), o Código Penal, a LGPD, o Marco Civil da Internet e demais leis; elas **endurecem obrigações e sanções**, principalmente para:

- Plataformas que oferecem conteúdos impróprios para menores (como pornografia, erotismo explícito e serviços sexuais)
- Serviços que permitem criação, monetização e recomendação de conteúdos digitais
- Profissionais que atuam como criadores de conteúdo/influenciadores

O objetivo deste relatório é propor **estratégias práticas de mitigação de riscos** para o Eros Hub, alinhando produto, operação e governança às novas exigências.


1. Lei 15.211/2025 – ECA Digital / Combate à adultização
--------------------------------------------------------

### 1.1. Pontos centrais da lei relevantes para o Eros Hub

- **Verificação de idade confiável, vedada a autodeclaração simples**
  - Plataformas que disponibilizam conteúdo impróprio ou proibido para menores (como pornografia ou serviços sexuais) devem adotar **mecanismos robustos de verificação de idade a cada acesso** ao conteúdo sensível, **não bastando um “declaro ser maior de 18 anos”**.
  - Contas de menores de até 16 anos devem ser vinculadas a responsável legal, com supervisão parental ativada por padrão. No caso do Eros Hub, o produto é explicitamente voltado **apenas a maiores de 18 anos**, então o foco é impedir totalmente o acesso de menores, não configurando ambiente “misto”.

- **Combate à adultização e proteção contra conteúdos nocivos**
  - A lei reforça a obrigação das plataformas de **evitar exposição precoce de menores** a conteúdos de caráter sexual, violento ou que explore vulnerabilidade emocional (incluindo pornografia, erotização extrema, exploração sexual e jogos de azar).
  - Há dever de **remoção rápida** de conteúdos que envolvam pornografia infantil, exploração sexual de menores ou que incentivem automutilação/suicídio, além de obrigação de **notificação às autoridades competentes**.

- **Transparência, supervisão e sanções**
  - Exigência de **políticas claras**, termos de uso específicos para proteção de crianças e adolescentes e canais acessíveis de denúncia.
  - Previsão de **multas administrativas elevadas, advertência, suspensão de funcionamento e proibição de atividades** em caso de descumprimento sistemático.

### 1.2. Riscos específicos para o Eros Hub

- Acesso de menores à plataforma, ainda que “esporádico”, por falhas na barreira de idade.
- Upload de conteúdo envolvendo **aparência de menores** (ou dúvida razoável sobre a idade) por profissionais cadastrados.
- Promoção de conteúdos que possam ser interpretados como **incentivo à adultização** de adolescentes (por estética, linguagem, narrativas, “teen”, “novinha” etc.).
- Falhas na remoção e notificação de conteúdos com suspeita de exploração sexual de menores.

### 1.3. Estratégias de mitigação de risco

**1) Arquitetura de idade e acesso**

- Implementar um **“age-gate forte” em múltiplas camadas**:
  - Tela inicial com aviso de conteúdo adulto e exigência de confirmação de maioridade.
  - Restrição completa de criação de conta, navegação em perfis e visualização de fotos/vídeos a **usuários devidamente validados como maiores de 18 anos**.
- Adotar, para **usuários pagantes e profissionais**, pelo menos uma forma de **verificação de idade confiável**, como:
  - Validação de documento oficial (RG, CNH, passaporte) via parceiro especializado em KYC.
  - Selfie com prova de vida comparada com documento.
  - Emissão de “selo 18+ verificado” para contas confirmadas.
- Registrar, de forma segura e conforme LGPD, os dados mínimos necessários para comprovar que a plataforma **tomou medidas razoáveis** para impedir acesso de menores.

**2) Política de conteúdo e taxonomia anti-adultização**

- Proibir, nos termos de uso e na política de conteúdo:
  - Qualquer conteúdo que envolva crianças e adolescentes, ou que **dê aparência de menoridade**, mesmo se o criador for maior de idade.
  - Uso de termos como “novinha”, “teen”, “colegial”, “lolita” e similares na descrição de perfis, títulos de conteúdos ou tags.
- Estruturar uma **taxonomia interna de classificação de risco** para conteúdos:
  - Conteúdo permitido (adulto consensual, sem referência a menores).
  - Conteúdo sensível (temas fetichistas com maior risco reputacional, que exigem revisão humana obrigatória).
  - Conteúdo proibido (qualquer menção ou sugestão de menores, violência sexual, coerção).
- Usar **ferramentas de IA/análise automatizada** (sempre com revisão humana na decisão final) para:
  - Detectar rostos possivelmente menores de idade.
  - Sinalizar palavras-chave problemáticas em títulos, descrições e comentários.

**3) Pipeline de moderação e resposta a incidentes**

- Criar um **fluxo padronizado de moderação** com:
  - Fila de revisão prévia de conteúdos de novos profissionais.
  - Revisão prioritária de denúncias de usuários.
  - Escalonamento automático para equipe jurídica/compliance em suspeitas de envolvimento de menores.
- Definir e documentar um **plano de resposta a incidentes**:
  - Remoção imediata do conteúdo suspeito.
  - Bloqueio preventivo da conta envolvida.
  - Preservação segura de evidências digitais (logs, IPs, metadados) para eventual investigação.
  - Notificação às autoridades competentes, quando aplicável.
- Manter **registros auditáveis** das decisões de moderação, para demonstrar diligência em caso de questionamento por órgãos reguladores ou judiciais.


2. Lei 15.280/2025 – Crimes sexuais e exploração de vulneráveis
--------------------------------------------------------------

### 2.1. Pontos centrais da lei relevantes para o Eros Hub

- **Aumento de penas para crimes sexuais contra vulneráveis**
  - Estupro de vulnerável com pena de **10 a 18 anos** de reclusão.
  - Elevação de penas para corrupção de menores e exploração sexual infantil.

- **Endurecimento contra divulgação de cenas de estupro e violência sexual**
  - Oferecer, transmitir, vender, publicar ou divulgar cenas de estupro ou estupro de vulnerável torna-se ainda mais gravemente punido.
  - Enfatiza a necessidade de **bloqueio e remoção imediata** de qualquer conteúdo que possa se enquadrar nessa categoria.

- **Medidas complementares**
  - Coleta obrigatória de DNA em certos casos, uso de tornozeleira em saídas temporárias e ajustes no ECA e na LBI reforçam a prioridade de proteção da vítima.

### 2.2. Riscos específicos para o Eros Hub

- Upload de vídeos ou fotos que retratem:
  - Situações que possam ser interpretadas como estupro, coerção, abuso ou vulnerabilidade extrema, mesmo sob alegação de “ficção”.
  - Conteúdos sem consentimento de todas as pessoas retratadas.
- Utilização da plataforma para:
  - Divulgação de material obtido mediante violência ou coação.
  - Promoção de encontros com **vítimas vulneráveis** (inclusive por questões de saúde mental, dependência química, deficiência ou incapacidade de consentir).

### 2.3. Estratégias de mitigação de risco

**1) Política de consentimento e responsabilização do criador**

- Exigir que todo profissional/creator:
  - Declare formalmente que **todas as pessoas presentes no conteúdo são maiores de idade e consentiram** com a gravação e publicação.
  - Concorde com cláusulas contratuais que:
    - Proíbem expressamente upload de cenas de violência sexual, estupro, coerção ou abuso.
    - Atribuem responsabilidade direta ao criador em caso de falsidade nas declarações, sem prejuízo de responsabilidade solidária da plataforma em determinadas situações.
- Incluir, nos fluxos do painel do profissional:
  - Checkboxes de confirmação de maioridade e consentimento em cada novo upload, além do aceite global nos termos de uso.

**2) Moderação reforçada para conteúdos de risco**

- Criar critérios claros para **conteúdos barrados automaticamente**, por exemplo:
  - Uso de tags ou textos que façam apologia a estupro, coerção, “sexo forçado”, “inconsciente”, entre outros.
  - Conteúdos que visualmente sugiram incapacidade da pessoa de consentir (aparência desacordada, amarrada sem contexto consensual, ambiente que remeta a abuso etc.).
- Estabelecer um **núcleo de revisão de alta criticidade**, com:
  - Treinamento específico em reconhecimento de sinais de violência sexual.
  - Autonomia para banir contas, reter pagamentos e acionar jurídico.

**3) Cooperação com autoridades e preservação de provas**

- Garantir que a infraestrutura da plataforma:
  - Permita **preservar logs, registros de IP, histórico de uploads e alterações**, de forma segura, para eventual requisição judicial.
  - Tenha trilhas de auditoria que demonstrem:
    - Quando o conteúdo foi publicado.
    - Quando foi denunciado.
    - Quando foi removido e por qual motivo.
- Documentar um procedimento de **cooperação com Ministério Público, polícia e conselhos tutelares** em casos de investigação, respeitando LGPD e direitos fundamentais.


3. Lei 15.325/2026 – Profissão de influenciador digital / profissional multimídia
-------------------------------------------------------------------------------

### 3.1. Pontos centrais da lei relevantes para o Eros Hub

- **Reconhecimento legal da profissão de multimídia/influenciador digital**
  - A lei reconhece como profissional de multimídia/influenciador quem cria, produz, edita, gerencia e distribui conteúdos digitais em múltiplas plataformas.
  - Não cria reserva de mercado rígida, mas:
    - Reconhece essa atividade como **trabalho profissional**, ainda que exercido como autônomo/PJ.
    - Traz maior expectativa de **responsabilidade e conformidade** com normas de publicidade, transparência, proteção de dados e direitos autorais.

- **Impactos em contratos, tributação e responsabilidade**
  - A relação entre plataforma e criadores passa a ser vista com mais atenção sob:
    - Possível reconhecimento de vínculo empregatício em casos específicos.
    - Dever de transparência em publicidade (publis, anúncios disfarçados).
    - Obrigações fiscais e contábeis associadas à atividade profissional.

### 3.2. Riscos específicos para o Eros Hub

- Arranjos contratuais com profissionais que, se mal desenhados, possam ser interpretados como:
  - Vínculo de emprego não declarado.
  - Terceirização irregular de atividade-fim.
- Falta de clareza sobre:
  - Quem é titular de direitos autorais sobre fotos e vídeos.
  - Responsabilidades por publicidade enganosa ou abusiva.
  - Obrigações de transparência quando conteúdos tiverem caráter publicitário ou de venda de outros serviços/produtos.

### 3.3. Estratégias de mitigação de risco

**1) Modelagem contratual dos profissionais do Eros Hub**

- Revisar os **termos de uso dos profissionais e contratos de adesão** para:
  - Enquadrar o profissional como **usuário anunciante / creator independente**, que utiliza a plataforma como meio de intermediação, e não como empregado.
  - Deixar explícito:
    - Que o profissional é responsável por seus tributos, recolhimentos e obrigações trabalhistas com terceiros.
    - Que a plataforma não garante faturamento mínimo nem impõe jornada ou metas típicas de emprego.
- Sugerir (e futuramente integrar) opções de:
  - Formalização via MEI ou outros regimes simplificados, principalmente para criadores com renda recorrente significativa.

**2) Regras claras sobre publicidade, transparência e uso de imagem**

- Incluir nas políticas:
  - Exigência de rotulagem adequada quando o conteúdo tiver natureza **publicitária/comercial de terceiros** (por exemplo, posts patrocinados por marcas).
  - Regras sobre:
    - Uso de imagem de terceiros (clientes, parceiros).
    - Proibição de divulgação de dados pessoais de clientes sem consentimento.
    - Consentimento expresso para uso da imagem do profissional em campanhas institucionais do Eros Hub.

**3) Direitos autorais e licenciamento de conteúdo**

- Estabelecer claramente:
  - Que o criador é **titular dos direitos autorais** das fotos e vídeos produzidos, salvo acordo específico em contrário.
  - Que, ao subir conteúdo na plataforma, ele concede ao Eros Hub uma **licença não exclusiva, mundial, limitada à operação da plataforma** (exibição aos assinantes, divulgação do próprio perfil, etc.).
- Prever:
  - Possibilidade de retirada de conteúdo e encerramento de conta, com regras sobre backups e prazos de retenção.
  - Mecanismos de denúncia de violação de direitos autorais (“notice and takedown”).


4. Estratégia integrada de mitigação de riscos para o Eros Hub
-------------------------------------------------------------

### 4.1. Camadas de proteção

Pensando na realidade do Eros Hub, faz sentido organizar a mitigação em **quatro camadas**:

1. **Produto e UX**
   - Age-gate robusto.
   - Fluxos de upload com avisos claros sobre proibições.
   - Destacar políticas de conteúdo e idade nos pontos de maior fricção (cadastro, contratação de planos, upload de mídia).

2. **Tecnologia e dados**
   - Integração com provedores de verificação de identidade/idade.
   - Ferramentas de classificação de conteúdo (imagens, textos, vídeos) para detecção de riscos.
   - Logs estruturados e trilhas de auditoria para moderação e incidentes.

3. **Governança e compliance**
   - Nomeação de responsável por proteção de menores e conteúdo sensível.
   - Criação de políticas internas escritas (idade, consentimento, exploração sexual, cooperação com autoridades).
   - Programas periódicos de treinamento para a equipe de moderação e atendimento.

4. **Jurídico e contratos**
   - Alinhamento contínuo com ECA Digital, Lei 15.280/2025, Lei 15.325/2026, LGPD e Marco Civil.
   - Atualização dos termos de uso, política de privacidade e contratos de profissionais.
   - Preparação de modelos de respostas e comunicações formais em caso de investigação ou notificação oficial.

### 4.2. Recomendações práticas priorizadas (MVP de conformidade)

**Curto prazo (antes de lançar o módulo de conteúdo digital):**

- Implementar age-gate robusto (mínimo: verificação documental para criadores e assinantes pagantes).
- Atualizar termos de uso, com:
  - Proibição expressa de qualquer conteúdo envolvendo menores ou aparência de menoridade.
  - Cláusulas de consentimento e responsabilização do criador.
  - Regras sobre direitos autorais e uso de imagem.
- Definir política de moderação com:
  - Categorias de conteúdo proibido.
  - Fluxo de denúncias e remoção rápida.
  - Critérios de escalonamento para jurídico/compliance.

**Médio prazo:**

- Contratar parceiro de KYC/age verification com APIs integradas à plataforma.
- Implementar ferramentas básicas de análise automatizada de conteúdo (texto e imagem) com revisão humana.
- Estruturar núcleo de moderação especializada em conteúdo adulto, com checklists específicos para suspeita de menoridade ou violência sexual.

**Longo prazo:**

- Evoluir para um sistema de **gestão integrada de riscos**, com indicadores (KPIs) de:
  - Tempo médio de resposta a denúncias.
  - Volume de conteúdos removidos por categoria de violação.
  - Incidentes envolvendo suspeita de menores ou de crimes sexuais.
- Trabalhar em **programas de educação digital** com as profissionais:
  - Boas práticas de consentimento e limites.
  - Cuidados com exposição de dados e localização.
  - Gestão de comunidade e prevenção de assédio.


Conclusão
---------

As mudanças legislativas recentes criam um cenário de **tolerância quase zero** para plataformas que negligenciam a proteção de crianças e adolescentes, bem como para qualquer forma de exploração sexual ou uso irresponsável da influência digital.

Para o Eros Hub, a melhor estratégia não é apenas “evitar punições”, mas **incorporar a proteção de menores, o respeito ao consentimento e a profissionalização dos criadores como pilares centrais da marca**. Isso reduz riscos jurídicos, melhora a percepção pública e torna o produto mais sustentável no longo prazo, mesmo em um ambiente regulatório que tende a ficar ainda mais rigoroso.

