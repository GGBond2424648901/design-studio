import{r as S,j as r,_ as V}from"./index-Bjv9bCa5.js";import{r as O,a as _,n as D,d as E,e as W,t as G,f as U,s as Y,h as X,i as J}from"./Atelier-D_7BSpEf.js";import{c as T,A as K}from"./x-Bjq_Vb9J.js";import{S as ee,C as te,a as ae,f as re,D as Z}from"./Pages-gxLCewID.js";import{C as ne}from"./columns-2-j5PnKPI_.js";import{R as ie}from"./rotate-ccw-BJXkPnC5.js";import{M as oe}from"./maximize-CiCISF8r.js";const se=T("Monitor",[["rect",{width:"20",height:"14",x:"2",y:"3",rx:"2",key:"48i651"}],["line",{x1:"8",x2:"16",y1:"21",y2:"21",key:"1svkeh"}],["line",{x1:"12",x2:"12",y1:"17",y2:"21",key:"vw1qmm"}]]);const le=T("Smartphone",[["rect",{width:"14",height:"20",x:"5",y:"2",rx:"2",ry:"2",key:"1yt0o3"}],["path",{d:"M12 18h.01",key:"mhygvu"}]]),w=(n,l)=>Array.from({length:n},(t,i)=>l(i)).join("");function de(n,l=0){const t=n.art,i=[...n.id].reduce((e,f)=>e+f.charCodeAt(0),l*83),c=i%47,o=(e,f="url(#g)",p="")=>`<path d="${e}" fill="${f}" ${p}/>`,a=(e,f,p,y,L=0,P="url(#g)",I="")=>`<rect x="${e}" y="${f}" width="${p}" height="${y}" rx="${L}" fill="${P}" ${I}/>`,s=(e,f,p,y="url(#g)",L="")=>`<circle cx="${e}" cy="${f}" r="${p}" fill="${y}" ${L}/>`,g=n.accent,h=n.bg,v=n.ink,m="#fffcf6",d="#14191e",$="url(#g)",j="url(#r)",x="url(#t)",b=(e,f=2,p=v)=>o(e,"none",`stroke="${p}" stroke-width="${f}" stroke-linecap="round"`),M=(e,f,p=1)=>`<g transform="${f}" opacity="${p}">${e}</g>`,k=e=>"rotate("+e+" 300 190)",N=()=>a(0,0,600,380,0,x)+s(430-c,92+c,45,m)+w(5,e=>o(`M0 ${175+e*36} Q${125+c} ${38+e*57} 280 ${162+e*38} T620 ${121+e*28} V400H0`,e%2?g:d,`opacity="${.25+e*.115}"`)),A=()=>a(150,66,300,215,12,d)+a(159,75,282,197,6,$)+s(341,155,81,j)+b("M181 101h81m-81 9h57",4,m),C=(...e)=>e.includes(t);let u="";if(C("coupe","race","touring","compact","wedge","speed","sedan")){const e={coupe:117,race:125,touring:90,compact:86,wedge:130,speed:109,sedan:100}[t],f=t==="compact"?152:119-c,p=y=>s(y,256,48,d)+s(y,256,34,j)+s(y,256,29,d)+w(9,L=>M(b("M"+y+" 248l6 -17",4,"#acb7bd"),`rotate(${L*40} ${y} 256)`))+s(y,256,7,g);u=a(0,0,600,380,0,x)+s(396,131,110,j)+o("M0 251h600v129H0",d,'opacity=".49"')+w(6,y=>b("M0 "+(269+y*16)+"l600 "+y*8,1,"#ffffff38"))+o(`M37 233L51 175L${f} 162 Q202 ${e-11} 280 ${e} Q346 ${e} 431 166 Q534 174 567 215 L578 253 Q503 267 39 257Z`,$)+o(`M${f+32} 161Q210 ${e} 264 ${e+8}L278 164Z M276 ${e+8}Q320 ${e} 413 167L290 164Z`,d)+b("M58 189 Q295 171 504 195L551 218L491 209",4,m)+o("M199 232L394 208L384 235L199 246",d,'opacity=".45"')+p(148)+p(451)}else if(C("villa","meadow","sky","ocean","dunes","mountain","summit","sun"))u=N(),t==="villa"&&(u+=M(a(60,158,318,152,0,m)+a(90,185,260,125,0,d)+w(6,e=>a(95+e*43,185,38,120,0,x))+a(160,114,306,85,0,"#ccab7b")+a(193,128,245,66,0,d)+a(39,197,459,11,0,m)+o("M0 318h500l-29 70H0","#77c7cd"),"translate("+c+" 0)")),C("mountain","summit")&&(u+=o("M78 316L317 45L550 316Z",d)+o("M317 45L249 163L307 147L335 188L346 145L396 168Z",m)),C("meadow","ocean","dunes")&&(u+=w(28,e=>b(`M0 ${212+e*7} Q180 ${110+e*12} 320 ${202+e*7} T650 ${235+e*6}`,1,m))),t==="sun"&&(u=s(300,190,158,x)+w(60,e=>M(o("M293 45L300 148L309 46Z",g),k(e*6)))+s(300,190,55,j));else if(C("phone","laptop","desktop","windows","film","terminal"))u=a(0,0,600,380,0,x)+M(A()+(t==="desktop"?a(275,281,50,35,4,d)+a(215,307,170,16,7,d):t==="laptop"?o("M149 280H451L495 323H105Z",j):""),t==="windows"?"rotate(-14 300 190)":"translate(0 0)"),t==="windows"&&(u+=M(A(),"translate(139 110) scale(.77)")),t==="film"&&(u+=w(12,e=>a(161+e*23,81,12,9,1,d)+a(161+e*23,257,12,9,1,d))+o("M283 130L349 168L283 209Z",m)),C("phone","terminal")&&(u=a(0,0,600,380,0,x)+w(t==="phone"?2:1,e=>M(a(213,22,174,338,29,d)+a(219,28,162,326,25,$)+s(300,162,78,j)+a(267,32,66,14,9,d)+(t==="terminal"?w(12,f=>a(230+f%3*51,201+Math.floor(f/3)*32,40,20,6,d)):e?s(258,74,25,d)+s(311,74,25,d)+s(258,124,25,d):""),`translate(${t==="terminal"?0:e?92:-83} 0) rotate(${e?12:-12} 300 190)`)));else if(C("bag","cup","shoe","book","paper","card")){u=a(0,0,600,380,0,x);let e=a(183,56,234,283,7,$);t==="bag"&&(e=b("M233 167V100A67 67 0 0 1 367 100V167",14,d)+o("M167 117H433L466 337H134Z")+s(231,153,6,m)+s(369,153,6,m)),t==="cup"&&(e=o("M201 97H399L368 338H232Z")+a(190,79,220,30,9,d)+a(205,60,190,24,5,d)+s(300,213,58,m)+s(300,213,47,g)),t==="shoe"&&(e=o("M80 176L120 66Q189 167 240 92L257 62Q353 161 418 170T519 242 Q305 283 82 238Z")+o("M78 212Q272 262 514 216Q552 256 456 262T87 261Z",m)+w(5,f=>b(`M${267+f*25} ${91+f*16}l-35 29`,6,d))+o("M110 112L207 181L112 153Z",d)),C("book","paper")&&(e=a(173,67,254,282,7,d)+e+a(201,56,4,283,0,v)+w(8,f=>a(224,108+f*21,f===7?91:156,6,3,m))),t==="card"&&(e=a(120,77,360,226,24,$)+a(157,152,54,39,7,"#efca83")+w(4,f=>b(`M${160+f*69} 250h45`,8,m))+s(422,130,25,j)),u+=M(e,k(t==="shoe"?-18:14-c/2))}else if(C("clock","disc","coin","ring","globe","rings","orbit","eclipse","orb","portal","circles","marble"))u=a(0,0,600,380,0,x)+s(300,190,156,C("disc","eclipse")?d:j),C("disc","coin","rings")&&(u+=w(24,e=>s(300,190,125+e*1.1,"none",`stroke="${m}" opacity=".34" stroke-width=".5"`))+s(300,190,t==="coin"?107:56,$)+s(300,190,8,m)),t==="clock"&&(u+=w(60,e=>M(b(e%5?"M300 48v6":"M300 48v16",3,d),k(e*6)))+b("M300 92v98l79 38",8,d)),t==="globe"&&(u+=w(13,e=>`<ellipse cx="300" cy="190" rx="${e*12}" ry="155" fill="none" stroke="${v}"/><ellipse cx="300" cy="190" rx="155" ry="${e*12}" fill="none" stroke="${v}"/>`)),C("ring","rings","portal","orbit","marble","circles")&&(u+=w(t==="ring"?1:8,e=>M(`<ellipse cx="300" cy="190" rx="${229-e*17}" ry="${98-e*6}" fill="none" stroke="url(#g)" stroke-width="${t==="ring"?41:6}"/>`,k(e*21-26))));else if(C("track","bars","steps","wave","waves","ribbon","mesh","beam","beams","rays","plume","mist","flame"))u=a(0,0,600,380,0,x),C("bars","steps","wave")?u+=w(42,e=>{const f=t==="steps"?45+34*Math.floor(e/5):50+Math.sin(e*.29)*Math.sin(e*1.9)*102+121;return a(e*14+10,t==="wave"?190-f/2:345-f,10,f,t==="steps"?0:5,e%4?$:g)}):C("beam","beams","rays")?u+=w(t==="beam"?3:36,e=>M(o("M0 18L303 190L0 124Z",$),k(e*10))):u+=w(40,e=>M(b(`M-100 ${165+e*5} C150 ${-160+e*14} 365 ${645-e*13} 710 ${e*7}`,t==="ribbon"?6:2,e%6?$:v),k(c-23),.83));else if(C("controller","visor","faces","drone","rocket","leaf","snow","street","branch","network","chain","nodes"))u=a(0,0,600,380,0,x),(t==="controller"||t==="visor")&&(u+=o("M106 291Q119 16 240 94H360Q481 16 494 291Q472 376 387 240H213Q122 364 106 291Z")+(t==="visor"?a(151,107,298,107,50,d):b("M167 167h66m-33 -33v66",14,d)+s(397,153,13,m)+s(431,181,13,d)+s(254,206,23,d)+s(350,206,23,d))),t==="drone"&&(u+=w(4,e=>M(b("M300 190l125 0",22,d)+s(426,190,58,j)+s(426,190,13,d),k(e*90+45)))+a(248,120,104,140,33,$)),t==="rocket"&&(u+=M(o("M245 270Q231 75 300 20Q369 75 355 270Z")+s(300,153,37,d)+o("M265 275L300 360L335 275Z",m),k(27))),t==="leaf"&&(u+=o("M299 342Q124 191 300 23Q490 205 299 342Z")+b("M300 110V372",6,d)),t==="snow"&&(u+=w(6,e=>M(b("M300 190V24M300 93L257 52M300 93L343 52",11,v),k(e*60)))),t==="faces"&&(u+=w(3,e=>M(s(300,190,81,e===1?j:$)+s(277,177,6,d)+s(322,177,6,d)+b("M275 208Q300 236 325 208",6,d),`translate(${(e-1)*147} ${e%2?-33:24})`))),t==="street"&&(u+=w(10,e=>b("M"+e*70+" 0l-83 380",10,m)+b("M0 "+(e*51-68)+"l600 104",7,m))+b("M102 272L176 133L464 183L490 81",10,d)+s(102,272,19,g)+s(490,81,19,d)),C("nodes","network","chain","branch")&&(u+=w(8,e=>{const f=60+e*68,p=186+Math.sin(e*1.5)*101;return b("M"+f+" "+p+"L300 190",3,v)+s(f,p,24,j)})+s(300,190,49,$));else{const e={tiles:4,boxes:3,layers:5,blocks:3,shapes:2,icons:5,gears:2,cells:6,chip:6,database:3,coral:5}[t]||1;let f=o("M300 46L453 129L300 217L147 129Z",j)+o("M147 129L300 217V366L147 273Z")+o("M453 129L300 217V366L453 273Z",x);C("prism","crystal")&&(f=o("M300 29L485 316L236 267Z")+o("M300 29L236 267L115 316Z",j)+o("M115 316L236 267L485 316Z",x)),C("database","layers")&&(f=w(4,p=>a(115,30+p*73,370,103,t==="database"?52:5,$))),C("tiles","icons","chip","blocks")&&(f=a(120,28,360,327,n.radius,$)+a(171,81,258,220,n.radius,x)),C("coral","shapes","cells","gears","target")&&(f=w(7,p=>s(300,190,168-p*23,p%2?x:j))),u=a(0,0,600,380,0,x)+w(e*e,p=>M(f,`translate(${600*(p%e)/e} ${380*Math.floor(p/e)/e}) scale(${1/e}) rotate(${p%3*14-c/3} 300 190)`,.6+(p+i)%5/10))}return n.id==="figma"&&(u=a(0,0,600,380,0,"#edf0f5")+M(a(124,30,355,320,20,"#9063fb")+s(205,130,80,"#ffd34e")+o("M95 315L307 110L447 315Z","#fd6936")+a(351,185,151,146,12,"#19b17d")+a(119,25,365,330,1,"none",'stroke="#017aff" stroke-width="4" stroke-dasharray="9"'),k(-4))),n.id==="linear.app"&&(u=a(0,0,600,380,0,"#13151e")+w(19,e=>M('<ellipse cx="300" cy="190" rx="174" ry="'+(32+e*4)+'" fill="none" stroke="url(#g)" stroke-width="2"/>',k(4*e+15)))+s(300,190,58,j)),n.id==="stripe"&&(u=a(0,0,600,380,0,"#6855ff")+w(20,e=>M(a(e*43-100,-180,70,750,0,["#94e4f9","#9d74f5","#ff84a8","#ffb456",g][Math.floor(e/4)]),k(35),.2+e%4*.18))+o("M0 310L600 177V380H0Z",h)),`<svg class="art" viewBox="0 0 600 380" preserveAspectRatio="xMidYMid ${["car","product","shop"].includes(n.task)?"meet":"slice"}" aria-hidden="true" xmlns="http://www.w3.org/2000/svg"><defs><linearGradient id="g" x2=".87" y2="1"><stop stop-color="${m}"/><stop offset=".33" stop-color="${g}"/><stop offset="1" stop-color="${v}"/></linearGradient><linearGradient id="t" x2=".38" y2="1"><stop stop-color="${h}"/><stop offset=".74" stop-color="${g}" stop-opacity=".45"/><stop offset="1" stop-color="${v}" stop-opacity=".2"/></linearGradient><radialGradient id="r" cx=".31" cy=".24" r=".82"><stop stop-color="${m}"/><stop offset=".69" stop-color="${g}"/><stop offset="1" stop-color="${d}"/></radialGradient></defs><g class="drawing">${u}</g></svg>`}const ce={ticker:["hhvv/pppp/wwww","1fr 1fr 1fr 1fr","striped"],market:["hhh/ppp/vvw","1fr 1fr 1.25fr","postcard"],table:["hhh/ppv/wwv","1fr 1fr 1fr","rows"],search:["hh/ww/pv","1fr 1.3fr","center"],news:["hh/vp/vw","1.7fr 1fr","newspaper"],journal:["vh/vp/vw","1fr 1fr","journal"],showroom:["hhh/vvv/ppw","1fr 1fr 1.1fr","center"],device:["hv/pv/wv","1fr 1fr","display"],paper:["hv/pp/ww","1fr 1fr","paper"],review:["ph/pw/pv","1fr 2fr","rail"],panorama:["vvv/hpw","1fr 1fr 1.1fr","edge"],poster:["hv/wv/pp","1fr 1.25fr","poster"],lookbook:["vvh/vvp/vvw","1fr .4fr 1fr","cover"],calendar:["hv/hp/hw","1fr 1.5fr","diary"],lounge:["vhh/pww","1.2fr 1fr 1fr","chat"],ledger:["hh/pw/vw","1fr 1.4fr","rows"],timeline:["hhv/ppp/www","1fr 1fr 1fr","timeline"],room:["hhh/www/ppp/vvv","1fr 1fr 1fr","room"],terminal:["vh/vw/vp","1fr 1.75fr","terminal"],diptych:["vh/vw/vp","1.3fr 1fr","duo"],blueprint:["hhh/pvw","1fr 1.2fr 1.15fr","blue"],workbench:["hhv/ppw","1fr 1fr 1fr","rail"],focus:["vv/hh/ww/pp","1fr 1fr","focus"],legacy:["hhh/pvw","1fr 1.25fr 1.2fr","retro"],grid:["hh/pv/wv","1fr 1fr","square"],directory:["hvv/pww","1fr 1fr 1fr","directory"],shelf:["hv/pp/ww","1fr 1.3fr","shelf"],console:["ph/pv/pw","1fr 2.2fr","rail"],cinema:["vvv/hhw/ppp","1fr 1fr 1.35fr","wide"],studio:["hhh/vvp/vvw","1fr 1fr 1.5fr","studio"],canvas:["vh/ww/pp",".72fr 1.4fr","center"],deck:["pv/pv/hw","1fr 1.6fr","slides"],halo:["vh/vw/pp","1fr 1.6fr","halo"],manual:["ph/pw/vv","1fr 2fr","docs"],repo:["hh/pw/vw","1fr 1.9fr","repo"],horizon:["hhv/ppp/www","1fr 1fr 1.15fr","edge"],spread:["hvv/hvv/pww","1.5fr 1fr 1fr","print"],split:["hv/pv/wv","1.12fr 1fr","split"],inbox:["phh/pvw","1fr 1fr 1.25fr","mail"],stage:["vvh/vvw/ppp","1fr .3fr 1.2fr","stage"],board:["hvv/ppp/www","1.3fr 1fr 1fr","board"],metrics:["phh/pww/pvv","1fr 1fr 1.3fr","metrics"],mosaic:["hvv/pvv/www","1fr 1fr 1fr","mosaic"],launch:["vv/hh/pp/ww","1fr 1fr","launch"],palette:["vw/vp/hh","1fr 1.2fr","palette"],inspector:["vph/vpw","1.14fr 1fr 1.22fr","tools"],space:["hv/pv/wv","1fr 1.55fr","space"],checkout:["vh/vp/ww","1.2fr 1fr","receipt"],gradient:["hv/pw","1fr 1.14fr","wash"],feed:["hp/wp/vv","1.7fr 1fr","feed"],map:["vhh/vpp/vww","1.5fr 1fr .65fr","map"],exchange:["hw/pw/vw","1fr 1fr","exchange"]};function pe(n,l,t){const i=l.split("/").map(h=>'"'+h.split("").join(" ")+'"').join(" "),c=Math.min(8.5,Math.max(3.5,n.height/10)),o=n.fontMetrics,a=(h,v,m)=>Math.min(m,Math.max(v,h)),s=a(o.leading>3?o.leading/n.height:o.leading,.94,1.22);return`:root {
${Object.entries(n.vars).map(([h,v])=>"  --"+h+": "+v+";").join(`
`)}
}
/* scene */
*{box-sizing:border-box}
:root{--bg:var(--color-paper);--fg:var(--color-ink);--muted:var(--color-muted);--ac:var(--color-accent);--dim:var(--color-paper-2);--rule:color-mix(in srgb,var(--fg) 16%,var(--bg));--gap:clamp(10px,calc(var(--study-gap)*1.6),30px);--r:var(--radius-card);--speed:var(--study-duration);--font:var(--font-display);color-scheme:${n.dark?"dark":"light"};scrollbar-width:thin;scrollbar-color:var(--rule) var(--bg)}
body{margin:0;background:var(--bg);color:var(--fg);font:${a(o.bodyPx,13,18)}px/1.45 ${n.family==="mono"?"Consolas,monospace":"Arial,system-ui,sans-serif"};overflow-wrap:anywhere;min-height:100vh}
button,input,textarea{font:inherit;min-width:0;color:inherit}
button{cursor:pointer;border:0;background:none;min-height:34px;padding:6px 10px;transition:background var(--speed),transform var(--speed);font-weight:600}
button:active{transform:scale(.975)}button:disabled{cursor:default;opacity:.6}
:focus-visible{outline:2px solid var(--fg);outline-offset:2px}
header,nav button,figcaption,[data-go]{display:flex;align-items:center;gap:10px}
header{margin:auto;width:min(100%,1440px);min-height:54px;padding:8px clamp(16px,4vw,60px);border-bottom:1px solid var(--rule)}
header strong{font:700 18px var(--font);letter-spacing:-.035em;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:55%;margin-right:auto}
header button{font-size:12px;border-left:1px solid var(--rule);white-space:nowrap}
small{font:600 10px/1.3 Arial,sans-serif;text-transform:uppercase;letter-spacing:.13em;color:var(--muted)}
main{display:grid;grid-template-areas:${i};grid-template-columns:${t};gap:var(--gap);align-items:center;max-width:1440px;min-height:min(550px,calc(100vh - 54px));margin:auto;padding:clamp(16px,3.8vw,64px)}
main>*{min-width:0}
.headline{grid-area:h;container-type:inline-size}
h1{margin:12px 0;font:var(--display-weight) clamp(25px,min(${c}vw,16cqw),108px)/${s} var(--font);letter-spacing:var(--tracking-display);text-wrap:balance}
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
[data-go]{min-height:43px;justify-content:space-between;gap:14px;border-radius:var(--study-radius);background:var(--ac);color:var(--color-accent-ink);box-shadow:inset 0 0 0 1px #80808050;font-size:${a(o.buttonPx,13,17)}px;font-weight:${a(o.buttonWeight,400,800)};padding:${a(o.buttonPadding[0]||10,7,16)}px ${a(o.buttonPadding[1]||17,10,26)}px;text-align:left}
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
 .headline{order:-3}h1{font-size:clamp(26px,${c+1.8}vw,46px);margin:6px 0}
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
.change .drawing,.change output{animation:change var(--speed) ${n.motion==="spring"?"cubic-bezier(.2,.9,.28,1.25)":"cubic-bezier(.24,.68,.32,1)"} both;transform-origin:center;--enter:${{pulse:"scale(.96)",spring:"translateY(16px)",slide:"translateX(30px)",snap:"translateY(2px)",drift:"translate(-12px,6px)",unfold:"scaleY(.9)",trace:"translateX(-24px)",bloom:"scale(.88)",type:"translateX(6px)",zoom:"scale(1.13)",fade:"none"}[n.motion]}}
.change output{--enter:translateY(3px)}
@media(prefers-reduced-motion:reduce){*,*::before,*::after{transition:none!important;animation:none!important}}
`}const Q=String.raw`(() => {
  "use strict";
  const $ = (s) => document.querySelector(s),
    all = (s) => Array.from(document.querySelectorAll(s));
  const body = document.body,
    kind = body.dataset.kind,
    picks = all("[data-pick]"),
    days = all("[data-day]"),
    input = $("[data-field]"),
    out = $("output"),
    total = $("[data-total]"),
    go = $("[data-go] span"),
    label = go.textContent,
    zh = document.documentElement.lang === "zh-CN",
    reduced = matchMedia("(prefers-reduced-motion: reduce)");
  const items = picks.map((p) => p.querySelector("span").textContent),
    caption = $("[data-caption]"),
    art = $(".art");
  let i = 0,
    day = 13,
    done = new Set(),
    basket = 0,
    frame = 0,
    step = 0,
    start = 0,
    edited = items.slice(),
    extra = 0;
  const t = (x, y) => (zh ? x : y);
  const name = () => items[i];
  const code = ["const theme = 'dawn'\nrender(theme)", "main { padding: 24px; }", "<main>Welcome</main>"];
  function stop() {
    cancelAnimationFrame(frame);
    frame = 0;
    go.textContent = label;
  }
  function time() {
    return name() + " · 00:" + String(Math.floor(input.value * 0.48)).padStart(2, "0") + " / 00:48";
  }
  function visual() {
    const r = kind === "car" || kind === "product" ? Number(input.value) : 0;
    const progress = kind === "timeline" || kind === "playlist" ? Number(input.value) / 100 : 0;
    art.style.transform = "scale(" + (1 + i * 0.045 + progress * 0.15) + ") rotate(" + r + "deg)";
    art.style.filter =
      "hue-rotate(" + (i * 61 + extra + progress * 100) + "deg) saturate(" + (1 + i * 0.28) + ")";
    caption.textContent = name();
    $("figcaption b").textContent = "0" + (i + 1);
  }
  function table(rows) {
    const el = $("tbody");
    el.replaceChildren();
    rows.forEach((row) => {
      const tr = el.insertRow();
      row.forEach((x) => (tr.insertCell().textContent = x));
    });
  }
  function currentEssay() {
    return (
      name() +
      " — " +
      (zh
        ? [
            "从目标和受众出发，勾勒项目的关键体验。",
            "用内容层级、留白和节奏组织信息。",
            "查看项目成果并记录关键决策。",
          ][i]
        : [
            $(".headline p").textContent +
              " The first signals emerged from a small group of field interviews.",
            "The team compared three approaches in the field, looking for patterns that held across contexts.",
            "The next chapter turns to practical experiments and the questions still open.",
          ][i])
    );
  }
  function render() {
    body.dataset.choice = i;
    picks.forEach((p, n) => {
      p.setAttribute("aria-pressed", n === i);
      p.classList.toggle("done", done.has(n));
      p.querySelector("i").textContent = done.has(n) ? "✓" : "↗";
    });
    days.forEach((d) => d.setAttribute("aria-pressed", +d.dataset.day === day));
    visual();
    const v = input ? input.value.trim() : "";
    let line = name();
    if (kind === "chart") {
      const dataset = {
        stripe: [248, 1721, 8432],
        chase: [471, 1698, 5732],
        binance: [183, 429, 215],
        coinbase: [2135, 2330, 2197],
        kraken: [92, 157, 121],
        mercury: [27620, 12470, 15150],
        mixpanel: [8240, 4944, 1978],
        posthog: [3728, 2864, 864],
        snowflake: [57, 263, 182],
      }[body.dataset.id] || [248, 1721, 8432];
      const base = dataset[i];
      total.textContent = base.toLocaleString("en-US") + " · " + name();
      $("polyline").setAttribute(
        "points",
        Array.from(
          { length: 30 },
          (_, n) =>
            n * 12.3 +
            "," +
            (57 - 1.2 * n + Math.sin(n * (i + 0.6 + (base % 17) * 0.08)) * 13 + Math.sin(n / 2) * 8),
        ).join(" "),
      );
      line = "Change  +" + ((base % 117) / 10 + 1).toFixed(1) + "%";
    }
    if (kind === "stay")
      line = name() + " · Sep " + day + " – " + (day + Number(v)) + " · $" + [120, 145, 166][i] * Number(v);
    if (kind === "book") line = "Sep " + day + " · " + name() + " UTC";
    if (kind === "talk") line = (zh ? "本地模拟 · " : "Local draft · ") + name();
    if (kind === "convert") {
      total.textContent = (Number(v) * [0.91, 0.78, 149][i]).toFixed(2) + " " + name();
      line = "Illustrative rate · " + [0.91, 0.78, 149][i];
    }
    if (kind === "tasks" || kind === "build" || kind === "flow") {
      $("progress").value = done.size;
      line = done.size + "/3 · " + name();
      go.textContent = done.has(i) ? t("撤销", "Undo") : label;
    }
    if (kind === "ride") line = (v || "Pickup") + " → " + name() + " · " + [6, 9, 13][i] + " min";
    if (kind === "essay" && done.has(i)) line = currentEssay();
    if (kind === "code") line = v.split("\n").length + " lines · " + name();
    if (kind === "edit" || kind === "make" || kind === "mail") {
      caption.textContent = v || name();
      line = name() + " · " + v.length + " characters";
    }
    if (kind === "playlist" || kind === "timeline") line = time();
    if (kind === "cards") {
      total.textContent = "•••• " + [3802, 4907, 7396][i];
      line = name() + (done.has(i) ? " · Preferred" : "");
    }
    if (kind === "query") {
      const rows = ["North", "West", "East"]
        .map((z, n) => [z, (i + 2) * (n + 1) * 37])
        .filter((row) => row.join(" ").toLowerCase().includes(v.toLowerCase()));
      table(rows);
      line = name() + " · " + rows.length + " rows";
    }
    if (kind === "compare") {
      table([
        ["Sample index", 83 + i * 4],
        ["Capacity", (i + 1) * 128],
      ]);
      line = "0" + (i + 1) + " / 03 · " + name();
    }
    if (kind === "shop") line = name() + " × " + v + "  ·  " + t("已选 ", "In bag ") + basket;
    if (kind === "gallery") line = name() + " · " + done.size + " saved";
    if (kind === "product" || kind === "car") line = name() + " · " + v + "°";
    if (kind === "find") {
      picks.forEach((b, n) => (b.hidden = !items[n].toLowerCase().includes(v.toLowerCase())));
      const first = picks.findIndex((b) => !b.hidden);
      if (first >= 0 && picks[i].hidden) return choose(first);
      $("[data-go]").disabled = first === -1;
      line = picks.filter((p) => !p.hidden).length + " results";
    }
    out.textContent = line;
  }
  function refresh() {
    body.dataset.step = ++step;
    body.classList.remove("change");
    void body.offsetWidth;
    body.classList.add("change");
  }
  function choose(n) {
    stop();
    i = n;
    extra = 0;
    if (kind === "essay") go.textContent = done.has(n) ? t("收起", "Close") : label;
    if (kind === "code") input.value = code[i];
    if (["edit", "mail", "make"].includes(kind)) input.value = edited[i];
    if (kind === "timeline" || kind === "playlist") input.value = 0;
    render();
    refresh();
  }
  function tick(now) {
    const val = Math.min(100, (now - start) / 480);
    if (+input.value !== Math.floor(val)) {
      input.value = Math.floor(val);
      out.textContent = time();
      if (!reduced.matches) visual();
    }
    if (val === 100) stop();
    else frame = requestAnimationFrame(tick);
  }
  picks.forEach((p, n) => (p.onclick = () => choose(n)));
  days.forEach(
    (d) =>
      (d.onclick = () => {
        day = +d.dataset.day;
        render();
        refresh();
      }),
  );
  if (input)
    input.oninput = () => {
      if (frame) start = performance.now() - Number(input.value) * 480;
      render();
    };
  if (input && input.tagName === "INPUT")
    input.addEventListener("keydown", (e) => {
      if (e.key === "Enter" && !e.isComposing) {
        e.preventDefault();
        $("[data-go]").click();
      }
    });
  $("[data-go]").onclick = (e) => {
    if (input && !input.reportValidity()) return;
    e.preventDefault();
    const v = input ? input.value.trim() : "";
    const current = name();
    const toggle = () => (done.has(i) ? done.delete(i) : done.add(i));
    let result = "";
    if (kind === "talk") {
      const log = $("[data-log]"),
        entry = document.createElement("p");
      entry.textContent = (v || current) + " · " + t("已加入对话", "Added to thread");
      log.append(entry);
      if (log.children.length > 3) log.firstChild.remove();
      input.value = "";
      log.scrollTop = log.scrollHeight;
      result = t("已发送至本地示例", "Sent to local demo");
    } else if (["timeline", "playlist"].includes(kind)) {
      if (frame) {
        stop();
        result = "Paused · " + time();
      } else {
        if (+input.value === 100) input.value = 0;
        start = performance.now() - Number(input.value) * 480;
        go.textContent = "Pause";
        frame = requestAnimationFrame(tick);
      }
    } else if (["tasks", "build", "flow"].includes(kind)) {
      toggle();
      result = current + (done.has(i) ? t(" · 已完成", " · Complete") : t(" · 待处理", " · Pending"));
      if (done.has(i) && done.size < 3) i = picks.findIndex((_, n) => !done.has(n));
    } else if (kind === "shop") {
      basket += Number(v);
      result = current + " · " + t("已选 ", "In bag ") + basket;
    } else if (kind === "essay") {
      toggle();
      result = done.has(i) ? currentEssay() : "";
      go.textContent = done.has(i) ? t("收起", "Close") : label;
    } else if (kind === "cards") {
      done = new Set([i]);
    } else if (kind === "make") {
      extra = (extra + 83) % 360;
      result = "Variation " + (step + 1) + " · " + (v || current);
    } else if (["mail", "edit", "code"].includes(kind)) {
      edited[i] = v;
      if (kind === "code") code[i] = v;
      done.add(i);
      result = "✓ " + current + " · " + v.slice(0, 76);
    } else if (kind === "query") {
      result = "✓ " + current + " · " + all("tbody tr").length + " records returned";
    } else if (kind === "chart") {
      const k = body.dataset.id;
      result =
        current +
        " · " +
        (k === "mixpanel"
          ? ["100% of sessions", "60% activated", "24% retained"][i]
          : k === "posthog"
            ? ["3,728 sessions", "2,864 new", "864 returning"][i]
            : k === "snowflake"
              ? ["57 compute units", "263 GB storage", "182 shares"][i]
              : k === "mercury"
                ? ["32 deposits", "19 payments", "Cash +15,150"][i]
                : ["binance", "coinbase", "kraken"].includes(k)
                  ? ["Low −2.1% · High +8.7%", "Low −1.6% · High +6.4%", "Low −6.8% · High +12.1%"][i]
                  : [21, 97, 384][i] + " sample transactions · " + [9, 36, 148][i] + " returning");
    } else if (kind === "compare") {
      result = items.map((x, n) => x + " " + (83 + n * 4)).join("  /  ");
    } else if (kind === "find") {
      result =
        current + " · " + ["Quick overview", "Field guide", "Details"][i] + " · " + $("h1").textContent;
    } else if (["product", "car", "convert", "book", "ride", "stay"].includes(kind)) {
      render();
      result =
        "✓ " + out.textContent + (kind === "convert" ? " · " + total.textContent : "") + " · Preview";
    } else {
      toggle();
      result = current + (done.has(i) ? t(" · 已保存", " · Saved") : t(" · 已移除", " · Removed"));
    }
    render();
    if (result) out.textContent = result;
    refresh();
  };
  $("[data-reset]").onclick = () => {
    stop();
    done.clear();
    basket = 0;
    day = 13;
    step = 0;
    edited = items.slice();
    code.splice(
      0,
      3,
      "const theme = 'dawn'\nrender(theme)",
      "main { padding: 24px; }",
      "<main>Welcome</main>",
    );
    $("form").reset();
    const log = $("[data-log]");
    if (log) log.replaceChildren();
    choose(0);
  };
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) stop();
  });
  choose(0);
})();
`,z=n=>String(n).replace(/[&<>"']/g,l=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[l]);function fe(n){const l=n.type||"brand",t=!!n.en,[i,c,o]={system:["tasks","Complete/完成任务","Review/审核;Publish/发布;Archive/归档"],ai:["talk","Send/发送","Discover/探索;Compose/创作;Refine/优化"],shop:["shop","Add to bag/加入购物袋","Basic/基础;Pro/专业;Studio/工作室"],ios:["tabs","Save/保存","Now/此刻;Explore/探索;Profile/个人"],brand:["essay","View details/了解详情","Overview/概览;Approach/方法;Work/作品"]}[l]||[];if(!i)throw Error("Unknown project type");const a=s=>s.split("/")[t?0:1];return{task:i,head:n.name||n.target||(t?"New project":"新项目"),note:[n.target,n.brief||n.direction].filter(Boolean).join(" · ")||(t?"Your project preview":"项目风格试穿"),cta:n.cta||a(c),items:o.split(";").map(a),en:t}}const ue={tabs:"Channels",stay:"Destinations",edit:"Workspace",find:"Results",essay:"Sections",product:"Collection",tasks:"Open items",chart:"Performance",code:"Files",car:"Finish",book:"Availability",talk:"Prompts",build:"Pipeline",flow:"Workflow",query:"Data explorer",compare:"Compare",gallery:"Library",timeline:"Storyboard",make:"Studio",mail:"Inbox",cards:"Wallet",shop:"Collection",playlist:"Playlist",ride:"Route",convert:"Currency"};function he(n){const l=(s,g="",h="text",v="")=>`<label>${s}<input data-field type="${h}" maxlength="120" value="${z(g)}" ${v}></label>`,t=n.en===!1,i=t?"内容":"Message",c=l("Position",0,"range",'min="0" max="100" step="1"'),o=`<fieldset><legend>September · 2027</legend>${[13,14,15,16,17,18,19].map((s,g)=>`<button type="button" data-day="${s}" aria-pressed="${!g}">${s}</button>`).join("")}</fieldset>`;return{chart:'<strong data-total></strong><svg viewBox="0 0 360 82" aria-label="Sample values"><polyline fill="none" stroke="currentColor" stroke-linejoin="round" stroke-width="3"/></svg>',stay:o+l("Nights",2,"number",'min="1" max="14"'),book:o,edit:`<label>Draft<textarea data-field rows="2" maxlength="256">${z(n.items[0])}</textarea></label>`,talk:"<div data-log></div>"+l(i,"","text",`placeholder="${t?"输入一条消息":"Write something…"}"`),find:l("Search","","search",'placeholder="Filter the list…"'),make:l("Describe a variation",n.items[0]),mail:l("Subject",n.items[0]),query:l("Filter sample data","","search",'placeholder="North, West or East"')+"<table><tbody></tbody></table>",code:'<label>Sandbox · text only<textarea spellcheck="false" data-field rows="3" maxlength="320"></textarea></label>',car:l("Rotation",0,"range",'min="-15" max="15"'),tasks:'<progress value="0" max="3"></progress>',flow:'<progress value="0" max="3"></progress>',build:'<progress value="0" max="3"></progress>',timeline:c,playlist:c,ride:l("Pickup","Central Park"),compare:"<table><tbody></tbody></table>",convert:l("USD",100,"number",'min="1" max="999999" step="any"')+"<strong data-total></strong>",gallery:'<div class="strip"><i></i><i></i><i></i></div>',product:l("View angle",0,"range",'min="-12" max="12"'),shop:l(t?"数量":"Quantity",1,"number",'min="1" max="9"'),cards:"<strong data-total></strong>"}[n.task]||""}function R(n,l=null){const t=O(n),i=l?{...t,...fe(l),project:!0}:t,c=l?.angle||n.angle;c==="scene"&&(i.layout="panorama"),c==="task"&&(i.layout="workbench"),c==="story"&&(i.layout="spread");const o=i.en===!1,a=l?i.head:i.title,s={h:`<section class="headline"><small>${z(l?l.target||(o?"项目预览":"Project preview"):ue[i.task])}</small><h1>${z(i.head)}</h1><p>${z(i.note)}</p></section>`,v:`<figure>${de(i)}<figcaption><b>01</b><span data-caption></span></figcaption></figure>`,p:`<nav aria-label="${o?"切换内容":"Selections"}">${i.items.map((k,N)=>`<button data-pick="${N}" type="button" aria-pressed="${N===0}"><small>0${N+1}</small><span>${z(k)}</span><i aria-hidden="true">↗</i></button>`).join("")}</nav>`,w:`<form>${he(i)}<output role="status"></output><button type="button" data-go><span>${z(i.cta)}</span><b aria-hidden="true">→</b></button></form>`},[g,h,v]=ce[i.layout],m=[...new Set(g.replaceAll("/",""))],d=`<header><strong>${z(a)}</strong><small>${o?"交互样例":"Interactive study"}</small><button type="button" data-reset>${o?"重置":"Reset"} ↺</button></header>`,$=`<body data-id="${i.id}" data-color="${t.mix.color||i.id}" data-shape="${t.mix.shape||i.id}" data-typeface="${t.mix.typeface||i.id}" data-kind="${i.task}" data-layout="${i.layout}" data-motion="${i.motion}" class="${v}" data-choice="0" data-step="0">${d}<main>${m.map(k=>s[k]).join("")}</main></body>`,j=pe(i,g,h),x=(l?["# "+l.name,l.target,l.brief,l.direction,l.cta,l.angle].filter(Boolean).join(`
`)+`

`:"")+_(n)+`

Rendered scene · `+i.layout+" / "+i.task+`

~~~css
`+j.split("/* scene */")[0]+`
~~~

`+D,b=[...i.sources.map(k=>k.title+" · "+k.reference),D].join(`
`).replaceAll("--","—");return{html:`<!doctype html>
<html lang="${o?"zh-CN":"en"}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<meta http-equiv="Content-Security-Policy" content="default-src 'none'; style-src 'unsafe-inline'; script-src 'unsafe-inline'; img-src data:; base-uri 'none'; form-action 'none'">
<title>${z(a)} · Design Studio</title>
<!-- ${b} -->
<style>${j}</style></head>
${$.replace("</body>","<script>"+Q+"<\/script></body>")}</html>`,css:j,md:x,script:Q,body:$,profile:i,credit:b}}function me(n){const{html:l,css:t,md:i,script:c,profile:o,credit:a}=n,s="/* "+a.replaceAll("*/","* /")+` */
`,g=s+`import React from "react";
const html = `+JSON.stringify(l).replaceAll("<","\\u003c")+`;
export default function Study({height=680}) {
 return <iframe title="Design Studio" sandbox="allow-scripts" style={{border:0,width:"100%",height}} srcDoc={html} />;
}
`;return{"index.html":l,"Study.jsx":g,"style.css":s+t,"interaction.js":s+c,"profile.json":JSON.stringify(o,null,2),"DESIGN.md":i,"NOTICE.txt":a,"README.md":`Open index.html offline. CSS and JS are embedded for portability. The separate files are editable copies. Study.jsx embeds the same document in React.

`+a}}const q={base:["构图","Composition"],color:["配色","Colors"],typeface:["字体","Type"],shape:["间距与圆角","Shape & space"],motion:["动效","Motion"]},ge=["name","type","target","brief","direction","cta"],F=(n,l)=>Object.fromEntries([...ge.map(t=>[t,n[t]??""]),["en",l]]),be=n=>"#workshop/themes/docs/"+n;function ve({a:n,role:l,value:t,onChange:i,base:c}){const{l:o,en:a}=n;return r.jsxs("label",{children:[q[l][+a],r.jsxs("select",{"data-role":l,value:t||"",onChange:s=>i(s.target.value),children:[c&&r.jsxs("option",{value:"",children:[o("跟随","Use")," ",Y(c).title]}),X.map((s,g)=>r.jsx("optgroup",{label:s[+a],children:J.filter(h=>h.group===g&&h.id!==c).sort((h,v)=>h.title.localeCompare(v.title)).map(h=>r.jsx("option",{value:h.id,children:h.title},h.id))},g))]})]})}function xe({view:n,phone:l=!1,replay:t=0}){return r.jsx("div",{className:"bsCanvas"+(l?" isPhone":""),children:r.jsx("iframe",{title:n.profile.name+" · "+n.profile.head,sandbox:"allow-scripts",referrerPolicy:"no-referrer",srcDoc:n.html},t)})}function ye({view:n,a:l}){const{l:t,deliver:i}=l,[c,o]=S.useState("index.html"),a=S.useMemo(()=>me(n),[n]),s="studio-"+n.profile.id;async function g(){const{zipSync:h,strToU8:v}=await V(async()=>{const{zipSync:d,strToU8:$}=await import("./browser-CXh1ITwj.js");return{zipSync:d,strToU8:$}},[],import.meta.url),m=h(Object.fromEntries(Object.entries(a).map(([d,$])=>[d,v($)])));await i(m,s+".zip")}return r.jsxs("section",{className:"bsSource",children:[r.jsxs("div",{className:"aBtns",children:[r.jsx("select",{value:c,onChange:h=>o(h.target.value),"aria-label":t("源码文件","Source file"),children:Object.keys(a).map(h=>r.jsx("option",{children:h},h))}),r.jsxs("button",{onClick:()=>i(a[c]),children:[r.jsx(re,{size:14}),t("复制源码","Copy source")]}),r.jsxs("button",{onClick:()=>i(a[c],s+"-"+c),children:[r.jsx(Z,{size:14}),t("下载文件","Download")]}),r.jsxs("button",{className:"aPrimary",onClick:g,children:[r.jsx(Z,{size:14}),t("下载整包","Download")," ZIP"]})]}),r.jsx("pre",{tabIndex:0,children:a[c]}),r.jsx("p",{children:t("index.html 双击可运行。源码包包含当前项目文案、样式、交互、React 嵌入组件和许可。","Open index.html offline. The ZIP includes your preview copy, CSS, behavior, React embed and notices.")})]})}function H({a:n,view:l,second:t}){const{l:i}=n,[c,o]=S.useState(!1),[a,s]=S.useState(0),[g,h]=S.useState(!1),[v,m]=S.useState(!1),d=S.useRef();S.useEffect(()=>{v&&d.current?.showModal()},[v]);const $=()=>r.jsx("div",{className:"bsFrames"+(t?" dual":""),children:[l,t].filter(Boolean).map((x,b)=>r.jsxs("div",{children:[t&&r.jsx("strong",{children:x.profile.name}),r.jsx(xe,{view:x,phone:c,replay:a})]},b))}),j=(x,b,M,k)=>r.jsx("button",{"aria-label":b,title:b,onClick:M,"aria-pressed":k,children:r.jsx(x,{size:16})});return r.jsxs(r.Fragment,{children:[r.jsxs("div",{className:"bsBar",children:[r.jsxs("div",{className:"bsIdentity",children:[r.jsx("b",{children:l.profile.name}),r.jsxs("span",{children:[l.profile.layout,"　/　",l.profile.motion," · ",l.profile.ms," ms"]})]}),r.jsxs("div",{className:"bsActions",children:[j(se,i("自适应","Responsive"),()=>o(!1),!c),j(le,i("手机预览","Phone"),()=>o(!0),c),j(ie,i("重新体验","Restart"),()=>s(a+1)),j(oe,i("放大预览","Expand"),()=>m(!0)),r.jsxs("button",{"aria-expanded":g,onClick:()=>h(!g),children:[r.jsx(ae,{size:16}),i("源码","Source")]})]})]}),!v&&$(),v&&r.jsxs("dialog",{ref:d,onClose:()=>m(!1),className:"bsDialog",children:[r.jsxs("div",{className:"bsBar",children:[r.jsx("b",{children:l.profile.name}),r.jsxs("button",{autoFocus:!0,onClick:()=>d.current.close(),children:[i("关闭预览","Close preview")," ×"]})]}),$()]}),g&&r.jsx(ye,{a:n,view:l})]})}function B({a:n,view:l}){const{l:t,en:i}=n,c=l.profile;return r.jsxs("div",{className:"bsFoot",children:[r.jsxs("div",{children:[t("本站独立演绎，交互和数据均为模拟。参考字体仅在本机可用时启用。","Independent interpretation with simulated actions and data. Fonts use local fallbacks.")," ",c.mode==="manual"?t("依据文档正文整理。","Curated from prose."):t("参考文档设计参数。","Derived from document tokens.")]}),r.jsxs("div",{children:[c.face," · ",c.fontMetrics.scale,"　",Math.round(c.height)," px　/　",t("字重","Weight")," ",c.weight,"/　",t("间距","Gap")," ",c.gap," px　/　",t("圆角","Radius")," ",c.radius," px"]}),c.sources.map(o=>r.jsxs("div",{children:[r.jsx("b",{children:o.roles.map(a=>q[a][+i]).join(" · ")}),r.jsxs("a",{target:"_blank",rel:"noopener noreferrer",href:o.reference,children:[o.title," · VoltAgent ↗"]}),r.jsx("a",{target:"_blank",rel:"noopener noreferrer",href:o.site,children:t("源站","Site")}),r.jsx("a",{target:"_blank",rel:"noopener noreferrer",href:o.licenseUrl,children:"MIT"})]},o.id))]})}function Le({a:n,p:l}){const{d:t,l:i,en:c}=n,o=l.theme.brand,a=S.useMemo(()=>o&&R(o,F(t,c)),[t,c,o]);if(!o)return r.jsx("div",{className:"aBtns bsEntry",children:r.jsxs("a",{href:"#workshop/themes/docs",children:[i("用 134 套品牌试穿项目","Try 134 styles on this project")," ",r.jsx(K,{size:15})]})});function s(){const g={...t.brands};delete g[l.id],n.adopt({brands:g})}return r.jsxs("section",{className:"bs bsApplied",children:[r.jsxs("div",{className:"aRow",children:[r.jsxs("h3",{children:[l.letter," · ",i("项目试穿","Project preview")]}),r.jsxs("div",{className:"aBtns",children:[r.jsxs("a",{href:be(o.base)+"?slot="+l.id,children:[i("编辑融合","Edit blend")," ↗"]}),r.jsx("button",{onClick:s,children:i("恢复常规主题","Restore standard theme")})]})]}),r.jsx(H,{view:a,a:n}),r.jsx(B,{a:n,view:a})]})}function ze({a:n,id:l}){const{d:t,l:i,en:c}=n,o=location.hash.split("?slot=")[1],a=t.brands?.[o],[s,g]=S.useState(E.includes(o)?o:t.concept||"story"),[h,v]=S.useState(!!a),[m,d]=S.useState(!!a),[$,j]=S.useState(()=>a?{...a}:{}),[x,b]=S.useState(null),M=(p,y)=>j(L=>{const P={...L};return y?P[p]=y:delete P[p],P}),k=S.useMemo(()=>W({...$,base:l}),[l,$]),N=S.useMemo(()=>h?F(t,c):null,[h,t,c]),A=S.useDeferredValue(N),C=S.useMemo(()=>R(k,A),[k,A]),u=S.useMemo(()=>x&&R(x,A),[x,A]);function e(){const p=s==="all"?t.concept||"story":s,y={...t.brands};for(const L of E)(s==="all"||s===L)&&(y[L]=s==="all"?{...k,angle:L}:k);n.adopt({brands:y,concept:p,layout:{story:"spread",scene:"stack",task:"split"}[p]})&&(location.hash="#workshop/proposals")}function f(p,y,L){return r.jsxs("label",{children:[y,r.jsx("input",{value:t[p]||"","data-project":p,maxLength:L,onChange:P=>n.set({[p]:P.target.value})})]})}return r.jsxs("section",{className:"bs",children:[r.jsxs("div",{className:"bsBar bsControls",children:[r.jsxs("div",{className:"bsActions",children:[r.jsx("button",{"aria-pressed":!h,onClick:()=>v(!1),children:i("场景体验","Scene")}),r.jsx("button",{"aria-pressed":h,onClick:()=>v(!0),children:i("项目试穿","Try project")}),r.jsxs("button",{"aria-expanded":m,onClick:()=>d(!m),children:[r.jsx(ee,{size:15}),i("多品牌融合","Blend"),C.profile.sources.length>1&&" · "+C.profile.sources.length]}),r.jsxs("button",{"aria-pressed":!!x,onClick:()=>b(x?null:k),title:i("固定当前版本，再选择另一品牌","Pin this version and choose another"),children:[r.jsx(ne,{size:15}),i("对比","Compare")]})]}),r.jsxs("div",{className:"bsApply",children:[r.jsx("select",{"aria-label":i("应用范围","Apply to"),"data-slot":!0,value:s,onChange:p=>g(p.target.value),children:[...E,"all"].map((p,y)=>r.jsxs("option",{value:p,children:[["A","B","C","A+B+C"][y]," ·"," ",i(["叙事","场景","任务","全部"][y],["Story","Scene","Task","All"][y])]},p))}),r.jsxs("button",{className:"aPrimary","data-apply":!0,onClick:e,children:[r.jsx(te,{size:15}),i("应用到提案","Apply to proposal")]})]})]}),s==="all"&&r.jsx("div",{className:"bsHint",children:i("保留这组品牌，分别生成叙事、场景和任务三种布局。","Keep this blend and compose editorial, immersive and task layouts.")}),h&&r.jsxs("div",{className:"bsFields",children:[f("name",i("当前项目名称","Current project"),48),r.jsxs("label",{children:[i("项目类型","Type"),r.jsx("select",{value:t.type,onChange:p=>n.set({type:p.target.value}),children:Object.entries(G).map(([p,y])=>r.jsx("option",{value:p,children:y[+c]},p))})]}),f("cta",i("主行动","CTA"),32),f("brief",i("目标用户与任务","Audience and task"),480)]}),m&&r.jsxs("div",{className:"bsFields",children:[U.slice(1).map(p=>r.jsx(ve,{a:n,role:p,base:l,value:k[p],onChange:y=>M(p,y)},p)),r.jsxs("div",{className:"bsHint",children:[i("左侧选择构图，分别指定其他品牌提供的样式。","Choose a base from the list and assign style sources."),r.jsx("button",{onClick:()=>j({}),children:i("清除融合","Reset blend")})]})]}),x&&r.jsx("div",{className:"bsHint",children:i("已固定右侧版本，切换左侧品牌即可对比。应用与导出使用第一套。","Right version pinned. Select a new base to compare. Apply and export use the first version.")}),r.jsx(H,{a:n,view:C,second:u}),r.jsx(B,{a:n,view:C})]})}export{Le as A,ze as B};
