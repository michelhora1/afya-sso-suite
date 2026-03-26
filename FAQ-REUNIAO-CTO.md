# FAQ Completo — Preparação para Reunião com CTO

> Documento interno para o time Foundation. Não publicar.
> Preparado para reunião com Denis / Durães (chapéu WhiteBook).

---

## 0. POR QUE NÃO API DIRETA — DEFESA COMPLETA

> Esta seção é a mais importante do documento. Cobre todos os ângulos de ataque possíveis sobre a decisão de não expor um endpoint `POST /auth/login`.

### A decisão em uma frase

**Quem controla o fluxo de login controla a segurança da credencial.** Se a senha sai do SSO e passa pelo produto, o SSO perde o controle — e o risco se multiplica por cada produto que toca a senha.

---

### Argumento 1: "É só um POST /auth/login. Simples, limpo, rápido."

**Parece simples. Mas transfere responsabilidade de segurança do SSO para cada produto.**

O que muda quando a senha passa pelo produto:

| | Senha fica no SSO (Widget/OIDC) | Senha passa pelo produto (API direta) |
|---|---|---|
| **Quem vê a senha** | Apenas o SSO | SSO + cada produto que integra |
| **XSS no frontend do produto** | Não captura senha (login é no SSO) | Captura email + senha em texto |
| **Log acidental** | Impossível (produto não tem a senha) | Um `console.log(req.body)` expõe tudo |
| **Sentry/Datadog captura body** | Body não contém senha | Body contém email + senha |
| **Produto comprometido** | Atacante pega tokens temporários (1h) | Atacante pega senhas permanentes |
| **Impacto do incidente** | Limitado a um produto | Acesso a todos os 13 produtos do ecossistema |

**Resposta curta:** "Simples pra quem consome, perigoso pra quem protege. A simplicidade da integração vem do Widget, não de expor credenciais."

---

### Argumento 2: "A gente roda mTLS. A senha vai criptografada de ponta a ponta."

**mTLS protege o trânsito. O risco da API direta não está no trânsito — está nas pontas.**

Vetores que mTLS **não** protege:

| Vetor | mTLS protege? | Risco real |
|---|---|---|
| Senha em memória no processo do produto | Não | Dump de memória em incidente captura senhas |
| Logs de error tracker (Sentry, Datadog, New Relic) | Não | Body da request logado automaticamente com senha |
| Structured logging sem redact | Não | `{ email: "dr@...", password: "123..." }` em plaintext no log |
| Cache de request/response | Não | Senha cacheada em Redis/Memcached do produto |
| XSS no frontend do produto | Não | JavaScript malicioso captura email+senha do formulário **antes** do envio |
| Dependência npm maliciosa | Não | Package comprometido intercepta chamadas HTTP com body |

**Resposta curta:** "mTLS é excelente para proteger o que trafega entre serviços. Mas a senha em API direta fica exposta nos dois lados do tubo — nos logs, na memória, no frontend. São vetores diferentes."

---

### Argumento 3: "Somos Afya. Não somos terceiros. Confiem na gente."

**A arquitetura não pode depender de confiança organizacional. Ela precisa resistir a falhas humanas.**

Cenários que independem de confiança:
- Um dev do produto faz deploy de um `console.log(req.body)` em produção por acidente
- Uma dependência npm é comprometida (supply chain attack — aconteceu com event-stream, ua-parser-js, colors.js)
- Um XSS passa despercebido em code review e vai pra produção
- O Sentry do produto está configurado pra capturar request body por default
- Alguém configura um proxy de debug (Charles, Fiddler) em staging com log de body

Nenhum desses cenários envolve má-fé. **São erros comuns do dia a dia de desenvolvimento.** E quando a senha está transitando pelo produto, qualquer um deles vira um incidente de segurança para 200k+ usuários.

**Resposta curta:** "Não é sobre confiança. É sobre contenção de danos. O banco mantém o sistema de pagamentos isolado do site institucional — mesma empresa, mesmo princípio."

---

### Argumento 4: "Auth0 tem API. Keycloak tem API. Todo mundo tem API."

**Têm — mas de gerenciamento, não de autenticação. Nenhum permite coletar senha via API.**

| Provedor | Login via API direta? | O que a API deles faz |
|---|---|---|
| **Auth0** | **Não** — login é OIDC/OAuth2 apenas | Management API: CRUD de usuários, roles, orgs (M2M) |
| **Okta** | **Não** — login é OIDC/OAuth2 apenas | Admin API: gestão de usuários e políticas (M2M) |
| **Google Identity** | **Não** — login é OIDC apenas | Admin SDK: gestão de contas com service account |
| **Azure AD** | **Não** — login é OIDC/OAuth2 apenas | Microsoft Graph: consulta e gestão (M2M) |
| **Keycloak** | **Não** — login é OIDC/OAuth2 apenas | Admin REST API: CRUD com roles dedicados |
| **Firebase Auth** | **Não** — login é via SDK client-side | Admin SDK: verificação e gestão server-side |

O padrão é **unânime**: login via OIDC (senha fica com o IdP), gerenciamento via API administrativa separada com credenciais M2M.

Nós estamos construindo exatamente o que eles oferecem: **API M2M com Client Credentials para gerenciamento** (Q3 2026). Isso é diferente de API de autenticação.

**Resposta curta:** "A Management API da Auth0 não recebe senha. Ela gerencia usuários com client_credentials. Estamos construindo a mesma coisa pro Q3 2026."

---

### Argumento 5: "Eu quero controlar a tela de login. O widget não me dá controle."

**O Widget é customizável. E o controle da tela pós-login é 100% do produto.**

O que o Widget oferece:
- Cores e logo do produto (branding completo)
- Textos customizáveis
- Campos de registro configuráveis por aplicação
- Carousel e imagens personalizadas
- Funciona como tela inline do produto (iframe) — o usuário não percebe que é o SSO

O que o produto controla 100%:
- Toda a experiência pós-login (dashboard, onboarding, features)
- Layout da página onde o Widget está embarcado
- Quando e onde mostrar o Widget
- Fluxos condicionais baseados nos tokens recebidos

**Se o Widget não atende um caso específico**, queremos entender o cenário exato. Já adaptamos o Widget para demandas específicas do Afya One (passwordless, jornadas múltiplas).

**Resposta curta:** "O Widget é customizável em branding, campos e experiência. Se tem um caso que ele não cobre, vamos avaliar juntos — não vamos resolver com API que expõe senha."

---

### Argumento 6: "Eu preciso de auth server-to-server, sem usuário no meio."

**Isso é outro caso de uso — e tem solução: Client Credentials Grant (M2M).**

Caso de uso real: "Meu backend precisa consultar/criar/atualizar usuários programaticamente."

Isso **não** é autenticação de usuário. É autenticação de **serviço**. A solução é Client Credentials:

```
POST /auth/token
    grant_type=client_credentials
    client_id=app_whitebook
    client_secret=segredo_do_servico
    scope=users:read

→ retorna m2m_token (sem senha de usuário envolvida)
```

A diferença fundamental:
- **Auth de usuário:** usuário fornece suas credenciais ao IdP (SSO) → recebe tokens pessoais
- **Auth de serviço:** serviço usa suas próprias credenciais (client_id/secret) → recebe token administrativo com scopes limitados

**Nenhuma senha de usuário é envolvida na API M2M.** Planejada para Q3 2026.

**Resposta curta:** "Se a necessidade é server-to-server, a solução é Client Credentials — que não envolve senha de usuário. Diferente de API de login."

---

### Argumento 7: "A UX do redirect é ruim. O usuário sai do meu produto."

**Com Widget, o usuário nunca sai do produto.**

O Widget renderiza o login dentro da interface do produto via iframe. O usuário digita email e senha dentro da página do WhiteBook, com o visual do WhiteBook. Para o usuário, é como se fosse a tela de login do próprio produto.

E mesmo com redirect OIDC:
- O redirect é instantâneo (< 200ms)
- A tela do SSO pode ter o branding do produto de origem
- Após login, o retorno ao produto é automático
- Sessão compartilhada: se já logou em outro produto Afya, nem vê a tela de login

**Resposta curta:** "Com Widget, zero redirect — login inline com visual do produto. Com OIDC, redirect instantâneo com branding. Usuário não percebe."

---

### Argumento 8: "E se eu quiser implementar login social (Google/Apple) direto no meu app?"

**O SSO já implementa login social — o produto não precisa fazer nada.**

O SSO suporta:
- **Google Sign-In** (Q2 2026)
- **Apple Sign-In** (Q2 2026)

Quando o usuário clica "Entrar com Google" no Widget ou na tela OIDC, o SSO cuida de todo o fluxo OAuth com o provedor social. O produto recebe os mesmos tokens JWT de sempre — não precisa saber se o login foi por senha, OTP ou Google.

Se o produto implementar login social por conta própria:
- Perde o vínculo com o Afya ID
- Precisa fazer o merge de identidade manualmente
- Não tem MFA/OTP do SSO
- Sessão não é compartilhada com outros produtos

**Resposta curta:** "Login social já está no SSO. O produto não precisa implementar nada — sai de graça via Widget/OIDC."

---

### Argumento 9: "Eu quero fazer autenticação offline / sem redirect / edge case X."

**Na esmagadora maioria dos casos, Widget ou OIDC PKCE atendem.**

Se existe um caso de uso genuinamente não coberto, o caminho é:
1. Descrever o caso de uso específico
2. Avaliar junto com o time Foundation
3. Desenhar uma solução que não exponha credenciais

**O que não fazemos:** abrir um endpoint genérico de autenticação direta para resolver um edge case. A solução precisa ser proporcional ao problema.

Exemplos de edge cases que já resolvemos:
- **Afya One passwordless:** jornada 100% OTP, sem senha
- **Múltiplas jornadas de cadastro:** campos diferentes por produto
- **Receita Pro v2:** migração de auth legacy para SSO mantendo sessão

**Resposta curta:** "Se tem um caso não coberto, vamos resolver juntos. Mas a solução nunca vai ser expor credenciais."

---

### Argumento 10: "Isso tudo é teoria. Na prática, qual o risco real?"

**Incidentes reais na indústria onde senhas transitando por aplicações causaram problemas:**

- **Twitter (2018):** bug fez senhas serem registradas em log interno em plaintext. Afetou 330M de usuários. Se as senhas não transitassem pelas aplicações internas, o log não teria o que capturar.

- **Facebook (2019):** senhas de centenas de milhões de usuários armazenadas em plaintext em logs internos acessíveis a engenheiros. Descoberto anos depois.

- **GitHub (2018):** bug registrou senhas em plaintext em log interno durante reset de senha.

- **Uber (2016):** credenciais de acesso expostas em repositório GitHub, dando acesso à base de 57M de usuários.

O padrão desses incidentes: **a senha transitou por um sistema que não deveria ter visto ela**. Logs, memória, cache, repositórios. Nenhum deles foi um ataque externo — foram erros internos em empresas com times de segurança sofisticados.

**Resposta curta:** "Twitter, Facebook, GitHub — todos tiveram senhas em logs por terem a senha transitando por sistemas internos. Não é teoria."

---

### RESUMO VISUAL — Para usar como slide ou cola

```
┌─────────────────────────────────────────────────┐
│            POR QUE NÃO API DIRETA?              │
├─────────────────────────────────────────────────┤
│                                                 │
│  1. SEGURANÇA                                   │
│     Senha no produto = ponto de ataque          │
│     200k+ usuários em risco se 1 produto cai    │
│                                                 │
│  2. PADRÃO DE MERCADO                           │
│     Auth0, Okta, Google, Microsoft, Keycloak    │
│     NENHUM expõe endpoint de login direto       │
│                                                 │
│  3. COMPLIANCE (LGPD)                           │
│     1 controlador de senha vs N controladores   │
│     Auditoria centralizada vs fragmentada       │
│                                                 │
│  4. PRATICIDADE                                 │
│     Widget: integração em horas                 │
│     OIDC: integração em dias                    │
│     API M2M (gerenciamento): Q3 2026            │
│                                                 │
│  5. INCIDENTES REAIS                            │
│     Twitter, Facebook, GitHub = senha em logs   │
│     Porque a senha transitava por sistemas      │
│                                                 │
└─────────────────────────────────────────────────┘
```

---

## 1. MODELO DE AUTENTICAÇÃO

### "Por que não posso ter um POST /auth/login que recebe email e senha?"

Porque a senha é a chave-mestra do ecossistema. Como o SSO é centralizado, uma senha comprometida em qualquer produto dá acesso a **todos os produtos Afya** — não apenas ao que foi atacado. No modelo atual (Widget/OIDC), a senha nunca sai do SSO. O produto recebe apenas tokens temporários.

Se abrirmos um endpoint de login direto:
- A senha trafega por dois sistemas em vez de um
- XSS no frontend do produto captura email + senha (com Widget, o login é no SSO — XSS não pega senha)
- Um `console.log(req.body)` registra a senha em logs
- Cada produto passa a ser um ponto de ataque para 200k+ usuários

Isso não é paranoia — é o padrão que Auth0, Okta, Google, Microsoft e Keycloak seguem. Nenhum IdP do mercado permite que aplicações coletem e repassem senhas de usuários finais.

### "Mas a gente roda mTLS entre todos os serviços. A senha vai criptografada."

mTLS protege contra interceptação **em trânsito** — e é excelente nisso. Mas o risco de credenciais em API direta não é o trânsito. É o que acontece **nas pontas**:
- Senha em memória no processo do produto
- Logs de error tracker (Sentry, Datadog, New Relic) que capturam o body
- Cache que não foi invalidado corretamente
- Structured logging que não redactou o campo de senha
- XSS no frontend capturando credenciais **antes** do envio

mTLS e criptografia de senha não são a mesma coisa. São vetores diferentes.

### "E o ROPC (Resource Owner Password Credentials)? É parte do OAuth."

O ROPC foi definido no RFC 6749, mas o próprio RFC o classifica como "SHOULD NOT be used" — recomendado apenas para migração de sistemas legados. O draft do **OAuth 2.1 remove o ROPC completamente** da especificação. Adotar um flow que está sendo descontinuado pelo próprio padrão que o definiu não é sustentável.

### "Somos Afya. Somos o mesmo grupo. Vocês estão nos tratando como terceiro."

A arquitetura de segurança precisa funcionar **independentemente de confiança organizacional**. Se um único produto for comprometido — por uma dependência maliciosa no npm, por um XSS, por um erro humano — e esse produto tiver acesso a senhas, o incidente afeta 200k+ usuários em todo o ecossistema.

É o mesmo princípio que faz um banco manter o sistema de pagamentos isolado do site institucional, mesmo sendo a mesma empresa. A separação não é falta de confiança — é contenção de danos por design.

---

## 2. FORMAS DE INTEGRAÇÃO

### "Como o WhiteBook se integraria? Quais são as opções?"

Duas opções disponíveis hoje:

**Opção A — Widget SSO (recomendado para web)**
```html
<div id="sso-container" data-client-id="app_xxx" data-use-widget-callback></div>
<script src="https://sso.afya.com.br/auth/iframe-widget.js"></script>
```
- Integração em horas
- Tela de login renderizada dentro do produto via iframe
- Branding customizável (cores, logo, textos do WhiteBook)
- MFA, OTP, recuperação de senha — tudo incluso
- Evolução automática (novas features do SSO aparecem sem mudar código)

**Opção B — OIDC Authorization Code + PKCE (recomendado para mobile nativo)**
- Redirect padrão OAuth2/OIDC
- Custom Tabs (Android) ou ASWebAuthenticationSession (iOS)
- UX nativa com segurança do browser do sistema
- Preenchimento automático de senha, sessão compartilhada

### "Quanto tempo leva para integrar o WhiteBook?"

- **Widget:** horas a poucos dias
- **OIDC PKCE:** poucos dias

O gargalo real não é código — é alinhamento de requisitos:
- Branding (cores, logo, textos personalizados)
- Campos de cadastro específicos do WhiteBook
- Redirect URIs para cada ambiente (dev, staging, prod)
- Plano de migração de usuários existentes

O time Foundation está disponível para **pair programming** na integração e acelerar ao máximo.

### "O widget tem tamanho fixo. No mobile é horrível."

Concordamos. A limitação de responsividade é um problema real que estamos endereçando (widget responsivo em desenvolvimento).

Alternativa imediata para mobile nativo: **OIDC com Custom Tabs (Android) ou ASWebAuthenticationSession (iOS)**. São componentes recomendados pela RFC 8252 (OAuth 2.0 for Native Apps) que oferecem UX nativa com segurança do browser do sistema — preenchimento automático de senha, sessão compartilhada e proteção contra interceptação.

### "A integração é self-service? O time do WhiteBook consegue fazer sozinho?"

Não é 100% self-service ainda (previsto para Q3 2026). Hoje requer configuração do lado do Foundation:
1. **Kickoff** — reunião para alinhar requisitos e branding
2. **Configuração** — Foundation registra a aplicação, configura branding e campos
3. **Integração** — time do produto implementa o Widget ou OIDC
4. **Go-Live** — testes em staging, migração de usuários e deploy

Estamos trabalhando para que o passo 2 seja self-service via Console Admin (Nexus).

---

## 3. RESILIÊNCIA E PERFORMANCE

### "O que acontece se o SSO sair do ar? Todos os produtos ficam sem login?"

**Não.** Sessões existentes continuam funcionando — os tokens JWT são validados **localmente** pelo produto usando as chaves públicas do JWKS endpoint (que pode ser cacheado). O SSO não precisa estar online para validar um token já emitido.

O que é impactado durante indisponibilidade:
- **Novos logins** — ficam bloqueados até o SSO voltar
- **Refresh de tokens expirados** — se o access token expirar durante o downtime, o refresh falha

O que **não** é impactado:
- Sessões ativas com tokens válidos (1h de validade)
- Validação de tokens já emitidos (feita localmente)

### "Qual o SLA? É real ou meta?"

- **Target:** 99.9% uptime
- **Monitoramento:** OpenTelemetry com dashboards dedicados
- **Alertas:** automáticos, com escalação
- **Comunicação de incidentes:** Slack #sso-status

O SSO é classificado como sistema de **super-alta criticidade** dentro da Afya.

### "Qual a latência adicionada no login passando pelo SSO?"

O overhead do SSO no fluxo de login é mínimo:
- **Redirect OIDC:** adiciona uma chamada HTTP (authorize + token exchange), tipicamente **< 200ms** em condições normais
- **Widget:** evita até o redirect, rodando inline via iframe — latência zero de navegação
- **Pós-login:** tokens têm validade de 1h com refresh silencioso — após o primeiro login, o usuário não percebe o SSO

### "Vocês têm rate limiting? Qual o threshold?"

- **Login:** 5 requisições/minuto por IP
- **Global:** 100 requisições/minuto
- **Resposta:** HTTP 429 com backoff exponencial
- **Proteção anti brute-force:** nativa, com bloqueio temporário após tentativas consecutivas

### "Vocês têm proteção contra DDoS?"

A infraestrutura roda na AWS com proteções de rede padrão. Rate limiting aplicado na camada de aplicação. Para cenários mais agressivos, temos capacidade de escalar horizontalmente.

---

## 4. CUSTO E ALTERNATIVAS

### "Por que não usar Auth0 ou Okta direto? São soluções comprovadas."

Auth0 e Okta são excelentes, mas:

| Aspecto | Auth0/Okta | SSO Afya |
|---|---|---|
| **Custo** | Cobra por MAU. 2M+ usuários = **muito caro** (dezenas de milhares USD/mês) | Custo de infra interno |
| **Dados** | Dados nos EUA (ou Europa com add-on) | Dados no Brasil (LGPD nativo) |
| **Cadastro Único** | Não existe — precisaria construir à parte | Integrado nativamente (Afya ID, resolução de identidade) |
| **Customização** | Limitada ao que a plataforma permite | Total — somos donos do código |
| **Dependência** | Vendor lock-in | Controle total |

O ponto principal: Auth0/Okta resolvem autenticação, mas **não resolvem o Cadastro Único**. A resolução de identidade (CPF, email, merge de contas) é um problema específico da Afya que nenhuma plataforma terceira resolve out-of-the-box.

### "E se o Auth0 é caro, por que não Keycloak open-source?"

Keycloak é uma opção válida em tese, mas:
- Teria que construir o Cadastro Único separadamente de qualquer forma
- Customização do Keycloak (themes, SPIs) é notoriamente trabalhosa
- Manutenção de upgrade de versão do Keycloak é complexa
- O SSO Afya já existe, está em produção com 250k+ usuários migrados

O custo de migrar para Keycloak agora seria maior do que evoluir o que já temos.

---

## 5. API E DADOS

### "Preciso consultar dados de usuário via API. Como faço?"

**Hoje:** os dados do usuário estão disponíveis nos claims do JWT (id_token) após autenticação. Para dados do perfil completo, use o endpoint userinfo com o access_token.

**Q3 2026:** API M2M (Machine-to-Machine) com Client Credentials Grant. Permitirá criar, consultar e atualizar usuários programaticamente — sem envolver senhas:
```
POST /auth/token
    grant_type=client_credentials
    client_id=app_xxx
    client_secret=yyy
    scope=users:read

GET /admin/api/v1/users?organization_id=org_xxx
    Authorization: Bearer <m2m_token>
```

Características:
- Scopes granulares: `users:read`, `users:create`, `users:update`
- Filtro obrigatório por organização (produto só acessa seus usuários)
- Rate limit dedicado
- Audit log com identificação do client

### "Se a Auth0 e o Keycloak têm Management API, por que vocês ainda não?"

Estamos construindo (Q3 2026). Mas é importante notar: a Management API da Auth0 e a Admin REST API do Keycloak são APIs de **gerenciamento**, não de **autenticação**. Nenhuma delas permite que o client colete a senha do usuário. Estamos construindo exatamente o que eles oferecem.

### "Preciso de dados por eventos. Polling não escala."

Concordamos. **Webhooks** estão no roadmap (sob demanda):
- Notificação push quando eventos ocorrem (usuário criado, atualizado, desativado)
- Assinatura HMAC para validação de autenticidade
- Retry automático com backoff exponencial

Se o WhiteBook tem essa necessidade, vamos priorizar juntos.

---

## 6. IDENTIDADE E CADASTRO

### "O que acontece quando um usuário tem acesso a produtos mas NÃO tem CPF cadastrado?"

O sistema usa **cascata de matching**:
1. **Email** — primeiro nível de identificação
2. **Email + CPF** — match perfeito quando disponível
3. **Dados complementares** (telefone, nome, nascimento) — quando há incerteza

Usuário sem CPF **continua acessando normalmente**. O CPF é solicitado quando necessário para:
- Enriquecimento do perfil
- Validação de CRM (médicos)
- Conformidade regulatória específica

**Nunca é barreira de acesso.** O usuário consegue fazer login e usar o produto sem CPF.

### "Como funciona a resolução de identidade? E se o mesmo médico tem contas diferentes em produtos diferentes?"

O Afya ID resolve isso. O sistema identifica que `joao@gmail.com` no WhiteBook e `joao.silva@hospital.com` no Medcel são a mesma pessoa quando:
- O CPF é o mesmo (match perfeito)
- Email + outros dados confirmam a identidade

Registros são **agregados, não duplicados** — um Afya ID pode ter múltiplos emails vinculados. Quando há incerteza, o próprio usuário confirma a identidade.

### "O que acontece quando o usuário navega do produto A para o produto B?"

O sistema verifica automaticamente se o usuário possui todos os **campos obrigatórios** do produto de destino. Caso não tenha, solicita apenas os dados faltantes — sem refazer o cadastro completo.

Exemplo: se o WhiteBook exige CRM e o usuário veio do Medcel sem CRM cadastrado, o SSO pede apenas o CRM.

---

## 7. SEGURANÇA E COMPLIANCE

### "Vocês suportam SAML? Meu parceiro usa SAML."

OIDC é o padrão adotado. SAML não está no roadmap imediato. Para parceiros que usam SAML, a abordagem seria avaliar uma bridge SAML→OIDC no futuro (está no backlog como "SAML Bridge para parceiros").

### "Como funciona o MFA?"

- **OTP via email** — disponível hoje
- **OTP via SMS** — Q2 2026
- **Login social** (Google, Apple) — Q2 2026
- **Biometria** — Q3 2026
- **Afya One** opera 100% passwordless (apenas OTP)

O SSO **decide e exige** o MFA — o produto não escolhe se pede ou não. Isso garante consistência em todo o ecossistema.

### "E a LGPD?"

O modelo centralizado simplifica drasticamente a conformidade:
- **Controlador único** de dados de identidade (SSO)
- Trilha de auditoria completa de acessos
- Export S3 para compliance
- Consentimento granular planejado para Q4 2026
- Exclusão de dados centralizada (um pedido = limpeza em todos os produtos)

Se cada produto manipulasse credenciais, cada time assumiria individualmente 30+ responsabilidades operacionais de LGPD.

### "Vocês integram com ENTRAID (Microsoft)?"

Planejado para Q4 2026 (SSO Federado). Permitirá que instituições parceiras autentiquem via seus próprios provedores de identidade (Azure AD / ENTRAID) sem criar conta separada no SSO Afya.

---

## 8. ROADMAP E PRIORIDADES

### "Quando o WhiteBook entra no roadmap?"

Hoje está no **backlog** — sem quarter definido. A adesão depende de alinhamento entre o time WhiteBook e o Foundation para definir:
- Escopo da integração (web, mobile, ambos)
- Plano de migração de usuários existentes
- Campos obrigatórios de cadastro específicos do WB
- Branding e experiência de login

Conforme confirmarmos o escopo, o item sobe para o roadmap com quarter definido.

### "Qual o roadmap resumido?"

| Quarter | Foco | Status |
|---|---|---|
| **Q1 2026** | SSO OIDC + PKCE, Cadastro Único v1, Console Admin, Widget, migração Portal+Medcel | **Concluído** |
| **Q2 2026** | Import VUC, validação CRM, Social Login, OTP SMS, Receita Pro v2, jornadas múltiplas | **Em andamento** |
| **Q3 2026** | Portal de contas, biometria, widgets entre produtos, widget de perfil | Planejado |
| **Q4 2026** | Educação Médica, Pós-graduação, SSO Federado, LGPD avançado, ENTRAID | Planejado |
| **2027+** | Identidade descentralizada, analytics preditivo, marketplace de integrações | Visão |

**Backlog (sem previsão):** adesão WhiteBook, iClinic, Glic, RX PRO, Papers, Medical Harbour, API M2M, Webhooks, SAML Bridge.

### "Eu tenho prazo. Se não tiver API, vou montar auth local."

Entendemos a pressão. Mas um auth local que depois precisa ser migrado cria **dívida técnica significativa**:
- Duplica a gestão de identidade
- Fragmenta a experiência do usuário
- Cria mais um ponto de exposição de credenciais
- Precisará ser desmontado quando migrar pro SSO

A integração via Widget ou OIDC PKCE leva **horas a poucos dias**. O time Foundation está disponível para pair programming e acelerar ao máximo.

---

## 9. NÚMEROS E MÉTRICAS

| Métrica | Valor |
|---|---|
| Usuários migrados | 250k+ (Portal Afya + Medcel) |
| Meta Cadastro Único | 2M+ usuários |
| Produtos integrados | 3 (Receita Pro, Marketplace, Afya One) |
| Produtos no ecossistema | 13 |
| Endpoints API | 80+ |
| Páginas do Console Admin | 39 |
| SLA target | 99.9% |
| Validade access token | 1 hora |
| Validade refresh token | 30 dias |
| Rate limit login | 5 req/min por IP |
| Rate limit global | 100 req/min |
| Algoritmo JWT | RS256 (chaves assimétricas) |

---

## 10. CHEAT SHEET — RESPOSTAS CURTAS

| Pergunta | Resposta curta |
|---|---|
| "Me dá um POST /auth/login" | Não. Nenhum IdP do mercado faz isso. Widget ou OIDC. |
| "mTLS resolve" | Não. Protege trânsito, não as pontas (logs, memória, XSS). |
| "Somos Afya, não somos terceiros" | Contenção de danos. Se 1 produto cai, 200k+ usuários em risco. |
| "Auth0 faz isso" | Auth0 tem Management API, não auth API. Estamos construindo igual. |
| "Widget é ruim no mobile" | OIDC + Custom Tabs/ASWebAuth. Widget responsivo em dev. |
| "Quanto tempo pra integrar?" | Widget: horas. OIDC: dias. Gargalo é requisitos, não código. |
| "SSO cai, tudo para?" | Não. Tokens JWT validados localmente. Só novos logins param. |
| "Latência?" | < 200ms no redirect. Widget: zero navegação extra. |
| "Quando tem API M2M?" | Q3 2026. |
| "Quando WhiteBook entra?" | Backlog. Depende de alinhar escopo conosco. |
| "Por que não Auth0?" | 2M+ MAU = muito caro. Sem Cadastro Único. Dados fora do Brasil. |
| "Usuário sem CPF acessa?" | Sim. CPF não é bloqueante. Email é o primeiro nível. |

---

*Preparado em março de 2026 pelo time Foundation SSO.*
