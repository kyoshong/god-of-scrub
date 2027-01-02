// The inquiry form of the support pages. Source: play-stats/ask.js, published as https://kyoshong.github.io/god-of-scrub/ask.js for all games
// <div class="ask" lang="ko" data-apps="christmas,summer">what is shown without this script</div> ... <script src="/god-of-scrub/ask.js"></script>
// The address of the page may say which app it comes from: ?app=scrub&v=1.0.3&os=ios&lang=ko
(() => {
  const MAIL = 'jamaeica08@gmail.com', BASE = new URL('stats.json', document.currentScript.src), P = new URLSearchParams(location.search), U = navigator.userAgent;
  const NAMES = { scrub: ['세신의 신', 'God of Scrub'], anvil: ['뇌빼고검뽑기', 'Black Anvil'], august: ['August: 방탈출', 'August: Escape Rooms'], christmas: ['August: 크리스마스', 'August: Christmas'], summer: ['August: 여름방학', 'August: Summer Break'] };
  const WORDS = {
    ko: { app: '게임', kind: '종류', pick: '선택해 주세요', bug: '오류', pay: '결제·환불', idea: '개선 의견', other: '기타', text: '내용', mail: '답장받을 이메일 (선택)', send: '보내기', wait: '보내는 중',
      why: '문의 내용, 이메일, 앱 버전, 기기 종류는 답변을 위해서만 사용합니다. 이메일은 문의 처리가 끝나고 30일 뒤에, 나머지는 1년 뒤에 삭제합니다.', rules: '개인정보처리방침', done: '문의가 접수되었습니다.', answer: '문의가 접수되었습니다. 답장은 적어 주신 이메일로 보내겠습니다.', bad_mail: '이메일 주소를 다시 확인해 주세요.', bad_text: '내용을 적어 주세요.', fail: m => `지금은 보낼 수 없습니다. ${m}으로 보내 주세요.` },
    en: { app: 'Game', kind: 'Topic', pick: 'Please choose', bug: 'Bug', pay: 'Payment or refund', idea: 'Suggestion', other: 'Other', text: 'Message', mail: 'Email for our reply (optional)', send: 'Send', wait: 'Sending',
      why: 'We use your message, email, app version and device type only to answer you. The email is deleted 30 days after your inquiry is closed, the rest after 1 year.', rules: 'Privacy policy', done: 'We have received your message.', answer: 'We have received your message and will reply to your email.', bad_mail: 'Please check the email address.', bad_text: 'Please write a message.', fail: m => `This cannot be sent right now. Please write to ${m}.` },
  };
  const device = /iPhone|iPod/.test(U) ? 'iPhone' : /iPad/.test(U) || (/Macintosh/.test(U) && navigator.maxTouchPoints > 1) ? 'iPad' : /Android/.test(U) ? /Mobile/.test(U) ? 'Android' : 'Android tablet' : /Macintosh/.test(U) ? 'Mac' : /Windows/.test(U) ? 'Windows' : '';
  const os = P.get('os') ?? (/^iP/.test(device) ? 'ios' : /^And/.test(device) ? 'android' : '');
  document.head.insertAdjacentHTML('beforeend', `<style>
.ask form{color-scheme:light dark;margin:12px 0 0}.ask label{display:block;margin:0 0 14px}.ask label span{display:block;font-size:14px}
.ask select,.ask textarea,.ask [type=email]{display:block;box-sizing:border-box;width:100%;min-height:48px;margin:4px 0 0;padding:10px 12px;font:inherit;color:inherit;background:#f2f2f2;border:0;border-radius:10px}.ask textarea{min-height:150px;resize:vertical}
.ask select{border-right:12px solid transparent}
.ask button{min-height:48px;padding:0 28px;font:inherit;font-weight:600;color:#fff;background:#222;border:0;border-radius:10px;cursor:pointer}.ask button:disabled{opacity:.5}
.ask .why{font-size:14px;line-height:1.6;opacity:.75;margin:0 0 14px}.ask .more{position:absolute;left:-9999px}.ask .say:not(:empty){margin:14px 0 0;font-weight:600}
@media(prefers-color-scheme:dark){.ask select,.ask textarea,.ask [type=email]{background:#262626}.ask button{color:#141414;background:#e8c987}}</style>`);
  for (const box of document.querySelectorAll('.ask')) {
    const ko = box.lang !== 'en', T = WORDS[ko ? 'ko' : 'en'], apps = box.dataset.apps.split(','), from = apps.includes(P.get('app')) ? P.get('app') : '', options = (keys, name, on) => keys.map(k => `<option value="${k}"${k === on ? ' selected' : ''}>${name(k)}</option>`).join(''), pick = `<option value="">${T.pick}</option>`;
    box.innerHTML = `<form>${apps.length > 1 ? `<label><span>${T.app}</span><select name="app" required>${pick}${options(apps, k => NAMES[k][ko ? 0 : 1], from)}</select></label>` : `<input type="hidden" name="app" value="${apps[0]}">`}
<label><span>${T.kind}</span><select name="kind" required>${pick}${options(['bug', 'pay', 'idea', 'other'], k => T[k])}</select></label>
<label><span>${T.text}</span><textarea name="text" maxlength="2000" required></textarea></label>
<label><span>${T.mail}</span><input type="email" name="mail" maxlength="120" autocomplete="email"></label>
<div class="more" aria-hidden="true"><input name="more" tabindex="-1" autocomplete="off"></div>
<p class="why">${T.why} <a href="privacy.html${ko ? '' : '#en'}">${T.rules}</a></p><button>${T.send}</button></form><p class="say" role="status"></p>`;
    const form = box.querySelector('form'), button = form.querySelector('button'), say = box.querySelector('.say');
    form.onsubmit = async e => {
      e.preventDefault(); const b = Object.fromEntries(new FormData(form)); button.disabled = true; button.textContent = T.wait; say.textContent = ''; let code = '';
      try {
        const wait = new AbortController(); setTimeout(() => wait.abort(), 15e3); const { base } = await (await fetch(BASE, { signal: wait.signal })).json();
        const r = await fetch(`${base}/api/ask`, { method: 'POST', signal: wait.signal, body: JSON.stringify({ ...b, v: P.get('v') ?? '', os, lang: P.get('lang') ?? navigator.language, device }) }); code = r.ok ? 'ok' : (await r.json()).error;
      } catch { /* offline, or the server does not answer */ }
      button.disabled = false; button.textContent = T.send; if (code === 'ok') { form.hidden = true; say.textContent = b.mail.trim() ? T.answer : T.done; return; }
      if (code === 'bad_mail' || code === 'bad_text') say.textContent = T[code]; else say.innerHTML = T.fail(`<a href="mailto:${MAIL}">${MAIL}</a>`);
    };
  }
})();
