/* =====================================================================
   door.js : باب الدعوة الجديد (يستبدل الباب القديم)
   - باب خشب منقوش بقوس حجري وورد بنفسجي، ينفتح للداخل وتدخل منه للدعوة.
   - لازم يكون بنفس مجلد index.html، وبـ index.html سطر واحد قبل </body>:
         <script src="door.js"></script>
   ===================================================================== */
(function () {
  // نحذف الباب القديم (إذا موجود)
  const old = document.getElementById("intro");
  if (old) old.remove();

  // ---------- 1) الستايل ----------
  // ✏️ تكدر تغيّر ألوان الخشب هنا: #7a4520 (غامق) و #a2672f (فاتح)
  const swirl = "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 60 120'%3E%3Cg fill='none' stroke-linecap='round'%3E%3Cpath d='M30 116C30 92 9 88 14 66C19 46 41 52 36 32C33 18 21 14 26 5' stroke='%232f1707' stroke-width='3' opacity='.55'/%3E%3Cpath d='M30 116C30 92 9 88 14 66C19 46 41 52 36 32C33 18 21 14 26 5' stroke='%23e0a566' stroke-width='1.2' opacity='.7' transform='translate(-1 -1)'/%3E%3Cpath d='M14 66C4 62 4 50 12 50M36 32C48 30 50 18 42 16M30 100C42 98 46 88 40 84' stroke='%232f1707' stroke-width='2.4' opacity='.5'/%3E%3C/g%3E%3C/svg%3E\")";

  const css = `
  #door-intro{position:fixed;inset:0;z-index:50;overflow:hidden;display:flex;flex-direction:column;align-items:center;justify-content:center;
    background:linear-gradient(#fdf3f7,#f3e3ee 60%,#e7d9ea);transition:opacity .9s 1.7s}
  #door-intro .t{font-family:"Aref Ruqaa",serif;font-size:1.6rem;color:#5e3d86;margin:0 0 22px;text-align:center;line-height:1.5}
  #door-intro .scene{position:relative;--w:min(68vw,290px);width:var(--w);height:calc(var(--w)*1.7);
    transition:transform 2.2s cubic-bezier(.5,0,.2,1) .7s;will-change:transform}
  #door-intro.open .scene{transform:scale(3.4)}

  /* القوس الحجري */
  #door-intro .arch{position:absolute;inset:0;border-radius:calc(var(--w)/2) calc(var(--w)/2) 0 0;
    background:repeating-linear-gradient(90deg,#0000 0 31px,#7a5a3a33 31px 32px),linear-gradient(90deg,#c3a583,#e8d3b4 50%,#c0a080);
    box-shadow:inset 0 0 22px #7a5a3a66,0 10px 24px #0003}
  #door-intro .step{position:absolute;left:-14%;right:-14%;bottom:-16px;height:18px;border-radius:4px;
    background:linear-gradient(#dcc4a2,#b99b78);box-shadow:0 8px 16px #0003}

  /* فتحة الباب (اللي ورا الأبواب ضوء) */
  #door-intro .doorway{position:absolute;inset:16px 16px 0;border-radius:calc(var(--w)/2 - 16px) calc(var(--w)/2 - 16px) 0 0;
    overflow:hidden;perspective:720px;background:#fff}
  #door-intro .glow{position:absolute;inset:0;background:radial-gradient(ellipse at 50% 55%,#fff 0,#ffeaf3 45%,#e7d6f5 100%);
    transition:transform 2s .3s}
  #door-intro.open .glow{transform:scale(1.5)}

  /* الأبواب */
  #door-intro .d{position:absolute;top:0;bottom:0;width:50%;transition:transform 1.8s cubic-bezier(.55,.05,.25,1);
    background:repeating-linear-gradient(90deg,#0000 0 6px,#0000000d 6px 7px),linear-gradient(90deg,#7a4520,#a2672f 42%,#8a5226);
    box-shadow:inset 0 0 28px #2f170799}
  #door-intro .l{left:0;transform-origin:left center}
  #door-intro .r{right:0;transform-origin:right center}
  #door-intro.open .l{transform:rotateY(78deg)}
  #door-intro.open .r{transform:rotateY(-78deg)}
  #door-intro .d i{position:absolute;left:13%;right:13%;border:3px solid #54300f;background-color:#8f562a;
    box-shadow:inset 0 0 12px #000a,0 0 0 2px #d09a6099}
  #door-intro .p1{top:5%;height:44%;border-radius:60px 60px 6px 6px;background-image:${swirl};background-size:contain;background-position:center;background-repeat:no-repeat}
  #door-intro .p2{top:52%;height:12%;border-radius:6px}
  #door-intro .p3{top:67%;height:28%;border-radius:6px;background-image:${swirl};background-size:contain;background-position:center;background-repeat:no-repeat}
  #door-intro .d::after{content:"";position:absolute;top:52%;width:12px;height:12px;border-radius:50%;background:#e0bd72;box-shadow:0 0 6px #0009}
  #door-intro .l::after{right:5px}#door-intro .r::after{left:5px}

  /* الورد والأوراق (تنولد بالـ JS) */
  #door-intro .f{position:absolute;display:block;border-radius:50%;pointer-events:none}

  #door-intro button{position:absolute;bottom:max(36px,calc(env(safe-area-inset-bottom) + 24px));font:700 1.1rem "Tajawal",sans-serif;
    padding:14px 36px;border:0;border-radius:40px;background:#5e3d86;color:#fff;cursor:pointer;box-shadow:0 6px 20px #0004;transition:opacity .3s}
  #door-intro.open button{opacity:0;pointer-events:none}
  #door-intro.open{opacity:0;pointer-events:none}
  @media (prefers-reduced-motion:reduce){#door-intro,#door-intro *{transition-duration:.01s!important;transition-delay:0s!important}}
  `;
  const style = document.createElement("style");
  style.textContent = css;
  document.head.append(style);

  // ---------- 2) الهيكل ----------
  const el = document.createElement("div");
  el.id = "door-intro";
  const names = (typeof CONFIG !== "undefined") ? CONFIG.groomName + " و" + CONFIG.brideName : "";
  const half = c => `<div class="d ${c}"><i class="p1"></i><i class="p2"></i><i class="p3"></i></div>`;
  el.innerHTML =
    `<p class="t">دعوة زفاف<br>${names}</p>` +
    `<div class="scene"><div class="step"></div><div class="arch"></div>` +
    `<div class="doorway"><div class="glow"></div>${half("l")}${half("r")}</div></div>` +
    `<button type="button">افتح الدعوة</button>`;
  document.body.prepend(el);

  // ---------- 3) ورد بنفسجي حول القوس ----------
  const scene = el.querySelector(".scene");
  const W = scene.offsetWidth, H = scene.offsetHeight, R = W / 2;
  let seed = 7;                                  // رقم ثابت حتى الشكل يبقى نفسه كل مرة
  const rnd = () => { seed |= 0; seed = seed + 0x6D2B79F5 | 0; let t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
  const side = H - R, total = 2 * side + Math.PI * R;
  function pointOnFrame(u) {                     // نقطة على حدود القوس (جانب يسار، قوس، جانب يمين)
    let s = u * total;
    if (s < side) return [0, H - s];
    s -= side;
    if (s < Math.PI * R) { const a = s / R; return [R - R * Math.cos(a), R - R * Math.sin(a)]; }
    s -= Math.PI * R;
    return [W, R + s];
  }
  const leafCols = ["#5f8f4a", "#4a7a3c", "#7aa35c"];
  const blossomCols = ["#b58be0", "#9b6fd1", "#c9a6ee", "#e0c8f5"];
  const frag = document.createDocumentFragment();
  function add(count, make) {
    for (let n = 0; n < count; n++) {
      const [x, y] = pointOnFrame(rnd());
      if (y > H * 0.72 && rnd() < 0.5) continue;               // أقل ورد تحت
      const i = document.createElement("i");
      i.className = "f";
      make(i, x + (rnd() - .5) * 36, y + (rnd() - .5) * 30);
      frag.append(i);
    }
  }
  add(110, (i, x, y) => {                                      // الأوراق أول (تحت الورد)
    const w = 13 + rnd() * 6;
    i.style.cssText = `left:${x}px;top:${y}px;width:${w}px;height:${w * .55}px;background:${leafCols[rnd() * 3 | 0]};transform:rotate(${rnd() * 180}deg);border-radius:60% 40%`;
  });
  add(230, (i, x, y) => {                                      // الورد
    const s = 7 + rnd() * 5;
    i.style.cssText = `left:${x}px;top:${y}px;width:${s}px;height:${s}px;background:${blossomCols[rnd() * 4 | 0]};box-shadow:0 1px 1px #4a2d7a66`;
  });
  scene.append(frag);

  // ---------- 4) فتح الباب ----------
  el.querySelector("button").onclick = () => {
    el.classList.add("open");
    document.body.classList.remove("locked");
    setTimeout(() => el.remove(), 3200);
  };
})();
