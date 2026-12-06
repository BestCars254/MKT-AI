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
   iPhoneの中の動画は1本だけ（制作動画4本をつないだもの）で、途中で差し替えない。
   2本流すごとに動画を止め、その上に「分析結果」「締めの画面」を重ねて見せる。
   重ねる画面は最初から用意してあり、切り替えで動くのはその透明度だけ。
   data-scene は HeroStage.astro の中の小さなスクリプトが最初に付ける。
   付いていないとき（動きを減らす設定など）は、静止画のまま何もしない。 */
const stage = $('[data-stage]');
if (stage && stage.dataset.scene) {
  let media = $('[data-reel]', stage);
  const screen = media.parentNode;
  const SRC = { video: media.getAttribute('src'), poster: media.poster, loop: media.dataset.loop, anim: media.dataset.fallback };
  const stills = Object.fromEntries($$('[data-still]', stage).map((el) => [el.dataset.still, el]));
  const nums = $$('[data-n]', stage);
  const noEl = $('[data-no]', stage);
  const segs = $$('[data-seg]', stage);
  const CLIP = Number(stage.dataset.clip) || 3.6; // 動画1本の長さ（秒）
  const PER = Number(stage.dataset.per) || 2; // 何本流すごとに止めるか
  const PART = CLIP * PER;
  const PARTS = Math.max(1, Math.round(segs.length / PER));
  const ORDER = ['data', 'brand']; // 動画のあとに重ねる画面（順番に）
  const HOLD = { data: 7000, brand: 5200 }; // それぞれを見せる時間（ミリ秒）
  let part = 0; // いま流している（次に流す）区切り
  let view = '';
  let seq = 0;
  let timer = 0;
  let raf = 0;
  let onScreen = true;
  let blocked = false;
  let checked = false;
  const active = () => onScreen && !document.hidden;
  const isVideo = () => media.tagName === 'VIDEO';
  const setView = (name) => {
    view = name;
    stage.dataset.view = name;
    Object.entries(stills).forEach(([key, el]) => el.classList.toggle('is-on', key === name));
  };

  nums.forEach((el) => {
    el.style.display = 'inline-block';
    el.style.minWidth = `${el.textContent.length - 0.4}ch`;
    el.style.textAlign = 'right';
  });
  /* 数字を0から数え上げる。画面の入れ替えと重ならないよう少し遅れて始め、書き換えは1秒に30回までにする */
  const count = () => {
    const start = performance.now() + 700;
    let last = 0;
    nums.forEach((el) => (el.textContent = '0'));
    const tick = (now) => {
      if (view !== 'data') return nums.forEach((el) => (el.textContent = Number(el.dataset.n).toLocaleString('en-US')));
      const t = Math.min(1, Math.max(0, (now - start) / 1400));
      if (t < 1 && now - last < 32) return requestAnimationFrame(tick);
      last = now;
      const eased = 1 - Math.pow(1 - t, 3);
      nums.forEach((el) => {
        el.textContent = Math.round(Number(el.dataset.n) * eased).toLocaleString('en-US');
      });
      if (t < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  };
  /* 重ねる画面の画像は、出番の前に展開しておく */
  $$('[data-still] img', stage).forEach((img) => img.decode?.().catch(() => {}));

  /* 動画の自動再生が止められる端末（iPhoneの低電力モードなど）では、代わりの表示に一度だけ差し替える。
     まず、繰り返し用の動画を「画像」として置く（Safari はこれを動画と同じ滑らかさで自動再生する）。
     それが使えないブラウザでは「動く画像」にする。
     どちらも流しっぱなしにし、何本目かの表示は出さない（.is-img） */
  const useImage = () => {
    if (!isVideo()) return;
    blocked = true;
    cancelAnimationFrame(raf);
    const old = media;
    const make = (src, next) => {
      const img = new Image();
      img.className = old.className;
      img.alt = '';
      img.decoding = 'async';
      img.dataset.reel = src.endsWith('.mp4') ? 'loop' : 'anim';
      if (next) {
        img.onerror = () => {
          const el = make(next);
          img.replaceWith(el);
          media = el;
        };
      }
      img.src = src;
      return img;
    };
    media = SRC.loop ? make(SRC.loop, SRC.anim) : make(SRC.anim);
    old.replaceWith(media);
    old.removeAttribute('src');
    old.load(); // 読み込みかけの動画を止める
    stage.classList.add('is-img');
    if (view === 'video') hold(PART * 1000, toStill);
  };
  /* 代わりの表示になっているとき、動画をもう一度試す（低電力モードを切って戻ってきたとき、iPhoneを押したとき）。
     再生できたら、動画に戻す。できなければ、そのまま */
  let trying = false;
  const tryVideo = () => {
    if (!blocked || trying || !SRC.video) return;
    trying = true;
    const v = document.createElement('video');
    v.className = media.className;
    v.muted = true;
    v.defaultMuted = true;
    v.playsInline = true;
    v.setAttribute('muted', '');
    v.setAttribute('playsinline', '');
    v.tabIndex = -1;
    v.dataset.reel = '';
    v.dataset.loop = SRC.loop || '';
    v.dataset.fallback = SRC.anim || '';
    if (SRC.poster) v.poster = SRC.poster;
    v.preload = 'auto';
    v.style.visibility = 'hidden';
    v.src = SRC.video;
    const drop = () => {
      trying = false;
      v.removeAttribute('src');
      v.load();
      v.remove();
    };
    const timeout = setTimeout(drop, 6000);
    screen.insertBefore(v, media);
    try {
      v.currentTime = part * PART;
    } catch {}
    const done = v.play();
    if (!done) return clearTimeout(timeout), drop();
    done
      .then(() => {
        clearTimeout(timeout);
        if (!trying) return;
        trying = false;
        const old = media;
        media = v;
        v.style.visibility = '';
        old.onerror = null;
        old.remove();
        old.removeAttribute('src');
        blocked = false;
        checked = true;
        stage.classList.remove('is-img');
        if (view === 'video' && active()) {
          clearTimeout(timer);
          loop();
        } else v.pause();
      })
      .catch(() => {
        clearTimeout(timeout);
        if (trying) drop();
      });
  };
  /* アプリから戻ってきたとき、画面の中身を描き直させる（Safari が描画を落としたままにすることがある） */
  const repaint = () => {
    screen.style.display = 'none';
    void screen.offsetHeight;
    screen.style.display = '';
  };

  /* 何本目かの数字と、進み具合の線。動画の再生位置から計算するので、動画とずれない */
  let lastNo = '';
  let painted = 0;
  const paint = (t, now) => {
    if (now - painted < 66) return;
    painted = now;
    const n = Math.min(segs.length - 1, Math.max(0, Math.floor((t - 0.25) / CLIP)));
    const no = String(n + 1).padStart(2, '0');
    if (no !== lastNo) noEl.textContent = lastNo = no;
    segs.forEach((el, k) => {
      const f = Math.min(1, Math.max(0, (t - k * CLIP) / CLIP)).toFixed(3);
      if (el.dataset.f !== f) el.style.transform = `scaleX(${(el.dataset.f = f)})`;
    });
  };
  const loop = () => {
    cancelAnimationFrame(raf);
    if (!isVideo()) return;
    const end = (part + 1) * PART;
    const step = (now) => {
      if (view !== 'video' || !active() || !isVideo()) return;
      const t = media.currentTime;
      paint(t, now);
      if (t >= end - 0.05 || media.ended) return toStill();
      raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
  };
  const hold = (ms, fn) => {
    clearTimeout(timer);
    timer = setTimeout(fn, ms);
  };

  /* 重ねていた画面を消して、動画を見せる */
  const reveal = (id) => {
    if (id !== seq) return;
    seq += 1;
    setView('video');
    if (isVideo()) loop();
    else hold(PART * 1000, toStill);
  };
  /* 動画の続きを流す。wait のときは、再生が始まってから画面を切り替える */
  const play = (wait) => {
    clearTimeout(timer);
    const id = (seq += 1);
    if (!isVideo()) return reveal(id);
    const el = media;
    /* 再生位置が、これから流す区切りの外にあるときは合わせ直す */
    if (el.currentTime < part * PART - 0.1 || el.currentTime >= (part + 1) * PART - 0.1) {
      try {
        el.currentTime = part * PART;
      } catch {}
    }
    el.play()?.catch((err) => {
      if (err?.name !== 'NotAllowedError') return;
      useImage();
      reveal(id);
    });
    if (!checked) {
      checked = true;
      /* 再生を頼んで2.5秒たっても1コマも進んでいなければ、再生できない端末とみなす */
      setTimeout(() => {
        if (media !== el) return;
        if (active() && view === 'video' && el.readyState >= 2 && el.currentTime === 0) useImage();
        else if (el.currentTime === 0) checked = false;
      }, 2500);
    }
    if (!wait) return reveal(id);
    const go = () => {
      el.removeEventListener('playing', go);
      reveal(id);
    };
    el.addEventListener('playing', go);
    hold(1500, go);
  };
  /* 動画を止めて、その上に分析結果／締めの画面を重ねる */
  const toStill = () => {
    cancelAnimationFrame(raf);
    seq += 1;
    const name = ORDER[part % ORDER.length];
    part = (part + 1) % PARTS;
    if (isVideo()) {
      const el = media;
      const from = part * PART;
      el.pause();
      /* 隠れているあいだに、次に流す位置へ合わせておく */
      setTimeout(() => {
        if (view !== name || media !== el) return;
        try {
          el.currentTime = from;
        } catch {}
      }, 1300);
    }
    setView(name);
    if (name === 'data' && !blocked) count();
    hold(HOLD[name], () => play(true));
  };
  const enter = () => {
    play(false);
    stage.dataset.scene = '2';
    setTimeout(() => (stage.dataset.scene = '3'), 1700);
  };
  let wasHidden = false;
  const sync = () => {
    const back = wasHidden && !document.hidden; // ほかのアプリやタブから戻ってきた
    wasHidden = document.hidden;
    stage.classList.toggle('is-paused', !active());
    clearTimeout(timer);
    if (back && view) {
      repaint();
      tryVideo();
    }
    if (!active()) {
      cancelAnimationFrame(raf);
      if (isVideo()) media.pause();
    } else if (!view) hold(150, enter);
    else if (view !== 'video') hold(HOLD[view], () => play(true));
    else if (isVideo()) {
      media.play()?.catch(() => {});
      loop();
    } else hold(PART * 1000, toStill);
  };

  /* iPhoneを押すと、次の画面に切り替える */
  stage.addEventListener('click', (e) => {
    if (!view || !e.target.closest('.iph')) return;
    tryVideo(); // 押した操作のなかでなら、低電力モードでも動画を再生できる
    if (view === 'video') toStill();
    else play(true);
  });

  /* マウスで見ているときは、ポインターの位置に合わせてiPhoneを少しだけ傾ける */
  const hero = stage.closest('.hero');
  if (hero && matchMedia('(hover: hover) and (pointer: fine)').matches) {
    let moving = 0;
    hero.addEventListener('pointermove', (e) => {
      if (moving) return;
      moving = requestAnimationFrame(() => {
        moving = 0;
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

  /* 確認用：アドレスの末尾に #check を付けて開くと、再生の方式とコマ数を画面の上に出す */
  if (location.hash === '#check') {
    const box = document.createElement('p');
    box.style.cssText = 'position:fixed;z-index:999;left:8px;top:80px;margin:0;padding:6px 8px;font:12px/1.5 monospace;color:#fff;background:rgba(0,0,0,.8);border-radius:6px;white-space:pre;pointer-events:none';
    document.body.append(box);
    let frames = 0;
    let slow = 0;
    let prev = performance.now();
    let mark = prev;
    let fps = 0;
    const tick = (now) => {
      frames += 1;
      if (now - prev > 50) slow += 1;
      prev = now;
      if (now - mark >= 1000) {
        fps = Math.round((frames * 1000) / (now - mark));
        frames = 0;
        mark = now;
        const mode = isVideo() ? 'video' : `img-${media.dataset.reel}`;
        const t = isVideo() ? media.currentTime.toFixed(1) : '-';
        box.textContent = `mode ${mode}  view ${view}\nfps ${fps}  slow ${slow}  t ${t}\n${innerWidth}x${innerHeight} @${devicePixelRatio}`;
      }
      requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }

  new IntersectionObserver(([e]) => {
    onScreen = e.isIntersecting;
    sync();
  }).observe(stage);
  document.addEventListener('visibilitychange', sync);
  /* 「戻る」で前の表示がそのまま復元されたときも、描き直す */
  addEventListener('pageshow', (e) => {
    if (!e.persisted || !view) return;
    repaint();
    tryVideo();
  });
  sync();
}
