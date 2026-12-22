// =====================================================================================
//  O QUE É DESTE SITE no blog (clínica · filipesilvestrefono.com).
//  O motor é o `montar.mjs`; aqui moram as chamadas e as páginas. Menu, rodapé, medição e cookies
//  vêm de `_paginas/moldura.mjs`, os mesmos das páginas principais (22/12/2026: antes eram cópia e divergiam).
//
//  ⛔ Cor só as do DESIGN.md. Sem pílula, sem sombra, sem faixa em degradê. Estilo de base: site.css.
// =====================================================================================

import fs from 'node:fs';
import { pagina, zap, linhaVoz } from '../_paginas/moldura.mjs';

const CSS = `/* blog.css — GERADO pelo _blog-fonte/site.mjs (não editar aqui). Cores e botões vêm do site.css. */
.artigo{max-width:720px;margin:0 auto;padding:20px 0 var(--secao)}
.migalhas{font-size:1rem}
.migalhas a{display:inline-block;padding:10px 0;color:var(--azul);text-underline-offset:4px}
.artigo h1,.blog-topo h1{font-size:clamp(1.875rem,5.4vw,2.875rem);font-weight:700;line-height:1.12;letter-spacing:-.03em;margin:12px 0 16px}
.art-meta{font-size:1rem;line-height:1.5;padding-bottom:24px;border-bottom:1px solid var(--linha)}
.art-meta strong{color:var(--grafite);font-weight:600}
.art-corpo{margin-top:28px;font-size:1.0625rem;line-height:1.7}
.art-corpo p,.art-corpo ul,.art-corpo ol{margin:0 0 18px}
.art-corpo h2,.art-fontes h2{font-size:clamp(1.5rem,3.4vw,1.875rem);margin:44px 0 14px}
.art-corpo h3{margin:28px 0 8px}
.art-corpo strong{color:var(--grafite);font-weight:600}
.art-corpo a:not(.zap),.art-autor a,.art-fontes a{color:var(--azul);font-weight:500;text-underline-offset:4px;overflow-wrap:anywhere}
.art-corpo ul{list-style:disc;padding-left:22px}
.art-corpo ol{list-style:decimal;padding-left:24px}
.art-corpo li{margin:0 0 8px;padding-left:4px}
.art-corpo li::marker{color:var(--azul)}
.destaque{background:var(--bg);border-radius:8px;padding:20px;margin:28px 0}
.destaque p{margin:0;color:var(--grafite)}
.sumario{margin:28px 0;padding:18px 0;border-block:1px solid var(--linha)}
.sumario-tit{font:600 1rem Sora,sans-serif;color:var(--grafite);margin:0 0 6px!important}
.sumario ol{list-style:none;margin:0;padding:0}
.sumario li{margin:0;padding:0}
.sumario a{display:flex;align-items:center;min-height:44px;line-height:1.35;text-decoration:none}
.sumario a:hover{text-decoration:underline}
.cta-meio{background:var(--bg);border-radius:8px;padding:24px 20px;margin:36px 0}
.cta-meio .cta-meio-tit{font:700 1.25rem/1.3 Sora,sans-serif;color:var(--grafite);margin-bottom:8px}
.faq{margin-top:44px}
.faq-item{border-top:1px solid var(--linha);padding:4px 0}
.faq-item h3{margin:18px 0 8px}
.art-fontes{margin-top:44px;font-size:1rem}
.art-fontes ul{list-style:none;padding:0}
.art-fontes li{padding:12px 0;border-top:1px solid var(--linha)}
.art-autor{display:flex;gap:18px;align-items:flex-start;margin-top:44px;padding-top:28px;border-top:1px solid var(--linha);font-size:1rem;line-height:1.55}
.art-autor img{width:76px;height:76px;border-radius:50%;object-fit:cover;object-position:50% 12%;flex:none}
.art-autor-nome{font:700 1.125rem Sora,sans-serif;color:var(--grafite)}
.art-autor p + p{margin-top:6px}
.art-aviso{font-size:1rem;margin-top:24px}
.caixa.blog-topo{padding-top:44px;padding-bottom:var(--secao)}
.blog-topo .linha-voz{max-width:360px;margin-bottom:24px}
.blog-topo .apoio{margin-top:0}
.blog-atalhos{display:flex;flex-wrap:wrap;gap:0 28px;margin-top:14px}
.lista-textos{margin-top:20px;border-top:1px solid var(--linha)}
.lista-textos a{display:block;height:100%;padding:18px 0;text-decoration:none;border-bottom:1px solid var(--linha)}
.lista-textos strong{display:block;font:600 1.125rem/1.35 Sora,sans-serif;color:var(--grafite);letter-spacing:-.01em}
.lista-textos a:hover strong{color:var(--azul)}
.lista-textos span{display:block;margin-top:6px;font-size:1rem;line-height:1.5}
@media (min-width:900px){
  .artigo{padding-top:36px}
  .cta-meio{padding:32px}
  .destaque{padding:24px 28px}
  .lista-textos{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));column-gap:56px}
  .lista-textos.tres{grid-template-columns:repeat(3,minmax(0,1fr));column-gap:40px}
}
`;

const DOMINIO = 'https://filipesilvestrefono.com';
const CFFA = 'https://fonoaudiologia.org.br/especialista/filipe-silva-silvestre-de-paiva/';

// mensagem do WhatsApp: a palavra "voz" ou "engolir" é o que o listener usa pra contar o lead por serviço
const msgDe = (art) => (!art
  ? 'Olá Filipe! Vim pelo blog e quero agendar uma avaliação.'
  : `Olá Filipe! Li no blog o texto "${art.titulo}" e quero conversar sobre ${{ Disfagia: 'a dificuldade para engolir', Fala: 'a fala depois do AVC' }[art.categoria] || 'a minha voz'}.`);

const CATEGORIAS = [
  {
    id: 'Voz',
    ancora: 'voz',
    titulo: 'Voz',
    sub: 'Rouquidão, pigarro, voz cansada e os cuidados de quem vive da voz: na sala de aula, no púlpito, no palco e no atendimento.',
    pagina: { href: '/voz.html', txt: 'Como é a avaliação de voz' },
    ordem: ['rouquidao-que-nao-passa', 'nodulo-nas-cordas-vocais', 'polipo-nas-cordas-vocais', 'voz-de-professor',
      'voz-de-pastor-e-pregador', 'voz-cansada-depois-de-cantar', 'voz-cansada-de-quem-fala-o-dia-todo', 'refluxo-e-rouquidao',
      'voz-do-idoso', 'rouquidao-depois-da-intubacao', 'pigarro-na-garganta', 'perda-de-voz-repentina', 'aquecimento-vocal', 'gengibre-mel-e-a-voz'],
  },
  {
    id: 'Disfagia',
    ancora: 'engolir',
    titulo: 'Engolir com segurança',
    sub: 'Engasgos, tosse ao comer, remédio que não desce e o cuidado em casa, seja qual for a causa.',
    pagina: { href: '/disfagia.html', txt: 'Como é a avaliação para engolir' },
    ordem: ['engasgo-no-idoso', 'pneumonia-aspirativa', 'dificuldade-para-engolir-depois-do-avc', 'parkinson-demencia-e-engolir',
      'dificuldade-de-engolir-comprimido', 'fonoaudiologo-em-casa-anapolis'],
  },
  {
    id: 'Fala',
    ancora: 'fala',
    titulo: 'Fala depois do AVC',
    sub: 'Quando a palavra não sai ou a fala enrola: como entender, conversar e ajudar em casa.',
    pagina: { href: '/fala.html', txt: 'Como é o atendimento de fala' },
    ordem: ["fala-enrolada-depois-do-avc", "como-conversar-com-quem-tem-afasia"],
  },
];
// o que muda na página conforme o assunto do texto
const POR_AREA = {
  Voz: { servico: 'voz', quem: 'fonoaudiólogo especialista em Voz', convite: 'Me conta como está a sua voz.',
    cta: ['Quer que eu escute a sua voz de perto?', 'Atendo online, por videochamada, de qualquer cidade do Brasil. Em Anápolis, também vou até a sua casa. A conversa começa pelo WhatsApp.'] },
  Disfagia: { servico: 'disfagia', quem: 'fonoaudiólogo pós-graduado em Disfagia', convite: 'Me conta como estão as refeições.',
    cta: ['Quer que eu veja como está a hora de comer aí na sua casa?', 'Atendo em casa, em Anápolis: observo a refeição na rotina real e oriento quem cuida.'] },
  Fala: { servico: 'comunicacao', quem: 'fonoaudiólogo de adultos e idosos', convite: 'Me conta como está a fala.',
    cta: ['Quer ajuda para voltar a conversar em casa?', 'Atendo em casa, em Anápolis, com a família junto: avalio a fala e mostro como treinar no dia a dia.'] },
};
const caixaAutor = () => `<aside class="art-autor" aria-label="Quem escreveu">
  <img src="/foto-hero-rosto.jpg" alt="Filipe Silvestre, fonoaudiólogo" width="76" height="76" loading="lazy">
  <div>
    <p class="art-autor-nome">Filipe Silvestre</p>
    <p>Fonoaudiólogo especialista em Voz (título CFFa nº 11109/26), pós-graduado em Disfagia. CRFa 5-13357.</p>
    <p>Atendo adultos e idosos em Anápolis/GO e online. São mais de 3.000 atendimentos realizados. <a href="${CFFA}" target="_blank" rel="noopener">Conferir o título no Conselho</a></p>
  </div>
</aside>`;

const lista = (artigos, esc, classe = '') => `<ul class="lista-textos${classe}">${artigos.map((a) => `<li><a href="/blog/${a.slug}/"><strong>${esc(a.titulo)}</strong><span>${esc(a.resumo)}</span></a></li>`).join('')}</ul>`;
const cabecaBlog = (MARCA) => `${MARCA}
<link rel="alternate" type="application/rss+xml" title="Blog do Filipe Silvestre" href="${DOMINIO}/blog/feed.xml">
<style>${CSS.replace(/\/\*.*?\*\/\n?/g, '')}</style>`;

export default {
  dominio: DOMINIO,
  nomeBlog: 'Blog do Filipe Silvestre · Voz e deglutição',
  descricaoBlog: 'Textos sobre rouquidão, cuidados com a voz e dificuldade para engolir, escritos pelo fonoaudiólogo Filipe Silvestre, especialista em Voz, em Anápolis/GO.',
  dataPadrao: '2026-10-08',
  capaPadrao: `${DOMINIO}/capa-site.jpg`,
  categorias: CATEGORIAS,

  // ⛔ compliance do Conselho (CLAUDE.md do site). Erro = a montagem para.
  proibidas: [
    { re: /\bcur(a|ar|ou|ado|ada|ados|adas|ável)\b/i, porque: 'promessa de cura (CFFa)' },
    { re: /garantid|garantia/i, porque: 'promessa (CFFa)' },
    { re: /100\s?%/, porque: 'promessa (CFFa)' },
    { re: /milagr/i, porque: 'promessa (CFFa)' },
    { re: /avalia[çc][ãa]o gratuita/i, porque: 'CFFa' },
    { re: /antes e depois/i, porque: 'DESIGN.md: nada de antes/depois' },
    { re: /especialista em (disfagia|degluti|linguagem|motricidade)/i, porque: 'ele é especialista SÓ em Voz' },
    { re: /\b(o|a) melhor (fono|profissional|tratamento|clínica)/i, porque: 'superlativo (CFFa)' },
    { re: /\b(o|a) únic[oa] (fono|especialista|profissional)/i, porque: '"único" (CFFa)' },
    { re: /vozes que ressoam/i, porque: 'tagline não vai no texto' },
    { re: /\bcrian[çc]a/i, porque: 'o site é só de adultos e idosos' },
  ],
  suspeitas: [
    { re: /\bmelhor\b/i, porque: '"melhor" está na lista do CLAUDE.md — conferir se não é superlativo' },
    { re: /\bresolv(e|er|ido)\b/i, porque: 'parece promessa' },
    { re: /\bresultado/i, porque: 'parece promessa' },
    { re: /\búnic[oa]\b/i, porque: '"único" — conferir o sentido' },
    { re: /\b\d{2,}\s?%/, porque: 'número/estatística — conferir a fonte' },
    { re: /neste (artigo|texto)|vamos explorar|em resumo|é importante ressaltar|vale ressaltar|jornada/i, porque: 'cara de texto de IA' },
  ],

  autorSchema: {
    '@type': 'Person', '@id': DOMINIO + '/#filipe',
    name: 'Filipe Silvestre',
    jobTitle: 'Fonoaudiólogo especialista em Voz',
    url: DOMINIO + '/',
    sameAs: [CFFA, 'https://instagram.com/filipesilvestrefono'],
    hasCredential: [{ '@type': 'EducationalOccupationalCredential', credentialCategory: 'Título de Especialista em Voz', identifier: '11109/26', recognizedBy: { '@type': 'Organization', name: 'Conselho Federal de Fonoaudiologia' } }],
  },
  publisherSchema: {
    '@type': 'Organization',
    name: 'Filipe Silvestre Fonoaudiologia',
    url: DOMINIO + '/',
    logo: { '@type': 'ImageObject', url: DOMINIO + '/logo.png' },
  },

  ctaMeio(art) {
    const [tit, txt] = POR_AREA[art.categoria].cta;
    return `<aside class="cta-meio">
  <p class="cta-meio-tit">${tit}</p>
  <p>${txt}</p>
  ${zap(msgDe(art))}
</aside>`;
  },

  paginaArtigo({ art, relacionados, schema, MARCA, esc }) {
    const cat = CATEGORIAS.find((c) => c.id === art.categoria);
    const area = POR_AREA[art.categoria];
    const comNome = `${art.titulo_seo} | Filipe Silvestre`;
    return pagina({
      arquivo: `blog/${art.slug}/`, titulo: esc(comNome.length <= 60 ? comNome : art.titulo_seo), descricao: esc(art.descricao),
      imagem: art.capa, tipo: 'article', schema: schema['@graph'], msg: msgDe(art), convite: area.convite,
      corpoAtributos: ` data-servico="${area.servico}"`,
      extra: `${cabecaBlog(MARCA)}\n<meta property="article:published_time" content="${art.data}">\n<meta property="article:modified_time" content="${art.atualizado}">`,
      corpo: `<div class="caixa">
  <article class="artigo">
    <p class="migalhas"><a href="/blog/">Blog</a> <span aria-hidden="true">›</span> <a href="/blog/#${cat.ancora}">${esc(cat.titulo)}</a></p>
    <h1>${esc(art.titulo)}</h1>
    <p class="art-meta">Por <strong>Filipe Silvestre</strong>, ${area.quem}. ${art.atualizado > art.data ? `Atualizado em <time datetime="${art.atualizado}">${art.atualizadoExtenso}</time>` : `<time datetime="${art.data}">${art.dataExtenso}</time>`}, ${art.minutos} min de leitura.</p>
    <div class="art-corpo">
${art.corpo.html}
    </div>
    ${art.corpo.fontes ? `<section class="art-fontes" id="fontes"><h2>Fontes</h2>${art.corpo.fontes}</section>` : ''}
    ${caixaAutor()}
    <p class="art-aviso">Este texto é informativo e não substitui uma avaliação individual. Em caso de engasgo com falta de ar, ligue para o SAMU, 192.</p>
    <a class="seta" href="${cat.pagina.href}">${esc(cat.pagina.txt)}</a>${art.categoria === 'Voz' ? ' &nbsp; <a class="seta" href="/voz-online.html">Como é o atendimento online</a>' : ''}
  </article>
</div>
<section class="secao clara" aria-labelledby="leia-tambem"><div class="caixa">
  <h2 id="leia-tambem">Leia também</h2>
  ${lista(relacionados, esc, ' tres')}
  <a class="seta" href="/blog/">Ver todos os textos</a>
</div></section>` });
  },

  paginaIndice({ artigos, schema, MARCA, esc }) {
    const usadas = CATEGORIAS.filter((c) => artigos.some((a) => a.categoria === c.id));
    return pagina({
      arquivo: 'blog/', titulo: 'Blog de voz, engasgo e fala | Filipe Silvestre',
      descricao: 'Rouquidão que não passa, voz cansada, pigarro, engasgo e dificuldade para engolir: textos claros do fonoaudiólogo Filipe Silvestre, especialista em Voz.',
      schema: [schema], msg: msgDe(null), convite: 'Prefere conversar direto?', extra: cabecaBlog(MARCA),
      corpo: `<div class="caixa blog-topo">
  ${linhaVoz}
  <h1>Voz, engasgo e fala, explicados sem complicação</h1>
  <p class="apoio">Escrevo aqui sobre o que mais me perguntam no atendimento, para você entender o que está sentindo e saber quando procurar ajuda.</p>
  <p class="blog-atalhos">${usadas.map((c) => `<a class="seta" href="#${c.ancora}">${esc(c.titulo)}</a>`).join('')}</p>
</div>
${usadas.map((c, i) => `<section class="secao${i % 2 ? '' : ' clara'}" id="${c.ancora}" aria-labelledby="t-${c.ancora}"><div class="caixa">
  <h2 id="t-${c.ancora}">${esc(c.titulo)}</h2>
  <p class="apoio">${esc(c.sub)}</p>
  ${lista(artigos.filter((a) => a.categoria === c.id), esc)}
  <a class="seta" href="${c.pagina.href}">${esc(c.pagina.txt)}</a>
</div></section>`).join('\n')}` });
  },

  // capa 1200×630 (WhatsApp, Google). Fotografada pelo capas.mjs. O que importa fica longe das bordas.
  capaHtml(art) {
    const foto = fs.readFileSync(new URL('../foto-hero-preta.jpg', import.meta.url)).toString('base64');
    return `<!DOCTYPE html><html><head><meta charset="utf-8">
<link href="https://fonts.googleapis.com/css2?family=Sora:wght@700&family=Inter:wght@500;600&display=swap" rel="stylesheet">
<style>
*{margin:0;padding:0;box-sizing:border-box}
body{width:1200px;height:630px;background:#080605;font-family:Inter,sans-serif;color:#fff;position:relative;overflow:hidden}
.foto{position:absolute;right:-70px;top:0;height:630px;-webkit-mask-image:linear-gradient(90deg,transparent 4%,#000 42%)}
.caixa{position:absolute;left:64px;width:700px;top:60px;bottom:56px;display:flex;flex-direction:column;justify-content:space-between}
.linha-voz{width:420px;height:auto;flex:none}
h1{font:700 62px/1.1 Sora,sans-serif;letter-spacing:-.03em;text-wrap:balance}
.pe{font:600 26px/1.35 Inter,sans-serif}
.pe small{display:block;font-weight:500;font-size:22px;color:#cfd5d8}
</style></head><body><img class="foto" src="data:image/jpeg;base64,${foto}" alt=""><div class="caixa">
${linhaVoz}
<h1>${art.titulo}</h1>
<p class="pe">Filipe Silvestre, fonoaudiólogo<small>Especialista em Voz. Anápolis/GO e online</small></p>
</div></body></html>`;
  },

};

