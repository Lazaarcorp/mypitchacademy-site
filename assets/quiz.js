/* Quiz « Quelle offre est faite pour moi ? » + barre d'action mobile */
{
  const CAL = 'https://calendly.com/abdelnejme/audit-conseil-livrable';
  const onPU = /incubateur-power-up\.html$/.test(location.pathname);
  const OFFERS = {
    powerup: { name: 'Power Up', price: '349 € TTC / mois · 6 mois', tag: 'Incubation hybride à Courbevoie',
      why: 'Vous voulez construire vous-même, avec des experts à vos côtés : 12 h par mois sur place dans notre QG, un suivi à distance entre les sessions, jusqu\'à vos premières ventes.',
      cta: 'Découvrir Power Up', href: 'incubateur-power-up.html' },
    cle: { name: 'Entreprise clé en main', price: '2 499 € au lieu de 3 499 €', tag: 'On crée tout pour vous',
      why: 'Vous préférez qu\'on fasse le travail : notre équipe crée votre entreprise, votre offre et votre landing page (une valeur de 1 500 € à elle seule), avec nos conseils pour vos canaux d\'acquisition.',
      cta: 'Voir l\'offre clé en main', href: 'entreprise-cle-en-main.html' },
    crm: { name: 'Le CRM', price: '699 € · CRM type HubSpot', tag: 'On le met en place pour vous',
      why: 'Votre entreprise existe : il vous faut un outil pour ne plus rien laisser filer. Un CRM centralise vos contacts, automatise vos relances et vous montre où en est chaque vente. C\'est souvent là que des ventes se perdent sans qu\'on le voie.',
      cta: 'Découvrir l\'offre CRM', href: 'crm-erp.html' },
    deck: { name: 'Le pitch deck', price: '1 490 € au lieu de 1 999 €', tag: 'Pour convaincre des investisseurs',
      why: 'Vous voulez lever des fonds : un dossier clair, avec une vraie histoire et des chiffres solides, pour convaincre VC et business angels.',
      cta: 'Découvrir l\'offre pitch deck', href: 'pitch-deck.html' },
    route66: { name: 'Route66', price: '99 € · session d\'1 h', tag: 'Pour y voir clair d\'abord',
      why: 'Avant de vous engager, une heure avec nous pour analyser votre situation et tracer la route la plus efficace. Vous saurez ensuite exactement quoi faire, avec ou sans nous.',
      cta: 'Réserver ma Route66', href: CAL, ext: true }
  };
  const Q = {
    stage: { t: 'Où en êtes-vous aujourd\'hui ?', o: [
      ['idee', 'J\'ai une idée, mais pas encore d\'entreprise'],
      ['creee', 'Mon entreprise est créée, mais j\'ai encore peu ou pas de clients'],
      ['active', 'Mon activité tourne déjà, j\'ai des clients']] },
    suivi: { t: 'Comment suivez-vous vos clients, vos prospects et vos relances ?', o: [
      ['crm', 'Dans un CRM'],
      ['main', 'À la main : Excel, carnet, WhatsApp, de tête…'],
      ['rien', 'Je n\'ai pas encore de vrai suivi']] },
    how: { t: 'Comment préférez-vous avancer ?', o: [
      ['powerup', 'Être accompagné et construire moi-même avec des experts'],
      ['cle', 'Qu\'on crée tout pour moi : entreprise, offre et landing page'],
      ['route66', 'D\'abord y voir clair sur mon idée']] },
    prio: { t: 'De quoi avez-vous le plus besoin maintenant ?', o: [
      ['crm', 'Qu\'on mette en place pour moi un outil pour suivre mes clients, prospects et relances'],
      ['powerup', 'Être accompagné pour structurer mon entreprise et la faire grandir'],
      ['deck', 'Convaincre des investisseurs, lever des fonds'],
      ['route66', 'Je ne sais pas encore, j\'ai besoin d\'y voir clair']] }
  };
  /* idée : 2 questions (situation, façon d'avancer)
     entreprise créée ou activité qui tourne : 3 questions (situation, suivi, besoin).
     L'offre clé en main n'est proposée qu'aux porteurs d'idée : elle inclut l'immatriculation. */
  const flow = a => {
    if (!a.stage) return 'stage';
    if (a.stage === 'idee') return a.how ? null : 'how';
    if (!a.suivi) return 'suivi';
    return a.prio ? null : 'prio';
  };
  const total = a => (a.stage === 'idee' ? 2 : 3);

  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const box = document.createElement('div');
  box.className = 'qz'; box.hidden = true;
  box.setAttribute('role', 'dialog'); box.setAttribute('aria-modal', 'true'); box.setAttribute('aria-labelledby', 'qz-t');
  box.innerHTML = '<div class="qz-in"><button class="qz-x" type="button" aria-label="Fermer">✕</button><div class="qz-body"></div></div>';
  document.body.appendChild(box);
  const body = box.querySelector('.qz-body');
  let ans = {}, hist = [], opener = null;

  const render = () => {
    const step = flow(ans);
    if (step) {
      const q = Q[step], n = hist.length + 1, tot = total(ans);
      body.innerHTML = '<div class="qz-top"><span class="qz-k">Quelle offre est faite pour moi ?</span><span class="qz-n">Question ' + n + ' sur ' + tot + '</span></div>' +
        '<div class="qz-bar"><i style="width:' + Math.round((n - 1) / tot * 100) + '%"></i></div>' +
        '<h2 id="qz-t">' + esc(q.t) + '</h2><div class="qz-opts">' +
        q.o.map(o => '<button type="button" class="qz-o" data-v="' + o[0] + '">' + esc(o[1]) + '</button>').join('') + '</div>' +
        (hist.length ? '<button type="button" class="qz-back">← Question précédente</button>' : '');
      body.querySelectorAll('.qz-o').forEach(b => b.addEventListener('click', () => { hist.push(step); ans[step] = b.dataset.v; render(); }));
      const bk = body.querySelector('.qz-back');
      if (bk) bk.addEventListener('click', () => { const p = hist.pop(); delete ans[p]; render(); });
      const first = body.querySelector('.qz-o'); if (first) first.focus();
      return;
    }
    const key = ans.stage === 'idee' ? ans.how : ans.prio;
    const r = OFFERS[key];
    const extra = ((ans.suivi === 'main' || ans.suivi === 'rien') && key !== 'crm') ? OFFERS.crm : null;
    const why = (key === 'powerup' && ans.stage !== 'idee') ? 'Votre entreprise existe : Power Up vous aide à structurer votre suivi clients, votre offre et vos canaux d\'acquisition pour passer à l\'échelle, avec 12 h par mois sur place dans notre QG et un suivi à distance.' : r.why;
    let href = r.href; if (key === 'powerup' && onPU) href = '#candidater';
    body.innerHTML = '<div class="qz-top"><span class="qz-k">Notre recommandation</span></div><div class="qz-bar"><i style="width:100%"></i></div>' +
      '<div class="qz-res"><span class="qz-tag">' + esc(r.tag) + '</span><h2 id="qz-t">' + esc(r.name) + '</h2><p class="qz-price">' + esc(r.price) + '</p><p>' + esc(why) + '</p>' +
      '<div class="qz-acts"><a class="btn btn-grad" href="' + href + '"' + (r.ext ? ' target="_blank" rel="noopener"' : '') + '>' + esc(r.cta) + ' →</a>' +
      (key !== 'route66' ? '<a class="btn btn-line" href="' + CAL + '" target="_blank" rel="noopener">En parler en Route66 · 99 €</a>' : '') + '</div></div>' +
      (extra ? '<div class="qz-extra"><b>À regarder aussi : le CRM</b><p>' + (ans.suivi === 'main' ? 'Vous suivez vos clients et prospects à la main.' : 'Vous n\'avez pas encore de vrai suivi de vos prospects.') + ' Beaucoup d\'entrepreneurs passent à côté de ventes faute de relances : un CRM règle ça.</p><a href="crm-erp.html">Découvrir l\'offre CRM · 699 € →</a></div>' : '') +
      '<button type="button" class="qz-back">Recommencer le test</button>';
    body.querySelector('.qz-back').addEventListener('click', () => { ans = {}; hist = []; render(); });
    body.querySelectorAll('.qz-acts a, .qz-extra a').forEach(a => a.addEventListener('click', () => { if (a.getAttribute('href').charAt(0) === '#') close(); }));
    const t = body.querySelector('.qz-acts a'); if (t) t.focus();
  };
  const open = e => { if (e) e.preventDefault(); opener = document.activeElement; ans = {}; hist = []; box.hidden = false; document.documentElement.classList.add('qz-lock'); render(); };
  const close = () => { box.hidden = true; document.documentElement.classList.remove('qz-lock'); if (opener && opener.focus) opener.focus(); };
  box.querySelector('.qz-x').addEventListener('click', close);
  box.addEventListener('click', e => { if (e.target === box) close(); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && !box.hidden) close(); });

  /* barre d'action mobile */
  const bar = document.createElement('div');
  bar.className = 'mbar';
  bar.innerHTML = '<button type="button" class="btn btn-line" data-quiz>Trouver mon offre</button><a class="btn btn-grad" href="' + (onPU ? '#candidater' : 'incubateur-power-up.html#candidater') + '">Candidater</a>';
  document.body.appendChild(bar);
  /* la barre n'apparaît qu'une fois le haut de page dépassé */
  const hero = document.querySelector('.hero');
  if (hero && 'IntersectionObserver' in window) {
    const io = new IntersectionObserver(es => es.forEach(e => bar.classList.toggle('show', !e.isIntersecting)), { rootMargin: '0px 0px -40% 0px' });
    io.observe(hero);
  } else bar.classList.add('show');

  document.querySelectorAll('[data-quiz]').forEach(b => b.addEventListener('click', open));
  if (location.hash === '#quiz') open();
  window.addEventListener('hashchange', () => { if (location.hash === '#quiz') open(); });
}
