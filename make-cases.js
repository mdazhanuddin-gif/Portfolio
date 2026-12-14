// Generates every case-study page from the shared case-page head (taken from metromax.html's original head,
// cached in case-head.html on first run) plus the content modules in ./cases/*.js.
// Usage: node make-cases.js            (writes pages/<id>.html for every module in ./cases)
const fs = require('fs'), path = require('path');
const dir = path.join(__dirname, 'pages');
const headCache = path.join(__dirname, 'case-head.html');
if (!fs.existsSync(headCache)) {
  const base = fs.readFileSync(path.join(dir, 'metromax.html'), 'utf8');
  fs.writeFileSync(headCache, JSON.stringify({
    head: base.slice(0, base.indexOf('</head>')),
    header: base.slice(base.indexOf('<a class="skip"'), base.indexOf('<main')),
    footer: base.slice(base.indexOf('<footer')),
  }));
}
const { head, header, footer } = JSON.parse(fs.readFileSync(headCache, 'utf8'));

const extraStyle = `<style>
.case-page .facts{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:0;margin:0;border-block:1px solid var(--line)}
.case-page .facts div{padding:1rem 1rem 1rem 0}
.case-page .facts div+div{padding-left:1rem;border-left:1px solid var(--line)}
.case-page .facts dt{font-size:.72rem;letter-spacing:.08em;text-transform:uppercase;color:var(--muted)}
.case-page .facts dd{margin:.3rem 0 0;color:var(--ink);line-height:1.35}
.case-page .question{font-family:var(--display);font-size:clamp(1.6rem,3.2vw,2.45rem);line-height:1.18;letter-spacing:-.03em;color:var(--ink);max-width:30ch;margin:1.2rem 0}
.case-page .kicker{display:block;margin-bottom:.6rem;font:600 .74rem/1.3 var(--sans);letter-spacing:.09em;text-transform:uppercase;color:var(--muted)}
.case-page .decision{border-top:1px solid var(--line);padding-top:clamp(1.5rem,4vw,2.5rem)}
.case-page .why{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:1rem;margin:1.4rem 0 0}
.case-page .why div{background:var(--paper);border:1px solid var(--line);padding:1rem}
.case-page .why h3{font:600 .76rem/1.3 var(--sans)!important;letter-spacing:.08em!important;text-transform:uppercase;color:var(--muted);margin:0 0 .5rem}
.case-page .why p{margin:0;font-size:.96rem}
.case-page .fig-pair{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:1rem;margin-top:2rem}
.case-page .fig-pair figure{margin:0}
.case-page .fig-pair figcaption{display:block}
.case-page .tall-crop img{aspect-ratio:1.39;object-fit:cover;object-position:top}
.case-page .illustration{border:1px dashed var(--strong-line);background:var(--paper);padding:clamp(1rem,3vw,2rem)}
.case-page .illustration svg{display:block;width:100%;height:auto}
.case-page .plain-list{margin:1rem 0 0;padding-left:1.1rem;color:var(--muted)}
.case-page .plain-list.cols{columns:2;column-gap:2rem}
.case-page .plain-list li{margin-bottom:.4rem;break-inside:avoid}
.case-page .plain-list strong{color:var(--ink);font-weight:600}
.case-page .storyboard.four{grid-template-columns:repeat(4,minmax(0,1fr))}
.case-page .storyboard li{counter-increment:step}
.case-page .storyboard li h3::before{content:counter(step,decimal-leading-zero) "  ";color:var(--muted);font:500 .8rem var(--sans);vertical-align:middle;margin-right:.35rem}
.case-page .storyboard{counter-reset:step}
.case-page .results{display:grid;grid-template-columns:repeat(auto-fit,minmax(13rem,1fr));gap:1rem;margin-top:1.4rem;padding:0;list-style:none}
.case-page .results li{border-top:2px solid var(--accent);padding-top:.8rem}
.case-page .results b{display:block;font-family:var(--display);font-weight:400;font-size:clamp(1.6rem,3vw,2.3rem);line-height:1.1;color:var(--ink)}
.case-page .results span{color:var(--muted);font-size:.94rem}
.case-page main,.case-page .site-footer{width:min(100% - 2 * var(--gutter),86rem);max-width:none}
.case-page .chapter{max-width:none}
.case-page main section>p,.case-page main section>ul,.case-page .case-note p{max-width:68ch}
@media(max-width:700px){.case-page main,.case-page .site-footer{width:calc(100% - 1rem)}.case-page main>:not(.case-hero){padding-inline:.65rem}.case-page .site-footer{padding-inline:.65rem}}
.case-hero{position:relative;isolation:isolate;overflow:hidden;width:100%;margin:1.5rem 0 0;border-radius:clamp(14px,1.6vw,22px);display:grid;grid-template-columns:minmax(0,.82fr) minmax(0,1.18fr);align-items:center;gap:clamp(1rem,3vw,3rem);min-height:clamp(30rem,44vw,44rem);padding:clamp(1.6rem,4.5vw,4.5rem);color:#f5f4f0;background:radial-gradient(60% 75% at 74% 48%,color-mix(in srgb,var(--t2) 55%,transparent),transparent 70%),radial-gradient(40% 50% at 8% 100%,color-mix(in srgb,var(--t2) 22%,transparent),transparent 70%),linear-gradient(140deg,var(--t1) 10%,#040506 92%);box-shadow:0 0 0 1px #ffffff14 inset,0 40px 80px -40px #000}
.case-hero::before{content:"";position:absolute;inset:0;z-index:-1;pointer-events:none;opacity:.55;background:radial-gradient(1.5px 1.5px at 12% 22%,#fff8,transparent),radial-gradient(1px 1px at 31% 71%,#fff6,transparent),radial-gradient(2px 2px at 47% 12%,#fff5,transparent),radial-gradient(1px 1px at 58% 88%,#fff7,transparent),radial-gradient(1.5px 1.5px at 83% 9%,#fff6,transparent),radial-gradient(1px 1px at 92% 64%,#fff8,transparent),radial-gradient(2px 2px at 22% 46%,#fff3,transparent),radial-gradient(1px 1px at 71% 35%,#fff5,transparent)}
.case-hero::after{content:"";position:absolute;inset:0;z-index:-1;pointer-events:none;background:linear-gradient(90deg,#0000 55%,#0000),linear-gradient(0deg,#0006,#0000 30%)}
.case-hero .hero-copy{position:relative;z-index:2;display:flex;flex-direction:column;gap:1rem;align-self:stretch;justify-content:center}
.case-hero .hero-label{margin:0;font:600 .74rem/1.3 var(--sans);letter-spacing:.12em;text-transform:uppercase;color:color-mix(in srgb,var(--t2) 45%,#fff)}
.case-hero h1{margin:0;font-family:var(--display);font-weight:400;font-size:clamp(2.5rem,5.2vw,5rem);line-height:1;letter-spacing:-.045em;color:#fff;max-width:12ch;text-wrap:balance}
.case-hero .lead{margin:0;font-size:clamp(1rem,1.35vw,1.2rem);line-height:1.5;color:#ffffffc7;max-width:34ch}
.case-hero .hero-tag{margin-top:auto;display:inline-flex;align-items:center;gap:.6rem;font-size:.78rem;color:#ffffffa6;padding-top:1.5rem}
.case-hero .hero-tag::before{content:"";width:1.6rem;height:1.6rem;border-radius:6px;border:1px solid #ffffff40;background:linear-gradient(135deg,#ffffff26,#ffffff05)}
.hero-stage{position:relative;align-self:stretch;min-height:clamp(20rem,34vw,34rem);perspective:1800px}
.hero-stack{position:absolute;inset:0;transform:rotateY(-13deg) rotateX(5deg) rotateZ(-1deg);transform-style:preserve-3d}
.hs{position:absolute;margin:0;border-radius:clamp(7px,.8vw,11px);overflow:hidden;background:#0d0f12;box-shadow:0 0 0 1px #ffffff26,0 40px 70px -24px #000d,0 12px 24px -12px #000a}
.hs-bar{display:flex;gap:5px;align-items:center;height:clamp(12px,1.2vw,18px);padding:0 9px;background:linear-gradient(#24272d,#1a1c20);border-bottom:1px solid #000}
.hs-bar i{width:6px;height:6px;border-radius:50%;background:#ffffff38}
.hs img,.hs svg{display:block;width:100%;aspect-ratio:16/10;object-fit:cover;object-position:top}
.hs svg{background:#0e0e0c}
.hs-1{width:64%;right:0;top:2%;opacity:.92;transform:translateZ(-60px)}
.hs-2{width:76%;left:0;top:24%;z-index:2;transform:translateZ(20px)}
.hs-3{width:38%;right:3%;bottom:2%;z-index:3;transform:translateZ(80px)}
.hero-stack.single .hs-2{width:94%;left:3%;top:12%}
.hs-tag{position:absolute;left:10px;bottom:10px;padding:.25rem .55rem;border-radius:999px;background:#000b;color:#fff;font-size:.7rem;letter-spacing:.04em}
html.case-motion .hs{animation:hs-in 1s cubic-bezier(.2,.75,.25,1) both}
html.case-motion .hs-1{animation-delay:.1s}html.case-motion .hs-2{animation-delay:.22s}html.case-motion .hs-3{animation-delay:.36s}
html.case-motion .case-hero .hero-copy>*{animation:hc-in .8s cubic-bezier(.2,.75,.25,1) both}
html.case-motion .case-hero .hero-copy>:nth-child(2){animation-delay:.08s}html.case-motion .case-hero .hero-copy>:nth-child(3){animation-delay:.16s}
@keyframes hs-in{from{opacity:0;translate:0 40px}}
@keyframes hc-in{from{opacity:0;translate:0 18px}}
@media(hover:hover){.case-hero .hero-stack{transition:transform 1.2s cubic-bezier(.2,.75,.25,1)}.case-hero:hover .hero-stack{transform:rotateY(-8deg) rotateX(3deg) rotateZ(-.5deg)}}
@media(max-width:820px){.case-hero{grid-template-columns:1fr;min-height:0;padding:1.5rem 1.25rem 1.75rem}.hero-stage{min-height:0;aspect-ratio:1.25;order:2}.case-hero .hero-tag{padding-top:.25rem;margin-top:0}.case-hero h1{max-width:none}}
@media(prefers-reduced-motion:reduce){.case-hero .hero-stack,.case-hero:hover .hero-stack{transition:none}}
@media print{.case-hero{background:#111}}
html{touch-action:manipulation;-webkit-tap-highlight-color:transparent}
/* sentence-case labels */
.case-hero .hero-label,.case-page .facts dt,.case-page .kicker,.rs-work-title,.rs-related>span,.rs .rs-group h3,.rs-when em{text-transform:none!important;letter-spacing:.01em!important}
.case-page .facts dt{font-size:.82rem}
.case-hero .hero-label{font-size:.84rem}
.rs-work a::before{box-shadow:0 0 0 3px color-mix(in srgb,var(--c) 22%,transparent)}
/* stacked layout: heading above its content, content across the full width */
.case-page main section .sec-head h2{margin:0 0 1.25rem}
.case-page main>section:not(.glance)>:is(p,ul,ol,.question),.case-page .case-note p{max-width:none}
.case-page main>section:not(.glance)>p{font-size:1.06rem;line-height:1.7}
.rs-summary p,.rs-points{max-width:none!important}
.rs-role,.rs-edu{grid-template-columns:1fr!important;gap:.35rem!important}
.rs-role .rs-when,.rs-edu .rs-when{flex-direction:row!important;align-items:center;gap:.75rem}
.rs-cols{display:block!important}
.rs-cols>div+div{margin-top:clamp(2.5rem,5vw,3.5rem)}
@media(min-width:900px){.rs-points{display:grid;grid-template-columns:1fr 1fr;column-gap:3rem}}
.case-page .why h3{text-transform:none!important;letter-spacing:.01em!important;font-size:.85rem!important}
/* experience timeline: a rail with a gold marker per role */
.rs-timeline{position:relative;padding-left:2.5rem!important}
.rs-timeline::before{content:'';position:absolute;left:.55rem;top:2.4rem;bottom:1rem;width:1px;background:linear-gradient(#d8c58f88,#3a3830 30%,#3a3830 85%,transparent)}
.rs-timeline .rs-role{position:relative;border-top:0!important;padding:1.6rem 0!important}
.rs-timeline .rs-role:first-child{padding-top:1.6rem!important}
.rs-timeline .rs-role::before{content:'';position:absolute;left:calc(-2.5rem + .55rem - 6px);top:2.05rem;width:13px;height:13px;border-radius:50%;background:#d8c58f;box-shadow:0 0 0 4px #0a0a09,0 0 0 5px #d8c58f55}
.rs-timeline .rs-role:not(.rs-now)::before{background:#8f8466}
.rs-timeline .rs-role+.rs-role{border-top:0!important}
@media(max-width:760px){.rs-timeline{padding-left:1.9rem!important}.rs-timeline::before{left:.4rem}.rs-timeline .rs-role::before{left:calc(-1.9rem + .4rem - 6px)}}
/* résumé hero */
.rs-hero2{position:relative;isolation:isolate;overflow:hidden;display:grid;grid-template-rows:1fr auto;min-height:min(44rem,84svh);margin-top:1rem;border:1px solid #ffffff17;border-radius:20px;background:radial-gradient(ellipse 60% 55% at 80% 30%,#1f1d17 0%,#121210 55%,#0a0a09 100%)}
.rs-scene{position:absolute;inset:0;z-index:-1;pointer-events:none}
.rs-scene img{position:absolute;max-width:none;height:auto;transition:none}
.rs-ridge{left:-6%;bottom:16%;width:112%;opacity:.62;translate:calc(var(--hx,0) * -14px) calc(var(--hy,0) * -6px);-webkit-mask-image:linear-gradient(transparent,#000 30%,#000 70%,transparent),linear-gradient(90deg,transparent,#000 12%,#000 72%,transparent 92%);mask-image:linear-gradient(transparent,#000 30%,#000 70%,transparent),linear-gradient(90deg,transparent,#000 12%,#000 72%,transparent 92%);-webkit-mask-composite:source-in;mask-composite:intersect}
.rs-canopy{right:-4%;top:-6%;width:58%;opacity:.85;translate:calc(var(--hx,0) * -30px) calc(var(--hy,0) * -14px);-webkit-mask-image:linear-gradient(90deg,transparent,#000 35%),linear-gradient(#000 55%,transparent);mask-image:linear-gradient(90deg,transparent,#000 35%),linear-gradient(#000 55%,transparent);-webkit-mask-composite:source-in;mask-composite:intersect}
.rs-scene::after{content:"";position:absolute;inset:0;background:linear-gradient(90deg,#0a0a09f2 0%,#0a0a09c0 38%,transparent 75%),linear-gradient(0deg,#0a0a09 0%,transparent 40%)}
.rs-hero-copy{align-self:center;max-width:none;padding:clamp(2.5rem,6vw,5rem) clamp(1.5rem,5vw,4.5rem) clamp(2rem,4vw,3rem)}
.rs-kicker{display:flex;align-items:center;gap:.6rem;margin:0 0 1.25rem;font-size:.9rem;color:#cfcbbf}
.rs-live{width:8px;height:8px;border-radius:50%;background:#7fae7a;box-shadow:0 0 0 3px #7fae7a33}
.rs-hero2 h1{margin:0;text-wrap:balance;font-family:var(--display);font-weight:400;font-size:clamp(3.2rem,8vw,7.2rem);line-height:.95;letter-spacing:-.045em;color:#f6f3ea}
.rs-hero2 .lead{margin:1.4rem 0 0;max-width:38rem;font-size:clamp(1.05rem,1.4vw,1.25rem);line-height:1.55;color:#ffffffc4}
.rs-hero2 .rs-actions{margin-top:2rem}
.rs-hero2 .rs-contact{margin:1.25rem 0 0;font-size:.9rem;color:#ffffff99}
.rs-hero2 .rs-contact a{color:inherit}
.rs-hero2{grid-template-columns:minmax(0,1fr) auto;grid-template-rows:1fr auto auto}
.rs-hero2 .rs-hero-copy{grid-column:1 / -1;grid-row:1}
.rs-hero2 .rs-statement{max-width:24ch;font-size:clamp(2.1rem,4.2vw,3.9rem);line-height:1.08;letter-spacing:-.03em;text-wrap:balance}
.rs-hero2 .rs-statement [data-exp]{color:#d8c58f}
.rs-hero2 .lead{max-width:44rem}
.rs-hero-reach{grid-column:2;grid-row:2;justify-self:end;display:flex;flex-direction:column;align-items:flex-end;gap:.85rem;padding:0 clamp(1.5rem,5vw,4.5rem) clamp(1.5rem,3vw,2.25rem)}
.rs-hero-reach .rs-actions{margin:0;justify-content:flex-end}
.rs-hero-reach .rs-contact{margin:0;padding:0;text-align:right}
.rs-hero2 .rs-hero-facts{grid-column:1 / -1;grid-row:3}
@media(max-width:760px){.rs-hero2{grid-template-columns:1fr}.rs-hero-reach{grid-column:1;justify-self:stretch;align-items:flex-start}.rs-hero-reach .rs-actions{justify-content:flex-start}.rs-hero-reach .rs-contact{text-align:left}.rs-hero2 .rs-statement{font-size:clamp(1.75rem,7.4vw,2.3rem)}}
@media print{.rs-hero-reach .rs-contact{text-align:left}.rs-hero2 .rs-statement{color:#111!important;font-size:1.6rem}}
.rs-hero-facts{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));margin:0;border-top:1px solid #ffffff17;background:#0a0a0999;backdrop-filter:blur(8px);-webkit-backdrop-filter:blur(8px)}
.rs-hero-facts div{padding:1.1rem clamp(1.1rem,2.2vw,1.75rem);border-left:1px solid #ffffff12}
.rs-hero-facts div:first-child{border-left:0;padding-left:clamp(1.5rem,5vw,4.5rem)}
.rs-hero-facts dt{font-size:.8rem;color:#d8c58f;margin-bottom:.3rem}
.rs-hero-facts dd{margin:0;color:#f1eee4;font-size:1rem}
/* product strip */
.rs-work{margin:clamp(1.5rem,3vw,2.25rem) 0 0;border:0!important;background:none!important;backdrop-filter:none!important;padding:0!important;border-radius:0!important}
.case-page main.rs>.rs-work .rs-work-title{font:500 .85rem "Segoe UI",system-ui,sans-serif!important;color:#9b978b!important;margin:0 0 .75rem!important;letter-spacing:.01em!important}
.rs-work ul{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:.6rem}
.rs-work li{min-width:0}
.rs-work a{grid-template-columns:auto 1fr auto!important;height:100%;padding:.85rem 1rem!important;border:1px solid #ffffff14!important;border-radius:10px;background:#121211;transition:border-color .2s,background-color .2s}
.rs-work a::before{display:none!important}
.rs-work a:hover,.rs-work a:focus-visible{border-color:color-mix(in srgb,var(--c) 60%,#ffffff22)!important;background:#161614}
.rs-work-n{grid-row:1 / span 2;align-self:start;font-size:.75rem;color:var(--c);font-variant-numeric:tabular-nums;padding-top:.2rem}
.rs-work-name{grid-column:2}
@media(max-width:980px){.rs-hero-facts{grid-template-columns:1fr 1fr}.rs-hero-facts div:nth-child(3){border-left:0;padding-left:clamp(1.5rem,5vw,4.5rem)}.rs-hero-facts div:nth-child(n+3){border-top:1px solid #ffffff12}.rs-work ul{grid-template-columns:1fr 1fr}}
@media(max-width:560px){.rs-hero2{min-height:0}.rs-canopy{width:110%;opacity:.5}.rs-ridge{width:200%;left:-50%;opacity:.4}.rs-work ul{grid-template-columns:1fr}.rs-hero-facts div,.rs-hero-facts div:first-child,.rs-hero-facts div:nth-child(3){padding-left:1.1rem}}
@media print{.rs-scene,.rs-live{display:none!important}.rs-hero2{border:0;background:none!important;min-height:0}.rs-hero2 h1,.rs-hero2 .lead,.rs-hero-facts dd,.rs-kicker{color:#111!important}.rs-hero-facts{background:none;backdrop-filter:none;border-color:#ccc}.rs-hero-copy{padding:0 0 1rem}}
/* bento: screens in theme cards, never edge to edge */
.case-page .bento{max-width:72rem;margin-inline:auto!important;display:grid;grid-template-columns:repeat(6,minmax(0,1fr));grid-auto-rows:clamp(8.5rem,10.5vw,12rem);grid-auto-flow:row dense;gap:clamp(.6rem,1.1vw,1rem);margin:clamp(1.5rem,3vw,2.5rem) 0;grid-column:1 / -1}
.case-page .bento-one{grid-template-columns:minmax(0,1fr);grid-auto-rows:auto}
.case-page .bento .b-cell{position:relative;margin:0!important;display:grid;grid-template-rows:minmax(0,1fr) auto;gap:.6rem;padding:clamp(.6rem,1vw,.9rem);background:#121211;border:1px solid #ffffff14;border-radius:14px;overflow:hidden;min-width:0;max-width:none!important;width:auto!important}
.case-page .bento .b-cell img{width:100%;height:100%;min-height:0;object-fit:contain;border-radius:8px;background:#0b0b0a;max-height:none!important;aspect-ratio:auto!important}
.case-page .bento .b-cell.tall-crop img{object-fit:cover;object-position:50% 0}
.case-page .bento .b-cell figcaption{margin:0!important;font-size:.82rem;line-height:1.4;color:#a9a597;padding:0 .2rem}
.case-page .bento .b-big{grid-column:span 4;grid-row:span 2}
.case-page .bento .b-big.r{grid-column:3 / span 4}
.case-page .bento .b-small{grid-column:span 2}
.case-page .bento .b-half{grid-column:span 3;grid-row:span 2}
.case-page .bento .b-full{grid-column:span 6;grid-row:span 2}
.case-page .bento-one .b-solo{width:min(100%,46rem)!important;justify-self:center}
.case-page .bento-one .b-solo img{max-height:min(48vh,26rem)!important;height:auto}
.case-page .bento .b-cell:hover{border-color:#ffffff2e}
@media(max-width:760px){.case-page .bento{grid-template-columns:minmax(0,1fr);grid-auto-rows:auto}.case-page .bento .b-cell{grid-column:auto!important;grid-row:auto!important}.case-page .bento .b-cell{grid-template-rows:auto auto}.case-page .bento .b-cell img{height:auto;aspect-ratio:attr(width type(<number>)) / attr(height type(<number>));aspect-ratio:auto 16 / 10!important}.case-page .bento .b-cell.tall-crop img{max-height:24rem!important}}
/* reading progress */
.read-progress{position:fixed;inset:0 0 auto;height:2px;z-index:20;pointer-events:none}
.read-progress span{display:block;height:100%;background:#d8c58f;transform:scaleX(0);transform-origin:left}
/* recruiter summary */
.glance{margin-top:clamp(1.5rem,3vw,2.25rem);border:1px solid var(--line);border-radius:14px;padding:clamp(1.1rem,2.4vw,1.75rem);background:linear-gradient(180deg,#141413,#0e0e0d)}
.glance-head{display:flex;align-items:baseline;justify-content:space-between;gap:1rem;margin-bottom:1rem}
.case-page main .glance h2{font-family:var(--display);font-weight:400;font-size:clamp(1.35rem,2vw,1.7rem);letter-spacing:-.02em;margin:0}
.glance-head span{font-size:.85rem;color:var(--muted);font-variant-numeric:tabular-nums}
.glance dl{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:0;margin:0}
.glance dl div{padding:0 1.25rem;border-left:1px solid var(--line)}
.glance dl div:first-child{padding-left:0;border-left:0}
.glance dt{font-size:.82rem;color:#d8c58f;margin-bottom:.45rem}
.glance dd{margin:0;line-height:1.55;color:#e6e4de;font-size:.95rem;text-wrap:pretty}
@media(max-width:980px){.glance dl{grid-template-columns:1fr 1fr;gap:1.25rem 0}.glance dl div:nth-child(3){padding-left:0;border-left:0}}
@media(max-width:560px){.glance dl{grid-template-columns:1fr}.glance dl div{padding:0;border-left:0}}
/* sticky in-page navigation with scroll-spy */
@media(min-width:761px){.case-page .chapter-nav{position:sticky;top:5rem;z-index:6;background:#0c0c0bdb;backdrop-filter:blur(12px);-webkit-backdrop-filter:blur(12px);margin-top:1.75rem;padding:.7rem 1.2rem;border:1px solid #ffffff14;border-radius:12px;box-shadow:0 10px 30px #0006}}
.case-page main section>p+p,.case-page main section>p+ul,.case-page main section>ul+p{margin-top:1rem}
.case-page main section>h2{margin-bottom:1rem}
.case-page .chapter-nav a{position:relative;color:var(--muted);text-decoration:none;transition:color .2s}
.case-page .chapter-nav a:hover{color:var(--ink,#f3f2ef)}
.case-page .chapter-nav a.is-current{color:#f3f2ef}
.case-page .chapter-nav a::after{content:"";position:absolute;left:0;right:0;bottom:-.2rem;height:1px;background:#d8c58f;transform:scaleX(0);transform-origin:left;transition:transform .3s cubic-bezier(.2,.7,.2,1)}
.case-page .chapter-nav a.is-current::after{transform:scaleX(1)}
@media(max-width:760px){.case-page .chapter-nav a::after{display:none}.case-page .chapter-nav a.is-current{border-color:#d8c58f}}
/* hero depth: pointer tilt, light on glass, layers separating on scroll */
html.hero-live .case-hero .hero-stack,html.hero-live .case-hero:hover .hero-stack{transition:none;transform:rotateY(calc(-13deg + var(--rx,0) * 12deg)) rotateX(calc(5deg - var(--ry,0) * 9deg)) rotateZ(-1deg)}
html.hero-live .hs-1{transform:translateZ(calc(-60px - var(--sep,0) * 140px)) translateY(calc(var(--sep,0) * -18px))}
html.hero-live .hs-2{transform:translateZ(calc(20px + var(--sep,0) * 30px))}
html.hero-live .hs-3{transform:translateZ(calc(80px + var(--sep,0) * 160px)) translateY(calc(var(--sep,0) * 26px))}
.hs::after{content:"";position:absolute;inset:0;pointer-events:none;border-radius:inherit;background:radial-gradient(120% 90% at var(--gx,30%) var(--gy,0%),#ffffff1f,transparent 46%);mix-blend-mode:screen}
.case-page .hs{transition:box-shadow .3s}
@media(pointer:fine){html{overscroll-behavior:none}}
.case-page h1,.case-page h2,.case-page h3{text-wrap:balance}
.case-page main p{text-wrap:pretty}
.case-page .facts dt,.case-page .kicker,.case-hero .hero-label,.case-page .why h3{font-size:.78rem!important}
.case-page main section{scroll-margin-top:6rem}
@media(max-width:760px){.case-page .chapter-nav{display:flex;flex-wrap:nowrap;overflow-x:auto;gap:.35rem;padding-block:.5rem;scrollbar-width:none;-webkit-mask-image:linear-gradient(90deg,#000 85%,transparent);mask-image:linear-gradient(90deg,#000 85%,transparent)}.case-page .chapter-nav::-webkit-scrollbar{display:none}.case-page .chapter-nav a{flex:none;display:inline-flex;align-items:center;min-height:44px;padding:0 .9rem;border:1px solid var(--line);border-radius:999px;text-decoration:none;white-space:nowrap}}
html.case-motion .case-page main :is(figure:not(.hs),.why,.results,.storyboard,.question,.case-note){opacity:0;transform:translateY(22px);transition:opacity .6s ease,transform .8s cubic-bezier(.2,.75,.28,1)}
html.case-motion .case-page main :is(figure:not(.hs),.why,.results,.storyboard,.question,.case-note).is-in{opacity:1;transform:none}
.case-page figure img{transition:transform .9s cubic-bezier(.2,.75,.28,1)}
@media(hover:hover){.case-page figure:not(.hs) img{transition:box-shadow .25s}.case-page figure:not(.hs):hover img{box-shadow:0 0 0 1px #ffffff2e}}
@media(prefers-reduced-motion:reduce){.case-page figure img{transition:none}.case-page figure:hover img{transform:none}}
@media(max-width:760px){.case-page .facts{grid-template-columns:1fr 1fr}.case-page .facts div:nth-child(3){padding-left:0;border-left:0}.case-page .facts div:nth-child(n+3){border-top:1px solid var(--line)}.case-page .why,.case-page .storyboard.four{grid-template-columns:1fr}}
@media(max-width:650px){.case-page .fig-pair{grid-template-columns:1fr}.case-page .plain-list.cols{columns:1}}
</style>
`;

const sizes = fs.existsSync(path.join(__dirname, 'asset-sizes.json')) ? JSON.parse(fs.readFileSync(path.join(__dirname, 'asset-sizes.json'), 'utf8')) : {};
const dims = src => sizes[src] ? ` width="${sizes[src][0]}" height="${sizes[src][1]}"` : '';
const esc = s => s.replace(/&(?!(amp|lt|gt|quot|#\d+);)/g, '&amp;');
const slug = s => s.toLowerCase().replace(/&/g, 'and').replace(/<[^>]+>/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

// Small building blocks shared by the content modules.
const h = {
  fig: (src, alt, cap, cls = '') =>
    `<figure${cls ? ` class="${cls}"` : ''}><img src="{{assets/${src}}}" alt="${alt}"${dims(src)} loading="lazy" decoding="async"><figcaption>${cap}</figcaption></figure>`,
  pair: (a, b, cls = '') => `<div class="fig-pair${cls ? ' ' + cls : ''}">${a}${b}</div>`,
  story: (items, cls = '') => `<ol class="storyboard${cls ? ' ' + cls : ''}">${items.map(([t, p]) => `<li><h3>${t}</h3><p>${p}</p></li>`).join('')}</ol>`,
  why: (prompted, considered, chose) =>
    `<div class="why"><div><h3>What prompted it</h3><p>${prompted}</p></div><div><h3>What I weighed</h3><p>${considered}</p></div><div><h3>What I chose</h3><p>${chose}</p></div></div>`,
  list: (items, cls = '') => `<ul class="plain-list${cls ? ' ' + cls : ''}">${items.map(i => `<li>${i}</li>`).join('')}</ul>`,
  results: items => `<ul class="results">${items.map(([b, s]) => `<li><b>${b}</b><span>${s}</span></li>`).join('')}</ul>`,
  note: html => `<div class="case-note"><p>${html}</p></div>`,
};

function hero(c) {
  const hs = c.hero.screens;
  const screens = hs.map((x, i) => {
    const n = hs.length === 1 ? 2 : i + 1;
    const body = x.html || `<img src="{{assets/${x.src}}}" alt="${x.alt}"${dims(x.src)}${i === hs.length - 1 ? ' fetchpriority="high"' : ''}>`;
    return `<figure class="hs hs-${n}"><span class="hs-bar" aria-hidden="true"><i></i><i></i><i></i></span>${body}${x.tag ? `<span class="hs-tag">${x.tag}</span>` : ''}</figure>`;
  }).join('');
  return `<header class="case-hero" style="--t1:${c.hero.tone[0]};--t2:${c.hero.tone[1]}">
<div class="hero-copy"><p class="hero-label">${c.label}</p><h1>${esc(c.title)}</h1><p class="lead">${c.lead}</p><p class="hero-tag">${c.hero.tag}</p></div>
<div class="hero-stage"><div class="hero-stack${hs.length === 1 ? ' single' : ''}">${screens}</div></div>
</header>`;
}

// Screens sit in a bento grid instead of running edge to edge: consecutive figures (pairs included) share one grid.
function bento(html) {
  html = html.replace(/<div class="fig-pair[^"]*">((?:<figure[\s\S]*?<\/figure>\s*){2,})<\/div>/g, '$1');
  return html.replace(/(?:<figure(?! class="hs)[^>]*>[\s\S]*?<\/figure>\s*)+/g, run => {
    const figs = run.match(/<figure[^>]*>[\s\S]*?<\/figure>/g);
    const n = figs.length;
    const cells = figs.map((f, i) => {
      let span;
      if (n === 1) span = 'solo';
      else { const k = i % 3, left = Math.floor(i / 3) % 2 === 0, rest = n - (i - k);
        if (rest === 1) span = 'full';
        else if (rest === 2) span = 'half';
        else span = k === 0 ? (left ? 'big' : 'big r') : 'small';
      }
      return f.replace(/<figure( class="([^"]*)")?/, (m, a, cls) => `<figure class="b-cell b-${span}${cls ? ' ' + cls : ''}"`);
    }).join('');
    return `<div class="bento bento-${n === 1 ? 'one' : 'many'}">${cells}</div>`;
  });
}

function page(c) {
  const sections = c.sections.map(s => ({ ...s, id: s.id || slug(s.nav || s.h) }));
  const nav = sections.filter(s => s.nav !== false).map(s => `<a href="#${s.id}">${s.nav || s.h}</a>`).join('');
  const body = sections.map(s =>
    `<section id="${s.id}"${s.decision ? ' class="decision"' : ''}><div class="sec-head">${s.kicker ? `<span class="kicker">${s.kicker}</span>` : ''}<h2>${s.h}</h2></div>${bento(s.html)}</section>`).join('\n');
  const words = (c.lead + ' ' + c.sections.map(s => s.html).join(' ')).replace(/<[^>]+>/g, ' ').split(/\s+/).filter(Boolean).length;
  const minutes = Math.max(2, Math.round(words / 220));
  const glance = c.glance ? `<section class="glance" aria-labelledby="glance-title"><div class="glance-head"><h2 id="glance-title">In 30 seconds</h2><span>Full read · ${minutes} min</span></div><dl>${['Problem', 'My role', 'What I designed', 'Outcome'].map((k, i) => `<div><dt>${k}</dt><dd>${c.glance[i]}</dd></div>`).join('')}</dl></section>` : '';
  const facts = `<dl class="facts">${c.facts.map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join('')}</dl>`;
  let html = head
    .replace(/<meta name="description" content="[^"]*">/, `<meta name="description" content="${c.lead.replace(/"/g, '&quot;')}">`)
    .replace(/<title>[^<]*<\/title>/, `<title>${esc(c.title)} | Md Azhanuddin</title><meta name="theme-color" content="#080808">`);
  html += extraStyle + '</head>\n' + `<body class="case-page ${c.theme}">\n` + header +
`<div class="read-progress" aria-hidden="true"><span></span></div>
<main id="main" class="chapter">
<a href="?view=index#${c.id}" class="text-link">← Selected work</a>
${hero(c)}
${facts}
${glance}
<nav class="chapter-nav" aria-label="In this case study">${nav}</nav>
${body}
<a class="text-link" href="?view=${c.next.id}">Next case study · ${esc(c.next.title)} ↗</a>
</main>
<script>(()=>{let paused=false;try{paused=false}catch(e){}
if(paused||matchMedia('(prefers-reduced-motion: reduce)').matches||!('IntersectionObserver' in window))return;
const items=[...document.querySelectorAll('main :is(figure:not(.hs),.why,.results,.storyboard,.question,.case-note)')];
document.documentElement.classList.add('case-motion');
const io=new IntersectionObserver(es=>{for(const e of es)if(e.isIntersecting){e.target.classList.add('is-in');io.unobserve(e.target)}},{rootMargin:'0px 0px -8% 0px',threshold:.08});
items.forEach(i=>io.observe(i));
addEventListener('beforeprint',()=>items.forEach(i=>i.classList.add('is-in')));})();</script>
<script>(()=>{const bar=document.querySelector('.read-progress span'),links=[...document.querySelectorAll('.chapter-nav a')];
const secs=links.map(a=>document.querySelector(a.getAttribute('href'))).filter(Boolean);
const hero=document.querySelector('.case-hero'),stack=hero&&hero.querySelector('.hero-stack');
let paused=false;try{paused=false}catch(e){}
const still=()=>paused||matchMedia('(prefers-reduced-motion: reduce)').matches;
const fine=matchMedia('(hover: hover) and (pointer: fine)');
let tx=0,ty=0,x=0,y=0,raf=0,current=-1;
function spy(){const doc=document.documentElement,max=doc.scrollHeight-innerHeight;bar.style.transform='scaleX('+(max>0?Math.min(1,scrollY/max):0)+')';
 let k=-1;secs.forEach((s,i)=>{if(s.getBoundingClientRect().top<innerHeight*.35)k=i});
 if(k!==current){current=k;links.forEach((a,i)=>{const on=i===k;a.classList.toggle('is-current',on);if(on){a.setAttribute('aria-current','location');if(a.parentElement.scrollWidth>a.parentElement.clientWidth)a.parentElement.scrollTo({left:a.offsetLeft-24,behavior:'smooth'})}else a.removeAttribute('aria-current')})}}
function frame(){raf=0;spy();if(!stack||still())return;
 x+=(tx-x)*.08;y+=(ty-y)*.08;
 const r=hero.getBoundingClientRect(),sep=Math.min(1,Math.max(0,-r.top/(r.height*.9)));
 hero.style.setProperty('--rx',x.toFixed(4));hero.style.setProperty('--ry',y.toFixed(4));hero.style.setProperty('--sep',sep.toFixed(4));
 hero.style.setProperty('--gx',(50+x*45).toFixed(1)+'%');hero.style.setProperty('--gy',(30+y*40).toFixed(1)+'%');
 if(Math.abs(tx-x)>.001||Math.abs(ty-y)>.001)req()}
function req(){if(!raf)raf=requestAnimationFrame(frame)}
if(stack&&!still()){document.documentElement.classList.add('hero-live');
 hero.addEventListener('pointermove',e=>{if(!fine.matches)return;const r=hero.getBoundingClientRect();tx=(e.clientX-r.left)/r.width-.5;ty=(e.clientY-r.top)/r.height-.5;req()},{passive:true});
 hero.addEventListener('pointerleave',()=>{tx=0;ty=0;req()})}
addEventListener('scroll',req,{passive:true});addEventListener('resize',req);req();})();</script>
` + footer;
  fs.writeFileSync(path.join(dir, c.id + '.html'), withMail(html));
  console.log('wrote', c.id);
}

const casesDir = path.join(__dirname, 'cases');
for (const f of fs.readdirSync(casesDir).filter(f => f.endsWith('.js')).sort()) page(require(path.join(casesDir, f))(h));

// Résumé page: same head, header, footer and hero theme as the case studies (content in resume.js).
{
  const order = ['mix3d', 'simcanvas', 'ecosystem', 'studio', 'gameplay', 'metromax', 'fleetdrive', 'scopely'];
  const all = Object.fromEntries(fs.readdirSync(casesDir).filter(f => f.endsWith('.js')).map(f => { const c = require(path.join(casesDir, f))(h); return [c.id, c]; }));
  const cases = order.map(id => all[id]).filter(Boolean);
  const resumeStyle = `<style>
.rs-hero{grid-template-columns:minmax(0,1.05fr) minmax(0,.95fr);align-items:stretch}
.rs-hero h1{max-width:none}
.rs-actions{display:flex;flex-wrap:wrap;gap:.6rem;margin-top:.4rem}
.rs-btn{display:inline-flex;align-items:center;gap:.6rem;min-height:44px;padding:0 1.1rem;border:1px solid #ffffff3d;color:#fff;text-decoration:none;font-weight:600;font-size:.92rem;background:#ffffff0d;transition:background .2s,border-color .2s}
.rs-btn:hover{background:#ffffff1f;border-color:#ffffff73}
.rs-primary{background:#efe9da;color:#121212;border-color:#efe9da}
.rs-primary:hover{background:#fff;border-color:#fff}
.rs-btn span{transition:transform .2s}.rs-btn:hover span{transform:translateY(2px)}
.rs-contact{margin:auto 0 0;padding-top:1.2rem;font-size:.85rem;color:#ffffffa6}
.rs-contact a{color:inherit}
.rs-work{position:relative;z-index:2;align-self:center;border:1px solid #ffffff1f;background:#0000004d;backdrop-filter:blur(6px);padding:1.1rem 1.1rem .6rem;border-radius:12px}
.rs-work-title{margin:0 0 .5rem;font-size:.72rem;letter-spacing:.12em;text-transform:uppercase;color:#ffffff8c;font-weight:600}
.rs-work ul{list-style:none;margin:0;padding:0}
.rs-work a{display:grid;grid-template-columns:auto 1fr auto;align-items:center;gap:.15rem .8rem;padding:.62rem .2rem;border-top:1px solid #ffffff14;text-decoration:none;color:#fff;min-height:44px}
.rs-work a::before{content:"";grid-row:1 / span 2;width:.6rem;height:.6rem;border-radius:50%;background:var(--c);box-shadow:0 0 0 3px color-mix(in srgb,var(--c) 25%,transparent),0 0 14px var(--c)}
.rs-work-name{font-family:var(--display);font-size:1.12rem;line-height:1.1}
.rs-work-meta{grid-column:2;font-size:.75rem;color:#ffffff80}
.rs-work b{grid-row:1 / span 2;grid-column:3;font-weight:400;color:#ffffff73;transition:transform .2s,color .2s}
.rs-work a:hover b,.rs-work a:focus-visible b{transform:translate(3px,-3px);color:#fff}
.rs-work a:hover .rs-work-name{text-decoration:underline;text-underline-offset:3px}
.rs section{padding-top:clamp(2.5rem,6vw,4.5rem)}
.rs section>h2,.rs-cols h2{font-family:var(--display);font-weight:400;font-size:clamp(2rem,3.6vw,3rem);letter-spacing:-.035em;margin:0 0 1.5rem}
.rs-summary p{font-size:clamp(1.1rem,1.6vw,1.35rem);line-height:1.6;color:#e7e5df;max-width:62ch;margin:0}
.rs-timeline{list-style:none;margin:0;padding:0}
.rs-role,.rs-edu{display:grid;grid-template-columns:13rem minmax(0,1fr);gap:1rem 2.5rem;padding:1.8rem 0;border-top:1px solid var(--line)}
.rs-when{display:flex;flex-direction:column;align-items:flex-start;gap:.5rem;color:var(--muted);font-size:.9rem;font-variant-numeric:tabular-nums;padding-top:.35rem}
.rs-when em{font-style:normal;font-size:.72rem;letter-spacing:.1em;text-transform:uppercase;color:#b9a579;border:1px solid #b9a57966;padding:.2rem .5rem}
.rs-body h3,.rs-edu h3{font-family:var(--display);font-weight:400;font-size:clamp(1.5rem,2.2vw,2rem);letter-spacing:-.03em;margin:0}
.rs-org{margin:.3rem 0 0;color:var(--muted)}
.rs-points{margin:1.1rem 0 0;padding:0;list-style:none;display:grid;gap:.75rem;max-width:72ch}
.rs-points li{position:relative;padding-left:1.2rem;line-height:1.6;color:#dcdad4}
.rs-points li::before{content:"";position:absolute;left:0;top:.7em;width:.45rem;height:1px;background:#b9a579}
.rs-related{display:flex;flex-wrap:wrap;align-items:center;gap:.45rem;margin-top:1.3rem}
.rs-related>span{font-size:.75rem;letter-spacing:.08em;text-transform:uppercase;color:var(--muted);margin-right:.3rem}
.rs-chip{display:inline-flex;align-items:center;gap:.45rem;min-height:36px;padding:0 .75rem;border:1px solid var(--line);font-size:.85rem;text-decoration:none;color:#ecebe7;transition:border-color .2s,background .2s}
.rs-chip::before{content:"";width:.45rem;height:.45rem;border-radius:50%;background:var(--c)}
.rs-chip:hover{border-color:var(--c);background:color-mix(in srgb,var(--c) 12%,transparent)}
.rs-cols{display:grid;grid-template-columns:1fr 1fr;gap:2rem clamp(2rem,5vw,4rem)}
.rs-group+.rs-group{margin-top:1.5rem}
.rs-group h3{font-size:.75rem;letter-spacing:.1em;text-transform:uppercase;color:var(--muted);font-weight:600;margin:0 0 .7rem}
.rs-tags{list-style:none;margin:0;padding:0;display:flex;flex-wrap:wrap;gap:.4rem}
.rs-tags li{font-size:.85rem;padding:.38rem .7rem;border:1px solid #3a3a3a;background:#141414;color:#dedcd6}
.rs>.text-link{display:inline-block;margin-top:3rem}
.case-page main.rs>section{margin:0;padding:clamp(2.5rem,5vw,4rem) 0 0;border:0}
.case-page main.rs>section>h2{margin-top:0}
.rs .rs-group h3{font-family:"Segoe UI",system-ui,sans-serif;font-weight:600}
@media(max-width:900px){.rs-hero{grid-template-columns:1fr}.rs-work{align-self:stretch}}
@media(max-width:760px){.rs-role,.rs-edu{grid-template-columns:1fr;gap:.4rem}.rs-when{flex-direction:row;align-items:center}.rs-cols{grid-template-columns:1fr}.rs .facts{grid-template-columns:1fr 1fr}.rs .facts div:nth-child(3){padding-left:0;border-left:0}}
@media print{
  .portfolio-header,.site-footer,.rs-actions,.rs-work,.skip,.rs>.text-link,.rs-related{display:none!important}
  body,.case-page{background:#fff!important;color:#111!important}
  .rs-hero{background:none!important;color:#111;min-height:0;padding:0;border:0}
  .rs-hero::before,.rs-hero::after{display:none}
  .rs-hero h1,.rs-hero .lead,.rs-contact,.rs-points li,.rs-summary p,.rs-tags li,.rs-body h3{color:#111!important}
  .rs-tags li{background:none;border-color:#bbb}
  .rs-role,.rs-edu{break-inside:avoid}
}
</style>
`;
  const body = require(path.join(__dirname, 'resume.js'))(esc, cases);
  const html = head.replace(/<title>[^<]*<\/title>/, '<title>Résumé | Md Azhanuddin</title><meta name="theme-color" content="#080808">') +
    extraStyle + resumeStyle + '</head>\n<body class="case-page case-resume">\n' + header + body + '\n' + footer;
  fs.writeFileSync(path.join(dir, 'resume.html'), withMail(html));
  console.log('wrote resume');
}

function withMail(html){const rd=f=>require('fs').readFileSync(require('path').join(__dirname,'partials',f),'utf8');const snip=rd('email-dialog.html')+motionBlock();return /<\/body>/.test(html)?html.replace(/<\/body>(?![\s\S]*<\/body>)/,()=>snip+'</body>'):html+snip}
function motionBlock(){return '<!--am-motion-->'+require('fs').readFileSync(require('path').join(__dirname,'partials','motion.html'),'utf8')+'<!--/am-motion-->'}
// keep the home page's copy of the shared anime.js motion in sync
{const ip=require('path').join(__dirname,'pages','index.html');let ix=require('fs').readFileSync(ip,'utf8');const b=motionBlock();
 ix=/<!--am-motion-->[\s\S]*<!--\/am-motion-->/.test(ix)?ix.replace(/<!--am-motion-->[\s\S]*<!--\/am-motion-->/,()=>b):ix.replace(/<\/body>(?![\s\S]*<\/body>)/,()=>b+'</body>');require('fs').writeFileSync(ip,ix)}
