/* MKT & AI — 画面の動き（ヘッダー、メニュー、スクロール表示、数字、フォーム） */

const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ---- ヘッダー：スクロールしたら背景を付ける ---- */
const hdr = $('[data-hdr]');
const bar = $('[data-bar]');
/* トップページでは、ファーストビューのボタンが画面に見えていない間だけ下部の固定バーを出す。
   ほかのページでは、少しスクロールしたら出す。 */
const heroBtns = $('.hero .btns');
let heroBtnsSeen = true;
const onScroll = () => {
  const y = window.scrollY;
  hdr?.classList.toggle('is-solid', y > 12);
  bar?.classList.toggle('is-on', heroBtns ? !heroBtnsSeen : y > 360);
};
if (heroBtns && bar && 'IntersectionObserver' in window) {
  new IntersectionObserver(([e]) => {
    heroBtnsSeen = e.isIntersecting;
    onScroll();
  }, { threshold: 0.6 }).observe(heroBtns);
}
onScroll();
window.addEventListener('scroll', onScroll, { passive: true });

/* ---- 動きを減らす設定のときは、自動再生の動画を止める ---- */
if (reduce) {
  $$('video[autoplay]').forEach((v) => {
    v.autoplay = false;
    v.pause();
  });
}

/* ---- スマホメニュー ---- */
const burger = $('[data-burger]');
const menu = $('[data-menu]');
if (burger && menu) {
  const label = $('[data-burger-label]', burger);
  const setOpen = (open) => {
    burger.setAttribute('aria-expanded', String(open));
    menu.classList.toggle('is-open', open);
    menu.setAttribute('aria-hidden', String(!open));
    menu.inert = !open;
    document.body.classList.toggle('is-locked', open);
    if (label) label.textContent = open ? 'メニューを閉じる' : 'メニューを開く';
  };
  setOpen(false);
  burger.addEventListener('click', () => setOpen(burger.getAttribute('aria-expanded') !== 'true'));
  menu.addEventListener('click', (e) => {
    if (e.target.closest('a')) setOpen(false);
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && burger.getAttribute('aria-expanded') === 'true') {
      setOpen(false);
      burger.focus();
    }
  });
  window.matchMedia('(min-width: 1024px)').addEventListener('change', (e) => e.matches && setOpen(false));
}

/* ---- 数字のカウントアップ ---- */
const countUp = (el) => {
  const to = Number(el.dataset.count);
  const dec = (el.dataset.count.split('.')[1] || '').length;
  const fmt = { minimumFractionDigits: dec, maximumFractionDigits: dec };
  if (reduce || !Number.isFinite(to)) return;
  const dur = to > 100 ? 1500 : 900;
  const start = performance.now();
  const tick = (now) => {
    const t = Math.min(1, (now - start) / dur);
    const eased = 1 - Math.pow(1 - t, 4);
    el.textContent = (to * eased).toLocaleString('en-US', fmt);
    if (t < 1) requestAnimationFrame(tick);
  };
  el.textContent = '0';
  requestAnimationFrame(tick);
};

/* ---- スクロールで表示 ---- */
const targets = $$('.reveal, .ba');
if ('IntersectionObserver' in window) {
  const io = new IntersectionObserver(
    (entries) => {
      for (const e of entries) {
        if (!e.isIntersecting) continue;
        e.target.classList.add('is-in');
        $$('[data-count]', e.target).forEach(countUp);
        io.unobserve(e.target);
      }
    },
    { rootMargin: '0px 0px -8% 0px', threshold: 0.08 }
  );
  targets.forEach((t) => io.observe(t));
} else {
  targets.forEach((t) => t.classList.add('is-in'));
}

/* ---- フォーム ---- */
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

const message = (field) => {
  const name = field.dataset.label || 'この項目';
  const value = field.type === 'checkbox' ? field.checked : field.value.trim();
  if (field.disabled) return '';
  if (field.required && !value) {
    if (field.type === 'checkbox') return field.dataset.msg || `${name}にチェックを入れてください`;
    if (field.tagName === 'SELECT') return `${name}を選択してください`;
    return `${name}を入力してください`;
  }
  if (field.type === 'email' && value && !EMAIL.test(value)) return 'メールアドレスの形式で入力してください';
  if (field.type === 'tel' && value && !/^[0-9+\-() 　]{9,}$/.test(value)) return '電話番号は数字とハイフンで入力してください';
  return '';
};

const validate = (field) => {
  const msg = message(field);
  const err = field.form.querySelector(`[data-err="${field.name}"]`);
  field.setAttribute('aria-invalid', msg ? 'true' : 'false');
  if (err) {
    err.textContent = msg;
    err.classList.toggle('is-on', Boolean(msg));
  }
  return !msg;
};

$$('form[data-form]').forEach((form) => {
  form.noValidate = true;
  const fields = $$('input:not([type=hidden]):not([name=bot-field]), select, textarea', form);
  const fail = $('[data-fail]', form);
  const done = $(`[data-done="${form.getAttribute('name')}"]`);
  const submit = $('button[type=submit]', form);

  /* 「まだアカウントがない」→ SNSアカウント欄を入力不要に */
  const none = $('[data-noaccount]', form);
  const acct = $('[name=sns_account]', form);
  if (none && acct) {
    const sync = () => {
      acct.disabled = none.checked;
      acct.required = !none.checked;
      if (none.checked) {
        acct.value = '';
        validate(acct);
      }
    };
    none.addEventListener('change', sync);
    sync();
  }

  fields.forEach((f) => {
    f.addEventListener('blur', () => validate(f));
    f.addEventListener('input', () => f.getAttribute('aria-invalid') === 'true' && validate(f));
    f.addEventListener('change', () => validate(f));
  });

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    fail?.classList.remove('is-on');
    const bad = fields.filter((f) => !validate(f));
    if (bad.length) {
      bad[0].focus();
      return;
    }
    const label = submit.innerHTML;
    submit.disabled = true;
    submit.textContent = '送信しています…';
    try {
      const body = new URLSearchParams(new FormData(form)).toString();
      const res = await fetch(form.getAttribute('action') || '/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body,
      });
      if (!res.ok) throw new Error(String(res.status));
      form.hidden = true;
      if (done) {
        done.classList.add('is-on');
        done.setAttribute('tabindex', '-1');
        done.focus({ preventScroll: true });
        done.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'center' });
      }
    } catch {
      fail?.classList.add('is-on');
      submit.disabled = false;
      submit.innerHTML = label;
    }
  });
});


/* ---- サービス詳細：スマホでは折りたたむ（PCは開いたまま） ---- */
if (window.matchMedia('(max-width: 899px)').matches) {
  $$('details.svc__d').forEach((d) => {
    const art = d.closest('.svc');
    if (!art || '#' + art.id !== location.hash) d.open = false;
  });
}

/* ---- ファーストビューの演出 ----
   1 登場前 → 2 iPhoneの登場 → 3 制作動画 → 4 実績の画面とデータカード → 3 → 4 …と繰り返す。
   data-scene は HeroStage.astro の中の小さなスクリプトが最初に付ける。
   付いていないとき（動きを減らす設定など）は、静止画のまま何もしない。 */
const stage = $('[data-stage]');
if (stage && stage.dataset.scene) {
  let video = $('video', stage);
  const nums = $$('[data-n]', stage);
  let scene = 1;
  let cycles = 0;
  let timer = 0;
  let onScreen = true;
  const active = () => onScreen && !document.hidden;
  const hold = () => ({ 1: 150, 2: 1600, 3: cycles ? 5600 : 3400, 4: 6800 })[scene];

  nums.forEach((el) => {
    el.style.display = 'inline-block';
    el.style.minWidth = `${el.textContent.length - 0.4}ch`;
    el.style.textAlign = 'right';
  });
  const count = () => {
    const start = performance.now() + 450;
    const tick = (now) => {
      const t = Math.min(1, Math.max(0, (now - start) / 1500));
      const eased = 1 - Math.pow(1 - t, 3);
      nums.forEach((el) => {
        el.textContent = Math.round(Number(el.dataset.n) * eased).toLocaleString('en-US');
      });
      if (t < 1 && scene === 4) requestAnimationFrame(tick);
      else nums.forEach((el) => (el.textContent = Number(el.dataset.n).toLocaleString('en-US')));
    };
    requestAnimationFrame(tick);
  };

  /* 動画の自動再生が止められる端末（iPhoneの低電力モードなど）では、同じ内容の動く画像に差し替える */
  const useImage = () => {
    if (!video || !video.dataset.fallback) return;
    const img = new Image();
    img.className = video.className;
    img.alt = '';
    img.decoding = 'async';
    img.src = video.dataset.fallback;
    video.replaceWith(img);
    video = null;
  };
  let checked = false;
  const play = () => {
    if (!video) return;
    const v = video;
    v.play()?.catch((err) => err?.name === 'NotAllowedError' && useImage());
    if (checked) return;
    checked = true;
    /* 再生を頼んで2.5秒たっても1コマも進んでいなければ、再生できない端末とみなす */
    setTimeout(() => {
      if (video !== v) return;
      if (active() && scene !== 4 && v.readyState >= 2 && v.currentTime === 0) useImage();
      else if (v.currentTime === 0) checked = false;
    }, 2500);
  };
  const restart = () => {
    if (!video) return;
    try {
      video.currentTime = 0;
    } catch {}
    play();
  };

  const next = () => {
    clearTimeout(timer);
    if (active()) timer = setTimeout(() => go(scene === 4 ? 3 : scene + 1), hold());
  };
  const go = (n) => {
    const from = scene;
    scene = n;
    stage.dataset.scene = String(n);
    if (n === 2 || (n === 3 && from === 4)) restart();
    if (n === 4) {
      cycles += 1;
      stage.classList.add('has-cards');
      count();
      setTimeout(() => scene === 4 && video?.pause(), 900);
    }
    next();
  };
  const sync = () => {
    stage.classList.toggle('is-paused', !active());
    if (active()) {
      if (scene === 2 || scene === 3) play();
      next();
    } else {
      clearTimeout(timer);
      video?.pause();
    }
  };
  new IntersectionObserver(([e]) => {
    onScreen = e.isIntersecting;
    sync();
  }).observe(stage);
  document.addEventListener('visibilitychange', sync);
  next();
}
