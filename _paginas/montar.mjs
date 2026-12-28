// Monta index.html, voz.html, disfagia.html e fala.html — node _paginas/montar.mjs
// ⛔ Não editar os .html na mão: eles são gerados daqui. Estilo: site.css · comportamento: site.js
import fs from 'node:fs';
import { RAIZ, SITE, CONSELHO, MAPS, NEGOCIO, PESSOA, servico, pagina } from './moldura.mjs';

const sintomas = itens => `<ul class="sintomas">${itens.map(([s, t]) => `<li><a href="/blog/${s}/">${t}</a></li>`).join('')}</ul>`;
const video = (id, legenda) => `<figure><div class="caso-video-wrap"><button class="caso-facade" type="button" data-id="${id}" aria-label="Assistir: ${legenda}"><img src="https://i.ytimg.com/vi/${id}/maxresdefault.jpg" alt="" width="405" height="720" loading="lazy"><span class="caso-play"></span></button></div><figcaption>${legenda}</figcaption></figure>`;
const perguntas = itens => `<div class="perguntas">${itens.map(([p, r]) => `<details><summary>${p}</summary><div>${r}</div></details>`).join('')}</div>`;
const passos = itens => `<ol class="passos">${itens.map(([t, x]) => `<li><div><h3>${t}</h3><p>${x}</p></div></li>`).join('')}</ol>`;

const VIDEOS = {
  muda: video('KZ7eVkGxGrg', 'Muda vocal: a voz respondendo dentro de uma sessão'),
  resp: video('XpACJmcLa8E', 'Exercício de respiração para a voz'),
  longo: video('BBi3X4pvkqQ', 'Muda vocal: acompanhamento ao longo dos atendimentos'),
  acust: video('MNyc9bjgXQs', 'Análise acústica da voz em um caso de disfonia'),
  canto: video('0oX-SYRfUKA', 'Cantando com a paciente no intervalo do atendimento de disfagia'),
};

// ---------- blocos que se repetem ----------
const prova = `<section class="secao prova"><div class="caixa">
  <p><b>Especialista em Voz</b> pelo Conselho Federal de Fonoaudiologia. Nota <b class="nota">5,0</b> em <b><span class="total">25</span> avaliações</b> no Google. Mais de <b>3.000 atendimentos</b> realizados.</p>
  <div><a class="seta" href="${CONSELHO}" target="_blank" rel="noopener">Conferir o título nº 11109/26 no Conselho</a><a class="seta" href="${MAPS}" target="_blank" rel="noopener">Ler as avaliações</a></div>
</div></section>`;
const depoimentos = (a, b) => `<section class="secao" id="avaliacoes"><div class="caixa">
  <h2>Quem já foi atendido</h2>
  <div class="avaliacoes-grid par">${[a, b].map(([n, t]) => `<article class="avaliacao-card"><blockquote class="avaliacao-texto">${t}</blockquote><p class="avaliacao-nome">${n}, no Google</p></article>`).join('')}</div>
  <a class="seta" href="${MAPS}" target="_blank" rel="noopener">Ver todas as avaliações no Google</a>
</div></section>`;

// ================= HOME =================
const home = pagina({
  arquivo: 'index.html',
  titulo: 'Fonoaudiólogo em Anápolis: voz, engasgo e fala em adultos',
  descricao: 'Fonoaudiólogo em Anápolis/GO, especialista em Voz (CFFa). Rouquidão, engasgo e fala depois do AVC, em adultos e idosos. Em casa, no consultório ou online.',
  hero: { foto: 'foto-hero-preta.jpg',
    h1: 'Sua voz está rouca ou alguém está engasgando?',
    quem: '<strong>Filipe Silvestre, fonoaudiólogo em Anápolis/GO.</strong> Atendo adultos e idosos em casa, no consultório ou online.',
    portas: [['/voz.html', 'Minha voz está rouca ou falhando'], ['/disfagia.html', 'Alguém engasga para comer']], },
  msg: 'Olá Filipe, quero agendar pelo site',
  convite: 'Me conta o que está acontecendo.',
  schema: [NEGOCIO, PESSOA],
  corpo: `${prova}
<section class="secao clara" id="servicos"><div class="caixa">
  <h2>O que você está percebendo?</h2>
  <p class="apoio">Toque no sinal que você reconhece para entender o que pode ser e quando procurar ajuda.</p>
  <article class="area">
    <img style="--foco:30%" src="/foto-formacao.jpg" alt="Filipe Silvestre lendo um livro sobre voz" width="1192" height="1400" loading="lazy">
    <div><h3>Na voz</h3>
    ${sintomas([['rouquidao-que-nao-passa', 'Rouquidão que não passa'], ['voz-rouca-e-falhando', 'Voz rouca e falhando'], ['voz-cansada-de-quem-fala-o-dia-todo', 'Voz cansada no fim do dia'], ['pigarro-na-garganta', 'Pigarro que não para'], ['voz-do-idoso', 'Voz fraca ou trêmula com a idade'], ['voz-baixa-no-parkinson', 'Voz baixa no Parkinson']])}
    <a class="seta" href="/voz.html">Como é o atendimento de voz</a></div>
  </article>
  <article class="area">
    <img style="--foco:68%" src="/foto-agendar.jpg" alt="Filipe mostra no tablet, para um paciente, como funciona a garganta" width="1050" height="1400" loading="lazy">
    <div><h3>Na hora de comer</h3>
    ${sintomas([['tosse-ao-beber-agua', 'Tosse ao beber água'], ['engasgo-no-idoso', 'Idoso que engasga nas refeições'], ['dificuldade-de-engolir-comprimido', 'Comprimido que trava na garganta'], ['dificuldade-para-engolir-depois-do-avc', 'Difícil engolir depois do AVC'], ['engasgo-idoso-acamado', 'Engasgo de quem está acamado'], ['pneumonia-aspirativa', 'Pneumonia que volta']])}
    <a class="seta" href="/disfagia.html">Como é o atendimento de disfagia</a></div>
  </article>
  <article class="area">
    <h3>Na fala</h3>
    <div><p>A palavra não sai, a frase vem trocada ou a fala ficou enrolada depois de um AVC ou de outra doença neurológica.</p>
    <a class="seta" href="/fala.html">Como é o atendimento de fala</a></div>
  </article>
</div></section>

<section class="secao" id="casos-reais">
  <div class="caixa"><h2>Veja um atendimento</h2><p class="apoio">Trechos gravados nas sessões.</p></div>
  <div class="fita" tabindex="0" role="group" aria-label="Vídeos de atendimentos">${VIDEOS.muda}${VIDEOS.canto}${VIDEOS.resp}${VIDEOS.acust}${VIDEOS.longo}</div>
</section>

<section class="secao" id="sobre"><div class="caixa duas">
  <img class="retrato" src="/foto-sobre.jpg" alt="Filipe Silvestre sentado em uma poltrona" width="933" height="1400" loading="lazy">
  <div>
    <h2>Quem vai te atender</h2>
    <div class="texto apoio">
      <p>Sou Filipe Silvestre, fonoaudiólogo especialista em Voz. O título é do Conselho Federal de Fonoaudiologia, e qualquer pessoa pode <a href="${CONSELHO}" target="_blank" rel="noopener">conferir no cadastro oficial</a>.</p>
      <p>Meu trabalho é com adultos e idosos: a voz que falha, o engasgo na refeição, a fala que mudou depois de uma doença. Quem atende é sempre eu, do primeiro contato ao retorno.</p>
    </div>
    <ul class="formacao apoio">
      <li><strong>Graduação em Fonoaudiologia</strong>, Universidade de Brasília (UnB)</li>
      <li><strong>Pós-graduação</strong> em Voz e Disfagia</li>
      <li><strong>Formação Integrada em Voz</strong> e Coach Vocal, CEV</li>
      <li><strong>Vivência em UTI</strong>, Hospital Regional da Asa Norte (Brasília)</li>
      <li><strong>Reabilitação neurológica</strong>, CER III Vila São José Bento Cottolengo</li>
    </ul>
  </div>
</div></section>

<section class="secao" id="como-funciona"><div class="caixa duas">
  <h2>Como funciona</h2>
  ${passos([
    ['Você me chama no WhatsApp', 'Conta o que está sentindo, ou o que acontece com seu familiar. A gente combina o dia e o lugar: sua casa, o consultório ou uma chamada de vídeo.'],
    ['Eu avalio', 'Ouço sua história e faço os testes. Na voz, gravo com microfone profissional e analiso no computador, com o programa Voxmetria. Na deglutição, observo como a pessoa come e bebe.'],
    ['Você recebe um caminho', 'Explico o que encontrei em palavras simples, entrego o relatório e combinamos os próximos passos.']])}
</div></section>

<section class="secao clara" id="triagem"><div class="caixa duas">
  <div>
    <h2>Vale procurar um fono?</h2>
    <p class="apoio">Quatro perguntas, meio minuto. A resposta aparece na hora e ajuda a decidir.</p>
    <p class="aviso">A triagem é educativa: não faz diagnóstico nem substitui a avaliação.</p>
  </div>
  <div>
    <div class="triagem-abas" role="group" aria-label="Escolha a triagem"><button type="button" class="triagem-aba ativa" data-aba="voz" aria-pressed="true">Minha voz</button><button type="button" class="triagem-aba" data-aba="disfagia" aria-pressed="false">Engolir</button></div>
    <div class="triadores" data-aba="voz">${['voz', 'disfagia'].map(t => `<div class="triador" data-tipo="${t}"><div class="triador-progresso"><i></i><i></i><i></i><i></i></div><div class="triador-corpo" aria-live="polite"></div></div>`).join('')}</div>
  </div>
</div></section>

<section class="secao" id="avaliacoes"><div class="caixa">
  <h2>Quem já foi atendido</h2>
  <div class="avaliacoes-grid" id="avaliacoes-grid"></div>
  <a class="seta" href="${MAPS}" target="_blank" rel="noopener"><span>Ver as <span class="total">25</span> avaliações no Google</span></a>
</div></section>

<section class="secao" id="anapolis"><div class="caixa duas">
  <div>
    <h2>Fonoaudiólogo em Anápolis, para adultos e idosos</h2>
    <p class="apoio">Muita gente acha que fono é só para criança. Voz rouca, engasgo e fala difícil em adulto também têm avaliação e acompanhamento. <a href="/blog/o-que-o-fonoaudiologo-avalia-no-adulto/">Veja o que o fono avalia no adulto</a>.</p>
    <p class="bairros">Vou até você em todos os bairros: Jundiaí, Centro, Anápolis City, Jardim das Américas, Cidade Universitária, Parque Brasília e condomínios.</p>
    <a class="seta" href="/blog/fonoaudiologo-em-casa-anapolis/">Como é o atendimento em casa</a>
  </div>
  ${perguntas([
    ['O atendimento é em casa ou no consultório?', 'Você escolhe. Vou até a sua casa em qualquer bairro de Anápolis, atendo no consultório com hora marcada, ou fazemos por chamada de vídeo.'],
    ['Quando devo procurar um fono por causa da voz?', 'Quando a rouquidão passa de duas semanas, a voz falha ou cansa no fim do dia, ou falar dá esforço. Quem usa a voz para trabalhar pode vir antes disso. <a href="/blog/rouquidao-que-nao-passa/">Veja quando a rouquidão pede ajuda</a>.'],
    ['Tosse e engasgo ao comer são normais na idade?', 'Engasgar de vez em quando acontece com todo mundo. Quando é frequente, ou vem com tosse nas refeições e perda de peso, precisa de avaliação. <a href="/blog/engasgo-no-idoso/">Veja os sinais de alerta</a>.'],
    ['Você atende pelo plano de saúde?', 'O atendimento é particular, com nota fiscal. Se o seu contrato tiver reembolso para fonoaudiologia, você pode pedir ao plano a devolução de parte do valor. <a href="/blog/fonoaudiologo-pelo-plano-de-saude-reembolso/">Veja como pedir</a>.'],
    ['Você atende criança?', 'Não. Meu trabalho é com adultos e idosos.'],
    ['Você atende quem mora fora de Anápolis?', 'Sim, para voz, por chamada de vídeo, de qualquer cidade do Brasil. <a href="/voz-online.html">Veja como funciona</a>.']])}
</div></section>

<section class="secao"><div class="caixa balbuu">
  <img src="/balbuu.webp" alt="Balbuu, mascote do aplicativo" width="340" height="337" loading="lazy">
  <p>Também criei o Balbuu, aplicativo brasileiro de sons da fala para crianças praticarem em casa com a família. <a href="https://balbuu.com.br/?utm_source=filipesilvestrefono&amp;utm_medium=parcerias" target="_blank" rel="noopener">Conhecer o Balbuu</a></p>
</div></section>`,
});

// ================= VOZ =================
const voz = pagina({
  arquivo: 'voz.html',
  titulo: 'Fonoaudiólogo especialista em Voz em Anápolis/GO',
  descricao: 'Voz rouca, falhando ou cansada? Fonoaudiólogo especialista em Voz (CFFa) em Anápolis/GO. Análise acústica da voz, em casa, no consultório ou online.',
  hero: { foto: 'foto-hero-preta.jpg',
    h1: 'Rouquidão, pigarro ou voz falhando?',
    quem: '<strong>Filipe Silvestre, fonoaudiólogo especialista em Voz.</strong> Em Anápolis, na sua casa ou no consultório. Online para todo o Brasil.', },
  msg: 'Olá Filipe! Vim pela página de Voz e quero agendar uma avaliação vocal.',
  convite: 'Me conta como está a sua voz.',
  schema: servico('Avaliação e reabilitação da voz', 'Avaliação e reabilitação da voz em Anápolis/GO e online, com análise acústica (Voxmetria).', 'voz.html'),
  corpo: `${prova}
<section class="secao clara" id="servicos"><div class="caixa">
  <h2>O que está acontecendo com a sua voz?</h2>
  <p class="apoio">Toque no que parece com o seu caso.</p>
  <article class="area"><h3>Rouca ou falhando</h3><div>${sintomas([['rouquidao-que-nao-passa', 'Rouquidão que não passa'], ['rouquidao-em-anapolis', 'Rouquidão em Anápolis: por onde começar'], ['voz-rouca-e-falhando', 'Voz rouca e falhando'], ['perda-de-voz-repentina', 'A voz sumiu de repente'], ['perda-parcial-da-voz', 'Voz fraca, com ar ou sem força'], ['pigarro-na-garganta', 'Pigarro que não para'], ['refluxo-e-rouquidao', 'Rouca pela manhã: refluxo?'], ['nodulo-nas-cordas-vocais', 'Nódulo (calo) nas cordas vocais'], ['polipo-nas-cordas-vocais', 'Pólipo nas cordas vocais']])}</div></article>
  <article class="area"><h3>De quem vive da voz</h3><div>${sintomas([['voz-cansada-de-quem-fala-o-dia-todo', 'Quem fala o dia todo no trabalho'], ['voz-de-professor', 'Professores'], ['voz-de-pastor-e-pregador', 'Pastores e pregadores'], ['voz-cansada-depois-de-cantar', 'Quem canta'], ['aquecimento-vocal', 'Aquecimento vocal'], ['como-melhorar-a-diccao', 'Dicção: falar mais claro']])}</div></article>
  <article class="area"><h3>Faz mal para a voz?</h3><div>${sintomas([['ar-condicionado-faz-mal-para-a-voz', 'Ar-condicionado'], ['agua-gelada-faz-mal-para-a-voz', 'Água gelada e sorvete'], ['pastilha-para-garganta-e-a-voz', 'Pastilha para garganta'], ['cigarro-e-bebida-fazem-mal-para-a-voz', 'Cigarro e bebida alcoólica'], ['tempo-seco-em-anapolis-e-a-voz', 'Tempo seco em Anápolis'], ['gengibre-mel-e-a-voz', 'Gengibre e mel']])}</div></article>
  <article class="area"><h3>Que não combina com você</h3><div>${sintomas([['voz-fina-em-homem-adulto', 'Voz fina em homem adulto'], ['voz-mais-grossa', 'Deixar a voz mais grossa'], ['voz-anasalada', 'Voz anasalada']])}</div></article>
  <article class="area"><h3>Depois de uma doença, cirurgia ou com a idade</h3><div>${sintomas([['voz-do-idoso', 'Voz fraca ou trêmula do idoso'], ['voz-baixa-no-parkinson', 'Voz baixa no Parkinson'], ['voz-tremula', 'Voz trêmula'], ['voz-depois-da-cirurgia-de-tireoide', 'Depois da cirurgia de tireoide'], ['rouquidao-depois-da-intubacao', 'Depois da UTI e da intubação']])}</div></article>
</div></section>

<section class="secao" id="como-funciona"><div class="caixa duas">
  <div><h2>A avaliação da voz</h2><p class="apoio">É uma avaliação só, em duas partes. Você paga uma vez.</p><img class="foto-lado" style="--foco:30%" src="/foto-formacao.jpg" alt="Filipe Silvestre lendo um livro sobre voz" width="1192" height="1400" loading="lazy"></div>
  ${passos([
    ['Primeira parte: sua história', 'Quando começou, como você usa a voz no dia, o que já tentou, exames que já fez.'],
    ['Primeira parte: escuta e gravação', 'Escuto a sua voz em várias tarefas e gravo com microfone profissional. O programa Voxmetria mede o que o ouvido sozinho não mede. <a href="/blog/avaliacao-acustica-da-voz/">O que é a avaliação acústica</a>.'],
    ['Segunda parte: explicação e relatório', 'Em outro dia, mostro o que apareceu, entrego o relatório completo e combinamos o plano para o seu caso.']])}
</div></section>

<section class="secao" id="casos-reais">
  <div class="caixa"><h2>Veja um atendimento</h2><p class="apoio">Trechos gravados nas sessões.</p></div>
  <div class="fita" tabindex="0" role="group" aria-label="Vídeos de atendimentos de voz">${VIDEOS.muda}${VIDEOS.resp}${VIDEOS.acust}${VIDEOS.longo}</div>
</section>
${depoimentos(['Neide L.', 'Minha experiência foi ótima, só tenho a agradecer. Dr. Filipe Silvestre, um excelente profissional! Cheguei sem voz e, com os exercícios e a dedicação dele, minha voz já voltou!'], ['Amanda J.', 'Profissional excepcional, entendeu exatamente o que eu estava precisando! Eu, que canto, achei incrível, amei muito. Muito obrigada!'])}
<section class="secao" id="perguntas"><div class="caixa duas">
  <h2>Perguntas sobre voz</h2>
  ${perguntas([
    ['Preciso ir ao otorrino antes?', 'Se a rouquidão passa de duas semanas, sim: o otorrino olha as cordas vocais e diz se existe uma lesão. Se você ainda não foi, me chame mesmo assim e eu explico a ordem. Os dois trabalhos se completam.'],
    ['O atendimento online funciona para voz?', 'Funciona para a maior parte dos casos. A gente se vê por chamada de vídeo, eu escuto a sua voz, ensino os exercícios e corrijo na hora. Se o seu caso precisar de encontro presencial, eu aviso. <a href="/voz-online.html">Veja como é por vídeo</a>.'],
    ['Quem só quer melhorar a voz para o trabalho pode procurar?', 'Pode. Professor, pastor, cantor, vendedor e quem fala em público costumam vir para cuidar da voz antes que ela falhe.']])}
</div></section>`,
});

// ================= DISFAGIA =================
const disfagia = pagina({
  arquivo: 'disfagia.html',
  titulo: 'Engasgo e disfagia: fonoaudiólogo em casa em Anápolis',
  descricao: 'Idoso que engasga, tosse ao comer ou comida que trava? Fonoaudiólogo pós-graduado em Disfagia em Anápolis/GO. Avaliação da deglutição em casa.',
  hero: { foto: 'foto-hero-preta.jpg',
    h1: 'Engasgos ou comida presa ao comer?',
    quem: '<strong>Filipe Silvestre, fonoaudiólogo pós-graduado em Disfagia.</strong> Avalio adultos e idosos em casa, em qualquer bairro de Anápolis.', },
  msg: 'Olá Filipe! Vim pela página de Disfagia e quero agendar uma avaliação da deglutição (dificuldade para engolir).',
  convite: 'Me conta como estão as refeições.',
  schema: servico('Avaliação e reabilitação da deglutição (disfagia)', 'Avaliação e reabilitação da deglutição de adultos e idosos em Anápolis/GO, em casa.', 'disfagia.html'),
  corpo: `<section class="secao"><div class="caixa">
  <!-- ⚠️ TEXTO CLÍNICO: só o Filipe altera. É encaminhamento, não conduta. -->
  <div class="urgencia">
    <h2>Engasgou agora?</h2>
    <p><strong>Se a pessoa não consegue tossir, falar nem respirar, aja agora.</strong> Peça pra alguém ligar 192. Dê 5 tapas fortes no meio das costas e depois 5 compressões na barriga. Repita até desengasgar. Veja o passo a passo em <a href="/blog/engasgo-no-idoso/">engasgo no idoso</a>.</p>
    <p>Esta página não faz diagnóstico e não substitui atendimento de urgência. A diferença prática é esta:</p>
    <div class="lados">
      <div><p><strong>Procure atendimento médico imediato (SAMU 192 ou pronto-socorro) se houver:</strong></p>
      <ul><li>engasgo com falta de ar, dificuldade para respirar ou lábios e rosto arroxeados;</li><li>perda de consciência durante ou logo depois da refeição;</li><li>não consegue engolir nem a própria saliva;</li><li>febre, tosse que não passa ou falta de ar nos dias seguintes a um engasgo.</li></ul></div>
      <div><p><strong>Me chame no WhatsApp para agendar uma avaliação quando:</strong></p>
      <ul><li>a pessoa tosse ou engasga com frequência nas refeições;</li><li>a comida parece ficar presa na garganta (procure também o médico, e logo, se houver dor ao engolir, perda de peso ou piora);</li><li>as refeições estão demorando muito, ou ela está comendo cada vez menos;</li><li>engolir ficou difícil depois de uma doença, cirurgia, internação ou com o avançar da idade.</li></ul></div>
    </div>
    <p>Na dúvida sobre a gravidade, procure primeiro o serviço médico. A avaliação fonoaudiológica entra depois, para cuidar da deglutição no dia a dia.</p>
  </div>
</div></section>
<section class="secao clara" id="servicos"><div class="caixa">
  <h2>O que você percebe nas refeições?</h2>
  <p class="apoio">Toque no que parece com o caso do seu familiar, ou com o seu.</p>
  <article class="area"><h3>Sinais ao comer e beber</h3><div>${sintomas([['tosse-ao-beber-agua', 'Tosse ao beber água'], ['engasgo-no-idoso', 'Idoso que engasga nas refeições'], ['dificuldade-para-engolir', 'Dificuldade para engolir'], ['dificuldade-para-engolir-a-saliva', 'Dificuldade para engolir a saliva'], ['engasgar-com-saliva-dormindo', 'Engasgo com a saliva dormindo'], ['dificuldade-de-engolir-comprimido', 'Comprimido que trava na garganta'], ['pneumonia-aspirativa', 'Pneumonia que volta']])}</div></article>
  <article class="area"><h3>Depois de uma doença ou internação</h3><div>${sintomas([['dificuldade-para-engolir-depois-do-avc', 'Engolir depois do AVC'], ['parkinson-demencia-e-engolir', 'Parkinson ou demência'], ['voltar-a-comer-depois-da-sonda', 'Voltar a comer depois da sonda'], ['engasgo-idoso-acamado', 'Quem está acamado']])}</div></article>
  <article class="area"><h3>Cuidados em casa</h3><div>${sintomas([['disfagia-em-anapolis', 'Quem procurar em Anápolis'], ['espessante-para-liquidos', 'Espessante: como usar'], ['fonoaudiologo-em-casa-anapolis', 'Como é a visita em casa'], ['fonoaudiologo-pelo-plano-de-saude-reembolso', 'Plano de saúde e reembolso']])}</div></article>
</div></section>
<section class="secao" id="como-funciona"><div class="caixa duas">
  <div><h2>A avaliação da deglutição</h2><p class="apoio">Em casa, na mesa da pessoa, com a comida e o copo que ela usa todo dia.</p><img class="foto-lado" style="--foco:68%" src="/foto-agendar.jpg" alt="Filipe mostra no tablet, para um paciente, como funciona a garganta" width="1050" height="1400" loading="lazy"></div>
  ${passos([
    ['A história e a rotina', 'Doenças, remédios, internações, o que a pessoa come, em que posição e quem ajuda.'],
    ['Avaliação clínica da deglutição', 'Observo a boca, a força, a tosse e como ela engole diferentes texturas, com segurança.'],
    ['Plano e orientação da família', 'Vocês recebem o relatório e os ajustes de postura e de consistência. Nas sessões entram exercícios, técnicas e manobras de deglutição. Em alguns casos, depois da avaliação, outros recursos podem entrar junto com os exercícios.']])}
</div></section>
<section class="secao" id="casos-reais"><div class="caixa duas">
  <div class="fita uma" style="margin:0;padding:0">${VIDEOS.canto}</div>
  <div><h2>Comer também é afeto</h2>
    <div class="texto apoio"><p>Quando a refeição vira medo, a família toda sente. Cada atendimento respeita o tempo da pessoa, com o objetivo de comer com segurança e autonomia.</p>
    <p>Tenho vivência clínica em UTI, no Hospital Regional da Asa Norte, em Brasília, e em reabilitação neurológica, no CER III da Vila São José Bento Cottolengo.</p>
    <p><a href="/#sobre">Conhecer minha formação</a></p></div></div>
</div></section>
${depoimentos(['Maria L.', 'Atendimento muito bom! É um profissional muito capacitado, que sempre trata os pacientes de forma integral. Fez toda a diferença na recuperação da minha mãe.'], ['Andrea C.', 'Excelente profissional, cuida da minha mãe com muita atenção e paciência! Continue assim com os idosos!'])}`,
});

// ================= FALA (nova em 22/12/2026) =================
const fala = pagina({
  arquivo: 'fala.html',
  titulo: 'Fala depois do AVC: fonoaudiólogo em casa em Anápolis',
  descricao: 'A palavra não sai ou a fala ficou enrolada depois do AVC? Fonoaudiólogo em Anápolis/GO para adultos e idosos, em casa, com orientação para a família.',
  hero: { foto: 'foto-hero-preta.jpg',
    h1: 'A fala mudou depois do AVC?',
    quem: '<strong>Filipe Silvestre, fonoaudiólogo em Anápolis/GO.</strong> Atendo adultos e idosos em casa ou no consultório, com a família junto.', },
  msg: 'Olá Filipe! Vim pela página de Fala e quero agendar uma avaliação de comunicação (fala e linguagem).',
  convite: 'Me conta como está a fala.',
  schema: servico('Reabilitação da fala e da linguagem', 'Avaliação e reabilitação da fala e da linguagem de adultos e idosos depois do AVC e de outras doenças neurológicas, em Anápolis/GO.', 'fala.html'),
  corpo: `<section class="secao"><div class="caixa duas">
  <h2>O que a família costuma perceber</h2>
  <ul class="formacao">
    <li><strong>A palavra não vem.</strong> A pessoa sabe o que quer dizer, mas trava.</li>
    <li><strong>As palavras saem trocadas.</strong> Pede o garfo e fala colher.</li>
    <li><strong>A fala ficou enrolada ou fraca,</strong> difícil de entender.</li>
    <li><strong>Parece não entender</strong> o que os outros dizem.</li>
    <li><strong>Ela se fecha.</strong> Evita telefone, visita e conversa.</li>
  </ul>
</div></section>
<section class="secao"><div class="caixa"><div class="urgencia">
  <!-- ⚠️ TEXTO CLÍNICO NOVO (22/12/2026): esperando o Filipe conferir -->
  <h2>A fala enrolou de repente?</h2>
  <p><strong>Ligue agora para o SAMU, 192.</strong> Fala que muda de uma hora para outra, boca torta ou fraqueza em um lado do corpo podem ser sinal de AVC, e cada minuto conta. O meu trabalho começa depois do atendimento médico.</p>
</div></div></section>
<section class="secao clara"><div class="caixa duas">
  <h2>Por que a fala muda</h2>
  <div class="texto">
    <p>O AVC é a causa mais comum, mas não é a única: pancada na cabeça, tumor, Parkinson e outras doenças neurológicas também mudam a fala.</p>
    <p>Quando o difícil é achar as palavras ou entender o que ouve, o nome é <strong>afasia</strong>. Quando a pessoa sabe a palavra, mas a boca e a voz não obedecem bem, é <strong>disartria</strong>. As duas podem aparecer juntas, e a avaliação mostra qual é o caso.</p>
    <p>Dificuldade para falar não quer dizer perda de inteligência. Falar com a pessoa como adulta, sem pressa, já ajuda desde hoje.</p>
  </div>
</div></section>
<section class="secao"><div class="caixa duas">
  <h2>Para ler com a família</h2>
  <div>${sintomas([['como-conversar-com-quem-tem-afasia', 'Como conversar quando a palavra não vem'], ['fala-enrolada-depois-do-avc', 'Fala enrolada: o que pode ser'], ['dificuldade-para-engolir-depois-do-avc', 'Engolir depois do AVC']])}</div>
</div></section>
<section class="secao" id="como-funciona"><div class="caixa duas">
  <div><h2>Como é o atendimento</h2><img class="foto-lado" style="--foco:32%" src="/foto-hero-disfagia.jpg" alt="Filipe Silvestre conversa com um paciente no consultório" width="1000" height="1334" loading="lazy"></div>
  ${passos([
    ['Conversa com a pessoa e com a família', 'Como era a fala antes, o que mudou, o que faz mais falta no dia a dia.'],
    ['Avaliação', 'Vejo como ela entende, nomeia, repete, lê e articula. Se houver engasgo junto, avalio a deglutição também.'],
    ['Plano com treino em casa', 'Sessões com palavras e situações da vida dela, e a família aprende como conversar e treinar entre um encontro e outro.']])}
</div></section>
<section class="secao" id="perguntas"><div class="caixa duas">
  <h2>Perguntas sobre fala</h2>
  ${perguntas([
    ['Faz tempo que foi o AVC. Ainda adianta?', 'Vale avaliar. O recomendado é começar cedo, mas um estudo com pessoas que tinham afasia havia seis meses ou mais mostrou melhora, ainda que pequena, na comunicação do dia a dia com treino intensivo, de cerca de dez horas por semana. <a href="#fontes">Veja a fonte</a>.'],
    ['A pessoa engasga também. Dá para cuidar dos dois?', 'Dá. Fala e deglutição usam músculos parecidos, e depois do AVC é comum as duas mudarem. <a href="/blog/dificuldade-para-engolir-depois-do-avc/">Leia sobre engolir depois do AVC</a>.'],
    ['O atendimento é em casa?', 'Pode ser em casa, em qualquer bairro de Anápolis, ou no consultório com hora marcada. <a href="/blog/fonoaudiologo-em-casa-anapolis/">Veja como é a visita</a>.']])}
</div></section>
<section class="secao" id="fontes"><div class="caixa duas fontes">
  <h2>Fontes</h2>
  <ul>
    <li>Breitenstein C. e colaboradores. The Lancet, 2017. <a href="https://doi.org/10.1016/S0140-6736(17)30067-3" target="_blank" rel="noopener">doi.org/10.1016/S0140-6736(17)30067-3</a></li>
    <li>Brady M. C. e colaboradores. Cochrane Database of Systematic Reviews, 2016. <a href="https://doi.org/10.1002/14651858.CD000425.pub4" target="_blank" rel="noopener">doi.org/10.1002/14651858.CD000425.pub4</a></li>
  </ul>
</div></section>`,
});

// ================= VOZ ONLINE (nova em 22/12/2026: 87% de quem lê o blog mora fora de Anápolis) =================
const vozOnline = pagina({
  arquivo: 'voz-online.html',
  titulo: 'Fonoaudiólogo online para voz: atendimento por vídeo',
  descricao: 'Voz rouca, cansada ou falhando e nenhum fono de voz perto de você? Atendo por videochamada, de qualquer cidade do Brasil. Especialista em Voz (CFFa).',
  hero: { foto: 'foto-hero-preta.jpg',
    h1: 'Fono de voz online, de onde você estiver',
    quem: '<strong>Filipe Silvestre, fonoaudiólogo especialista em Voz.</strong> Atendo por videochamada adultos e idosos de todo o Brasil.' },
  msg: 'Olá Filipe! Vim pela página de Voz online e quero agendar uma avaliação vocal por vídeo.',
  convite: 'Me conta como está a sua voz.',
  schema: servico('Avaliação e acompanhamento da voz online', 'Avaliação e acompanhamento da voz por videochamada, para adultos e idosos de todo o Brasil.', 'voz-online.html')
    .map(x => (x['@type'] === 'Service' ? { ...x, areaServed: { '@type': 'Country', name: 'Brasil' }, availableChannel: { '@type': 'ServiceChannel', serviceUrl: SITE + 'voz-online.html', availableLanguage: 'pt-BR' } } : x)),
  corpo: `${prova}
<section class="secao clara"><div class="caixa duas">
  <h2>Para quem o online faz sentido</h2>
  <ul class="formacao">
    <li><strong>Não tem fono de voz na sua cidade,</strong> ou a agenda dele não bate com a sua.</li>
    <li><strong>Você vive da voz</strong> e precisa encaixar o encontro entre uma aula, um culto, um show ou uma reunião.</li>
    <li><strong>A voz cansa, falha ou fica rouca</strong> e você já foi ao otorrino, ou está com a consulta marcada.</li>
    <li><strong>Sair de casa é difícil,</strong> por causa da idade, do Parkinson ou de uma cirurgia recente.</li>
  </ul>
</div></section>
<section class="secao" id="como-funciona"><div class="caixa duas">
  <div><h2>Como funciona por vídeo</h2><p class="apoio">Você precisa de um celular ou computador com câmera, um fone de ouvido e um lugar silencioso.</p></div>
  ${passos([
    ['Conversa no WhatsApp', 'Você me conta o que está sentindo e me manda, se tiver, o exame do otorrino. A gente marca o dia e o horário.'],
    ['Avaliação por videochamada', 'Ouço a sua história e a sua voz em várias tarefas. Também peço uma gravação feita no seu celular, do jeito que eu explicar, para acompanhar a evolução.'],
    ['Exercícios com correção na hora', 'Ensino, escuto e corrijo. Você sai de cada encontro sabendo o que treinar e quantas vezes por dia.']])}
</div></section>
<section class="secao"><div class="caixa duas">
  <h2>Quando o vídeo não basta</h2>
  <div class="texto">
    <p>Rouquidão que passa de duas semanas precisa do exame das cordas vocais, e esse exame só o otorrino faz, no consultório dele. O meu trabalho anda junto com o dele, não no lugar.</p>
    <p>Voz que sumiu com falta de ar, sangue na saliva, dor forte ou caroço no pescoço é caso de atendimento médico logo.</p>
    <p>Engasgo e dificuldade para engolir eu avalio pessoalmente, em Anápolis. <a href="/disfagia.html">Veja como é a avaliação para engolir</a>.</p>
  </div>
</div></section>
<section class="secao clara"><div class="caixa">
  <h2>O que mais aparece por vídeo</h2>
  ${sintomas([['voz-de-professor', 'Professor com a voz cansada'], ['voz-de-pastor-e-pregador', 'Pastor e pregador'], ['voz-cansada-depois-de-cantar', 'Cantor com a voz cansada'], ['voz-cansada-de-quem-fala-o-dia-todo', 'Quem fala o dia todo no trabalho'], ['voz-fina-em-homem-adulto', 'Voz fina em homem adulto'], ['voz-mais-grossa', 'Voz mais grave e firme'], ['como-melhorar-a-diccao', 'Falar mais claro'], ['voz-baixa-no-parkinson', 'Voz baixa no Parkinson']])}
</div></section>
<section class="secao" id="perguntas"><div class="caixa duas">
  <h2>Perguntas sobre o online</h2>
  ${perguntas([
    ['Dá para fazer pelo celular?', 'Dá. Apoie o celular na altura do rosto, use fone de ouvido e escolha um lugar sem eco e sem barulho.'],
    ['Recebo relatório e nota fiscal?', 'Sim, os dois. O relatório sai na segunda parte da avaliação. O atendimento é particular, e com a nota você pode <a href="/blog/fonoaudiologo-pelo-plano-de-saude-reembolso/">pedir reembolso ao seu plano</a>, se o contrato tiver.'],
    ['Moro em Anápolis. Posso escolher o online?', 'Pode, e pode misturar: avaliação em casa ou no consultório e os retornos por vídeo. <a href="/voz.html">Veja a página de voz</a>.'],
    ['Quem é o fono?', 'Eu mesmo, Filipe Silvestre, do primeiro ao último encontro. Meu título de Especialista em Voz está no <a href="' + CONSELHO + '" target="_blank" rel="noopener">cadastro do Conselho Federal</a>.']])}
</div></section>`,
});

// ---------- trava: o que o Conselho proíbe e o que quebra ----------
const paginas = { 'index.html': home, 'voz.html': voz, 'disfagia.html': disfagia, 'fala.html': fala, 'voz-online.html': vozOnline };
const PROIBIDO = /\bcura\b|\bcurar\b|garantid|milagre|100%|\bmelhor fono|\bterapia\b|\btratamento\b|especialista em (disfagia|linguagem)|avaliação gratuita|R\$/i;
for (const [arq, html] of Object.entries(paginas)) {
  const visivel = html.replace(/<script[\s\S]*?<\/script>|<!--[\s\S]*?-->|<style[\s\S]*?<\/style>/g, ' ').replace(/<[^>]+>/g, ' ');
  const ruim = visivel.match(PROIBIDO); if (ruim) throw new Error(`${arq}: palavra proibida "${ruim[0]}"`);
  const t = html.match(/<title>(.*?)<\/title>/)[1], d = html.match(/name="description" content="(.*?)"/)[1];
  if (t.length > 60 || d.length > 160) throw new Error(`${arq}: título ${t.length}, descrição ${d.length}`);
  for (const [, s] of html.matchAll(/href="\/blog\/([a-z0-9-]+)\//g)) if (!fs.existsSync(new URL(`blog/${s}/index.html`, RAIZ))) throw new Error(`${arq}: texto do blog não existe: ${s}`);
  if (/wa\.me\/(?!5562998814511)/.test(html)) throw new Error(`${arq}: WhatsApp errado`);
  fs.writeFileSync(new URL(arq, RAIZ), html);
  console.log(arq, `${(html.length / 1024).toFixed(0)} KB`, `título ${t.length}`, `descrição ${d.length}`);
}
