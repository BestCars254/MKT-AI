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
   1 登場前 → 2 iPhoneの登場 → 3 再生中。
   再生中は、制作動画を2本流すごとに分析結果をはさみ、これを繰り返す。
   data-scene は HeroStage.astro の中の小さなスクリプトが最初に付ける。
   付いていないとき（動きを減らす設定など）は、静止画のまま何もしない。 */
const stage = $('[data-stage]');
if (stage && stage.dataset.scene) {
  const slides = $$('[data-slide]', stage);
  const clips = slides.filter((el) => el.dataset.slide !== 'data');
  const rows = $$('[data-clip]', stage);
  const nums = $$('[data-n]', stage);
  const CLIP = 3600;
  const DATA = 7200;
  /* 再生の順番。例：0, 1, data, 2, 3, data */
  const order = [];
  clips.forEach((_, i) => {
    order.push(i);
    if (i % 2 === 1 || i === clips.length - 1) order.push('data');
  });
  let pos = -1;
  let timer = 0;
  let onScreen = true;
  let blocked = false;
  let checked = false;
  const active = () => onScreen && !document.hidden;
  stage.style.setProperty('--dur', `${CLIP}ms`);

  nums.forEach((el) => {
    el.style.display = 'inline-block';
    el.style.minWidth = `${el.textContent.length - 0.4}ch`;
    el.style.textAlign = 'right';
  });
  const count = () => {
    const start = performance.now() + 500;
    const tick = (now) => {
      const t = Math.min(1, Math.max(0, (now - start) / 1500));
      const eased = 1 - Math.pow(1 - t, 3);
      nums.forEach((el) => {
        el.textContent = Math.round(Number(el.dataset.n) * eased).toLocaleString('en-US');
      });
      if (t < 1 && stage.dataset.view === 'data') requestAnimationFrame(tick);
      else nums.forEach((el) => (el.textContent = Number(el.dataset.n).toLocaleString('en-US')));
    };
    requestAnimationFrame(tick);
  };

  /* 動画の自動再生が止められる端末（iPhoneの低電力モードなど）では、同じ内容の動く画像に差し替える */
  const toImage = (i) => {
    const el = clips[i];
    if (!el || el.tagName !== 'VIDEO' || !el.dataset.fallback) return;
    const img = new Image();
    img.className = el.className;
    img.alt = '';
    img.decoding = 'async';
    img.dataset.slide = el.dataset.slide;
    img.src = el.dataset.fallback;
    el.replaceWith(img);
    clips[i] = img;
    slides[slides.indexOf(el)] = img;
  };
  /* 次に流す動画は、出番の少し前に読み込みを始める（最初から全部は読み込まない） */
  const prepare = (i) => {
    const el = clips[i];
    if (!el || el.tagName !== 'VIDEO') return;
    if (blocked) return toImage(i);
    if (el.getAttribute('src')) return;
    el.poster = el.dataset.poster;
    el.preload = 'auto';
    el.src = el.dataset.src;
  };
  const play = (i) => {
    prepare(i);
    const el = clips[i];
    if (!el || el.tagName !== 'VIDEO') return;
    try {
      el.currentTime = 0;
    } catch {}
    el.play()?.catch((err) => {
      if (err?.name !== 'NotAllowedError') return;
      blocked = true;
      toImage(i);
    });
    if (checked) return;
    checked = true;
    /* 再生を頼んで2.5秒たっても1コマも進んでいなければ、再生できない端末とみなす */
    setTimeout(() => {
      if (clips[i] !== el) return;
      if (active() && order[pos] === i && el.readyState >= 2 && el.currentTime === 0) {
        blocked = true;
        toImage(i);
      } else if (el.currentTime === 0) checked = false;
    }, 2500);
  };

  /* 画面の切り替え方。動画から動画へは、リールをめくるように下から上へ送る（swipe）。
     動画と分析結果のあいだは、重ねてゆっくり入れ替える（fade） */
  const show = (id) => {
    const from = slides.find((el) => el.classList.contains('is-on'));
    const to = slides.find((el) => el.dataset.slide === String(id));
    stage.dataset.view = id === 'data' ? 'data' : 'video';
    rows.forEach((el) => el.classList.remove('is-on'));
    if (from !== to) {
      stage.dataset.fx = from && from.dataset.slide !== 'data' && id !== 'data' ? 'swipe' : 'fade';
      slides.forEach((el) => el.classList.remove('is-out', 'is-pre'));
      to.classList.add('is-pre');
    }
    void stage.offsetWidth; // 入ってくる画面の出発点と、進み具合の線の出発点を確定させる
    if (from !== to) {
      from?.classList.replace('is-on', 'is-out');
      to.classList.replace('is-pre', 'is-on');
    }
    rows.forEach((el) => el.classList.toggle('is-on', el.dataset.clip === String(id)));
    if (id === 'data') count();
    else play(id);
    /* 前の動画は、切り替えが終わってから止める */
    setTimeout(() => {
      clips.forEach((el, i) => order[pos] !== i && el.pause?.());
    }, 1500);
    /* 次の動画の準備 */
    const upcoming = order.slice(pos + 1).concat(order).find((n) => n !== 'data' && n !== id);
    if (upcoming != null) setTimeout(() => prepare(upcoming), 700);
  };
  const run = (p) => {
    clearTimeout(timer);
    const first = pos < 0;
    pos = p % order.length;
    if (first) {
      stage.dataset.scene = '2';
      setTimeout(() => (stage.dataset.scene = '3'), 1700);
    }
    const id = order[pos];
    show(id);
    timer = setTimeout(() => run(pos + 1), (id === 'data' ? DATA : CLIP) + (first ? 900 : 0));
  };
  const sync = () => {
    stage.classList.toggle('is-paused', !active());
    clearTimeout(timer);
    if (!active()) return clips.forEach((el) => el.pause?.());
    if (pos < 0) timer = setTimeout(() => run(0), 150);
    else run(pos);
  };

  /* 見出しや動画の名前を押すとその画面に、iPhoneを押すと次の画面に切り替える */
  stage.addEventListener('click', (e) => {
    if (pos < 0) return;
    const row = e.target.closest('[data-clip]');
    const tab = e.target.closest('[data-go]');
    const cur = order[pos];
    if (row) return run(order.indexOf(Number(row.dataset.clip)));
    if (e.target.closest('.iph')) return run(pos + 1);
    if (!tab) return;
    if (tab.dataset.go === 'data' && cur !== 'data') run(order.indexOf('data', pos));
    if (tab.dataset.go === 'video' && cur === 'data') run(pos + 1);
  });

  /* マウスで見ているときは、ポインターの位置に合わせてiPhoneを少しだけ傾ける */
  const hero = stage.closest('.hero');
  if (hero && matchMedia('(hover: hover) and (pointer: fine)').matches) {
    let raf = 0;
    hero.addEventListener('pointermove', (e) => {
      if (raf) return;
      raf = requestAnimationFrame(() => {
        raf = 0;
        const r = stage.getBoundingClientRect();
        const clamp = (n) => Math.max(-1, Math.min(1, n));
        stage.style.setProperty('--mx', clamp((e.clientX - (r.left + r.width * 0.7)) / (innerWidth * 0.5)).toFixed(3));
        stage.style.setProperty('--my', clamp((e.clientY - (r.top + r.height / 2)) / (innerHeight * 0.5)).toFixed(3));
      });
    });
    hero.addEventListener('pointerleave', () => {
      stage.style.setProperty('--mx', 0);
      stage.style.setProperty('--my', 0);
    });
  }

  new IntersectionObserver(([e]) => {
    onScreen = e.isIntersecting;
    sync();
  }).observe(stage);
  document.addEventListener('visibilitychange', sync);
  sync();
}
