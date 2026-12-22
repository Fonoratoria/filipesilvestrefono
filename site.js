/* Comportamento das páginas principais — 22/12/2026. A medição do Google Ads e a triagem
   são o MESMO código que estava na home; ⛔ não "consertar" o rastreamento. */

// ---- Menu do celular ----
(function(){
  var b = document.querySelector('.abre-menu'), g = document.getElementById('gaveta');
  if (!b || !g) return;
  function abre(sim){ g.classList.toggle('aberto', sim); b.setAttribute('aria-expanded', sim ? 'true' : 'false'); }
  b.addEventListener('click', function(){ abre(!g.classList.contains('aberto')); });
  g.addEventListener('click', function(e){ if (e.target.closest('a')) abre(false); });
  document.addEventListener('click', function(e){ if (!e.target.closest('.topo')) abre(false); });
  document.addEventListener('keydown', function(e){ if (e.key === 'Escape') { abre(false); } });
})();

// ---- Aviso de cookies (LGPD): sem "Aceitar", nada de anúncio nem gravação de tela ----
(function(){
  function clarity(){ /* o Clarity grava a navegação: só depois do aceite */
    if (window.clarity) return;
    (function(c,l,a,r,i,t,y){c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y)})(window,document,"clarity","script","x0so945ueq");
  }
  var escolha = null, aviso = document.getElementById('cookie-banner');
  try { escolha = localStorage.getItem('cookieConsent'); } catch (e) { console.warn('[cookies] sem localStorage:', e); }
  if (escolha === 'aceito') clarity();
  if (!escolha && aviso) { aviso.classList.add('mostrar'); document.body.classList.add('ck-aberto'); }
  window.cookieConsent = function(aceitou){
    try { localStorage.setItem('cookieConsent', aceitou ? 'aceito' : 'rejeitado'); } catch (e) { console.warn('[cookies] sem localStorage:', e); }
    if (aceitou) {
      clarity();
      if (typeof gtag === 'function') gtag('consent', 'update', {
        'ad_storage':'granted','ad_user_data':'granted','ad_personalization':'granted','analytics_storage':'granted'
      });
    }
    if (aviso) aviso.classList.remove('mostrar');
    document.body.classList.remove('ck-aberto');
  };
})();

// ---- Barra do WhatsApp no celular: some onde já existe um botão grande na tela ----
(function(){
  var b = document.body;
  function vigia(sel, classe){
    var el = document.querySelector(sel);
    if (!el || !('IntersectionObserver' in window)) { b.classList.remove(classe); return; }
    new IntersectionObserver(function(e){ b.classList.toggle(classe, e[0].isIntersecting); }).observe(el);
  }
  vigia('.hero .zap', 'hero-na-tela');
  vigia('.fecho .zap', 'fecho-na-tela');
})();

// ---- Avaliações do Google (reviews.json) ----
(function(){
  var grid = document.getElementById('avaliacoes-grid');
  if (!grid || !window.fetch) return;
  // só o primeiro nome e a inicial: quem avaliou não precisa do nome inteiro no site
  function curto(nome){ var p = String(nome || '').trim().split(/\s+/); return p[0] ? p[0] + (p.length > 1 ? ' ' + p[p.length-1].charAt(0) + '.' : '') : 'Paciente'; }
  fetch('/reviews.json', { cache: 'no-store' })
    .then(function(r){ if (!r.ok) throw new Error('reviews.json ' + r.status); return r.json(); })
    .then(function(d){
      (d.depoimentos || []).filter(function(x){ return x && x.texto; }).slice(0, 6).forEach(function(x){
        var a = document.createElement('article'); a.className = 'avaliacao-card';
        var t = document.createElement('blockquote'); t.className = 'avaliacao-texto'; t.textContent = x.texto;
        var n = document.createElement('p'); n.className = 'avaliacao-nome'; n.textContent = curto(x.nome) + ', no Google';
        a.appendChild(t); a.appendChild(n); grid.appendChild(a);
      });
      if (d.media) document.querySelectorAll('.nota').forEach(function(e){ e.textContent = Number(d.media).toFixed(1).replace('.', ','); });
      if (d.total) document.querySelectorAll('.total').forEach(function(e){ e.textContent = d.total; });
    })
    .catch(function(e){ console.warn('[avaliações]', e); });
})();

// ---- Abas da triagem ----
(function(){
  var caixa = document.querySelector('.triadores');
  var abas = [].slice.call(document.querySelectorAll('.triagem-aba'));
  if (!caixa) return;
  abas.forEach(function(b){
    b.addEventListener('click', function(){
      caixa.setAttribute('data-aba', b.getAttribute('data-aba'));
      abas.forEach(function(o){ o.classList.toggle('ativa', o === b); o.setAttribute('aria-pressed', o === b ? 'true' : 'false'); });
    });
  });
})();

// Vídeos: carrega o player do YouTube só ao clicar (esconde título, canal e foto)
document.querySelectorAll('.caso-facade').forEach(function(botao) {
  botao.addEventListener('click', function() {
    var id = botao.getAttribute('data-id');
    var iframe = document.createElement('iframe');
    iframe.src = 'https://www.youtube-nocookie.com/embed/' + id + '?autoplay=1&rel=0&modestbranding=1&playsinline=1';
    iframe.title = 'Vídeo';
    iframe.setAttribute('allow', 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture');
    iframe.setAttribute('allowfullscreen', '');
    botao.parentNode.replaceChild(iframe, botao);
  });
});

// ---- Capas dos vídeos: tenta a melhor resolução disponível no YouTube. ----
//  Quando uma resolução não existe, o YouTube devolve um placeholder cinza 120x90
//  (status 200, então onerror não dispara) — detectamos pela largura natural e seguimos
//  a cadeia: maxresdefault (HD) -> oardefault (vertical nativo p/ Shorts) -> sddefault -> hqdefault.
(function () {
  var CHAIN = ['oardefault', 'sddefault', 'hqdefault'];
  function idDe(img)  { var m = img.src.match(/\/vi\/([^/]+)\//);       return m ? m[1] : null; }
  function varDe(img) { var m = img.src.match(/\/vi\/[^/]+\/([^.?]+)/); return m ? m[1] : ''; }
  function proxima(img) {
    var id = idDe(img); if (!id) return;
    var atual = varDe(img);
    var prox = (atual === 'maxresdefault') ? CHAIN[0] : CHAIN[CHAIN.indexOf(atual) + 1];
    if (prox) img.src = 'https://i.ytimg.com/vi/' + id + '/' + prox + '.jpg';
  }
  function avalia(img) { if (img.naturalWidth && img.naturalWidth <= 120) proxima(img); }
  document.querySelectorAll('.caso-facade img').forEach(function (img) {
    img.addEventListener('load', function () { avalia(img); });
    img.addEventListener('error', function () { proxima(img); });
    if (img.complete) avalia(img);
  });
})();

// ---- Google Ads: clique no WhatsApp dispara a conversão "Clique WhatsApp Site" ----
//  ONDE:  qualquer link wa.me da página (listener único e delegado no documento).
//  POR QUÊ: clicar no WhatsApp é a ação de lead que queremos medir.
//  O evento 'whatsapp_click' (com o serviço) é só INSIGHT no Analytics — NÃO é conversão.
//  window.__convWhatsAtiva garante UM só listener => nunca dispara conversão duplicada
//  no mesmo clique, mesmo que esta página seja combinada com outra que também rastreie.
if (!window.__convWhatsAtiva) {
  window.__convWhatsAtiva = true;
  document.addEventListener('click', function (e) {
    var a = e.target.closest ? e.target.closest('a[href*="wa.me"]') : null;
    if (!a || typeof window.gtag !== 'function') return;
    var msg = '';
    try { msg = decodeURIComponent((a.href.split('text=')[1] || '')).toLowerCase(); } catch (x) { console.warn('[whats] texto do link ilegível:', x); }
    // no blog o assunto vem da categoria do texto (o título pode ter "fala" e enganar o teste por palavra)
    var doBlog = document.body.getAttribute('data-servico');
    var servico = doBlog || (/disfagia|degluti|engolir/.test(msg) ? 'disfagia'
                : /comunica|fala|linguagem/.test(msg) ? 'comunicacao'
                : /voz|vocal/.test(msg)               ? 'voz'
                : 'agendar');
    gtag('event', 'whatsapp_click', location.pathname.indexOf('/blog/') === 0 ? { servico: servico, origem: 'blog' } : { servico: servico });   // insight (não-conversão)
    if (window.GADS_CONVERSAO && window.GADS_ID) {            // CONVERSÃO "Clique WhatsApp Site"
      gtag('event', 'conversion', { send_to: window.GADS_ID + '/' + window.GADS_CONVERSAO });
    }
  });
}

/* MOTOR DA TRIAGEM (Voz / Deglutição)
   - Controlado pelo objeto TRIADORES (perguntas, cálculo do resultado,
     frase educativa e mensagem do WhatsApp).
   - Textos no padrão do Conselho: nunca "cura"/"100%"/"melhor".
   - A CONVERSÃO do clique no WhatsApp NÃO é disparada aqui: o CTA é um link
     wa.me, então o listener global acima já cuida disso (sem duplicar).
     Aqui só mandamos o evento de INSIGHT 'triagem_concluida'.
===================================================================== */
(function () {

  // Ícone do WhatsApp — devolvido como texto p/ injetar no botão
  function iconeWhats() {
    return '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>';
  }

  // Monta o link do WhatsApp já com a mensagem codificada
  function linkWhats(mensagem) {
    return 'https://wa.me/5562998814511?text=' + encodeURIComponent(mensagem);
  }

  // ---- Configuração dos dois triadores ----
  var TRIADORES = {

    // VOZ
    voz: {
      perguntas: [
        { texto: 'Sua voz cansa ou fica rouca ao longo do dia?',
          opcoes: [ {rotulo: 'Sim', valor: 'sim'}, {rotulo: 'Não', valor: 'nao'} ] },
        { texto: 'Há quanto tempo isso acontece?',
          opcoes: [ {rotulo: 'Menos de 15 dias', valor: 'recente'}, {rotulo: 'Mais de 15 dias', valor: 'persistente'} ] },
        { texto: 'Você usa muito a voz no trabalho? (professor, cantor, palestrante…)',
          opcoes: [ {rotulo: 'Sim', valor: 'sim'}, {rotulo: 'Não', valor: 'nao'} ] },
        { texto: 'Como prefere ser atendido?',
          opcoes: [ {rotulo: 'Em casa ou no consultório, em Anápolis', valor: 'casa'}, {rotulo: 'Online', valor: 'online'} ] }
      ],
      educativo: 'A avaliação de voz é completa: inclui anamnese, avaliação perceptivo-auditiva, análise acústica da voz com o software Voxmetria e um relatório detalhado — bem mais do que uma consulta simples.',
      // a mensagem leva as respostas: o Filipe sabe o caso antes de responder
      mensagem: function (r) {
        return 'Olá, Filipe! Fiz a triagem de voz no seu site. '
          + (r[0] === 'sim' ? 'Minha voz cansa ou fica rouca ao longo do dia, ' + (r[1] === 'persistente' ? 'há mais de 15 dias. ' : 'há menos de 15 dias. ') : 'Minha voz não costuma cansar, mas quero cuidar dela. ')
          + (r[2] === 'sim' ? 'Uso muito a voz no trabalho. ' : '')
          + (r[3] === 'online' ? 'Prefiro atendimento online. ' : 'Prefiro atendimento em Anápolis. ')
          + 'Quero agendar uma avaliação.';
      },
      resultado: function (r) {
        var sinais = (r[0] === 'sim' ? 1 : 0) + (r[1] === 'persistente' ? 1 : 0);
        var profissional = (r[2] === 'sim');
        if (sinais >= 1) {
          return {
            tom: 'atencao', tag: 'Vale uma avaliação', titulo: 'Esses sinais merecem atenção.',
            texto: 'Alterações na voz que se repetem — ou que duram mais de duas semanas — podem ter várias causas. Uma avaliação fonoaudiológica pode esclarecer o que está acontecendo.'
                 + (profissional ? ' Como você usa muito a voz no trabalho, esse cuidado é ainda mais importante.' : '')
          };
        }
        return {
          tom: 'leve', tag: 'Cuidado preventivo', titulo: 'Você não relatou sinais que costumam chamar atenção.',
          texto: 'Ainda assim' + (profissional ? ', como você usa muito a voz no trabalho,' : '')
               + ' uma avaliação preventiva ajuda a manter a saúde da sua voz em dia.'
        };
      }
    },

    // DISFAGIA
    disfagia: {
      perguntas: [
        { texto: 'Você tosse ou engasga durante ou depois das refeições?',
          opcoes: [ {rotulo: 'Sim', valor: 'sim'}, {rotulo: 'Não', valor: 'nao'} ] },
        { texto: 'Sente dificuldade para engolir líquidos ou sólidos?',
          opcoes: [ {rotulo: 'Sim', valor: 'sim'}, {rotulo: 'Não', valor: 'nao'} ] },
        { texto: 'Perdeu peso sem querer nos últimos meses?',
          opcoes: [ {rotulo: 'Sim', valor: 'sim'}, {rotulo: 'Não', valor: 'nao'} ] },
        { texto: 'Para quem é a avaliação?',
          opcoes: [ {rotulo: 'Para mim', valor: 'eu'}, {rotulo: 'Para um familiar', valor: 'familiar'} ] }
      ],
      educativo: 'A avaliação da deglutição é completa: inclui anamnese detalhada, avaliação clínica da deglutição e um relatório com orientações — bem mais do que uma consulta simples.',
      mensagem: function (r) {
        var sinais = [];
        if (r[0] === 'sim') sinais.push('tosse ou engasgo nas refeições');
        if (r[1] === 'sim') sinais.push('dificuldade para engolir');
        if (r[2] === 'sim') sinais.push('perda de peso sem querer');
        return 'Olá, Filipe! Fiz a triagem de deglutição no seu site. '
          + (r[3] === 'familiar' ? 'É para um familiar. ' : 'É para mim. ')
          + (sinais.length ? 'Sinais: ' + sinais.join(', ') + '. ' : 'Ainda sem sinais claros, mas quero tirar dúvidas. ')
          + 'Quero agendar uma avaliação.';
      },
      resultado: function (r) {
        var sinais = (r[0] === 'sim' ? 1 : 0) + (r[1] === 'sim' ? 1 : 0) + (r[2] === 'sim' ? 1 : 0);
        if (sinais >= 1) {
          return {
            tom: 'atencao', tag: 'Vale uma avaliação', titulo: 'Esses sinais merecem atenção.',
            texto: 'Engasgos, tosse nas refeições, dificuldade para engolir ou perda de peso podem ter diferentes causas. Uma avaliação fonoaudiológica pode esclarecer e orientar os próximos passos com segurança.'
          };
        }
        return {
          tom: 'leve', tag: 'Sem sinais agora', titulo: 'Você não relatou sinais de alerta no momento.',
          texto: 'Se algum desses sintomas aparecer, ou se você tiver dúvidas, uma avaliação pode esclarecer.'
        };
      }
    }
  };

  // ---- Lógica de tela (vale para cada triador da página) ----
  document.querySelectorAll('.triador').forEach(function (el) {
    var tipo  = el.getAttribute('data-tipo');
    var cfg   = TRIADORES[tipo];
    var corpo = el.querySelector('.triador-corpo');
    var tracos = el.querySelectorAll('.triador-progresso i');
    var estado = { passo: 0, respostas: [] };

    function pintarProgresso(concluido) {
      tracos.forEach(function (t, i) {
        t.className = concluido ? 'feito' : (i < estado.passo ? 'feito' : (i === estado.passo ? 'atual' : ''));
      });
    }

    function mostrarPergunta() {
      var p = cfg.perguntas[estado.passo];
      pintarProgresso(false);
      var html = '';
      html += '<p class="triador-num">Pergunta ' + (estado.passo + 1) + ' de ' + cfg.perguntas.length + '</p>';
      html += '<p class="triador-pergunta">' + p.texto + '</p>';
      html += '<div class="triador-opcoes">';
      p.opcoes.forEach(function (o, idx) {
        html += '<button class="opcao" type="button" data-idx="' + idx + '">' + o.rotulo + '</button>';
      });
      html += '</div>';
      if (estado.passo > 0) {
        html += '<button class="triador-voltar" type="button" data-acao="voltar">‹ Voltar</button>';
      }
      corpo.innerHTML = html;
    }

    function mostrarResultado() {
      pintarProgresso(true);
      var r = cfg.resultado(estado.respostas);
      var html = '';
      html += '<div class="resultado tom-' + r.tom + '">';
      html += '<span class="resultado-tag">' + r.tag + '</span>';
      html += '<p class="resultado-titulo">' + r.titulo + '</p>';
      html += '<p class="resultado-texto">' + r.texto + '</p>';
      html += '<p class="resultado-edu">' + cfg.educativo + '</p>';
      html += '<a class="zap" href="' + linkWhats(cfg.mensagem(estado.respostas)) + '" target="_blank" rel="noopener">'
            + iconeWhats() + ' Falar com o Filipe no WhatsApp</a>';
      html += '<button class="triador-refazer" type="button" data-acao="refazer">Refazer a triagem</button>';
      html += '</div>';
      corpo.innerHTML = html;
      // INSIGHT (NÃO é conversão): paciente concluiu a triagem. A conversão só dispara
      // quando ele clica no botão do WhatsApp (listener global de wa.me, acima).
      if (typeof gtag === 'function') gtag('event', 'triagem_concluida', { tipo: tipo });
    }

    corpo.addEventListener('click', function (e) {
      var opc  = e.target.closest('.opcao');
      var acao = e.target.closest('[data-acao]');
      if (opc) {
        var idx = parseInt(opc.getAttribute('data-idx'), 10);
        estado.respostas[estado.passo] = cfg.perguntas[estado.passo].opcoes[idx].valor;
        estado.passo++;
        if (estado.passo < cfg.perguntas.length) { mostrarPergunta(); } else { mostrarResultado(); }
      } else if (acao) {
        var a = acao.getAttribute('data-acao');
        if (a === 'voltar')  { estado.passo = Math.max(0, estado.passo - 1); mostrarPergunta(); }
        if (a === 'refazer') { estado.passo = 0; estado.respostas = []; mostrarPergunta(); }
      }
    });

    mostrarPergunta();
  });

})();
