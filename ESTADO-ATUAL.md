# 🧠 ESTADO ATUAL — Site Institucional (CÉREBRO COMPARTILHADO)

> **Cline e Claude Code:** LEIAM este arquivo primeiro e ATUALIZEM ele depois de
> cada mudança. É a fonte da verdade. Funciona mesmo em chat novo sem memória.
> NÃO deixe desatualizar.

---

## 📍 ONDE O PROJETO ESTÁ AGORA (atualizado 2026-06-19)

- **No ar:** https://filipesilvestrefono.com (domínio próprio, migração concluída).
- **Hospedagem:** GitHub Pages (deploy auto a cada push). Wix já cancelado.
- **GitHub:** github.com/Fonoratoria/filipesilvestrefono.
- **Status geral:** site FINALIZADO e publicado. Só ajustes pontuais ao longo do tempo.

### ✅ O que está pronto
- index.html completo (hero, serviços, sobre, diferenciais, casos reais em vídeo,
  avaliações do Google, contato, rodapé).
- Landings `voz.html` e `disfagia.html` (usam `estilo.css`).
- LGPD: `privacidade.html` + `cookies.html` + banner de cookies (Consent Mode v2).
- SEO: `robots.txt` + `sitemap.xml` + schema LocalBusiness/MedicalBusiness.
- Rastreamento instalado: GA4 G-MN1L658BS9 + Clarity x0so945ueq + Google Ads
  AW-16875706438 (conversão "Clique WhatsApp Site" no clique de wa.me).
- Selo "5,0 no Google" no hero + botão flutuante de WhatsApp.

### ⚠️ PENDÊNCIAS / LEMBRETES
1. ~~**Especialista em Voz — reativar após 20/06/2026.**~~ ✅ **CONCLUÍDO em
   2026-06-19:** título oficial saiu no CFFa (nº **11109/26**, Especialidade Voz,
   página pública confirmada). TODOS os marcadores `ESPECIALISTA — REATIVAR APÓS
   20/06` foram ativados no index.html + voz.html. Não há mais marcador pendente.
2. Reviews automático do Google: robô pronto (`scripts/`), mas depende de chave da
   Places API com faturamento — Filipe não quis ativar. Hoje as avaliações são
   editadas manualmente em `reviews.json`.
3. (adicionar novas pendências aqui conforme surgirem)

---

## 📝 CHANGELOG — adicionar no TOPO a cada mudança
> Formato: **[AAAA-MM-DD] — [Cline ou Claude] — o que mudou (arquivos + resumo)**
- **2026-12-10 — [Claude]** — 📝 BLOG +2 DE VOZ (total 34; OK dele: "Pode publicar"). Ele prefere paciente de VOZ (palavra
  dele, 10/12) e o Search Console mostrou que quase todo clique grátis do blog vem de texto de voz. Novos:
  `voz-fina-em-homem-adulto` (voz que não engrossou com a laringe adulta; sinal da tosse; otorrino primeiro) e
  `voz-anasalada` (fanhosa × nariz entupido, teste do nariz tampado, sinais que pedem médico logo). `voz-mais-grossa`:
  título do Google e descrição novos ("engrossar", "grave": as buscas reais da página, 1.006 aparições e 5 cliques em
  3 meses, posição ~9) + pergunta "Voz grossa é grave ou aguda?" + link pro texto de voz fina. Capas por `capas.mjs`,
  montagem sem palavra proibida. Testado no painel 390×844 (toque no link entre textos, WhatsApp com o 9, 0 rolagem
  lateral, 0 erro). `conferir.ps1`: 53/53 (eram 51/51; +1 de cada nas 2 páginas novas, o mesmo aviso antigo de todo o blog).
- **2026-12-10 — [Claude]** — 🐦 BALBUU SÓ NO FINAL (palavra dele: "no meu site podemos divulgar o Balbuu no final, tipo
  criador do Balbuu, sem ser no principal"). Saiu do "Quem sou eu?" a frase "Sou também o criador do Balbuu…" (e o CSS
  `.link-balbuu`, que ficou sem uso); entrou o link "Criador do Balbuu" no rodapé (`.footer-links`, mesmo estilo dos
  outros, `utm_medium=rodape`). Cartão "Parcerias" mantido (fim da página, só no computador). Landings e blog não citam
  o Balbuu. Testado no painel em 390×844 e 1280×800: toque no link abre balbuu.com.br, 49px de altura, 0 rolagem
  lateral, 0 erro de console. `conferir.ps1`: 51 [FALTA] / 51 [!], os mesmos de antes.
- **2026-12-10 — [Claude]** — ↩️ YouTube SAIU dos dados escondidos (`sameAs` do negócio e da pessoa). Palavra dele: "em
  perfil profissional meu não tem YouTube; só tem YT no perfil do Balbuu". O canal `@filipesilvestrefono` só hospeda os
  vídeos de casos que aparecem no site; não é perfil da clínica. ⛔ Não pôr YouTube em `sameAs`, rodapé ou Perfil do Google.
- **2026-12-10 — [Claude]** — 🔎 DADOS ESCONDIDOS DA HOME (JSON-LD), chat "SEO local". Só `index.html`, nada visível muda.
  Negócio: `@type` ganhou `MedicalOrganization` (é o tipo que aceita especialidade; `MedicalBusiness` sozinho não aceita,
  conferido no schema.org) + `medicalSpecialty: https://schema.org/SpeechPathology`; `sameAs` sem o próprio site e com o
  YouTube `@filipesilvestrefono`; `founder` ligado à pessoa `#filipe`. Pessoa `#filipe`: `sameAs` + YouTube + página do
  CFFa (`fonoaudiologia.org.br/especialista/filipe-silva-silvestre-de-paiva/`, responde 200). Motivo: as IAs (Pergunte ao
  Maps, ChatGPT pelo Bing) ligam site, Perfil e título do Conselho por esses links; não mexe no mapa. Testado no painel:
  os 3 blocos JSON-LD leem sem erro, 0 erro de console. `conferir.ps1`: nenhum alerta ligado ao schema (só os antigos).
- **2026-12-09 — [Claude]** — 🎨 3ª LEVA DA REVISÃO DE UI/UX (ordem dele: "vc faz tudo" + "pensa bem no celular"; ✅ NO AR, OK dele: "faça tudo e publica" + "Pode").
  Bloco "3ª leva" no fim do 1º `<style>` do `index.html` e no fim do `estilo.css`; nenhum texto apagado do HTML.
  **Home 18,6 → 13,3 telas no celular (era 20,8 de manhã).** (a) VISUAL: somem as etiquetas em maiúscula de cada seção
  (`section:not(#hero) .secao-label`, com !important por causa do style do Contato) e os números gigantes dos cards
  (`.servico-numero`, `.diferencial-numero`) — home e landings. (b) FOTO DO TOPO sem a logo estampada: `foto-hero-rosto.jpg`
  (recorte 720×935 da `foto-hero-preta.jpg`) em `index.html` e `voz.html`; `disfagia.html` usa `foto-hero-disfagia.jpg`
  (foto real "04 - conversando com o paciente" do Drive 05_BRAND, paciente de costas). og:image e schema seguem `foto-hero.jpg`.
  ❌ Tentei zoom por CSS (`transform:scale`) e tirei: o medidor acusa a imagem vazando; recorte de arquivo é o caminho.
  (c) 1ª TELA EM CELULAR DE VERDADE (360×660 visíveis): somem as linhas de apoio das portas (`.porta-sub`) e as duas portas
  + "Falar direto no WhatsApp" cabem sem rolar. `<body class="hero-na-tela">` nas 3 páginas: o flutuante nasce escondido
  no topo (antes piscava por cima do botão); sem IntersectionObserver o script tira a classe. (d) NO CELULAR saem da home:
  `#instagram`, `#parcerias` (Balbuu segue linkado no Sobre), `#avaliacao-vocal` e `#diferenciais` (os dois estão nas
  landings), a foto da Formação; "Leia também" vira lista só de títulos (os 6 links ficam); vídeo 220px; `--secao-v` 48px.
  No COMPUTADOR esses blocos continuam. (e) BLOG regerado (`node _blog-fonte/montar.mjs`): só o carimbo do `estilo.css`
  mudou nas 33 páginas — o blog já puxava o flutuante do `estilo.css`, então ganha a pílula "WhatsApp" junto.
  `estilo.css?v=20261209c`. Testado no painel em 360×660 e 390×844 com toque; 0 erro de console; 0 rolagem lateral;
  `conferir.ps1`: os mesmos 119 alertas antigos. **Google Ads NÃO mexido de propósito:** os 61 cliques de 30 dias vieram
  todos de 4 palavras genéricas (nenhuma só de voz ou de engolir) ⇒ o destino certo é a home com as duas portas.

- **2026-12-09 — [Claude]** — 🧹 2ª LEVA DA REVISÃO DE UI/UX (ordem dele: "arruma de 1 ao 10"; publicada, OK dele: "publica tudo").
  Tudo ADITIVO (bloco "2ª leva" no fim do 1º `<style>` do `index.html` e no fim do `estilo.css`); nenhum texto apagado.
  **Home 20,8 → 18,6 telas no celular.** (a) `#avaliacoes` SUBIU pra logo depois da faixa "+3.000" (ficava na 14ª tela);
  no celular mostra 2 e o resto no botão (`visiveis` 3 → 2 no JS). (b) Cards de serviço: UMA ação por card e o card
  inteiro clicável (`.servico-link::before` esticado; o `::after` já é a seta); saíram os links "Avaliar minha voz /
  deglutição" (WhatsApp) dos cards 1 e 2 — o card leva à landing, que tem o botão. O "..." no meio da frase acabou: o
  resto do texto fica em `<span class="so-pc">` (some só no celular). (c) Triagem em ABAS no celular (`.triagem-abas`,
  `.triadores[data-aba]`, script de 10 linhas no fim); no computador segue lado a lado. Motor `TRIADORES` intocado.
  (d) No celular somem 2 imagens que só repetiam: `#sobre .sobre-foto` e `#avaliacao-vocal .avaliacao-imagem`.
  (e) `--secao-v` do celular 72 → 56px. (f) Flutuante do WhatsApp virou pílula COM NOME no celular (o `::after`
  "Fale no WhatsApp" que já existia vira o rótulo "WhatsApp"; verde `#0B7265` pra letra branca passar no contraste) —
  home e landings; ⏳ o blog (`_blog-fonte/site.mjs` + `blog.css`) ainda tem o redondo. (g) "Prefere ligar?" com
  `tel:+5562998814511` no Contato das 3 páginas. (h) `voz.html`: 1 vídeo + "Ver mais 3 casos" no celular (JS e CSS
  copiados da home). (i) Horário visível 17h → 18h nas 3 páginas, igual ao schema e ao Perfil do Google
  (✅ confirmado por ele em 09/12: "o certo é as 18"). `estilo.css?v=20261209b`.
  Testado no painel com toque (aba, triagem até o WhatsApp, card inteiro → voz.html, "ver mais" vídeos, 0 erro de
  console, 0 rolagem lateral). `conferir.ps1`: os mesmos 119 alertas antigos, nenhum novo.
  ⛔ NÃO mexi: seções Instagram, Parcerias (Balbuu), Anápolis e "Leia também" (links de SEO de 03/12 e 15/09).
- **2026-12-09 — [Claude]** — 🩹 PACOTE RÁPIDO DA REVISÃO DE UI/UX, publicado (OK dele: "Sim, publica").
  Veio da revisão com números (Ads 30 dias: 56 de 61 cliques são de celular; Search Console 3 meses: 60 cliques).
  **(1) `disfagia.html`: a caixa de segurança estava INVISÍVEL** desde 12/08 (`class="caixa-seguranca reveal-init"` fixo
  na tag; o JS só revela quem está na lista `SEL` dele) → tirei o `reveal-init` da tag. Virou regra 83 do `conferir.ps1`
  e lição 83 do `_MOLDE\CONFERIR.md`. **(2) `estilo.css` (bloco ADITIVO no fim):** toque ≥ 44px nas landings (menu,
  botões do cookie, rodapé, selo do Google) e aviso de cookies em UMA linha, copiado da home (quebrava em duas e cobria
  ~100px). **(3) Depoimentos nas landings:** seção `#avaliacoes` com 2 cards FIXOS em `voz.html` (depois dos serviços) e
  `disfagia.html` (depois da caixa de segurança), texto copiado do `reviews.json`; o selo "5,0" do topo agora desce pra
  ela (`#avaliacoes`) em vez de mandar pra home. 🪤 Mudou o `reviews.json`? Trocar à mão nas duas. **(4) `index.html`:**
  o link "ou falar direto no WhatsApp" virou BOTÃO (pílula com contorno + ícone, 48px), bloco aditivo no fim do 1º
  `<style>`; as portas perderam 4px de padding pra ele caber acima do aviso de cookies em 390×844 (em 360×800 ainda fica
  atrás do aviso até a pessoa escolher, como o link antigo). Testado no painel: toque no botão dispara `whatsapp_click`
  + conversão do Ads com o número certo; Rejeitar some o aviso; selo desce pros depoimentos; caixa com `opacity:1`;
  0 erro de console; 0 rolagem lateral em 320/360/390/414. `conferir.ps1`: só alertas antigos.
- **2026-12-03 — [Claude]** — 📝 BLOG +2 (total 32) + "Leia também" na HOME: `perda-parcial-da-voz` (busca "perda parcial
  da voz" estava em 54º) e `fonoaudiologo-pelo-plano-de-saude-reembolso` (busca "fonoaudiólogo que atende pela unimed";
  atendimento do site é particular com nota fiscal, ⛔ sem preço). Home: seção `#leia-tambem` antes do contato, 6 textos,
  CSS no `<style>` do próprio index (`.servico-card.leia-card`, 2 classes pra vencer o padding do celular). Site também
  cadastrado no Bing Webmaster (importado do Search Console, conta 332017) com sitemap enviado.
- **2026-12-03 — [Claude]** — 🏘️ BAIRROS ATENDIDOS (commit `b719971`): seção `#bairros-atendidos-em-anapolis` no texto
  `fonoaudiologo-em-casa-anapolis` (Jundiaí, Centro, Anápolis City, Jardim das Américas, Cidade Universitária, Parque
  Brasília, condomínios Terras Alpha e Anaville; ele atende TODOS os bairros) + pergunta "Você atende no meu bairro?" +
  link na pergunta frequente "O atendimento é em casa ou na clínica?" da home (texto e FAQ do schema). ⛔ Página por bairro, não.
- **2026-12-03 — [Claude]** — 🔎 SEO DO SITE (OK dele: "faz tudo, publica já"). `index.html`: título agora começa por
  "Fonoaudiologia em Anápolis/GO" (busca "fonoaudiologia anapolis" estava em 11º) + "em casa"; meta sem "Tratamento";
  schema com `alternateName` igual ao nome do Perfil do Google, `sameAs` + `hasMap` = `maps?cid=7249943707975336885`
  (o site não tinha NENHUM link pro perfil), horário 8–18h igual ao perfil, sem o CEP falso 75000-000; botão
  "Ver todas as avaliações" leva ao perfil. `voz.html`/`disfagia.html`: seção "Leia também" com 6 textos do blog cada
  (classe `.leia-card` no `estilo.css`), "Avaliações no Google" no rodapé, `estilo.css?v=20261203`. "tratamento" zerado
  no site (16 trocas, inclusive legenda de vídeo). Blog: título/descrição de 5 textos ajustados às buscas que estavam
  entre 8º e 22º no Search Console (gengibre/rouquidão, pólipo na garganta, nódulo/calo, idoso com voz fraca, voz sumiu do nada).
- **2026-12-03 — [Claude]** — 📝 BLOG +3 (total 30), tirados das buscas reais (sugestões do Google + Search Console):
  `engasgo-idoso-acamado`, `dificuldade-para-engolir-a-saliva` (Disfagia) e `voz-rouca-e-falhando` (Voz). Mapa de
  termos que originou: Drive `SETORES\04_MARKETING\2026-12-03_Mapa-de-termos-Anapolis.md`. Em `dificuldade-para-engolir`
  "Tratamento de câncer" → "Cirurgia ou radioterapia no câncer" (regra dele: nada de "tratamento" em texto de fora).
- **2026-12-03 — [Claude]** — 🩺 TRIAGEM QUALIFICA O CONTATO (`index.html`, motor `TRIADORES`): 4ª pergunta em cada
  triador (voz: "Como prefere ser atendido?" em casa em Anápolis/online · deglutição: "Para quem é?" mim/familiar) e
  `mensagem` virou função das respostas → o WhatsApp chega com o caso escrito ("É para um familiar. Sinais: tosse ou
  engasgo nas refeições, perda de peso sem querer."). Barra de progresso e textos "3 perguntas" → 4. Cálculo do
  resultado intocado (usa r[0..2]). Testado com clique nas 2 triagens, celular 375px sem rolagem lateral, 0 erro.
  Motivo: o anúncio leva pra home; antes a mensagem era sempre igual e ele não sabia o caso antes de responder.
- **2026-12-03 — [Claude]** — 📝 BLOG +7 TEXTOS (total 27): `dificuldade-para-engolir`, `tosse-ao-beber-agua`,
  `voltar-a-comer-depois-da-sonda` (Disfagia) e `como-melhorar-a-diccao`, `voz-mais-grossa`, `voz-tremula`,
  `voz-depois-da-cirurgia-de-tireoide` (Voz). Temas tirados dos termos de busca do Google Ads e de casos da rotina.
  Escritos e revisados por mim (clínica + compliance), montagem sem palavra proibida, `data: 2026-12-03` no
  cabeçalho (🪤 sem o campo o texto sai com a data padrão 08/10). Testado no preview: link entre textos, data,
  WhatsApp com o 9, celular 375px sem rolagem lateral, Rejeitar cookie, 0 erro de console. OK do Filipe pra publicar.
- **2026-12-01 — [Claude]** — 👆 TOQUE NO CELULAR (`index.html`, bloco ADITIVO no fim do 1º `<style>`, só `max-width:768px`;
  texto e desktop intocados). Medidor `conferir-celular.js` apontou: "ou falar direto no WhatsApp" com 26px de altura,
  menu 32px, links de serviço 38px, selo do Google 37px, rodapé 41px, botões do cookie 34px, e a seção Formação vazando
  pro lado em 320px (coluna de 307px num espaço de 232px). Agora: área de toque ≥ 44px em todos (o link do WhatsApp cresce
  por um `::before` invisível, o sublinhado não mexe); `.formacao-grid` em `minmax(0,1fr)`; foto do hero 30vh → 26vh pra o
  "falar direto no WhatsApp" ficar ACIMA do aviso de cookies em 390×844 (em 360×800 ainda fica embaixo). Testado no preview
  com toque de verdade: menu abre/fecha, Aceitar some o aviso, toque 6px acima do link do WhatsApp dispara `whatsapp_click`
  + conversão do Ads; 0 rolagem lateral em 320/360/390/414; 0 erro de console. Sobram só links dentro de texto (Balbuu,
  WhatsApp no FAQ, Política de Cookies) e o celular DEITADO (usa o layout de computador). Landings não mexidas (o anúncio
  leva pra home). ⚠️ `conferir.ps1` não rodou: o hook `trava-pastas-de-programa.js` barra o script inteiro (falso alarme).
- **2026-10-08 — [Claude]** — 📝 BLOG NO AR (`/blog/`), 20 textos: 14 de voz e 6 de deglutição. Fonte em
  `_blog-fonte/artigos/*.md` (pasta com `_` não é publicada pelo GitHub Pages). Montagem: `node _blog-fonte/montar.mjs`
  gera `blog/<slug>/index.html`, `blog/index.html`, `blog/blog.css`, `blog/feed.xml` e reescreve SÓ as linhas /blog/ do
  `sitemap.xml`; ⛔ não editar `blog/` à mão. A montagem PARA se achar palavra proibida do CFFa (cura, garantido,
  especialista em disfagia, criança…) ou link interno quebrado. Capas 1200×630 por `node _blog-fonte/capas.mjs`
  (puppeteer-core global). Cabeçalho, rodapé, aviso de cookies e medição COPIADOS da `voz.html` para o `site.mjs`:
  clique no WhatsApp do blog dispara `whatsapp_click` (com `origem: blog` e o serviço tirado da categoria do texto,
  `data-servico` no body) + a conversão do Ads — testado no preview. Link "Blog" no menu da home e no rodapé das 3
  páginas (landings só no rodapé, para não abrir fuga no anúncio). Textos escritos com Haiku e revisados um a um
  (clínica e compliance) — ⏳ o Filipe ainda vai reler a parte clínica.


- **2026-10-06 — [Claude]** — 🍪 AVISO DE COOKIES NAS LANDINGS (`voz.html` + `disfagia.html`). Fecha o
  achado aberto desde 12/08: quem chegava do anúncio direto numa landing nunca escolhia, o Consent Mode
  ficava negado e o Google Ads não contava o contato. O bloco HTML+JS foi **COPIADO da home** (mesmo
  `id="cookie-banner"`, mesma chave `cookieConsent`, mesmo `gtag("consent","update")`); só os 2 `catch`
  vazios viraram `console.warn`. O CSS compacto já estava no `estilo.css` desde 12/08 — faltava só o HTML.
  Testado no preview (375×812 e 1024px): aviso aparece sem cobrir o botão de WhatsApp (CTA voz 579–649,
  disfagia 546–616; aviso a partir de 712), Rejeitar/Aceitar somem e guardam a escolha, recarregar não
  mostra de novo, Aceitar manda `consent update: granted`, clique no WhatsApp segue disparando
  `whatsapp_click` + `conversion`; com o armazenamento bloqueado o aviso some e o erro aparece no console.
  0 erro de console. Junto: 2 caminhos corrigidos neste arquivo e `.gitignore` com `preview-*.html`
  (pendentes desde 22/08). Mesmo dia, no Google Ads (campanha "Domiciliar e clinica"): teto R$4,50,
  seg–sex 8h–18h, 2 palavras exatas, 17 negativas e 2º anúncio — ver Drive
  `04_MARKETING/ADS/2026-10-05_ANALISE_google-ads-domiciliar-e-clinica.md`.

- **2026-08-21 — [Claude]** — 🎨 PASSE DE SISTEMA VISUAL + MENOS ROLAGEM (`index.html` e
  `estilo.css`). Veio da auditoria de marca do dia (Drive
  `04_MARKETING/Instagram e site/2026-08-21_Auditoria-de-marca_Site-filipesilvestrefono.md`).
  **(1) ESCALA TIPOGRÁFICA — a peça que faltava no DESIGN.md:** eram **27 tamanhos de fonte
  distintos** na home (25 declarados no CSS + `rem` soltos + 4 `clamp`). Normalizados para
  **8 degraus: 12 · 14 · 16 · 18 · 22 · 26 · 36 · 48**. Os `clamp` foram alinhados aos mesmos
  degraus e os `rem` da seção Anápolis viraram px. Sobra só `13.33px` em botões sem texto
  visível (hambúrguer, play do vídeo) e no "Enviar" do widget de IA — não mexi.
  **(2) CARD PARADO USA BORDA, NÃO SOMBRA** (proibição nº5 do DESIGN.md): `.servico-card`,
  `.diferencial-card`, `.caso-card`, `.avaliacao-card`, `.contato-item`, `.horario-box`,
  `.triador` e `.faq-item` perderam a sombra e ganharam `1px solid rgba(0,110,180,.14)`; a
  sombra volta no `:hover`, que é estado interativo. **(3) CANTO:** token `--raio` 14px → 8px
  (regra "nunca acima de 8 em card"); fotos e mídia em 12px.
  **(4) SANFONA SÓ NO CELULAR** (`<details class="sanfona">`, recurso nativo): "Sobre o título
  de especialista", "Ver formação completa" e "Ler mais sobre o atendimento em Anápolis". No
  computador o `summary` some e o corpo fica aberto por CSS — o desktop continua igual ao que
  estava. **(5) VER MAIS:** no celular, casos em vídeo e diferenciais mostram o primeiro item;
  avaliações mostram 3 (o JS do site já servia 6 dos 10 do `reviews.json`). 🪤 GOTCHA: o botão
  precisa ser criado para **todos** os grids de cada tipo (`querySelectorAll`) — com
  `querySelector` o segundo bloco de vídeos ficava com itens escondidos e sem botão.
  **Medido:** home no celular **23,8 → 17,8 telas** de rolagem; `voz.html` 11,1;
  `disfagia.html` 10,0. Desktop 17,6 telas com todo o conteúdo aberto. 0 erro de console,
  0 rolagem horizontal, clique em todos os "ver mais" testado (abre os 4 casos e os 4
  diferenciais). Nada de texto foi apagado — o Google continua lendo tudo.

- **2026-08-21 — [Claude]** — 🌬️ 3a PASSADA: RESPIRO NO HERO DO CELULAR (`index.html`,
  `estilo.css` + script aditivo no fim de index/voz/disfagia). (1) Espaços do hero na escala de
  4px do DESIGN.md (foto 20px assinatura 4 H1 12 sub 20 portas 16 link), portas com padding
  maior. (2) O subtítulo do hero tinha 2 negritos picotando a frase → ficou 1 só
  ("Fonoaudiólogo Especialista em Voz — atendimento humanizado em casa ou online"). (3) O
  `.whats-fab` verde some enquanto o hero está na tela e volta ao rolar (IntersectionObserver
  de 8 linhas + classe `body.hero-na-tela`); motivo: na primeira tela já existem as 2 portas e
  o link direto — eram 4 chamadas simultâneas. Conferido nas 3 páginas: fab opacity 0 no hero
  → 1 depois de rolar, 0 erro de console (o fetch de `reviews.json` só falha em `file://`).
  ❌ TENTADO E REVERTIDO: dar zoom na foto (`transform:scale`) para tirar a logo repetida de
  dentro dela — cortou a logo no meio, que é pior. A foto continua com a logo inteira.

- **2026-08-21 — [Claude]** — 🧹 2a PASSADA: HERO DO CELULAR SEM POLUIÇÃO (`index.html` +
  `estilo.css`, blocos ADITIVOS no fim de cada um). Filipe: "salada de frutas" no mobile — ele
  ia usar o próprio site como amostra para VENDER landing pages. Eram 10 elementos brigando na
  primeira tela. Agora, no celular, a ordem VISUAL é foto → assinatura → H1 → sub → ação
  (2 portas no index / CTA nas landings), e credencial + prova social + legenda local descem
  para depois da ação. **O HTML não mudou — só `order` no flex e peso visual, então SEO
  intacto.** 🪤 GOTCHA: a regra base é `.hero-conteudo > * { order: 1 }` e só os que descem
  levam order maior — enumerar item por item quebrou as landings (o CTA, sem `order`, saltou
  para o topo). Selo do CFFa virou pílula branca com borda azul (regra do DESIGN.md: borda em
  vez de sombra) e a `.secao-label` do hero virou linha leve em caixa baixa (Inter 11,5px
  cinza, sem pílula nem bolinha). Medido em 390×844: index com as 2 portas visíveis,
  `voz.html` CTA em 588–656, `disfagia.html` em 553–621, 0 rolagem horizontal nos três.

- **2026-08-21 — [Claude]** — 📱 MESMO CONSERTO NAS LANDINGS DE ANÚNCIO (`estilo.css`, bloco
  ADITIVO no fim). `voz.html` e `disfagia.html` usam a MESMA `foto-hero.jpg` e tinham o mesmo
  `aspect-ratio:16/9` no mobile — ou seja, quem clicava no anúncio pago também caía numa
  página com a foto cortada no queixo. Agora 5/4 + `max-height:30vh` + foco em 20%, selo
  compacto, `.whats-fab` 52px. Medido em 390×844: em `voz.html` o CTA fica em 687–755 e em
  `disfagia.html` em 604–672, ambos dentro da primeira tela, 0 rolagem horizontal.

- **2026-08-21 — [Claude]** — 📱 CONSERTO URGENTE DA PRIMEIRA TELA DO CELULAR (`index.html`,
  bloco ADITIVO no fim do `<style>` inline, dentro de `@media max-width:768px`). O passe de
  12/08 deixou `.hero-foto` em `aspect-ratio:16/9` com `object-position:center top` → no
  celular a foto virava faixa e mostrava **só a cabeça**. Agora: `5/4` + `max-height:30vh` +
  `object-position:center 20%` (rosto E jaleco). Junto, tirei a poluição do topo: selo do
  título em pílula compacta (1 linha), assinatura/legenda/sub menores, `.hero-portas` e
  `#hero` com gaps menores, e o `.whats-fab` reduzido (58→52px) porque cobria o texto da
  porta de Voz. Medido em 390×844: porta de Voz inteira (608–682) e porta de disfagia
  visível (692–805) acima do cookie; 0 rolagem horizontal. Desktop intocado (tudo dentro do
  media query). Motivo: Filipe ia apresentar o site e viu quebrado no celular.

- **2026-08-12 — [Claude]** — 🎯 PASSE DE CONVERSÃO, a partir da auditoria do Manus
  (`04_MARKETING/Relatorios-Manus/2026-08-12_Relatorio-Manus_Site-Clinica_conversao.md`). Decisão do
  Filipe: **Voz é a especialidade e a prioridade** — as duas portas NÃO são 50/50.
  **(1) HERO DAS DUAS PORTAS** (`index.html`): o H1 que misturava 3 públicos ("Sua voz
  firme… Refeições sem medo… Palavras que reconectam") virou pergunta de sintoma de VOZ
  ("Sua voz está rouca, cansada ou falhando?"), e o CTA único de WhatsApp virou 2 portas —
  `.porta-principal` (Voz, degradê da marca) → `voz.html` e `.porta-secundaria` (disfagia,
  só contorno) → `disfagia.html`, com o WhatsApp direto como link menor abaixo. Hierarquia
  visual proposital: Voz domina. **(2) PRIMEIRA TELA DO CELULAR:** o `aspect-ratio` da
  `.hero-foto` no mobile era 3/4 (≈520px num aparelho de 390px) e jogava título e ação para
  fora da tela → virou 16/9; margens do hero apertadas. **Medido em 375×812:** H1 757→447,
  porta de Voz inteira visível acima do cookie; em `voz.html` o CTA saiu de y=777 para
  y=679 (cabia fora da tela, agora cabe dentro); em `disfagia.html`, de y=900 para y=626.
  **(3) COOKIE COMPACTO:** no mobile virou barra fina colada embaixo (texto encurtado,
  botões na mesma linha) — **231px → 74px de altura**; nova classe `body.ck-aberto` sobe o
  `.whats-fab` enquanto a barra está na tela. **(4) UM FLUTUANTE SÓ NO CELULAR:** `#iaf-fab`
  (assistente) escondido em ≤768px; no computador continua. **(5) "ANTES E DEPOIS" SAIU** de
  `index.html` e `voz.html` (3 legendas + 3 aria-labels) — era violação do próprio
  `DESIGN.md` ("nada de antes/depois") e o relatório apontou como promessa implícita. Viraram
  descritivas ("Muda vocal: a voz respondendo dentro de uma sessão" etc.). **(6) MODALIDADE
  UNIFORMIZADA:** o hero dizia "em casa, no consultório ou online" enquanto FAQ e rodapé
  diziam domiciliar/online → agora **"em casa ou online"** em todo lugar (zero ocorrência de
  "consultório" no site). **(7) CAIXA DE SEGURANÇA** em `disfagia.html` (`.caixa-seguranca`,
  entre os sinais e o "Como funciona"): separa "me chamar para avaliar" de "procurar
  atendimento imediato". ⚠️ **É TEXTO CLÍNICO — só o Filipe altera.** Não dá diagnóstico nem
  conduta: só encaminha. **(8) COPY do relatório aplicada:** H1 de `voz.html`
  ("Rouquidão, pigarro ou voz falhando?"), H1 de `disfagia.html` ("Engasgos ou comida presa
  ao comer?"), os 3 títulos de "sinais" e os CTAs ("Falar sobre minha voz no WhatsApp",
  "Falar sobre a dificuldade para engolir"). CSS novo é **ADITIVO no fim** dos dois arquivos
  de estilo (inline do index + `estilo.css`), fácil de reverter. Verificado no preview em
  375×812 e 1280×800: portas com as cores da marca e Sora, links certos, rejeitar/aceitar
  cookie funcionando, sem rolagem horizontal, **0 erro de console**. ⚠️ **NÃO mexi no
  telefone exibido** (Filipe mandou ignorar). ⚠️ **Achado não consertado:** as landings não
  têm banner de cookies — quem cai direto de anúncio em `/voz.html` nunca escolhe, e o
  Consent Mode fica negado (subregistra conversão do Ads).

- **2026-06-30 — [Claude]** — 🔎 AUDITORIA DO RASTREAMENTO (NENHUMA mudança de código —
  só registro). Filipe viu no relatório de marketing "0 leads whatsapp_click" na semana
  22–28/06 e pediu pra consertar. Rodei o site no preview (npx serve :4321) e simulei
  cliques nos botões `wa.me`: o evento **`whatsapp_click`** (servico=agendar/voz) **E** a
  conversão **"Clique WhatsApp Site"** (`label HIp0CN2uzKMcEMaw--4-`) DISPARAM, e os
  requests CHEGAM ao Google (`googlesyndication ccm/collect`→200, `pagead/conversion`→204),
  GA4 `page_view`→204, Clarity coletando, **0 erro de console**. **O CÓDIGO NÃO ESTÁ
  QUEBRADO** — a otimização de velocidade de 28/06 NÃO afetou o rastreamento (o bloco do
  gtag está nas linhas ~108–138, ANTES dos `<link>` de fonte das ~140–146; são coisas
  independentes). **Causa real do "0 leads":** (1) tráfego do site caiu 24→11 sessões na
  semana; (2) ~92% do gasto (R$181 de R$197) foi na campanha **"Domiciliar e clínica"**, que
  leva a pessoa a ligar/WhatsApp DIRETO do anúncio SEM abrir o site (21 cliques → só 4
  visitas) — esses leads aparecem como as **3 "conversões" no painel do Google Ads**, fora do
  `whatsapp_click` do site. Conclusão: não se perdeu lead; eles estão no painel do Ads. NÃO
  mexer no código que está comprovadamente funcionando.

- **2026-06-28 — [Claude]** — ⚡ OTIMIZAÇÃO DE VELOCIDADE / UX (PageSpeed mobile estava
  79/100, LCP 4,5s no 4G lento). Diagnóstico: gargalo era IMAGEM superdimensionada +
  fontes bloqueando a renderização. NÃO mexi em layout/visual/conteúdo. **(1) Dieta de
  imagens** (ffmpeg, Lanczos, qualidade alta — sem WebP p/ zero risco de compatibilidade,
  sem perda visível): logo.png 1458×1190/246KB→221×180/18KB (exibido a 52px! era o maior
  absurdo, carrega em toda página), logo-rodape.png 153→40KB, foto-avaliacao-vocal
  385→171KB, foto-formacao 197→115KB, foto-sobre 128→77KB, foto-hero (é o LCP, mantive
  resolução 1055×1400) só recomprimi 132→112KB, foto-agendar 160→155KB. **Total 1.401→688KB
  (−51%, ~713KB cortados).** Originais salvos em `backup-imagens-orig/` (adicionado ao
  `.gitignore` p/ não ir ao repo público). **(2) Fontes não-bloqueantes** nas 5 páginas
  publicadas (index, voz, disfagia, cookies, privacidade): o `<link>` do Google Fonts virou
  preload + `media="print" onload="this.media='all'"` + `<noscript>` fallback (destrava
  ~1,8s do caminho crítico; Lighthouse apontava render-blocking de 750ms+). **(3)** width/height
  explícitos nos 2 logos do index (mata o aviso "imagens sem dimensões" e trava CLS em 0).
  Verificado no preview via eval: fontes carregam E aplicam (corpo=Inter, h1=Sora), logos
  visíveis/nítidos (nav 64×52, footer 129×96, resolução ~3,5× p/ retina), hero completo,
  0 erro de console. (Screenshot da ferramenta deu timeout por animação contínua da página —
  não é erro do site, eval confirmou tudo.) **NÃO dá p/ resolver no GitHub Pages:** cache TTL
  curto (10min) e cabeçalhos de segurança (CSP/HSTS/COOP) — só migrando p/ Cloudflare (igual o
  app); decidido NÃO fazer agora. Estimativa: 79 → ~90+. **PUBLICADO em 2026-06-28
  (commit 540ee5d).** Revisão no ar OK: todas as páginas 200, fontes não-bloqueantes no ar,
  todas as imagens novas servindo, peso total caiu 1.551→819KB. O thumbnail YouTube
  `BBi3X4pvkqQ` dá 404 no maxres mas o fallback do site resolve p/ sddefault (capa válida).
- **2026-06-26 — [Claude]** — 📸 FOTO REAL DE ATENDIMENTO na seção "Agende sua avaliação" (`index.html`). Substituí a `foto-agendar.jpg` (antes: estúdio posado com prancheta/fundo branco) pela foto editada de atendimento real no consultório (Filipe de luva explicando a anatomia da voz no tablet ao paciente — vista de Anápolis ao fundo). Fonte: `05_BRAND\FOTOS CANDIDATAS - SITE\EDITADAS (Reve - alta resolucao)\ATENDIMENTO - explicando anatomia no tablet (luvas) - EDITADA.png` (3527×4703) → redimensionada via ffmpeg pra 1200×1600 JPG (164KB, yuvj420p). Atualizei o alt text pra SEO. Hero, Sobre, Formação (livro VOZ) e Avaliação Vocal (arte neon) mantidos. Motivo: site era 100% estúdio; faltava mostrar atendimento real (gera confiança). Filipe aprovou só não mexer no hero.
- **2026-06-25 — [Claude]** — 🏅 DESTAQUE ÉTICO do título de especialista (`index.html`). Filipe viu que na busca oficial do CFFa (Buscar Especialista → área Voz + Anápolis) aparece só ele, mas teve receio de cravar "único" (pode haver especialista de outra cidade que atende lá). DECISÃO ÉTICA/COMPLIANCE: **NÃO usar "único"** (proibido pelo CFFa + não verificável) — em vez disso reforçar o que é verdade e impressiona: o título é **certificação avançada que nem todo fono conquista** e é **verificável no cadastro oficial do CFFa**. 2 edições enxutas: (1) novo parágrafo no "Quem sou eu?" (Sobre); (2) reforço no card de diferencial nº3 ("verificável no cadastro do Conselho"). Sem novos termos proibidos (varredura feita). O hero (selo) e o cred-oficial clicável → CFFa já existiam. NÃO mexi em layout/brand.
- **2026-06-24 — [Claude]** — 🔎 SEO LOCAL: nova seção `#anapolis` no `index.html`
  (antes do Contato) = bloco de conteúdo **"Fonoaudiologia em Anápolis"** (~280
  palavras, voz+disfagia, adultos/idosos, domiciliar+online) **+ FAQ de 6 perguntas**
  (accordion nativo `<details>`) **+ schema `FAQPage`** (JSON-LD que espelha o FAQ
  visível). Motivo: GSC mostrou "fonoaudiologia anapolis" na posição ~14 (pág. 2) e
  pesquisa de boas práticas 2026 aponta FAQ+schema como a maior alavanca p/ saúde
  local (featured snippet/IA). Estilo 100% nos tokens da marca (var(--azul)/
  --turquesa/--grafite/Sora), CSS escopado num `<style>` local (não tocou no CSS
  principal). CFFa-ok (sem "melhor/cura/único/garantido…"). Verificado no preview:
  renderiza, FAQ abre/fecha, 0 erro de console.

- **2026-06-22 — [Claude]** — ✍️ `disfagia.html`: o item "Exercícios iniciais"
  virou "Exercícios, técnicas e manobras de deglutição" (pedido do Filipe). Decisão:
  "manobras" (de deglutição — Mendelsohn, esforço, supraglótica) fica JUNTO dos
  exercícios (núcleo da terapia), não na linha de aparelhos/tosse. A linha-guarda-
  chuva de recursos complementares ficou inalterada.

- **2026-06-22 — [Claude]** — ⚡ Refinei a menção de recursos na `disfagia.html`:
  o `<li>` de eletroestimulação virou uma LINHA GUARDA-CHUVA (escolha do Filipe):
  "Recursos complementares, quando indicados: eletroestimulação (TENS/FES),
  estimulação tátil-vibratória, bandagem elástica e técnicas para fortalecer a
  tosse". Decisão: NÃO listar aparelho-por-aparelho (protege a marca humanizada e
  o compliance); "ambu" foi traduzido p/ "técnicas para fortalecer a tosse"
  (empilhamento de ar/tosse assistida) — linguagem de paciente, não de colega.
  Massageador→"estimulação tátil-vibratória". Formação (index) mantém só o item de
  eletroestimulação como credencial; vibração/bandagem/tosse NÃO entraram na Formação.

- **2026-06-22 — [Claude]** — ⚡ ELETROESTIMULAÇÃO (TENS/FES) adicionada ao site,
  de forma DISCRETA (pedido do Filipe: "sem destaque demais, normal"). 3 pontos:
  (1) `index.html` → novo `<li>` na lista de Formação: "Eletroestimulação aplicada
  à fonoaudiologia (TENS e FES)" (entre "Ministrante de treinamentos…" e
  "Aprimoramentos contínuos…"); (2) `disfagia.html` → novo `<li>` no "Como funciona":
  "Eletroestimulação (TENS/FES) como apoio à reabilitação, quando indicada" (deixa
  claro o uso clínico criterioso); (3) `index.html` schema JSON-LD `knowsAbout`
  ganhou "Eletroestimulação (TENS e FES)" (invisível, só SEO). NÃO mexi em
  hero/título/selos. Compliance CFFa OK (sem superlativo; "quando indicada" = honesto).

- **2026-06-20 — [Claude]** — 📱 REVISÃO UX MOBILE do `index.html` (regra de ouro:
  NADA removido, só reorganizado/espaçado). Tudo em 2 blocos ADITIVOS no fim do
  `<style>` (`@media max-width:768px`) → sobrepõem sem editar regras existentes,
  fácil de reverter. DESKTOP intacto (verificado em 1280px: cards row, headers
  centralizados, legenda do hero como pílula). Mudanças: (1) ESPAÇO: `--secao-h`
  20→22px, `--secao-v` 64→72px, gaps dos grids 16→20px. (2) TIPOGRAFIA: corpo de
  leitura ≥16px (`.servico-texto` 15→16, `.diferencial-texto` 14→16, `.contato-valor`,
  `.horario-texto`), rodapé 13→14. (3) AGRUPAMENTO/respiro: padding interno dos cards
  reduzido (servico 40/32→28/22, diferencial 36→26/22) p/ o texto ganhar largura;
  `.diferencial-card` vira `flex-direction:column` (número EM CIMA → texto na largura
  toda, acaba a quebra excessiva tipo "Anamnese clínica,"/"avaliação perceptivo-").
  (4) TOQUE: `.servico-link` ganha padding (alvo maior, os 2 links deixam de ficar
  colados); links do rodapé com padding. (5) ALINHAMENTO: cabeçalhos de seção à
  ESQUERDA no mobile (servicos, diferenciais, casos, avaliacoes, avaliacao-vocal,
  triagem) — fim do "parágrafo longo centralizado", igual à seção Sobre que já lia
  melhor. ⚠️ A triagem é definida DEPOIS do bloco principal → precisou de um 2º
  mini-bloco no fim do CSS p/ vencer (já feito). Hero: a legenda local
  (`#hero .secao-label`) deixa de ser 2ª pílula maiúscula e vira legenda leve cinza
  (menos poluição no topo; texto/SEO mantidos). Verificado no preview mobile (hero,
  serviços, diferenciais, triagem, rodapé) + console sem erros.

- **2026-06-20 — [Claude]** — 🔎 SEO LOCAL (após Search Console no ar mostrar:
  2º lugar em "fonoaudiólogo"/"fonoaudiologia" com 0 cliques, e 14º em
  "fonoaudiologia anápolis"). Diagnóstico: site JÁ bem otimizado on-page (19 menções
  a Anápolis, cidade no title/desc); gargalo do 14º é AUTORIDADE/off-page (domínio
  novo, poucos backlinks), não conteúdo. Ajustes de baixo risco no `index.html`:
  (1) `meta description` reescrita (146 chars, não corta) com a frase exata
  "Fonoaudiologia em Anápolis/GO" + foco voz/disfagia + CTA "Agende pelo WhatsApp";
  (2) `.secao-label` do hero: "Anápolis/GO · …" → "Fonoaudiologia em Anápolis/GO · …"
  (termo exato visível acima do H1). NÃO mexi no `<title>` de propósito (já ranqueia
  2º em "fonoaudiólogo" — não estragar o que funciona). Verificado por eval (texto +
  146 chars, console sem erros). MAIOR alavanca recomendada = Perfil do Google/Maps
  (próximo passo com o Filipe), depois diretórios (Doctoralia/BoaConsulta) e seguir
  juntando avaliações. Volume ainda pequeno (~55 impressões/28d).

- **2026-06-20 — [Claude]** — 📊 NÚMERO DE PROVA SOCIAL "+3.000 atendimentos
  realizados" no `index.html`. Adicionado como DESTAQUE (bloco `.cred-destaque`:
  `.cred-num` 44px Sora 800 azul `#006EB4` + `.cred-num-label`) no TOPO da faixa
  `.credibilidade` (logo abaixo do hero), acima das credenciais que já existiam
  (CRFa · UnB · Voxmetria · Domiciliar/online). Decisões com o Filipe: (1) é
  ATENDIMENTOS (sessões), não pacientes — na fono o mesmo paciente volta muito;
  (2) usar "+3.000" (piso honesto, número dele); (3) NÃO mostrar tempo de
  experiência (só 3 anos de formado → evitar ar de recém-formado); (4) NÃO repetir
  "5,0 no Google" porque já tem selo no hero → o número fica acompanhado das
  credenciais, não solto. CSS responsivo (44→34px no mobile). Verificado no preview
  desktop + mobile: número azul Sora, faixa coesa, credenciais reembrulham em 2
  linhas no celular. Compliance CFFa OK (fato objetivo de experiência, sem
  superlativo). As landings `voz.html`/`disfagia.html` NÃO têm essa faixa.

- **2026-06-19 — [Claude]** — 🎨 ARTE "ESPECIALISTA EM VOZ" (post Instagram
  1080x1350) criada e GUARDADA. Molde editável: **`_arte-especialista.html`** na
  raiz do repo (prefixo `_` → Jekyll NÃO publica; tem no topo o comando do Chrome
  headless pra re-exportar + dicas de Stories/trocar foto). Usa a foto
  `fotos do site/Foto elegante sentado na cadera de blaser.jpg` (1066px — renderizar
  em scale 1 p/ rosto nítido; só usar scale 2 com foto de alta resolução). PNG final
  guardado em 2 lugares: `fotos do site/arte-especialista-voz.png` (repo, p/ uso no
  site) e no Drive `04_MARKETING/Instagram e site/2026-06-19_post-especialista-em-voz.png`.
  Marca: logo grafite (fundo claro), degradê azul→turquesa no badge/risco, CRFa
  correto, nº do título 11109/26.

- **2026-06-19 — [Claude]** — 🏅 ATIVAÇÃO DO TÍTULO DE ESPECIALISTA EM VOZ (CFFa
  nº 11109/26). O Filipe recebeu a autorização oficial (página pública no
  fonoaudiologia.org.br confirmada). Ativados TODOS os pontos que estavam
  comentados como `ESPECIALISTA — REATIVAR APÓS 20/06`. **`index.html`:** title
  ("Fonoaudiólogo Especialista em Voz em Anápolis/GO…"), meta description,
  og:title, schema JSON-LD (description + jobTitle "Fonoaudiólogo — Especialista
  em Voz (CFFa)" + `hasCredential` virou array com EducationalOccupationalCredential
  contendo identifier 11109/26 e recognizedBy CFFa), selo do hero (era `<span>`
  comentado → agora `<a class="selo-especialista">` CLICÁVEL que leva à página
  oficial do CFFa, com badge "Verificar ↗"), hero-sub ("Fonoaudiólogo especialista
  em voz, …"), texto do Sobre, 1º item da lista de Formação (`.formacao-destaque`
  com o nº do título) e card 3 de Diferenciais (título "Especialista em Voz").
  **APRIMORAMENTO de marca:** novo card `.cred-oficial` na seção Sobre — selo
  oficial verificável (degradê azul→turquesa, ícone de verificado, "TÍTULO OFICIAL
  · CFFA / Especialista em Voz / Título nº 11109/26", botão "Verificar no Conselho
  ↗" linkando o CFFa). CSS novo no `<style>` inline: link/hover do selo,
  `.selo-verificar`, `.formacao-destaque`, `.cred-oficial` + filhos + responsivo.
  **`voz.html`:** title, meta description, schema `hasCredential` (array com o
  título) e selo verificável no hero. **`estilo.css`:** selo virou link
  (hover/transition) + `.selo-verificar` + `align-self:flex-start` (pílula
  compacta, não estica). Verificado no preview: title novo, selo compacto (352px)
  clicável, card de credencial renderizando com link correto pro CFFa, Sobre/
  Formação/Diferenciais com o título, console SEM erros. Compliance CFFa mantido
  (agora PODE usar "especialista" — é título oficial). ZERO marcadores
  `REATIVAR APÓS 20/06` restantes.

- **2026-06-18 — [Claude]** — 🎨 Passe de COERÊNCIA DE MARCA (conferido contra o
  Manual de Marca oficial em `OneDrive/Desktop/Minha marca/`). (1) LOGO: o site
  usava `logo.jpg` (achatada, sem transparência) no header E no rodapé escuro
  (com gambiarra de caixa branca). Trocado: header → `logo.png` (transparente,
  texto grafite — versão `FOto sem fundo logo.png` da pasta da marca);
  rodapé → `logo-rodape.png` (transparente com texto BRANCO, gerada a partir de
  `Fundo Preto.jpeg` via PowerShell/System.Drawing, preto→transparente +
  auto-crop) — agora segue a regra do manual "fundo escuro = logo com tipografia
  branca". `.footer-logo` perdeu o `background:white`+padding. nav-logo 46→52px,
  footer 88→96px. Aplicado nas 5 páginas (index, voz, disfagia, cookies,
  privacidade) + `estilo.css`. ZERO refs a `logo.jpg`. (2) DEGRADÊ DA MARCA
  (azul→turquesa) nos CTAs de maior conversão: novo utilitário `.btn-grad`
  (hover desliza o gradiente) no CTA do hero e no CTA final de Contato; `.divisor`
  virou gradiente (era turquesa chapado), 48→56px; `.btn-whats` da triagem deixou
  de ser verde-WhatsApp aleatório e virou o gradiente da marca (index + estilo.css).
  (3) Azul OFF-BRAND corrigido: assistente de IA (`#iaf-*`) usava `#0e5a8a`;
  trocado pelo azul oficial `#006EB4` (fab, head, input focus, botão, sombra).
  FAB verde do WhatsApp (direita) mantido de propósito (convenção universal).
  Verificado no preview: header nítido sem caixa, rodapé com logo branca no escuro,
  CTA do hero com degradê, IA azul-marca, console limpo, landings 200 OK.

- **2026-06-17 — [Claude]** — Correção de marca no hero (`index.html`). A tagline
  "Vozes que ressoam" tinha virado headline; voltou a ser ASSINATURA (kicker do
  hero, no gradiente da marca) — regra do Filipe: tagline principal nunca some.
  Headline agora é de CONVERSÃO no eixo sintoma: "Sua voz firme, sem rouquidão
  nem cansaço. / Refeições sem medo. / Palavras que reconectam." Subtítulo
  recupera o diferencial domiciliar ("em casa, no consultório ou online").
  Assinatura também no rodapé. NÃO usar "Vozes que ressoam" como H1 de novo.
- **2026-06-17 — [Claude]** — Passe de UX/UI (sem mudar o sistema de design).
  `index.html`: (1) seção Contato com chips de ícone SVG da marca no lugar dos
  emojis; (2) revelação suave ao rolar (fade-up) em ~15 blocos, com fallback
  sem-JS + failsafe de 3s + respeito a prefers-reduced-motion; (3) faixa de
  credibilidade abaixo do hero (CRFa · UnB · Voxmetria · domiciliar/online);
  (4) bloco "Acompanhe no Instagram" antes do Contato; (5) menu desktop+mobile
  com "Avaliações" e "Contato". `estilo.css`: chips de contato + revelação (vale
  nas landings). `voz.html` e `disfagia.html`: chips de contato + revelação.
  Compliance CFFa mantido (sem "especialista" — só reativa em 20/06).
- **2026-06-16 — [Claude]** — Voz no eixo SINTOMA (descoberta de marketing 16/06:
  paciente busca sintoma, não especialidade). `voz.html`: meta description + og,
  subtítulo do hero e card 1 agora puxam os termos de maior busca (voz rouca,
  pigarro constante, voz falhando). `index.html`: card "Voz" da home idem.
  Compliance CFFa mantido. SEO/conteúdo só — sem mudança de layout.
- **2026-06-07 — [Claude]** — Criado o sistema de "cérebro compartilhado":
  `.clinerules` (regras p/ o Cline), `CLAUDE.md` (p/ o Claude) e este
  `ESTADO-ATUAL.md`. Objetivo: os dois assistentes lerem e atualizarem o mesmo
  estado, funcionando em chat novo sem memória. Nenhuma mudança no site em si.
