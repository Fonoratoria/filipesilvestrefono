// O que TODA página do site tem igual (inclusive o blog): cabeça, medição, menu, rodapé, WhatsApp e cookies.
// Quem usa: _paginas/montar.mjs e _blog-fonte/site.mjs. Mudou aqui? Rodar os dois montadores.
import fs from 'node:fs';
import crypto from 'node:crypto';
export const RAIZ = new URL('../', import.meta.url);
export const SITE = 'https://filipesilvestrefono.com/';
// carimbo no endereço do estilo: sem ele, quem já visitou segue com o visual velho guardado no celular
export const carimbo = arq => `/${arq}?v=${crypto.createHash('md5').update(fs.readFileSync(new URL(arq, RAIZ))).digest('hex').slice(0, 8)}`;
const medicao = fs.readFileSync(new URL('medicao.html', import.meta.url), 'utf8').trim();
export const CONSELHO = 'https://fonoaudiologia.org.br/especialista/filipe-silva-silvestre-de-paiva/';
export const MAPS = 'https://www.google.com/maps?cid=7249943707975336885';
const DOCTORALIA = 'https://www.doctoralia.com.br/perfil/filipe-silva-silvestre-de-paiva-3';
const INSTA = 'https://instagram.com/filipesilvestrefono';

// a voz dele: volume de 4 s do vídeo "Muda vocal" (KZ7eVkGxGrg), 80 fatias
const VOZ = [39,41,44,43,26,8,20,22,5,27,40,36,30,30,32,30,31,27,24,24,6,12,22,18,21,25,21,6,4,10,34,25,24,36,27,29,32,36,38,39,32,24,21,18,16,17,16,9,8,14,4,14,18,20,6,6,14,20,21,24,24,11,15,19,32,29,30,36,26,21,24,28,23,13,5,4,4,10,23,37];
export const linhaVoz = `<svg class="linha-voz" viewBox="0 0 715 44" aria-hidden="true"><defs><linearGradient id="g" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="715" y2="0"><stop stop-color="#006EB4"/><stop offset="1" stop-color="#46C8BE"/></linearGradient></defs><path stroke="url(#g)" stroke-width="4" stroke-linecap="round" d="${VOZ.map((h, i) => { const m = Math.max(1, h - 4); return `M${2 + i * 9} ${(44 - m) / 2}v${m}`; }).join('')}"/></svg>`;

const icoZap = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>';
export const zapUrl = t => 'https://wa.me/5562998814511?text=' + encodeURIComponent(t);
export const zap = (t, rotulo = 'Falar no WhatsApp') => `<a class="zap" href="${zapUrl(t)}">${icoZap}${rotulo}</a>`;

// ---------- dados que o Google lê ----------
export const PESSOA = { '@type': 'Person', '@id': SITE + '#filipe', name: 'Filipe Silvestre', jobTitle: 'Fonoaudiólogo especialista em Voz (CFFa)', identifier: 'CRFa 5-13357', url: SITE, image: SITE + 'foto-hero-preta.jpg',
  sameAs: [INSTA, CONSELHO, DOCTORALIA],
  hasCredential: [
    { '@type': 'EducationalOccupationalCredential', credentialCategory: 'Registro profissional', name: 'CRFa 5-13357' },
    { '@type': 'EducationalOccupationalCredential', credentialCategory: 'Título de Especialista', name: 'Especialista em Voz', identifier: '11109/26', recognizedBy: { '@type': 'Organization', name: 'Conselho Federal de Fonoaudiologia (CFFa)', url: 'https://fonoaudiologia.org.br/' } }] };
export const NEGOCIO = { '@type': ['LocalBusiness', 'MedicalBusiness', 'MedicalOrganization'], '@id': SITE + '#clinica', medicalSpecialty: 'https://schema.org/SpeechPathology',
  name: 'Filipe Silvestre Fonoaudiologia', alternateName: 'Filipe Silvestre Fonoaudiólogo',
  description: 'Fonoaudiólogo em Anápolis/GO, especialista em Voz (título do Conselho Federal de Fonoaudiologia). Voz, deglutição e fala de adultos e idosos, em casa, no consultório com hora marcada e online. CRFa 5-13357.',
  image: SITE + 'foto-hero.jpg', logo: SITE + 'logo.png', telephone: '+55 62 99881-4511', url: SITE, priceRange: '$$$', currenciesAccepted: 'BRL',
  address: { '@type': 'PostalAddress', addressLocality: 'Anápolis', addressRegion: 'GO', addressCountry: 'BR' },
  geo: { '@type': 'GeoCoordinates', latitude: -16.3281, longitude: -48.9531 },
  areaServed: [{ '@type': 'City', name: 'Anápolis' }, { '@type': 'State', name: 'Goiás' }],
  openingHoursSpecification: { '@type': 'OpeningHoursSpecification', dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'], opens: '08:00', closes: '18:00' },
  sameAs: [INSTA, MAPS, DOCTORALIA], hasMap: MAPS, founder: { '@id': SITE + '#filipe' },
  knowsAbout: ['Voz', 'Rouquidão', 'Disfagia', 'Deglutição', 'Afasia', 'Disartria', 'Voz profissional', 'Análise acústica da voz'],
  makesOffer: [['Avaliação e reabilitação da voz', 'voz.html'], ['Avaliação e reabilitação da deglutição (disfagia)', 'disfagia.html'], ['Reabilitação da fala e da linguagem', 'fala.html']]
    .map(([n, u]) => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', name: n, url: SITE + u } })) };
export const servico = (nome, desc, arq) => [
  { '@type': 'Service', name: nome, serviceType: 'Fonoaudiologia', description: desc, url: SITE + arq, areaServed: NEGOCIO.areaServed, provider: NEGOCIO },
  PESSOA,
  { '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: 'Início', item: SITE }, { '@type': 'ListItem', position: 2, name: nome, item: SITE + arq }] }];

// ---------- moldura ----------
const MENU = [['/voz.html', 'Voz'], ['/disfagia.html', 'Engolir'], ['/fala.html', 'Fala'], ['/#sobre', 'Sobre'], ['/blog/', 'Blog']];
const topoComFoto = (h, msg) => `<section class="hero escuro" id="hero">
  <div class="foto"><img src="/${h.foto}" alt="Filipe Silvestre, fonoaudiólogo em Anápolis, de jaleco branco e braços cruzados" width="1000" height="1055" fetchpriority="high"></div>
  <div class="caixa">
    ${linhaVoz}
    <h1>${h.h1}</h1>
    <p class="quem">${h.quem}</p>
    ${zap(msg)}
    ${h.portas ? `<ul class="portas">${h.portas.map(([h, t]) => `<li><a href="${h}">${t}</a></li>`).join('')}</ul>` : ''}
  </div>
</section>`;

/** p: arquivo, titulo, descricao, msg (WhatsApp), convite, schema, corpo · hero (h1, quem, foto, portas) nas páginas de serviço
    imagem, tipo, extra (cabeça), corpoAtributos: só o blog usa */
export function pagina(p) {
  const url = SITE + (p.arquivo === 'index.html' ? '' : p.arquivo);
  const aqui = h => (h === '/' + p.arquivo || (h === '/blog/' && p.arquivo.startsWith('blog/')) ? ' aria-current="page"' : '');
  return `<!DOCTYPE html>
<html lang="pt-BR">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<!-- Página gerada (_paginas/ ou _blog-fonte/): não editar aqui -->
<title>${p.titulo}</title>
<meta name="description" content="${p.descricao}">
<meta name="robots" content="index, follow, max-image-preview:large">
<meta name="author" content="Filipe Silvestre">
<meta name="theme-color" content="#080605">
<link rel="canonical" href="${url}">
<link rel="icon" type="image/png" href="/favicon.png">
<meta property="og:title" content="${p.titulo}">
<meta property="og:description" content="${p.descricao}">
<meta property="og:type" content="${p.tipo || 'website'}">
<meta property="og:locale" content="pt_BR">
<meta property="og:url" content="${url}">
<meta property="og:image" content="${p.imagem || SITE + 'capa-site.jpg'}">
<meta property="og:site_name" content="Filipe Silvestre Fonoaudiólogo">
<meta name="twitter:card" content="summary_large_image">
<script type="application/ld+json">${JSON.stringify({ '@context': 'https://schema.org', '@graph': p.schema }).replace(/</g, '\\u003c')}</script>
${medicao}
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
${p.hero ? `<link rel="preload" as="image" href="/${p.hero.foto}" fetchpriority="high">` : ''}${p.extra || ''}
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Sora:wght@600;700&family=Inter:wght@400;500;600&display=swap" media="print" onload="this.media='all'">
<noscript><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Sora:wght@600;700&family=Inter:wght@400;500;600&display=swap"></noscript>
<link rel="stylesheet" href="${carimbo('site.css')}">
</head>
<body${p.hero ? ' class="hero-na-tela"' : ''}${p.corpoAtributos || ''}>
<header class="topo escuro">
  <nav aria-label="Principal">
    <a class="marca" href="/" aria-label="Filipe Silvestre, fonoaudiólogo: página inicial"><img src="/logo-rodape.png" alt="Filipe Silvestre Fonoaudiólogo" width="404" height="300"></a>
    <div class="menu">${MENU.map(([h, t]) => `<a href="${h}"${aqui(h)}>${t}</a>`).join('')}<a class="zap" href="${zapUrl(p.msg)}">WhatsApp</a></div>
    <button class="abre-menu" type="button" aria-label="Menu" aria-expanded="false" aria-controls="gaveta"><i></i><i></i></button>
  </nav>
  <div class="gaveta" id="gaveta">${MENU.map(([h, t]) => `<a href="${h}"${aqui(h)}>${t}</a>`).join('')}</div>
</header>
<main>
${p.hero ? topoComFoto(p.hero, p.msg) : ''}
${p.corpo}
</main>
<footer class="fecho escuro" id="contato">
  <div class="caixa">
    <div class="duas">
      <div>
        <h2>${p.convite}</h2>
        ${zap(p.msg)}
      </div>
      <dl>
        <div><dt>Telefone</dt><dd><a href="tel:+5562998814511">(62) 99881-4511</a></dd></div>
        <div><dt>Horário</dt><dd>Segunda a sexta, das 8h às 18h</dd></div>
        <div><dt>Onde</dt><dd>Anápolis/GO: na sua casa ou no consultório, com hora marcada. Voz também online, para todo o Brasil.</dd></div>
        <div><dt>Instagram</dt><dd><a href="${INSTA}" target="_blank" rel="noopener">@filipesilvestrefono</a></dd></div>
      </dl>
    </div>
    <div class="rodape">
      <img src="/logo-rodape.png" alt="" width="404" height="300" loading="lazy">
      <p>Vozes que ressoam.</p>
      <ul>
        <li><a href="/">Início</a></li><li><a href="/voz.html">Voz</a></li><li><a href="/disfagia.html">Disfagia</a></li><li><a href="/fala.html">Fala</a></li><li><a href="/voz-online.html">Voz online</a></li><li><a href="/blog/">Blog</a></li>
        <li><a href="${MAPS}" target="_blank" rel="noopener">Avaliações no Google</a></li><li><a href="${DOCTORALIA}" target="_blank" rel="noopener">Doctoralia</a></li>
        <li><a href="/privacidade.html">Privacidade</a></li><li><a href="/cookies.html">Cookies</a></li>
        <li><a href="https://balbuu.com.br/?utm_source=filipesilvestrefono&amp;utm_medium=rodape" target="_blank" rel="noopener">Criador do Balbuu</a></li>
      </ul>
      <p>© 2026 Filipe Silvestre Fonoaudiologia · CNPJ 60.994.445/0001-66 · CRFa 5-13357</p>
    </div>
  </div>
</footer>
<a class="zap whats-fab" href="${zapUrl(p.msg)}">${icoZap}Falar no WhatsApp</a>
<div id="cookie-banner" role="dialog" aria-label="Aviso de cookies">
  <p>Cookies para medir anúncios e visitas. <a href="/cookies.html">Saiba mais</a></p>
  <div class="ck-botoes"><button type="button" onclick="cookieConsent(false)">Rejeitar</button><button type="button" onclick="cookieConsent(true)">Aceitar</button></div>
</div>
<script src="${carimbo('site.js')}"></script>
</body>
</html>
`;
}

