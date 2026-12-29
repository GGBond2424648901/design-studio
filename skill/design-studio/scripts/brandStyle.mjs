// Regions h editorial, v artwork, p selector, w workspace. DOM follows visual order.
export const layouts12 = {
  ticker: ["hhvv/pppp/wwww", "1fr 1fr 1fr 1fr", "striped"],
  market: ["hhh/ppp/vvw", "1fr 1fr 1.25fr", "postcard"],
  table: ["hhh/ppv/wwv", "1fr 1fr 1fr", "rows"],
  search: ["hh/ww/pv", "1fr 1.3fr", "center"],
  news: ["hh/vp/vw", "1.7fr 1fr", "newspaper"],
  journal: ["vh/vp/vw", "1fr 1fr", "journal"],
  showroom: ["hhh/vvv/ppw", "1fr 1fr 1.1fr", "center"],
  device: ["hv/pv/wv", "1fr 1fr", "display"],
  paper: ["hv/pp/ww", "1fr 1fr", "paper"],
  review: ["ph/pw/pv", "1fr 2fr", "rail"],
  panorama: ["vvv/hpw", "1fr 1fr 1.1fr", "edge"],
  poster: ["hv/wv/pp", "1fr 1.25fr", "poster"],
  lookbook: ["vvh/vvp/vvw", "1fr .4fr 1fr", "cover"],
  calendar: ["hv/hp/hw", "1fr 1.5fr", "diary"],
  lounge: ["vhh/pww", "1.2fr 1fr 1fr", "chat"],
  ledger: ["hh/pw/vw", "1fr 1.4fr", "rows"],
  timeline: ["hhv/ppp/www", "1fr 1fr 1fr", "timeline"],
  room: ["hhh/www/ppp/vvv", "1fr 1fr 1fr", "room"],
  terminal: ["vh/vw/vp", "1fr 1.75fr", "terminal"],
  diptych: ["vh/vw/vp", "1.3fr 1fr", "duo"],
  blueprint: ["hhh/pvw", "1fr 1.2fr 1.15fr", "blue"],
  workbench: ["hhv/ppw", "1fr 1fr 1fr", "rail"],
  focus: ["vv/hh/ww/pp", "1fr 1fr", "focus"],
  legacy: ["hhh/pvw", "1fr 1.25fr 1.2fr", "retro"],
  grid: ["hh/pv/wv", "1fr 1fr", "square"],
  directory: ["hvv/pww", "1fr 1fr 1fr", "directory"],
  shelf: ["hv/pp/ww", "1fr 1.3fr", "shelf"],
  console: ["ph/pv/pw", "1fr 2.2fr", "rail"],
  cinema: ["vvv/hhw/ppp", "1fr 1fr 1.35fr", "wide"],
  studio: ["hhh/vvp/vvw", "1fr 1fr 1.5fr", "studio"],
  canvas: ["vh/ww/pp", ".72fr 1.4fr", "center"],
  deck: ["pv/pv/hw", "1fr 1.6fr", "slides"],
  halo: ["vh/vw/pp", "1fr 1.6fr", "halo"],
  manual: ["ph/pw/vv", "1fr 2fr", "docs"],
  repo: ["hh/pw/vw", "1fr 1.9fr", "repo"],
  horizon: ["hhv/ppp/www", "1fr 1fr 1.15fr", "edge"],
  spread: ["hvv/hvv/pww", "1.5fr 1fr 1fr", "print"],
  split: ["hv/pv/wv", "1.12fr 1fr", "split"],
  inbox: ["phh/pvw", "1fr 1fr 1.25fr", "mail"],
  stage: ["vvh/vvw/ppp", "1fr .3fr 1.2fr", "stage"],
  board: ["hvv/ppp/www", "1.3fr 1fr 1fr", "board"],
  metrics: ["phh/pww/pvv", "1fr 1fr 1.3fr", "metrics"],
  mosaic: ["hvv/pvv/www", "1fr 1fr 1fr", "mosaic"],
  launch: ["vv/hh/pp/ww", "1fr 1fr", "launch"],
  palette: ["vw/vp/hh", "1fr 1.2fr", "palette"],
  inspector: ["vph/vpw", "1.14fr 1fr 1.22fr", "tools"],
  space: ["hv/pv/wv", "1fr 1.55fr", "space"],
  checkout: ["vh/vp/ww", "1.2fr 1fr", "receipt"],
  gradient: ["hv/pw", "1fr 1.14fr", "wash"],
  feed: ["hp/wp/vv", "1.7fr 1fr", "feed"],
  map: ["vhh/vpp/vww", "1.5fr 1fr .65fr", "map"],
  exchange: ["hw/pw/vw", "1fr 1fr", "exchange"],
};
export function css12(s, areas, cols) {
  const template = areas
    .split("/")
    .map((r) => '"' + r.split("").join(" ") + '"')
    .join(" ");
  const f = Math.min(8.5, Math.max(3.5, s.height / 10));
  const metrics = s.fontMetrics;
  const clamp = (x, min, max) => Math.min(max, Math.max(min, x));
  const leading = clamp(metrics.leading > 3 ? metrics.leading / s.height : metrics.leading, 0.94, 1.22);
  const variables = Object.entries(s.vars)
    .map(([k, v]) => "  --" + k + ": " + v + ";")
    .join("\n");
  return `:root {
${variables}
}
/* scene */
*{box-sizing:border-box}
:root{--bg:var(--color-paper);--fg:var(--color-ink);--muted:var(--color-muted);--ac:var(--color-accent);--dim:var(--color-paper-2);--rule:color-mix(in srgb,var(--fg) 16%,var(--bg));--gap:clamp(10px,calc(var(--study-gap)*1.6),30px);--r:var(--radius-card);--speed:var(--study-duration);--font:var(--font-display);color-scheme:${s.dark ? "dark" : "light"};scrollbar-width:thin;scrollbar-color:var(--rule) var(--bg)}
body{margin:0;background:var(--bg);color:var(--fg);font:${clamp(metrics.bodyPx, 13, 18)}px/1.45 ${s.family === "mono" ? "Consolas,monospace" : "Arial,system-ui,sans-serif"};overflow-wrap:anywhere;min-height:100vh}
button,input,textarea{font:inherit;min-width:0;color:inherit}
button{cursor:pointer;border:0;background:none;min-height:34px;padding:6px 10px;transition:background var(--speed),transform var(--speed);font-weight:600}
button:active{transform:scale(.975)}button:disabled{cursor:default;opacity:.6}
:focus-visible{outline:2px solid var(--fg);outline-offset:2px}
header,nav button,figcaption,[data-go]{display:flex;align-items:center;gap:10px}
header{margin:auto;width:min(100%,1440px);min-height:54px;padding:8px clamp(16px,4vw,60px);border-bottom:1px solid var(--rule)}
header strong{font:700 18px var(--font);letter-spacing:-.035em;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:55%;margin-right:auto}
header button{font-size:12px;border-left:1px solid var(--rule);white-space:nowrap}
small{font:600 10px/1.3 Arial,sans-serif;text-transform:uppercase;letter-spacing:.13em;color:var(--muted)}
main{display:grid;grid-template-areas:${template};grid-template-columns:${cols};gap:var(--gap);align-items:center;max-width:1440px;min-height:min(550px,calc(100vh - 54px));margin:auto;padding:clamp(16px,3.8vw,64px)}
main>*{min-width:0}
.headline{grid-area:h;container-type:inline-size}
h1{margin:12px 0;font:var(--display-weight) clamp(25px,min(${f}vw,16cqw),108px)/${leading} var(--font);letter-spacing:var(--tracking-display);text-wrap:balance}
p{margin:0;color:var(--muted);line-height:1.55;max-width:54ch;text-wrap:pretty}
figure{grid-area:v;margin:0;position:relative;align-self:stretch;overflow:hidden;background:var(--dim);border-radius:var(--r);min-height:clamp(153px,22vw,400px);isolation:isolate}
figcaption{position:absolute;bottom:12px;left:12px;max-width:calc(100% - 24px);background:var(--bg);color:var(--fg);border-radius:var(--study-radius);padding:6px 12px;font-size:12px}
figcaption span{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.art{position:absolute;inset:0;width:100%;height:100%;transition:transform var(--speed) ease,filter var(--speed)}
nav{grid-area:p;display:grid;gap:5px;align-content:center}
nav button{text-align:left;justify-content:start;padding:12px 10px;border-radius:min(var(--study-radius),20px);line-height:1.32}
nav button i{margin-left:auto;font-style:normal}
button[hidden]{display:none}nav button:hover,header button:hover{background:var(--dim)}
nav [aria-pressed=true],fieldset [aria-pressed=true]{background:var(--fg);color:var(--bg)}
nav [aria-pressed=true] small{color:inherit}
nav .done span{text-decoration:line-through}
form{grid-area:w;display:grid;grid-template-columns:minmax(0,1fr);gap:11px;align-content:center}
[data-go]{min-height:43px;justify-content:space-between;gap:14px;border-radius:var(--study-radius);background:var(--ac);color:var(--color-accent-ink);box-shadow:inset 0 0 0 1px #80808050;font-size:${clamp(metrics.buttonPx, 13, 17)}px;font-weight:${clamp(metrics.buttonWeight, 400, 800)};padding:${clamp(metrics.buttonPadding[0] || 10, 7, 16)}px ${clamp(metrics.buttonPadding[1] || 17, 10, 26)}px;text-align:left}
[data-go]:hover{transform:translateY(-2px)}[data-go] b{font-size:19px;line-height:1;transition:transform var(--speed)}[data-go]:hover b{transform:translateX(4px)}
label,legend{font-size:12px;font-weight:600}
input,textarea{display:block;width:100%;margin:6px 0 0;padding:10px 12px;border:1px solid var(--rule);background:var(--bg);border-radius:min(14px,var(--study-radius));font-size:14px;font-weight:400}
textarea{resize:vertical}input[type=range],progress{width:100%;accent-color:var(--ac);padding:0}
output{font-size:13px;line-height:1.48;color:var(--muted);min-height:1.48em}
form svg{width:100%;height:auto;max-height:105px;color:var(--ac);background:linear-gradient(transparent 96%,var(--rule) 96%) 0 0/100% 25%}
[data-total]{font:600 clamp(18px,3vw,44px)/1.1 var(--font);letter-spacing:-.04em}
[data-log]{max-height:98px;overflow:auto}[data-log] p{background:var(--dim);padding:6px 12px;border-radius:var(--r);font-size:13px;margin-bottom:4px}
fieldset{min-width:0;border:0;padding:0;display:flex;flex-wrap:wrap;gap:3px}legend{margin-bottom:8px}
fieldset button{border-radius:50%;padding:6px;width:34px}
table{border-collapse:collapse;font-size:13px;font-variant-numeric:tabular-nums}
td{padding:6px;border-bottom:1px solid var(--rule)}td+td{text-align:right}
:is(.striped,.postcard,.center,.poster,.paper,.shelf,.timeline,.room,.focus,.wide,.halo,.stage,.board,.launch) nav{grid-template-columns:repeat(3,minmax(0,1fr))}
:is(.postcard,.focus,.launch,.room,.center) .headline{text-align:center}
:is(.postcard,.focus,.launch,.room,.center) .headline p{margin:auto}
:is(.retro,.rows,.square,.blue,.tools,.rail,.repo,.docs,.mail,.directory,.metrics,.studio,.board) h1{font-size:clamp(22px,min(4vw,12cqw),52px)}
:is(.rail,.repo,.mail,.tools,.metrics,.docs) nav{align-self:stretch;align-content:start;background:var(--dim);padding:10px;border-radius:var(--r)}
:is(.rows,.striped,.metrics,.rail,.repo,.feed,.paper,.docs,.timeline) figure{min-height:114px;max-height:202px}
:is(.postcard,.duo,.display,.cover,.split,.map,.space,.journal) figure{min-height:clamp(300px,42vw,620px)}
:is(.wash,.space,.halo,.stage) main{background:radial-gradient(ellipse at 95% 0%,var(--color-accent-2),transparent 72%)}
:is(.exchange,.wash,.receipt,.palette,.diary,.studio,.room,.terminal) form{border:1px solid var(--rule);border-radius:var(--r);background:var(--bg);padding:clamp(12px,2vw,26px);box-shadow:0 10px 40px #0709100a}
:is(.striped,.timeline,.board,.paper,.rows) form{grid-template-columns:1fr 1fr;align-items:center;border-top:1px solid var(--rule);padding-top:var(--gap)}
:is(.striped,.timeline,.board,.paper,.rows) form :last-child{grid-column:2;grid-row:1/3}
:is(.timeline,.board,.shelf) nav button{background:var(--dim);min-height:94px;align-items:start;flex-direction:column;position:relative;border:1px solid var(--rule)}
:is(.timeline,.board,.shelf) nav button[aria-pressed=true]{border-color:var(--ac);background:var(--color-accent-2);color:var(--fg)}
:is(.timeline,.board,.shelf) nav i{position:absolute;right:12px}
:is(.newspaper,.print,.journal) header{font-family:Georgia,serif;border-bottom:3px double}
:is(.newspaper,.journal) h1{font-family:var(--font);text-wrap:pretty}
:is(.newspaper,.journal,.print,.cover) nav button{border-bottom:1px solid var(--rule);border-radius:0}
.newspaper h1,.poster h1{text-transform:uppercase}
.retro *{border-radius:0;font-family:Georgia,serif}.retro button{border:3px outset #bdbdbd}.retro nav span{text-decoration:underline}
:is(.terminal,.repo) textarea{font:14px/1.6 Consolas,monospace}
:is(.blue,.tools) main{background-image:radial-gradient(var(--rule) .7px,transparent 1px);background-size:17px 17px}
:is(.wide,.edge,.stage) figure{min-height:clamp(234px,28vw,520px)}
:is(.focus,.room,.launch,.palette) main{max-width:880px}
:is(.focus,.halo,.launch) figure{min-height:132px;max-height:230px;border-radius:50%}.focus figure{width:136px;justify-self:center}
:is(.focus,.launch) figcaption{display:none}
:is(.slides,.diary,.paper,.postcard) nav button{border:1px solid var(--rule)}
:is(.chat,.feed) nav{border-left:2px solid var(--rule)}
:is(.space,.display) .art{object-fit:contain}
:is(.mosaic,.shelf) .strip{display:flex;gap:8px}.strip i{flex:1;height:30px;border-radius:var(--r);background:linear-gradient(135deg,var(--ac),var(--fg))}.strip i:nth-child(2){filter:hue-rotate(77deg)}.strip i:nth-child(3){filter:hue-rotate(145deg)}
body[data-kind=car] .art,body[data-kind=product] .art{aspect-ratio:600/380;margin:auto;max-height:100%}
@media(min-width:621px){.edge nav{grid-template-columns:1fr}.edge nav button{padding:7px 12px}.edge figure{min-height:clamp(260px,34vw,560px)}.board figure{min-height:130px}.room figure{max-height:90px;min-height:70px}}
@media(max-width:980px){nav button{padding:10px 8px;gap:6px;font-size:13px}nav small,nav i{display:none}main{padding:18px;gap:14px}}
[data-id="stripe"] figure{border-radius:2px;transform:skewY(-4deg);min-height:150px}
[data-typeface="stripe"] h1{font-size:clamp(34px,7vw,86px);font-weight:700;letter-spacing:-.055em}
[data-id="linear.app"] nav button:not(.done) span::before{content:"◌";margin-right:8px}
[data-id="linear.app"] nav button::after{content:"DS – 102";font:11px Consolas,monospace;opacity:.7}
[data-id="linear.app"] nav button:nth-child(2)::after{content:"DS – 103"}
[data-id="linear.app"] nav button:nth-child(3)::after{content:"DS – 104"}
[data-color="slack"] nav{background:#441a4b;color:white}
[data-color="slack"] nav small{color:inherit}
[data-color="slack"] nav button:hover{background:#663c72}
[data-color="slack"] nav [aria-pressed=true]{background:#fff;color:#411541}
[data-id="airbnb"] figure{min-height:clamp(195px,32vw,406px);border-radius:var(--r)}
[data-id="airbnb"] nav{border:1px solid var(--rule);border-radius:36px;padding:6px;box-shadow:0 4px 18px #0001}
[data-id="airbnb"] nav button{justify-content:center;border-radius:28px}
[data-id="airbnb"] nav button i,[data-id="airbnb"] nav button small{display:none}
[data-color="apple"] [data-go]{background:#0066cc;color:white;border-radius:32px}
[data-id="apple"] figure{border-radius:0;background:var(--dim);min-height:240px}
[data-id="nike"] figure{border-radius:0}
[data-typeface="nike"] h1{font-weight:900;letter-spacing:-.07em;font-stretch:condensed}
[data-shape="spotify"] nav button{border-radius:7px}
[data-id="spotify"] progress{accent-color:#1ed760}
[data-id="github"] textarea{background:var(--dim);border-left:4px solid var(--ac);border-radius:4px}
[data-id="wise"] [data-total]{font-variant-numeric:tabular-nums}
[data-kind="gallery"] nav [aria-pressed=true]{box-shadow:0 0 0 2px var(--rule)}
[data-kind="car"] nav button span::before,[data-kind="product"] nav button span::before{content:"";display:inline-block;border-radius:100%;width:13px;height:13px;background:var(--ac);box-shadow:0 0 0 1px var(--rule);margin-right:9px}
nav button:nth-child(2) span:before{filter:hue-rotate(61deg)}nav button:nth-child(3) span:before{filter:hue-rotate(122deg)}
@media(max-width:620px){
 header{padding:6px 15px;min-height:46px}header small{display:none}header strong{max-width:67%}
 main{display:flex;flex-direction:column;align-items:stretch;justify-content:start;padding:16px;gap:16px;min-height:0}
 .headline{order:-3}h1{font-size:clamp(26px,${f + 1.8}vw,46px);margin:6px 0}
 p{font-size:13px}figure,main>figure:first-child,body[class] main figure{min-height:clamp(144px,46vw,265px);max-height:none;order:-2}
 body[class] main nav{order:-1;display:flex;flex-wrap:wrap;padding:0;background:transparent}
 nav button{flex:1 1 80px;justify-content:center;text-align:center;background:var(--dim);min-height:42px}
 body[class] main nav button{min-height:42px;align-items:center}
 body[class] main form{grid-template-columns:minmax(0,1fr);padding:0;border:none;box-shadow:none}
 body[class] main form :last-child{grid-column:auto;grid-row:auto}
 :is(.rail,.paper,.docs,.rows,.board,.tools,.metrics,.terminal,.retro) main figure{display:none}
 :is(.room,.focus) main figure{order:2}
 [data-kind=tasks] main nav,[data-kind=edit] main nav,[data-kind=query] main nav{flex-direction:column}
 [data-kind=tasks] main nav button,[data-kind=edit] main nav button,[data-kind=query] main nav button{flex:auto;justify-content:flex-start;flex-direction:row;gap:10px}
 [data-kind=tasks] main nav button i,[data-kind=edit] main nav button i{display:block}
 [data-kind=tasks] main nav button::after{font-size:10px}
 [data-kind=chart] main form{order:-2}
 [data-kind=chart] main figure{order:2}
 [data-kind=essay] main figure{order:-4}
 [data-kind=talk] main form{order:-1}
 [data-kind=stay] main nav{order:-3}
 [data-kind=code] main figure,[data-kind=query] main figure{display:none}
 [data-kind=edit] main figure{display:block}
 [data-id="airbnb"] main nav{padding:4px;gap:2px}
 [data-id="airbnb"] nav button{flex:1 1 0}
 [data-id="airbnb"] nav button small{display:none}
 .newspaper main nav,.map main nav,.feed main nav{flex-direction:column} .newspaper nav button,.map nav button,.feed nav button{flex:auto}
 input,textarea{font-size:16px}
}
@keyframes change{from{opacity:.5;transform:var(--enter)}to{opacity:1;transform:none}}
.change .drawing,.change output{animation:change var(--speed) ${s.motion === "spring" ? "cubic-bezier(.2,.9,.28,1.25)" : "cubic-bezier(.24,.68,.32,1)"} both;transform-origin:center;--enter:${{ pulse: "scale(.96)", spring: "translateY(16px)", slide: "translateX(30px)", snap: "translateY(2px)", drift: "translate(-12px,6px)", unfold: "scaleY(.9)", trace: "translateX(-24px)", bloom: "scale(.88)", type: "translateX(6px)", zoom: "scale(1.13)", fade: "none" }[s.motion]}}
.change output{--enter:translateY(3px)}
@media(prefers-reduced-motion:reduce){*,*::before,*::after{transition:none!important;animation:none!important}}
`;
}
