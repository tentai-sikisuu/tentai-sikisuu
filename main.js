/* 表示の仕組み（ふだんは触らなくてOK。内容は config.js で変更） */
{
  const S = window.SITE || {};
  const esc = v => String(v ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const btn = (url, label, cls = 'btn') => url ? `<a class="${cls}" href="${esc(url)}">${esc(label)}</a>` : '';
  const fol = '<svg class="bgfol" aria-hidden="true"><use href="#fol"/></svg>';

  /* PICK UP（title・text は <br> 改行を使えるよう HTML のまま入れています） */
  const list = document.getElementById('pick-list');
  if (list) {
    list.innerHTML = (S.pickup || []).map(p => {
      let img = '';
      if (p.imageStyle === 'book') {
        img = `<div class="pick-img book">${fol}<img class="main" src="${esc(p.image)}" alt="${esc(p.imageAlt)}" loading="lazy">` +
              (p.subImage ? `<img class="chara" src="${esc(p.subImage)}" alt="${esc(p.subImageAlt)}" loading="lazy">` : '') + `</div>`;
      } else if (p.image) {
        img = `<div class="pick-img ${esc(p.imageStyle)}">${fol}<img src="${esc(p.image)}" alt="${esc(p.imageAlt)}" loading="lazy"></div>`;
      } else {
        img = `<div class="pick-img ray" aria-hidden="true">${fol}</div>`;
      }
      const action = p.url ? btn(p.url, p.button, 'btn gold') : (p.pending ? `<p class="pending">${esc(p.pending)}</p>` : '');
      return `<article class="pick fade" id="pick-${esc(p.id)}">${img}
        <div class="pick-body"><p class="tag">${esc(p.label)}</p><h3>${p.title}</h3><p>${p.text}</p>${action}</div></article>`;
    }).join('');
  }

  /* アバター®のリンク（URLがあるときだけ） */
  const av = document.getElementById('avatar-links');
  if (av) {
    const u = S.avatarTrialUrl || (S.pickup || []).find(p => p.id === 'avatar')?.url;
    av.innerHTML = u ? `<a class="tlink" href="${esc(u)}">アバター®の無料体験・コース案内</a>` : '<p class="pending">詳しいご案内は、準備ができしだい公開します。</p>';
  }
  const tk = document.getElementById('tentai-kantei');
  if (tk && S.tentaiKanteiUrl) tk.innerHTML = `<a class="tlink" href="${esc(S.tentaiKanteiUrl)}">天体色数®個人鑑定を見る</a>`;

  /* PHILOSOPHY の写真 */
  if (S.philosophyPhoto) {
    const pv = document.getElementById('phil-visual');
    if (pv) pv.innerHTML = `<img src="${esc(S.philosophyPhoto)}" alt="${esc(S.philosophyPhotoAlt)}" loading="lazy">`;
  }

  /* SNS */
  const sns = [['Instagram', S.instagram], ['Threads', S.threads], ['note', S.note]].filter(x => x[1]);
  const snsBox = document.getElementById('sns');
  if (snsBox) snsBox.innerHTML = sns.length ? sns.map(([n, u]) => btn(u, n)).join('') : '<p class="soon">各SNSへのリンクは、まもなく掲載します。</p>';

  /* お問い合わせ */
  const cb = document.getElementById('contact-btn');
  if (cb) cb.innerHTML = S.contact ? btn(S.contact, S.contactLabel, 'btn gold') : '<p class="soon">お問い合わせ先は、まもなく掲載します。</p>';

  /* フッター */
  const fl = document.getElementById('f-links');
  if (fl) fl.innerHTML = [['Instagram', S.instagram], ['Threads', S.threads], ['note', S.note], ['お問い合わせ', S.contact],
    ['プライバシーポリシー', S.privacy], ['特定商取引法に基づく表記', S.tokusho]].filter(x => x[1]).map(([n, u]) => `<a href="${esc(u)}">${esc(n)}</a>`).join('');

  /* ナビの線 */
  const nav = document.querySelector('.nav');
  const onScroll = () => nav && nav.classList.toggle('scrolled', scrollY > 20);
  addEventListener('scroll', onScroll, {passive: true}); onScroll();

  /* ふわっと表示 */
  const items = document.querySelectorAll('.fade');
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), {threshold: .12});
    items.forEach(el => io.observe(el));
  } else items.forEach(el => el.classList.add('in'));
}
