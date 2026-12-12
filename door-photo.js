/* =====================================================================
   door-photo.js : باب الدعوة بصورة واحدة، والباب نفسه ينفتح (ضلفتين تتحركان)
   تحتاج صورة وحدة: الباب مسكّر، بنفس مجلد index.html واسمها door.jpg
   (صورة عمودية 9:16، والباب بنصها تقريباً)
   لتشغيله: بـ index.html بدّل  <script src="door.js">  إلى  <script src="door-photo.js">
   ===================================================================== */
(function () {
  // ✏️ اسم الصورة
  const IMG = "door.jpg";

  // ✏️ مكان الباب نفسه داخل الصورة، بنسبة من الصورة (من 0 إلى 1):
  //    X = بُعد الباب عن اليسار، Y = بُعده عن الفوق، W = عرضه، H = ارتفاعه
  //    مثال: X:0.23 يعني الباب يبدأ بعد 23% من عرض الصورة.
  //    ما تعرف الأرقام؟ افتح الموقع بهالشكل  ...netlify.app/?tune  يبين مستطيل أحمر، وعدّل لحد ما يغطي الباب.
  const DOOR = { X: 0.23, Y: 0.20, W: 0.54, H: 0.64 };

  // ✏️ استدارة قمة الباب (نسبة من ارتفاع الباب). 0 = قمة مستقيمة، 0.28 تقريباً للقوس
  const ARCH = 0.28;

  const tune = location.search.includes("tune");
  const old = document.getElementById("intro");
  if (old) old.remove();

  const { X, Y, W, H } = DOOR;
  const pct = v => (v * 100) + "%";
  const a = ARCH * 100;

  const css = `
  #door-intro{position:fixed;inset:0;z-index:50;overflow:hidden;background:#efe0ea;transition:opacity .9s 2.2s}
  /* المسرح: نفس نسبة الصورة (9:16) ويغطي الشاشة كلها */
  #door-intro .stage{position:absolute;left:50%;top:50%;
    width:max(100vw,calc(100dvh*9/16));height:max(100dvh,calc(100vw*16/9));
    transform:translate(-50%,-50%);perspective:900px}
  #door-intro .zoom{position:absolute;inset:0;transform-origin:${pct(X + W / 2)} ${pct(Y + H / 2)};
    transition:transform 3s cubic-bezier(.5,0,.2,1) .9s;will-change:transform}
  #door-intro.open .zoom{transform:scale(3.4)}
  #door-intro .bg{position:absolute;inset:0;width:100%;height:100%;display:block}
  /* الضوء اللي ورا الباب */
  #door-intro .glow{position:absolute;left:${pct(X)};top:${pct(Y)};width:${pct(W)};height:${pct(H)};
    border-radius:50% 50% 0 0 / ${a}% ${a}% 0 0;
    background:radial-gradient(ellipse at 50% 60%,#fff 0,#ffeaf3 50%,#e9d7f5 100%);transition:transform 2s .4s}
  #door-intro.open .glow{transform:scale(1.04)}
  /* ضلفة الباب: نص الصورة بالضبط مقصوص من نفس الصورة */
  #door-intro .leaf{position:absolute;top:${pct(Y)};height:${pct(H)};width:${pct(W / 2)};overflow:hidden;
    transition:transform 2s cubic-bezier(.55,.05,.25,1)}
  #door-intro .leaf img{position:absolute;top:${pct(-Y / H)};width:${pct(2 / W)};height:${pct(1 / H)};max-width:none}
  #door-intro .L{left:${pct(X)};transform-origin:left center;border-radius:100% 0 0 0 / ${a}% 0 0 0}
  #door-intro .L img{left:${pct(-X / (W / 2))}}
  #door-intro .R{left:${pct(X + W / 2)};transform-origin:right center;border-radius:0 100% 0 0 / 0 ${a}% 0 0}
  #door-intro .R img{left:${pct(-(X + W / 2) / (W / 2))}}
  #door-intro.open .L{transform:rotateY(80deg)}
  #door-intro.open .R{transform:rotateY(-80deg)}
  ${tune ? "#door-intro .glow{outline:3px solid red}" : ""}
  #door-intro button{position:absolute;left:50%;bottom:max(36px,calc(env(safe-area-inset-bottom) + 24px));transform:translateX(-50%);
    font:700 1.1rem "Tajawal",sans-serif;padding:14px 36px;border:0;border-radius:40px;background:#5e3d86;color:#fff;
    cursor:pointer;box-shadow:0 6px 20px #0005;opacity:0;transition:opacity .4s}
  #door-intro.ready button{opacity:1}
  #door-intro.open button{opacity:0;pointer-events:none}
  #door-intro.open{opacity:0;pointer-events:none}
  @media (prefers-reduced-motion:reduce){#door-intro,#door-intro *{transition-duration:.01s!important;transition-delay:0s!important}}
  `;
  const style = document.createElement("style");
  style.textContent = css;
  document.head.append(style);

  const el = document.createElement("div");
  el.id = "door-intro";
  el.innerHTML =
    `<div class="stage"><div class="zoom">` +
      `<img class="bg" src="${IMG}" alt="">` +
      `<div class="glow"></div>` +
      `<div class="leaf L"><img src="${IMG}" alt=""></div>` +
      `<div class="leaf R"><img src="${IMG}" alt=""></div>` +
    `</div></div><button type="button">افتح الدعوة</button>`;
  document.body.prepend(el);

  // الزر يبين بعد ما الصورة تتحمّل
  const first = el.querySelector(".bg");
  const ready = () => el.classList.add("ready");
  first.complete ? ready() : (first.onload = first.onerror = ready);

  el.querySelector("button").onclick = () => {
    if (tune) return;                       // بوضع الضبط ما ينفتح
    el.classList.add("open");
    document.body.classList.remove("locked");
    setTimeout(() => el.remove(), 4400);
  };
})();
