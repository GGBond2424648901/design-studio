// Independent project controllers. Each factory travels with its own source download.
export const studios = {};
function register(id, name, media, scene, task, intent, flow, factory, css) {
  studios[id] = [{ id, name, media, scene, task, intent, flow }, factory, css];
}
register(
  "apple",
  "Apple",
  [6, 7, 8],
  "compare",
  "configure",
  "Photography first · alternating full-bleed chapters, quiet product navigation, centered type",
  "Explore hardware → compare specifications → choose finish and build → order review",
  function apple({ s, page, go, draw, b, link, jump, name, pic, title, subtitle, cta, fmt, tabs }) {
    const items = [
      [
        "Axis Pro",
        "Light in every detail.",
        6,
        1099,
        "48 MP · Three lenses",
        "29 hours",
        "Graphite",
        "Pearl",
      ],
      ["Air Studio", "Hear the room disappear.", 7, 399, "Spatial audio", "42 hours", "Silver", "Lilac"],
      [
        "Book Zero",
        "A playground for the mind.",
        8,
        1499,
        "16-core graphics",
        "22 hours",
        "Midnight",
        "Ocean",
      ],
    ];
    s.id ??= 0;
    s.tone ??= 0;
    s.tier ??= 0;
    const x = items[s.id],
      price = x[3] + s.tier * 200,
      choose = (i, label) => b(label, "pick", i, "btn");
    const html =
      page === "home"
        ? `<header><strong>${name}</strong>${items.map((v, i) => jump(v[0], "device" + i)).join("")}${link("Compare", "compare")}</header><main>
 ${items.map(([model, note, img, base], i) => `<section id="device${i}" class="chapter tone${i}"><div><h1>${i ? model : title(model)}</h1><p>${i ? note : subtitle(note)}</p><div class="row">${choose(i, i ? "Configure" : cta("Explore"))}${link("Compare  ›", "compare")}</div></div>${pic(img, model)}</section>`).join("")}
 <section class="stack f"><h2>Make it yours.</h2><p>Choose the right configuration for how you create, listen and work.</p>${link("Compare the collection →", "compare", "solid")}</section></main>`
        : page === "compare"
          ? `<main class="f"><h1>Which fits your day?</h1><div class="compare">${items.map((a, i) => `<article class="stack">${pic(a[2], a[0])}<h3>${a[0]}</h3><b>From $${fmt(a[3])}</b>${choose(i, "Select")}<hr><p>${a[4]}</p><p>${a[5]} battery life</p></article>`).join("")}</div></main>`
          : `<main class="build">${pic(x[2], x[0])}<div class="stack"><small>${page === "review" ? "BAG / 01" : "DESIGN YOURS"}</small><h2>${x[0]}</h2>${page === "review" ? `<p>${x[6 + s.tone]} · ${s.tier ? "Plus kit" : "Standard"} · Free delivery</p><hr>` : `<b>Finish</b>${tabs(x.slice(6), s.tone, "tone")}<b>Choose your kit</b>${tabs(["Standard", "Plus · +$200"], s.tier, "tier")}<small>Plus includes a travel case and two years of support.</small>`}<h3>$${fmt(price)}</h3>${page === "review" ? link("Keep exploring", "home", "line") : link("Review bag", "review", "btn")}</div></main>`;
    return {
      html,
      act(k, v) {
        if (k === "pick") {
          s.id = +v;
          s.tone = s.tier = 0;
          go("configure");
        } else {
          s[k] = +v;
          draw();
        }
      },
      ready() {
        if (page !== "home")
          document
            .querySelector(".build img")
            ?.style.setProperty("filter", s.tone ? "sepia(.6) hue-rotate(175deg) saturate(2)" : "none");
      },
    };
  },
  `header{position:sticky;top:0;z-index:4;display:flex;align-items:center;justify-content:center;gap:4vw;background:color-mix(in srgb,var(--paper) 90%,transparent);backdrop-filter:blur(16px);padding:6px 12px}header button{font-size:12px}.chapter{text-align:center;padding-top:50px;margin-bottom:12px;overflow:hidden}.chapter h1{font-weight:650;letter-spacing:-.05em}.chapter p{font-size:clamp(19px,2.5vw,34px);margin:10px auto 19px}.chapter .row{justify-content:center}.tone0{background:#000;color:white}.tone1{background:#fff;color:#1c1c1e}.tone2{background:#0a0922;color:white}.chapter img{max-width:860px;max-height:66vh;object-position:50% 34%;margin:25px auto 0;mask-image:linear-gradient(transparent,#000 16%);transform:scale(calc(1 + var(--scroll,0)*.09))}.tone1 img{object-fit:contain}.f,.build{padding:7vw var(--pad)}.compare,.build{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(210px,100%),1fr));gap:4vw;margin-top:44px}.compare img,.build img{border-radius:var(--radius)}.build{align-items:center;margin:0}.build img{transition:filter var(--time)}@media(max-width:520px){header button:nth-child(3),header button:nth-child(4){display:none}.chapter img{height:340px}}`,
);
register(
  "nike",
  "Nike",
  [0, 1, 2],
  "collection",
  "product",
  "Full-bleed athletic photography, heavy condensed campaign headlines and a monochrome store",
  "Campaign → footwear → size and quantity → bag → simulated checkout",
  function nike({ s, page, go, draw, q, b, link, jump, name, pic, title, subtitle, cta, fmt, tabs }) {
    const shoes = [
      ["Pace 01", "Ember", 0, 168],
      ["Drift 02", "Glacier", 2, 145],
    ];
    s.bag ??= [];
    s.id ??= 0;
    s.size ??= 1;
    s.qty ??= 1;
    s.sort ??= 0;
    const x = shoes[s.id],
      sizes = [38, 39, 40, 41, 42, 43, 44],
      count = s.bag.reduce((a, r) => a + r.qty, 0),
      sum = s.bag.reduce((a, r) => a + r.qty * shoes[r.id][3], 0);
    const header = `<header class="spread"><strong>${name}</strong><nav class="row">${link("Running", "collection")}${link("Bag (" + count + ")", "bag")}</nav></header>`;
    const grid = `<section id="shoes"><div class="spread"><h2>Road running</h2>${tabs(["Newest", "Price ↑"], s.sort, "sort")}</div><div class="grid">${(s.sort ? [1, 0] : [0, 1]).map((i) => b(`<figure>${pic(shoes[i][2], shoes[i][0])}</figure><div class="spread"><h3>${shoes[i][0]}</h3>$${shoes[i][3]}</div><p class="muted">Road running shoes · ${shoes[i][1]}</p>`, "shoe", i)).join("")}</div></section>`;
    const html =
      header +
      (page === "home"
        ? `<main><section class="campaign">${pic(1, "Track runner")}${pic(0, "Road shoe", "shoeShot")}<div><small>RUNNING　/　FIELD SERIES</small><h1>${title("MAKE<br>THE TURN.")}</h1><p>${subtitle("Fast from the first step. Built for the final mile.")}</p>${jump(cta("Shop the drop"), "shoes", "line")}</div></section>${grid}<section class="race"><h2>Find your stride.</h2><p>Lightweight mesh for hot days. A softer sole for longer runs.</p>${link("Explore footwear →", "collection")}</section></main>`
        : page === "collection"
          ? `<main>${grid}</main>`
          : page === "product"
            ? `<main class="detail">${pic(x[2], x[0])}<aside class="stack"><small>Road running / ${x[1]}</small><h2>${x[0]}</h2><b>$${x[3]}</b>${tabs(["Ember", "Glacier"], s.id, "id")}<b>Size · EU</b>${tabs(sizes, s.size, "size")}<label>Quantity　<input type="number" min="1" max="9" required value="${s.qty}"></label>${b("Add to bag", "add", "", "solid")}<p>Breathable mesh, spring foam and a textured outsole for city roads.</p></aside></main>`
            : page === "finish"
              ? `<main class="cart stack"><h2>Run ready.</h2>Demo order complete · $${fmt(s.total)}${link("Continue shopping", "collection", "solid")}</main>`
              : `<main class="cart stack"><h2>${page === "bag" ? "Your bag" : "Review order"}</h2>${s.bag.map((r, i) => `<article class="row">${pic(shoes[r.id][2])}<div><h3>${shoes[r.id][0]}</h3><p>EU ${sizes[r.size]} · $${shoes[r.id][3] * r.qty}</p>${b("−", "minus", i)}　${r.qty}　${b("+", "plus", i)}</div>${b("Remove", "remove", i)}</article>`).join("") || "Your bag is empty."}<hr><div class="spread"><h3>Total</h3><b>$${fmt(sum)}</b></div>${count ? (page === "bag" ? link("Checkout", "checkout", "solid") : b("Confirm demo order", "order", "", "solid")) : ""}${link("Continue shopping", "collection")}</main>`);
    return {
      html,
      ready() {
        const input = q("input");
        if (input) input.oninput = () => (s.qty = +input.value);
      },
      act(k, v) {
        if (k === "shoe") {
          s.id = +v;
          return go("product");
        }
        if (k === "add") {
          if (!q("input").reportValidity()) return;
          s.bag.push({ id: s.id, size: s.size, qty: s.qty });
          return go("bag");
        }
        if (k === "order") {
          s.total = sum;
          s.bag = [];
          return go("finish");
        }
        if (k === "plus") s.bag[v].qty++;
        else if (k === "minus" || k === "remove") {
          if (k === "remove" || --s.bag[v].qty < 1) s.bag.splice(+v, 1);
        } else s[k] = +v;
        draw();
      },
    };
  },
  `header{padding:7px var(--pad);text-transform:uppercase}header strong{font:italic 900 26px Arial;letter-spacing:-.09em}.campaign{position:relative;display:grid;grid-template-columns:51% 49%;grid-template-rows:clamp(195px,32vw,540px) auto;background:var(--paper);color:var(--ink)}.campaign img{height:100%;object-position:50% 37%;min-height:0}.campaign img:first-child{grid-row:1/3;grid-column:1/2;position:absolute;inset:0;height:100%;width:100%}.campaign .shoeShot{grid-column:2}.campaign>div{grid-column:2;padding:3vw 4vw}h1{font:1000 clamp(43px,7vw,125px)/.84 var(--type);text-transform:uppercase;letter-spacing:-.07em;margin:20px 0}.campaign .line{background:var(--ink);color:var(--paper);margin-top:20px;border-radius:40px}.campaign small{font-weight:700}#shoes,.race,.detail,.cart{padding:6vw var(--pad)}.grid,.detail{display:grid;grid-template-columns:repeat(2,1fr);gap:var(--space);margin-top:20px}.grid figure{overflow:hidden;margin-bottom:16px}.grid button{text-align:left}.race{background:var(--ink);color:var(--paper);text-transform:uppercase}.race h2{font-size:7vw;letter-spacing:-.07em;font-weight:900}.race p{margin:1em 0}.detail{align-items:center;gap:5vw}.detail input{width:80px}.switches button{border-radius:6px}.cart{max-width:760px;margin:auto}.cart article img{width:92px}.cart article button{min-width:32px}.cart article>button{margin-left:auto}@media(max-width:585px){.detail,.grid{grid-template-columns:1fr}.campaign img{object-position:59% 50%}.campaign{grid-template-rows:64vw auto}.campaign img:first-child{grid-row:1/2;height:100%}.campaign>div{grid-column:1/3;text-align:center;padding:6vw}.campaign p{margin:auto}.campaign h1{font-size:12vw}.campaign .shoeShot{object-position:42% 50%}.detail img{max-height:45vh}}`,
);

register(
  "airbnb",
  "Airbnb",
  [9, 10, 11, 12, 13, 14],
  "map",
  "listing",
  "Search-led marketplace · soft listing cards, generous margins, distinct listing and booking screens",
  "Filter stays → browse map → property details → nights and travellers → booking review",
  function airbnb({ s, page, go, draw, q, b, link, tabs, pic, name, fmt, title, subtitle, cta }) {
    const homes = [
      ["Cala Verde", "Mallorca", "Coast", 238],
      ["Pine House", "Oregon", "Cabins", 115],
      ["Atelier on 8th", "Brooklyn", "Cities", 179],
      ["Maple court", "Kyoto", "Cities", 160],
      ["Blue terrace", "Santorini", "Coast", 245],
      ["Chalet Rose", "Interlaken", "Cabins", 210],
    ];
    s.id ??= 0;
    s.kind ??= 0;
    s.save ??= [];
    s.day ??= 14;
    s.nights ??= 3;
    s.people ??= 2;
    s.max ??= 250;
    const labels = ["All homes", "Coast", "Cabins", "Cities"],
      home = homes[s.id],
      total = home[3] * s.nights + 38;
    const liked = (i) => b(s.save.includes(i) ? "♥ Saved" : "♡ Save", "like", i, "heart");
    const ids = homes
      .map((_, i) => i)
      .filter((i) =>
        page === "saved"
          ? s.save.includes(i)
          : (!s.kind || homes[i][2] === labels[s.kind]) && homes[i][3] <= s.max,
      );
    const cards =
      ids
        .map(
          (i) =>
            `<article><figure>${pic(9 + i, homes[i][0])}${liked(i)}</figure>${b(`<div class="spread"><strong>${homes[i][0]}</strong>★ 4.${98 - i}</div><p class="muted">${homes[i][1]} · Entire home</p><p>$${homes[i][3]} / night</p>`, "visit", i)}</article>`,
        )
        .join("") || "<p>No stays here yet. Try another filter or save a home.</p>";
    const booking = `<aside class="stack"><h3>$${home[3]} <small>per night</small></h3><strong>September 2027</strong><div class="row">${[12, 13, 14, 15, 16, 17].map((day) => b(day, "day", day, s.day === day ? "solid" : "line")).join("")}</div><label>Nights　<input required min="1" max="12" type="number" value="${s.nights}"></label><div>Guests　${b("−", "less")}　${s.people}　${b("+", "more")}</div><p id="dates">Sep ${s.day} – ${s.day + s.nights} · Includes $38 cleaning</p><h3 id="total">$${fmt(total)} total</h3>${b("Reserve", "reserve", "", "btn")}</aside>`;
    let html = `<header class="spread"><strong>${name}</strong>${link("Wishlist · " + s.save.length, "saved")}${link("Map view", "map", "line")}</header>`;
    if (["home", "map", "saved"].includes(page))
      html += `<main><h1>${page === "saved" ? "Your wishlist" : page === "map" ? "Explore by area" : title("Where to next?")}</h1>${page === "saved" ? "" : `<p class="muted">${subtitle("Private spaces picked for a slower escape.")}</p><section class="filters">${tabs(labels, s.kind, "kind")}<label>Nightly limit · $${s.max}<input type="range" min="120" max="250" step="10" value="${s.max}"></label>${link(page === "map" ? "List" : cta("Explore map"), page === "map" ? "home" : "map", "btn")}</section>`}
 ${page === "map" ? `<div class="map">${ids.map((i) => `<div style="left:${[9, 20, 45, 70, 60, 29][i]}%;top:${[12, 58, 38, 15, 77, 80][i]}%">${b(homes[i][1] + " · $" + homes[i][3], "visit", i, "line")}</div>`).join("")}</div>` : ""}
 <section class="list">${cards}</section>${page === "home" ? `<section class="escape"><h2>Beyond the city</h2>${pic(10, "Woodland retreat")}${b("Discover Pine House →", "visit", 1)}</section>` : ""}</main>`;
    else if (page === "listing")
      html += `<main><div class="spread"><h1>${home[0]}</h1>${liked(s.id)}</div><div class="listing"><section>${pic(9 + s.id, home[0])}<h3>Entire home in ${home[1]}</h3><p>4 guests · 2 bedrooms · Private terrace</p><hr><b>Hosted by Alessia · 7 years hosting</b><p>Self check-in, a dedicated workspace and a fully equipped kitchen. Free cancellation until one week before arrival.</p><hr><h3>★ 4.${98 - s.id} · Guest favourite</h3><p>“Beautiful light, quiet mornings and a thoughtful host.”</p></section>${booking}</div></main>`;
    else
      html += `<main class="stack"><h1>${s.booked ? "Trip saved" : "Confirm your stay"}</h1><p>${home[0]} · ${home[1]} · Sep ${s.day} – ${s.day + s.nights}</p><p>${s.people} guests · $${fmt(total)} total</p>${s.booked ? link("Explore stays", "home", "line") : b("Confirm simulated stay", "book", "", "btn")}</main>`;
    return {
      html,
      ready() {
        const input = q("input");
        if (page === "listing")
          input.oninput = () => {
            if (input.checkValidity()) {
              s.nights = +input.value;
              q("#dates").textContent = `Sep ${s.day} – ${s.day + s.nights} · Includes $38 cleaning`;
              q("#total").textContent = `$${fmt(home[3] * s.nights + 38)} total`;
            }
          };
        else if (input)
          input.onchange = () => {
            s.max = +input.value;
            draw();
          };
      },
      act(k, v) {
        if (k === "visit") {
          s.id = +v;
          s.booked = false;
          return go("listing");
        }
        if (k === "like") s.save = s.save.includes(+v) ? s.save.filter((n) => n !== +v) : s.save.concat(+v);
        else if (k === "reserve") {
          if (!q("input").reportValidity()) return;
          s.booked = false;
          return go("reservation");
        } else if (k === "book") s.booked = true;
        else if (k === "more" || k === "less")
          s.people = Math.max(1, Math.min(4, s.people + (k === "more" ? 1 : -1)));
        else s[k] = +v;
        draw();
      },
    };
  },
  `header{padding:16px 4vw;border-bottom:1px solid var(--line)}header strong{font:bold 26px var(--type);color:var(--accent);letter-spacing:-.05em}main{padding:4vw}h1{font-size:clamp(29px,4vw,60px);letter-spacing:-.04em;margin:8px 0}.filters{display:flex;align-items:center;gap:15px;flex-wrap:wrap;margin:28px 0;padding:10px 14px;border:1px solid var(--line);border-radius:36px;box-shadow:0 5px 22px #0001}.filters label{font-size:12px;display:grid;gap:4px;margin-left:auto}.filters input{width:112px}.switches button{border:0;border-radius:26px}.filters .btn{border-radius:26px}.list{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(230px,100%),1fr));gap:30px var(--space)}article figure{position:relative;border-radius:max(14px,var(--radius));overflow:hidden}article img{aspect-ratio:1.17;transition:transform var(--time)}article:hover img{transform:scale(1.06)}.heart{background:white;color:#222;padding:7px 12px;border-radius:24px;font-size:12px}figure .heart{position:absolute;right:10px;top:10px}article>button{width:100%;text-align:left;line-height:1.65;font-weight:400}.listing{display:grid;grid-template-columns:1.5fr 1fr;gap:4vw;margin:20px 0}.listing img,.escape img{aspect-ratio:1.6;border-radius:18px;margin-bottom:24px}aside{height:fit-content;border:1px solid var(--line);border-radius:20px;padding:22px;box-shadow:0 8px 28px #0001;position:sticky;top:72px}aside .row{gap:5px}aside .row button{padding:8px}aside input{width:72px}.escape{margin:65px 0}.escape img{aspect-ratio:3;margin:20px 0}.map{height:340px;position:relative;overflow:hidden;background:repeating-linear-gradient(27deg,#e2eedc 0 37px,#fff 38px 43px,#e4e6d9 43px 99px),#deedee;border-radius:21px;margin-bottom:24px}.map div{position:absolute}.map button{background:#fff;color:#181818;padding:8px;border-radius:24px;box-shadow:0 3px 9px #0002}main.stack{max-width:670px;margin:auto}@media(max-width:710px){.listing{display:flex;flex-direction:column}.filters{border-radius:18px}.filters label{margin-left:0}.filters .switches{gap:1px}.switches button{padding:8px}.map button{font-size:11px}.map div{max-width:30%}}`,
);

register(
  "bmw",
  "BMW",
  [3, 4, 5],
  "models",
  "configure",
  "Square edges, photographic automotive stories, model grid and measured corporate typography",
  "Compare models → configure powertrain → add equipment → review build",
  function drive({ s, page, go, draw, b, link, jump, name, pic, title, subtitle, cta, fmt, tabs }) {
    s.car ??= 0;
    s.power ??= 0;
    s.extra ??= [];
    const models = [
        ["The i5", 3, 66900, 490],
        ["The M8", 5, 83600, 430],
      ],
      kits = [
        ["Panorama roof", 1800],
        ["Touring assistance", 2350],
        ["Studio audio", 1400],
      ],
      car = models[s.car];
    const total = car[2] + s.power * 4500 + s.extra.reduce((n, i) => n + kits[i][1], 0);
    const grid = `<section id="fleet"><h2>Find your model</h2><div class="cars">${models.map((x, i) => `<article>${pic(x[1], x[0])}<h3>${x[0]}</h3><p>From $${fmt(x[2])} · ${x[3]} km</p>${b("Configure →", "model", i, "line")}</article>`).join("")}</div></section>`;
    const html =
      page === "home"
        ? `<main><div class="drive">${pic(3, "Silver touring sedan on coastal road")}<header class="row"><strong>${name}</strong>${jump("Models", "fleet")}${jump("Interior", "cabin")}${link("Build", "configure")}</header><div><small>THE NEW ELECTRIC TOURING SERIES</small><h1>${title("THE i5")}</h1><p>${subtitle("Discover a quieter kind of power.")}</p>${link(cta("Explore the range"), "models", "btn")}</div></div>${grid}
 <section class="cabin" id="cabin">${pic(4, "Leather interior")}<div class="stack"><small>01　/　MATERIALS</small><h2>Space to breathe.</h2><p>Warm leather, panoramic glass and a curved cockpit. Every surface is within reach.</p>${link("Personalise yours", "configure", "solid")}</div></section></main>`
        : page === "models"
          ? `<main>${grid}</main>`
          : `<main class="config"><figure>${pic(s.interior ? 4 : car[1], car[0])}${b(s.interior ? "Exterior" : "Look inside", "interior", "", "line")}</figure><aside class="stack"><small>${page === "summary" ? "YOUR BUILD" : "DESIGN STUDIO"}</small><h2>${car[0]}</h2>
 ${page === "summary" ? `<p>${s.power ? "Performance" : "Touring"} · ${s.extra.map((i) => kits[i][0]).join(", ") || "Standard trim"}</p>` : `${tabs(["Touring", "Performance +$4,500"], s.power, "power")}<b>Equipment</b>${kits.map(([n, c], i) => b((s.extra.includes(i) ? "✓ " : "＋ ") + n + " · $" + fmt(c), "kit", i, "line")).join("")}`}
 <p>${car[3] - s.power * 48} km estimated range</p><hr><h3>$${fmt(total)}</h3>${page === "summary" ? link("Compare models", "models", "line") : link("View my build", "summary", "btn")}</aside></main>`;
    return {
      html,
      act(k, v) {
        if (k === "model") {
          s.car = +v;
          s.interior = false;
          return go("configure");
        }
        if (k === "interior") s.interior = !s.interior;
        else if (k === "kit")
          s.extra = s.extra.includes(+v) ? s.extra.filter((i) => i !== +v) : s.extra.concat(+v);
        else s.power = +v;
        draw();
      },
    };
  },
  `.drive{position:relative;isolation:isolate;background:#152136;color:white;overflow:hidden;display:flex;flex-direction:column;justify-content:space-between;padding:0 5vw 5vw;height:max(90vh,510px)}.drive>img,.drive:after{position:absolute;inset:0;height:100%;z-index:-2;object-position:50% 57%;transform:scale(calc(1 + var(--scroll,0)*.13))}.drive:after{content:"";z-index:-1;background:linear-gradient(#0008,transparent 35%,#0001 48%,#000c)}header{border-bottom:1px solid #ffffff80;padding:14px 0}header strong{font-size:23px;margin-right:auto}.drive h1{font-size:clamp(64px,10vw,145px);font-weight:300;letter-spacing:.02em}.drive p{margin:4px 0 20px}.btn,.line,.solid{border-radius:var(--radius);padding:15px 25px}#fleet{padding:6vw 5vw}h2,h3{font-weight:400}.cars,.cabin,.config{display:grid;grid-template-columns:repeat(2,1fr);gap:3vw;margin:32px 0}.cars img{aspect-ratio:1.65;margin-bottom:16px}.cars p{margin:12px 0}.cabin,.config{align-items:center}.cabin div,.config aside{padding:4vw}.config figure{position:relative}.config figure button{position:absolute;bottom:18px;left:18px;background:var(--paper)}@media(max-width:610px){.cars,.cabin,.config{display:block}article{margin-bottom:28px}.drive small{font-size:10px}}`,
);

register(
  "pinterest",
  "Pinterest",
  [9, 10, 11, 12, 13, 14, 15, 16, 17, 4, 7, 2],
  "pin",
  "board",
  "Photography-led masonry, warm white space, floating save controls and a persistent search rail",
  "Search ideas → inspect a pin → save to a board → revisit and remove",
  function pins({ s, page, go, q, draw, b, link, name, pic, esc, title, subtitle, cta }) {
    const list = [
        "Terracotta geometry",
        "Objects in blue",
        "Quiet cabin",
        "Room in red",
        "Summer house",
        "Listening",
        "Autumn courtyard",
        "A sunlit loft",
        "Ice blue",
        "Whitewashed arch",
        "Oak and leather",
        "At altitude",
      ],
      ids = [17, 15, 10, 16, 9, 7, 12, 11, 2, 13, 4, 14];
    s.pins ??= [2];
    s.id ??= 0;
    s.query ??= "";
    const keep = (i) =>
      b(s.pins.includes(i) ? "Saved ✓" : "Save", "save", i, s.pins.includes(i) ? "solid" : "btn");
    const tiles = `<div class="masonry">${ids.map((img, i) => ((page === "board" && !s.pins.includes(i)) || (page === "pin" && s.id === i) ? "" : `<article data-caption="${list[i].toLowerCase()}">${b(pic(img, list[i]) + list[i], "pick", i, "photo")}${keep(i)}</article>`)).join("")}</div>`;
    const html = `<header><b>${name}</b><input type="search" placeholder="Search for an idea" aria-label="Search" value="${esc(s.query)}">${link("Board (" + s.pins.length + ")", "board", "solid")}</header><main>
 ${page === "home" ? `<section class="pinLead"><h1>${title("Find your next obsession.")}</h1><p>${subtitle("A collection of spaces, objects and colour.")}</p>${link(cta("Explore the edit"), "pin")}</section>` : page === "board" ? `<section><h1>Studio finds</h1><p>${s.pins.length} saved ideas</p>${link("Explore more", "home")}</section>` : `<section class="pin">${pic(ids[s.id], list[s.id])}<div class="stack"><small>CURATED BY　/　STUDIO</small><h2>${list[s.id]}</h2><p>Study the repetition of warm and cool tones. Pair this with a contrasting material on your board.</p>${keep(s.id)}${link("Visit board", "board")}</div></section><h3>More ideas</h3>`}
 ${tiles}<p id="empty" hidden>No matches. Try a different word or explore another idea.</p></main>`;
    return {
      html,
      ready() {
        const input = q("input");
        input.oninput = () => {
          s.query = input.value;
          let count = 0;
          document.querySelectorAll("article").forEach((el) => {
            el.hidden = !el.dataset.caption.includes(s.query.toLowerCase().trim());
            if (!el.hidden) count++;
          });
          q("#empty").hidden = !!count;
        };
        input.oninput();
      },
      act(k, v) {
        if (k === "pick") {
          s.id = +v;
          return go("pin");
        }
        s.pins = s.pins.includes(+v) ? s.pins.filter((i) => i !== +v) : s.pins.concat(+v);
        draw();
      },
    };
  },
  `header{background:var(--paper);display:flex;gap:13px;align-items:center;padding:14px 3vw;position:sticky;top:0;z-index:6}header b{font-size:21px;color:var(--accent);letter-spacing:-.05em}header input{background:var(--soft);border-radius:40px;border:none;flex:1}header button{white-space:nowrap}main{padding:0 2.4vw 50px}section{text-align:center;padding:4vw 0}h1{font-size:clamp(32px,4vw,76px);letter-spacing:-.05em}p{margin:12px auto}.masonry{columns:4;column-gap:var(--space);margin:20px 0}article{position:relative;break-inside:avoid;margin-bottom:18px}.photo{text-align:left;width:100%;font-size:13px;padding:0;overflow:hidden;border-radius:var(--radius) var(--radius) 0 0}.photo img{aspect-ratio:.72;border-radius:var(--radius);margin-bottom:9px}article:nth-child(3n) img{aspect-ratio:.87}article:nth-child(3n+2) img{aspect-ratio:1.12}article .btn,article .solid{position:absolute;top:10px;right:10px;font-size:12px}.btn,.solid{border-radius:40px}.pin{display:grid;grid-template-columns:1.3fr 1fr;gap:4vw;width:min(740px,95%);margin:2vw auto 7vw;align-items:center;text-align:left;padding:2vw;border-radius:28px;box-shadow:0 6px 32px #0002}.pin img{border-radius:20px}.pinLead{display:flex;align-items:center;gap:12px;padding:12px 0 22px;text-align:left;justify-content:space-between}.pinLead h1{font-size:clamp(21px,2.5vw,45px);max-width:60%}.pinLead p{font-size:13px;margin:0;flex:1}.pinLead button{white-space:nowrap;background:var(--soft);padding:10px 14px;border-radius:32px}.masonry article:first-child img{aspect-ratio:1}@media(max-width:740px){.pinLead p{display:none}.pinLead{padding:5px 0 16px}.pinLead h1{max-width:57%}.pinLead button{font-size:12px}}@media(max-width:810px){.masonry{columns:3}}@media(max-width:570px){.masonry{columns:2;column-gap:11px}.pin{display:block;padding:20px}.pin img{margin-bottom:18px}header b{font-size:14px}header .solid{padding:9px;font-size:12px}header input{width:100%;padding:8px}}`,
);

register(
  "linear.app",
  "Linear",
  [],
  "cycles",
  "workspace",
  "Near-black layered surfaces, fine dividers, dense issue previews and a keyboard-first workbench",
  "Product tour → sprint planning → search, add or move issues → edit details → review progress",
  function linear({ s, page, project, go, draw, q, b, link, jump, name, title, subtitle, cta, esc, tabs }) {
    s.rows ??= [
      [project?.cta || "Refine the command bar", 1, project?.brief || ""],
      ["Bring search to mobile", 0],
      ["Review analytics events", 0],
      ["Simplify the release flow", 1],
      ["Fix timeline labels", 2],
      ["Audit contrast ratios", 2],
    ];
    s.id ??= 0;
    s.view ??= 0;
    s.filter ??= "";
    const status = ["Backlog", "In progress", "Done"],
      done = s.rows.filter((x) => x[1] === 2).length;
    const issue = (i) =>
      `<div class="issue" draggable="true" data-i="${i}">${b(`<small class="mono">DS-${120 + i}</small> <i style="color:${["#90949a", "#f8c359", "#929bff"][s.rows[i][1]]}">◉</i> ${esc(s.rows[i][0])}`, "issue", i)}<small>${status[s.rows[i][1]]}</small></div>`;
    const columns = `<div class="board">${status.map((x, k) => `<div data-zone="${k}"><b>${x}</b>${s.rows.map((r, i) => (r[1] === k ? issue(i) : "")).join("")}</div>`).join("")}</div>`;
    const preview = `<div class="window"><aside><b>◩　${esc(project?.name || "Orbit")}</b><br>Inbox<br>My issues<hr>Teams<br> ◇　Design<br> ⤷　Issues<br> ⤷　Cycles</aside><div><div class="spread"><b>Design　/　Issues</b><small>•••</small></div>${s.rows.map((r, i) => issue(i)).join("")}</div></div>`;
    const html =
      page === "home"
        ? `<header class="spread"><b>◒　${name}</b>${jump("Product", "product")}${link("Cycles", "cycles")}${link(cta("Open workspace"), "workspace", "solid")}</header><main>
 <div class="intro stack"><h1>${title("Bring clarity to<br>the way you build.")}</h1><p>${subtitle("Plan a cycle, shape a feature and track the work across every team.")}</p>${link("Explore issues　↗", "workspace")}</div>
 <div class="tilt">${preview}</div>
 <section id="product" class="stack"><small>01　/　PRODUCT DEVELOPMENT</small><h2>From the first idea<br>to release day.</h2><p>Assign work to a cycle. Move tasks between stages, then track progress across the team.</p>${columns}${link("See this cycle →", "cycles")}</section></main>`
        : page === "cycles"
          ? `<main class="cycle stack"><small>DESIGN　/　14 DAYS</small><h1>Cycle 28</h1><h3>${done} / ${s.rows.length} complete</h3><progress value="${done}" max="${s.rows.length}"></progress>${columns}${link("Manage work", "workspace", "solid")}</main>`
          : page === "issue"
            ? `<main class="cycle stack"><small>DS-${120 + s.id}</small><h2>Issue details</h2><input id="subject" maxlength="95" aria-label="Issue title" required value="${esc(s.rows[s.id][0])}">${tabs(status, s.rows[s.id][1], "move")}<label>Notes<textarea id="memo" rows="5">${esc(s.rows[s.id][2])}</textarea></label>${b("Save changes", "save", "", "solid")}</main>`
            : `<main class="cycle stack"><div class="spread"><h2>Design issues</h2>${link("Cycle 28 →", "cycles")}</div><div class="spread">${tabs(["List", "Board"], s.view, "view")}<input type="search" id="filter" aria-label="Search issues" placeholder="Filter issues　/" value="${esc(s.filter)}"></div>
 ${s.view ? columns : preview}<small id="none" hidden>No matching issues</small><div class="row"><input required id="new" aria-label="New issue" placeholder="New issue title" maxlength="90">${b("＋ Add issue", "add", "", "btn")}</div></main>`;
    return {
      html,
      ready() {
        if (q("#filter")) {
          const f = q("#filter");
          f.oninput = () => {
            s.filter = f.value;
            let n = 0;
            document.querySelectorAll(".issue").forEach((el) => {
              el.hidden = !el.textContent.toLowerCase().includes(s.filter.toLowerCase());
              if (!el.hidden) n++;
            });
            q("#none").hidden = !!n;
          };
          f.oninput();
          q("#new").onkeydown = (e) => {
            if (e.key === "Enter") q("[data-act=add]").click();
          };
        }
        document
          .querySelectorAll(".issue")
          .forEach((el) => (el.ondragstart = (e) => e.dataTransfer.setData("text/plain", el.dataset.i)));
        document.querySelectorAll("[data-zone]").forEach((el) => {
          el.ondragover = (e) => e.preventDefault();
          el.ondrop = (e) => {
            e.preventDefault();
            const i = e.dataTransfer.getData("text/plain");
            if (/^\d+$/.test(i) && s.rows[+i]) {
              s.rows[+i][1] = +el.dataset.zone;
              draw();
            }
          };
        });
        const hot = (e) => {
          if (e.key === "/" && q("#filter") && !e.target.matches("input,textarea")) {
            e.preventDefault();
            q("#filter").focus();
          }
        };
        document.addEventListener("keydown", hot);
        return () => document.removeEventListener("keydown", hot);
      },
      act(k, v) {
        if (k === "issue") {
          s.id = +v;
          return go("issue");
        }
        if (k === "move") {
          s.rows[s.id] = [q("#subject").value, +v, q("#memo").value];
        }
        if (k === "save") {
          if (!q("#subject").reportValidity()) return;
          s.rows[s.id] = [q("#subject").value, s.rows[s.id][1], q("#memo").value];
          return go("workspace");
        }
        if (k === "add") {
          if (!q("#new").reportValidity()) return;
          s.rows.push([q("#new").value, 0]);
          s.filter = "";
        }
        if (k === "view") s.view = +v;
        draw();
      },
    };
  },
  `header{border-bottom:1px solid var(--line);padding:13px 6vw}header button{font-size:13px}.intro{padding:9vw 9vw 5vw;justify-items:start}.intro p{font-size:clamp(17px,2vw,30px);max-width:38ch;color:var(--muted)}.intro h1{letter-spacing:-.058em}.tilt{margin:0 -4vw 0 9vw;perspective:1100px;padding:30px 0;background:radial-gradient(ellipse at center,#6165ad32,transparent 68%)}.tilt .window{transform:rotateY(calc(-14deg + 12deg * var(--scroll,0))) rotateX(10deg) rotateZ(-4deg);box-shadow:0 -15px 98px #7982ed20}
.window,.board>div{border:1px solid var(--line);background:var(--soft);border-radius:var(--radius);overflow:hidden}.window{display:grid;grid-template-columns:21% 1fr}.window>div,.board>div{padding:16px}.window aside{padding:20px 14px;background:#7771;line-height:2.5;font-size:12px;color:var(--muted)}.issue:not([hidden]){display:flex;gap:6px;justify-content:space-between;align-items:center;border-top:1px solid var(--line);padding:7px 0}.issue button{text-align:left;font-size:13px}.issue small{color:var(--muted)}.board{display:grid;grid-template-columns:repeat(3,1fr);gap:10px}.board .issue:not([hidden]){display:block;margin-top:14px}.board .issue button{display:block}.cycle,section{padding:6vw}section{margin:7vw 0;border-block:1px solid var(--line)}progress,textarea{width:100%;accent-color:var(--accent)}.stack{grid-template-columns:minmax(0,1fr)}@media(max-width:610px){.window aside,.issue>small{display:none}.window,.board{grid-template-columns:1fr}.tilt{margin:0 5vw}header button{font-size:12px}}`,
);

register(
  "stripe",
  "Stripe",
  [],
  "pricing",
  "dashboard",
  "Gradient mesh over a navy grid, payment form in context, compact ledger",
  "Explore payments → compare rates → inspect live totals → review and simulate a refund",
  function stripe({
    s,
    page,
    project,
    go,
    draw,
    q,
    b,
    link,
    jump,
    name,
    esc,
    fmt,
    title,
    subtitle,
    cta,
    tabs,
  }) {
    s.period ??= 1;
    s.id ??= 0;
    s.refunds ??= [];
    s.volume ??= 12000;
    s.filter ??= 0;
    const tx = [
      ["Onda Travel", 1320],
      ["Mono Radio", 88],
      ["Studio Alba", 460],
      ["Patio Press", 127],
      ["Sora Labs", 635],
      ["Canvas Works", 294],
      ["June Flowers", 77],
      ["Aerial", 1240],
      ["Vitra Cafe", 149],
    ];
    const rows = tx.slice(0, [3, 6, 9][s.period]),
      sum = rows.reduce((n, x, i) => n + (s.refunds.includes(i) ? 0 : x[1]), 0);
    const chart = `<svg viewBox="0 0 460 138" role="img" aria-label="Net sales by transaction"><defs><linearGradient id="str" x2="0" y2="1"><stop stop-color="var(--accent)" stop-opacity=".3"/><stop offset="1" stop-color="var(--accent)" stop-opacity="0"/></linearGradient></defs>${[1, 2, 3].map((i) => `<path d="M0 ${i * 34}H460" stroke="var(--line)"/>`).join("")}<path d="M0 132 ${rows.map((_, i) => "L" + (460 * (i + 1)) / rows.length + " " + (132 - (122 * rows.slice(0, i + 1).reduce((a, r, k) => a + (s.refunds.includes(k) ? 0 : r[1]), 0)) / Math.max(sum, 1))).join(" ")} V150H0Z" fill="url(#str)" stroke="var(--accent)" stroke-width="3"/></svg>`;
    const html =
      page === "home"
        ? `<main><div class="mesh"></div><header class="spread"><strong>${name}</strong>${jump("Payments", "payments")}${link("Pricing", "pricing")}${link("Dashboard →", "dashboard", "solid")}</header>
 <section class="intro"><div class="stack"><h1>${title("Payments that move with you")}</h1><p>${subtitle("Accept payments, understand revenue and grow into new markets from one platform.")}</p><div>${link(cta("Start exploring  ›"), "dashboard", "solid")}</div></div>
 <div class="demo stack"><small>${esc(project?.name || "ALBA STUDIO")}　/　NET SALES</small><h2>$${fmt(sum)}.00</h2>${chart}<div class="receipt stack"><small>Annual subscription</small><h3>$88.00</h3><div>••••　••••　••••　4242</div>${b("Inspect payment →", "tx", 1, "btn")}</div></div></section>
 <section id="payments" class="band stack"><small>01　/　PAYMENTS</small><h2>One integration.<br>More ways to pay.</h2><p>Bring online checkout and in-person transactions into one financial view. Reconcile payments and test refunds against a sample ledger.</p>${link("Estimate your fees →", "pricing")}</section></main>`
        : page === "pricing"
          ? `<main class="fees stack"><small>PRICING　/　SIMULATION</small><h1>Plan for volume.</h1><p>Example card rate · 2.9% plus 30¢ for each of 100 payments.</p><label>Monthly volume<input type="range" min="1000" max="90000" step="1000" value="${s.volume}"></label><h3 id="fee"></h3>${link("View payments", "dashboard", "btn")}</main>`
          : page === "dashboard"
            ? `<main class="dash stack"><div class="spread"><h2>${project?.name ? name + " · " : ""}Net sales</h2>${tabs(["Today", "7 days", "30 days"], s.period, "period")}</div><h3>$${fmt(sum)}.00</h3>${chart}<div class="spread"><b>Payments</b>${tabs(["All", "Refunded"], s.filter, "filter")}</div>${rows.map(([n, a], i) => (s.filter && !s.refunds.includes(i) ? "" : b(`<span>${n}</span><small>${s.refunds.includes(i) ? "Refunded" : "Succeeded"}</small><b>$${fmt(a)}　›</b>`, "tx", i, "ledger"))).join("") || "<p>No refunds in this period.</p>"}</main>`
            : `<main class="fees stack"><small>PAYMENT #88${s.id}　/　${tx[s.id][0]}</small><h1>$${fmt(tx[s.id][1])}</h1><p>Card ending 4242 · USD</p><hr>${s.refunds.includes(s.id) ? "Refunded · Net balance updated" : page === "confirm" ? b("Confirm demo refund", "refund", "", "btn") : link("Refund payment", "confirm", "line")}${link("View dashboard", "dashboard")}</main>`;
    return {
      html,
      ready() {
        if (q("#fee")) {
          const t = q("input");
          t.oninput = () => {
            s.volume = +t.value;
            q("#fee").textContent =
              "$" + fmt(s.volume) + " volume · $" + fmt(Math.round(s.volume * 0.029 + 30)) + " fees";
          };
          t.oninput();
        }
      },
      act(k, v) {
        if (k === "tx") {
          s.id = +v;
          return go("payment");
        }
        if (k === "refund") s.refunds.push(s.id);
        else s[k] = +v;
        draw();
      },
    };
  },
  `main{position:relative;isolation:isolate}.mesh{position:absolute;top:-15%;height:62%;width:110%;z-index:-1;background:radial-gradient(ellipse at 28% 72%,#ffb986,transparent 42%),radial-gradient(at 72% 92%,#7338f4,transparent 45%),linear-gradient(113deg,#ff498f,#f8cc6e,#ab68ef,#69def5);transform:skewY(-11deg);transform-origin:left bottom;background-size:135% 150%;background-position:calc(var(--scroll,0)*100%) 60%}header{padding:18px 6vw;color:#121633}.intro>div:first-child{color:#101833}.intro{background:linear-gradient(0deg,var(--paper),transparent 26%)}.intro>div:first-child p{color:inherit}.mesh{background-color:#fab884}header strong{font-size:30px;letter-spacing:-.07em}header .solid,.intro .solid{border-radius:36px}.intro{display:grid;grid-template-columns:1.2fr 1fr;align-items:center;gap:6vw;padding:12vw 6vw 17vw}.intro h1{font-size:clamp(44px,7.8vw,112px);font-weight:650;letter-spacing:-.065em;line-height:.99}.intro p{font-size:18px}.demo,.receipt{background:var(--paper);border-radius:var(--radius);box-shadow:0 16px 50px #13155825;padding:24px}.demo{transform:rotate(-5deg);position:relative}.receipt{margin:0 -4vw -8vw 16%;font-size:12px}.band{background:#0b2341;color:white;padding:10vw 7vw}.band h2{font-size:6vw}.dash,.fees{padding:6vw;max-width:900px;margin:auto}.dash svg{max-height:210px}.ledger{display:grid;align-items:center;grid-template-columns:1fr 1fr auto;text-align:left;border-top:1px solid var(--line)}.ledger small{color:var(--muted)}.fees input{width:100%;margin-top:20px}.fees{max-width:660px}@media(max-width:620px){.intro{grid-template-columns:1fr;gap:44px}.intro h1{color:#111c33}.mesh{height:48%}.demo{transform:none}.receipt{margin:0}.band h2{font-size:32px}header button{font-size:12px}.mesh{height:475px;top:-120px}.intro p{font-size:16px;max-width:30ch}.intro h1{font-size:39px}}`,
);

register(
  "figma",
  "Figma",
  [],
  "gallery",
  "editor",
  "Pastel colour blocks and a monochrome editorial frame lead into a layer-based canvas",
  "Browse templates → edit layers → move, resize, align and recolour → undo → present",
  function figma({ s, page, project, draw, go, b, q, name, link, jump, esc, title, subtitle, cta, tabs }) {
    const kits = [
      ["Lilac poster", "#bbabff", "#ff532a", "#ffdf56"],
      ["Summer fruit", "#ffda9e", "#0b7b50", "#ff6646"],
      ["Night swim", "#181926", "#408bff", "#f99fd4"],
    ];
    const fresh = (i) => [
      { name: "Circle", x: 15, y: 15, size: 61, c: kits[i][2], r: 50 },
      { name: "Block", x: 45, y: 25, size: 42, c: kits[i][3], r: 5 },
      { name: "Dot", x: 28, y: 51, size: 28, c: "#161616", r: 50 },
    ];
    s.kit ??= 0;
    s.history ??= [];
    s.layers ??= fresh(s.kit);
    s.i ??= 0;
    const box = (x, i, edit) =>
      `<button type="button" data-act="layer" data-val="${i}" aria-label="${x.name}" style="left:${x.x}%;top:${x.y}%;width:${x.size}%;height:${x.size}%;background:${x.c};border-radius:${x.r}%" class="shape ${edit && s.i === i ? "focus" : ""}" ${edit ? "" : "disabled"}></button>`;
    const poster = (i, edit = false, saved = false) =>
      `<div class="poster" style="background:${kits[i][1]}">${(edit || saved ? s.layers : fresh(i)).map((x, j) => box(x, j, edit)).join("")}</div>`;
    const gallery = `<section class="gallery" id="templates"><h2>Start from a shape.</h2><div class="kits">${kits.map(([t], i) => `<article>${poster(i)}${b(t + "　↗", "kit", i)}</article>`).join("")}</div></section>`;
    const selected = s.layers[s.i],
      save = () => {
        s.history.push(structuredClone(s.layers));
        if (s.history.length > 30) s.history.shift();
      };
    const html =
      page === "home"
        ? `<header class="spread"><b>${name}</b>${jump("Templates", "templates")}${link("Open editor", "editor", "solid")}</header><main><section class="hero"><div><h1>${title("Ideas are a<br>team sport.")}</h1><p>${subtitle("Make something together, from a rough shape to the final frame.")}</p>${link(cta("Start designing"), "editor", "solid")}</div><div class="art">${poster(0)}<strong>↖ Mira</strong><em>✳</em></div></section>
 <section class="play"><h2>One canvas,<br>many directions.</h2>${link("Explore files ↗", "gallery", "line")}</section>${gallery}</main>`
        : page === "gallery"
          ? `<main>${gallery}${link("My latest design →", "editor", "solid")}</main>`
          : page === "present"
            ? `<main class="present">${poster(s.kit, false, true)}${link("Edit design", "editor", "solid")}</main>`
            : `<main class="editor"><div class="tools spread"><b>${project?.name ? name + " · " : ""}${kits[s.kit][0]}</b>${s.history.length ? b("↶ Undo", "undo") : "<small>No edits</small>"}${link("Present ▷", "present", "btn")}</div><div class="frame"><aside><b>Layers</b>${s.layers.map((x, i) => b("◇　" + x.name, "layer", i, i === s.i ? "chosen" : "")).join("")}</aside><div class="canvas">${poster(s.kit, true)}</div>
 <aside class="stack"><b>${selected.name}</b><label>Fill <input type="color" value="${selected.c}"></label>${["x", "y", "size"].map((k) => `<label>${k.toUpperCase()}<input type="range" min="${k === "size" ? 10 : 0}" max="${k === "size" ? 90 : 95}" value="${selected[k]}" data-k="${k}"></label>`).join("")}${b("Align center", "align", "", "line")}</aside></div></main>`;
    return {
      html,
      act(k, v) {
        if (k === "kit") {
          s.kit = +v;
          s.layers = fresh(+v);
          s.history = [];
          return go("editor");
        }
        if (k === "layer") s.i = +v;
        if (k === "undo" && s.history.length) s.layers = s.history.pop();
        if (k === "align") {
          save();
          selected.x = selected.y = (100 - selected.size) / 2;
        }
        draw();
      },
      ready() {
        if (page !== "editor") return;
        const board = q(".poster");
        for (const t of document.querySelectorAll("input")) {
          let changed = false;
          t.oninput = () => {
            if (!changed) save();
            changed = true;
            const key = t.dataset.k || "c";
            selected[key] = key === "c" ? t.value : +t.value;
            board.innerHTML = s.layers.map((x, i) => box(x, i, true)).join("");
          };
          t.onchange = () => draw();
        }
        board.onpointerdown = (e) => {
          const el = e.target.closest(".shape");
          if (!el) return;
          const r = board.getBoundingClientRect(),
            i = +el.dataset.val,
            x = s.layers[i],
            a = x.x,
            c = x.y;
          s.i = i;
          let moved = false;
          board.setPointerCapture(e.pointerId);
          board.onpointermove = (ev) => {
            if (!moved) save();
            moved = true;
            x.x = Math.min(95, Math.max(0, a + ((ev.clientX - e.clientX) * 100) / r.width));
            x.y = Math.min(95, Math.max(0, c + ((ev.clientY - e.clientY) * 100) / r.height));
            el.style.left = x.x + "%";
            el.style.top = x.y + "%";
          };
          board.onpointercancel = board.onpointerup = () => {
            board.onpointermove = null;
            draw();
          };
        };
      },
    };
  },
  `header{padding:12px 4vw}header b{font-size:24px}.hero,.play{display:grid;grid-template-columns:1fr 1fr;align-items:center;padding:7vw 5vw;gap:3vw;background:#ffafa3;color:#161616}.hero h1,.play h2{font-weight:500;font-size:clamp(42px,7vw,128px);letter-spacing:-.065em}.hero p{margin:24px 0;font-size:18px}.art{transform:rotate(8deg);position:relative}.art strong{position:absolute;bottom:20%;right:0;background:#2167ff;padding:8px;color:white;transform:rotate(-12deg)}.art em{font:normal 12vw/1 Arial;position:absolute;top:1%;left:-3%}.poster{aspect-ratio:1;position:relative;overflow:hidden;touch-action:none}.shape{position:absolute;touch-action:none;padding:0;min-height:0;cursor:grab}.shape:disabled,.shape:hover{opacity:1}.shape.focus{outline:2px solid #1486ff;outline-offset:4px}.play{background:#c8ef81;justify-items:start}.play .line{border-color:black}.gallery,.present{padding:6vw}.present .poster{max-width:560px;margin:auto}.kits{display:grid;grid-template-columns:repeat(3,1fr);gap:var(--space);margin-top:30px}.frame{display:grid;grid-template-columns:16% 1fr 22%;min-height:75vh}.editor aside,.tools{padding:15px;border-block:1px solid var(--line);font-size:13px}.canvas{background:radial-gradient(var(--line) 1px,var(--soft) 1px) 0 0/16px 16px;padding:6vw;display:grid;align-items:center}.editor input,.editor aside button{width:100%}input[type=color]{height:32px;padding:0}.chosen{background:var(--soft)}@media(max-width:640px){.hero,.play,.frame{display:block}.art{margin:34px}.frame aside{display:flex;align-items:center;gap:6px;flex-wrap:wrap}.frame aside>*{flex:1 1 65px}.kits{grid-template-columns:1fr}.frame aside button{font-size:12px}.poster{max-width:400px;margin:auto}}`,
);

register(
  "claude",
  "Claude",
  [],
  "library",
  "conversation",
  "Warm editorial canvas, generous leading, serif headlines and quiet illustration",
  "Choose a prompt → compose → local response → follow-up → revisit conversations",
  function claude({ s, page, project, q, draw, go, link, jump, name, esc, cta, subtitle, title, b }) {
    const topics = [
      "Outline a launch plan",
      "Write a field note",
      "Critique an interface",
      "Summarize a meeting",
    ];
    const hints = [
      "Start with a single audience. Define a launch date and split preparation into research, production and follow-up.",
      "Open with one observation. Record the conditions, the detail that surprised you, and one unanswered question.",
      "Trace the main action from first glance to completion. Check hierarchy, focus, undo and narrow screens.",
      "Record decisions first. Pair each next action with its owner and deadline, and isolate any open questions.",
    ];
    s.threads ??= [];
    s.id ??= -1;
    s.draft ??= project?.brief || "";
    const thread = s.threads[s.id] || [];
    const art = `<svg viewBox="0 0 400 380" aria-hidden="true">${Array.from({ length: 34 }, (_, i) => `<path d="M192 178 C${115 + i * 3} 94 165 25 194 16 Q223 90 199 176" stroke="#bf6447" stroke-width="2" fill="none" transform="rotate(${i * 10.59} 200 190)"/>`).join("")}<ellipse cx="200" cy="190" rx="36" ry="35" fill="#d68869"/></svg>`;
    const library = `<section id="library"><small>THE PROMPT LIBRARY</small><h2>A place to begin.</h2>${topics.map((t, i) => b(`<span>0${i + 1}</span> ${t} <i>↗</i>`, "topic", i)).join("")}</section>`;
    const html =
      page === "home"
        ? `<header class="spread"><b>${name}</b>${jump("Use cases", "library")}${link("Start a chat", "conversation", "solid")}</header><main><section class="welcome"><div><h1>${title("Space to<br>think.")}</h1><p>${subtitle("Bring a rough thought, a paragraph or a problem. Take it one question at a time.")}</p>${link(cta("Try a conversation"), "conversation", "solid")}</div>${art}</section>${library}<section class="letter"><h2>How does this work?</h2><p>This local notebook pairs each prompt with a writing exercise. Nothing leaves this preview. No model is connected.</p></section></main>`
        : page === "library"
          ? `<main>${library}</main>`
          : `<main class="chat"><aside>${b("＋ New chat", "new")}<hr>${s.threads.map((t, i) => b(esc(t[0][0].slice(0, 38)), "revisit", i)).join("")}</aside>
 <section class="stack"><small>LOCAL DEMO　·　SAMPLE REPLIES</small>${thread.map(([a, c]) => `<article><p>${esc(a)}</p><div>${esc(c)}</div></article>`).join("") || "<h2>What’s on your mind?</h2>"}<div class="compose"><textarea maxlength="800" aria-label="Message" placeholder="Write a message…">${esc(s.draft)}</textarea>${b("Send ↑", "send", "", "btn")}</div>${link("Browse prompts ↗", "library")}</section></main>`;
    return {
      html,
      ready() {
        const t = q("textarea");
        if (t) {
          t.oninput = () => (s.draft = t.value);
          t.onkeydown = (e) => {
            if (e.key === "Enter" && !e.shiftKey && !e.isComposing) {
              e.preventDefault();
              q("[data-act=send]").click();
            }
          };
          t.scrollIntoView({ block: "nearest" });
        }
      },
      act(k, v) {
        if (k === "topic") {
          s.id = -1;
          s.draft = topics[v];
          return go("conversation");
        }
        if (k === "new" || k === "revisit") {
          s.id = k === "new" ? -1 : +v;
          s.draft = "";
          return draw(0);
        }
        const t = q("textarea"),
          x = t.value.trim();
        if (!x) {
          t.focus();
          return;
        }
        if (s.id < 0) s.id = s.threads.push([]) - 1;
        const idx = topics.indexOf(x);
        s.threads[s.id].push([x, hints[idx < 0 ? (x.length + thread.length) % 4 : idx]]);
        s.draft = "";
        draw();
        q("textarea").focus();
      },
    };
  },
  `header{padding:18px 5vw;border-bottom:1px solid var(--line)}header b{font:600 28px Georgia}h1,h2{font-weight:400;letter-spacing:-.045em}.welcome{display:grid;grid-template-columns:1fr 1fr;align-items:center;padding:7vw;gap:3vw}.welcome h1{font-size:clamp(54px,9vw,138px)}.welcome p,.letter p{font-size:18px;margin:24px 0}.welcome svg{transform:rotate(calc(35deg * var(--scroll,0)))}#library,.letter{padding:7vw 10vw;background:var(--soft)}#library h2{margin:26px 0}#library button{display:flex;align-items:center;width:100%;gap:30px;padding:25px 0;border-top:1px solid var(--line);font:clamp(18px,2.6vw,37px) var(--type);text-align:left}#library i{margin-left:auto}#library span{font-size:14px}.letter{background:var(--paper)}.chat{display:grid;grid-template-columns:23% 1fr}.chat aside{padding:18px;background:var(--soft)}.chat aside button{display:block;text-align:left}.chat section{align-self:center;padding:6vw}.compose{display:grid;justify-items:end;padding:14px;background:var(--paper);border:1px solid var(--line);border-radius:18px;box-shadow:0 9px 20px #0001}textarea{width:100%;border:0;min-height:100px}article p{background:var(--soft);margin-left:auto;padding:14px;border-radius:var(--radius)}article div{font:20px/1.55 var(--type);padding:22px 0;animation:arrive var(--time) both}@media(max-width:580px){.welcome,.chat{display:block}.welcome svg{width:58%;margin:auto}.chat aside{display:flex;flex-wrap:wrap;gap:12px}}`,
);

register(
  "github",
  "GitHub",
  [],
  "files",
  "pull-request",
  "Engineering-paper hairlines and a shared grid lead into a dark source browser",
  "View repository → select files → edit a branch → review changes → merge",
  function github({ s, page, project, draw, go, q, b, link, jump, name, title, subtitle, cta, esc }) {
    s.repo ??= {
      "README.md":
        "# " +
        (project?.name || "Atlas") +
        "\n\n" +
        (project?.brief || "An open atlas of coastal walks.") +
        "\n\n## Getting started\nPick a trail and pack for the weather.",
      "index.js": "export const routes = ['North', 'Harbour', 'Island']\nexport const miles = [7, 3, 11]",
      "theme.css": ":root {\n  --sea: #2c7784;\n  --clay: #e78756;\n}\n\nbody { margin: 0; }",
    };
    s.file ??= "README.md";
    s.draft ??= {};
    s.stars ??= 42;
    const files = Object.keys(s.repo),
      changed = files.filter((x) => s.draft[x] != null && s.draft[x] !== s.repo[x]);
    const visual = `<div class="lattice">${Array.from({ length: 140 }, (_, i) => `<div style="opacity:${0.13 + (Math.sin(i * 0.47) + 1) * 0.4};transform:translateY(${Math.round(12 * Math.sin(i * 0.45))}px)"></div>`).join("")}</div>`;
    const tree = `<div class="tree"><div class="spread"><b>⑂　main</b><small>${s.merged ? "Merge pull request #25" : "Update project notes"}</small></div>${files.map((x) => b("▱　" + x + (changed.includes(x) ? "　· modified" : ""), "file", x)).join("")}</div>`;
    const header = `<div class="spread"><h3>fieldwork / ${esc(project?.name || "atlas")}</h3>${b((s.star ? "★ " : "☆ ") + s.stars, "star", "", "line")}${link("Pull request · " + changed.length, "pull-request", "line")}</div>`;
    let html =
      page === "home"
        ? `<main class="paper"><header class="spread"><strong>${name}</strong>${jump("Platform", "platform")}${link("View repository", "files", "solid")}</header><section class="intro"><h1>${title("Great software<br>starts together.")}</h1><p>${subtitle("An open workspace for ideas, code and the conversations that connect them.")}</p>${link(cta("Explore the repository →"), "files", "btn")}${visual}</section>
 <section id="platform"><article><small>01　/　COLLABORATE</small><h2>Start a branch.</h2><p>Edit any of the example files, compare your changes and merge them into the project.</p></article>${tree}</section>
 <section><article><h2>Review every line.</h2></article><article>${link("Open pull request →", "pull-request", "solid")}</article></section></main>`
        : `<main class="repo stack">${header}${
            page === "files"
              ? tree + `<article><small>README.md</small><pre>${esc(s.repo["README.md"])}</pre></article>`
              : page === "file"
                ? `<article class="stack"><div class="spread"><b>${s.file}</b>${link("All files", "files")}</div><textarea aria-label="Edit file" spellcheck="false" rows="13">${esc(s.draft[s.file] ?? s.repo[s.file])}</textarea>${b("Review changes →", "review", "", "btn")}</article>`
                : `<h2>feature → main</h2>${changed.map((x) => `<article><b>${x}</b><pre class="del">− ${esc(s.repo[x])}</pre><pre class="plus">+ ${esc(s.draft[x])}</pre></article>`).join("") || (s.merged ? "Merged successfully." : "Choose a file and edit its contents to start a review.")}${changed.length ? b("Merge changes", "merge", "", "btn") : ""}${link("Browse files", "files", "line")}`
          }</main>`;
    return {
      html,
      ready() {
        const t = q("textarea");
        if (t) t.oninput = () => (s.draft[s.file] = t.value);
      },
      act(k, v) {
        if (k === "file") {
          s.file = v;
          return go("file");
        }
        if (k === "review") return go("pull-request");
        if (k === "star") {
          s.star = !s.star;
          s.stars += s.star ? 1 : -1;
        }
        if (k === "merge") {
          Object.assign(s.repo, s.draft);
          s.draft = {};
          s.merged = true;
        }
        draw();
      },
    };
  },
  `.paper{margin:0 4vw;border-inline:1px solid var(--line)}header{padding:14px 4vw}header strong{font-size:23px;letter-spacing:-.04em}.intro{display:block;text-align:center;position:relative;background:linear-gradient(var(--line) 1px,transparent 1px) 0 0/44px 44px,linear-gradient(90deg,var(--line) 1px,transparent 1px) 0 0/44px 44px;padding:7vw 3vw 4vw}.intro h1{letter-spacing:-.07em;font-size:clamp(40px,8vw,125px)}.intro p{margin:20px auto;max-width:40ch;font-size:18px}.lattice{display:grid;grid-template-columns:repeat(20,1fr);gap:5px;max-width:680px;margin:48px auto 12px;transform:perspective(530px) rotateX(36deg)}.lattice div{background:var(--accent);aspect-ratio:1.65;border-radius:3px;box-shadow:0 6px var(--ink)}section{display:grid;grid-template-columns:1fr 1fr;border-top:1px solid var(--line)}article,.tree{padding:4vw;border-right:1px solid var(--line)}article h2{margin:24px 0}.tree button{width:100%;display:block;border-top:1px solid var(--line);text-align:left;padding:14px 0;font-family:monospace}.repo{background:#0d1117;color:#e6edf3;--line:#343d47;padding:4vw}.repo article,.repo .tree{border:1px solid var(--line);border-radius:9px;padding:20px}pre,textarea{white-space:pre-wrap;font:14px/1.7 Consolas,monospace;margin:18px 0;padding:14px}textarea{background:#141923;color:white;width:100%}.del{background:#4a1e26}.plus{background:#123723}@media(max-width:610px){section{display:block}.lattice{gap:3px}}`,
);

register(
  "notion",
  "Notion",
  [],
  "templates",
  "workspace",
  "Ink illustration, oversized editorial headlines and pastel feature blocks meet a document workspace",
  "Browse templates → create page → edit blocks and checklist → search workspace",
  function notion({ s, project, page, draw, go, q, name, link, b, jump, esc, title, subtitle, cta }) {
    const examples = [
      [
        "Project hub",
        "Launch plan",
        "Agree on the release date and share the first draft with the studio.",
        "Invite team",
        "Publish draft",
      ],
      [
        "Personal journal",
        "Sunday notes",
        "Write down three highlights from your week.",
        "One thing I learned",
        "Next week",
      ],
      [
        "Team wiki",
        "Welcome guide",
        "A shared place for the tools and practices that shape our work.",
        "Add resources",
        "Share the handbook",
      ],
    ];
    s.docs ??= [
      {
        title: project?.name || "Studio notebook",
        body: project?.brief || "Build a small library of ideas with your team.",
        tasks: [
          ["Plan workshop", true],
          ["Draft the outline", false],
        ],
      },
    ];
    s.id ??= 0;
    const doc = s.docs[s.id];
    const templates = `<section class="templates" id="templates"><h2>Start with a little structure.</h2><div>${examples.map(([key, t, x], i) => `<article><small>0${i + 1}　/　TEMPLATE</small><h3>${key}</h3><p>${x}</p>${b("Use template ↗", "create", i)}</article>`).join("")}</div></section>`;
    const illustration = `<svg viewBox="0 0 530 325" role="img" aria-label="An ink drawing of a hand-built desk and papers"><g stroke="currentColor" stroke-width="4" fill="var(--paper)" stroke-linejoin="round"><path d="M17 259L501 251M78 259L60 315M435 252L457 315"/><path d="M199 143L120 48L36 162L144 181Z" fill="#fcd579"/><path d="M130 253L90 193L148 127L230 251" fill="currentColor"/><path d="M198 202L235 70L369 78L319 230L174 242Z"/><path d="M258 206L278 147L321 150L304 208Z" fill="#8cc9fa"/><path d="M353 247L342 169H417L402 248ZM417 191Q467 177 413 228"/><path d="M382 137Q357 120 385 88T385 47" fill="none"/><path d="M105 67L67 23M160 51L172 4M52 95L11 86M402 67L478 32L443 92Z"/></g></svg>`;
    const html =
      page === "home"
        ? `<header class="spread"><b>▣　${name}</b>${jump("Templates", "templates")}${link("Open workspace", "workspace", "solid")}</header>
 <main><section class="hero"><div class="stack"><h1>${title("A home for every idea.")}</h1><p>${subtitle("Write, plan and organize work in a space that feels like yours.")}</p><div>${link(cta("Start writing →"), "workspace", "btn")}</div></div>${illustration}<div class="slip"><small>▤　${esc(doc.title)}</small><hr>${doc.tasks
   .slice(0, 2)
   .map(([t, d], i) => b((d ? "☑　" : "☐　") + esc(t), "tick", i))
   .join("")}</div></section>
 ${templates}<section class="tour"><h2>Small steps. Shared progress.</h2><hr>${doc.tasks.map(([t, d]) => `<p>${d ? "☑" : "☐"}　${esc(t)}</p>`).join("")}${link("Open my pages →", "workspace")}</section></main>`
        : page === "templates"
          ? `<main>${templates}</main>`
          : `<main class="desk"><aside class="stack"><b>${name}</b><input type="search" placeholder="Search pages" aria-label="Search pages">${s.docs.map((x, i) => b("▤　" + esc(x.title || "Untitled"), "open", i, i === s.id ? "active" : "")).join("")}${b("＋ New page", "new")}${link("Templates", "templates")}</aside>
 <article class="stack"><small>WORKSPACE　/　${s.id + 1}　·　Saved in this session</small><input id="subject" aria-label="Page title" placeholder="Untitled" maxlength="64" value="${esc(doc.title)}"><textarea rows="5" aria-label="Notes" placeholder="Write something…">${esc(doc.body)}</textarea>
 <h3>To-do</h3>${doc.tasks.map(([t, d], i) => `<label><input type="checkbox" data-i="${i}" ${d ? "checked" : ""}> ${esc(t)}</label>`).join("")}
 <div class="row"><input id="task" placeholder="New task" aria-label="New task" required>${b("Add", "add", "", "line")}</div></article></main>`;
    return {
      html,
      ready() {
        if (!q("#subject")) return;
        q("#subject").oninput = (e) => {
          doc.title = e.target.value;
          q(".active").textContent = "▤ " + (doc.title || "Untitled");
        };
        q("textarea").oninput = (e) => (doc.body = e.target.value);
        q("input[type=search]").oninput = (e) =>
          document
            .querySelectorAll("[data-act=open]")
            .forEach(
              (el) => (el.hidden = !el.textContent.toLowerCase().includes(e.target.value.toLowerCase())),
            );
        document
          .querySelectorAll("[data-i]")
          .forEach((el) => (el.onchange = () => (doc.tasks[el.dataset.i][1] = el.checked)));
        q("#task").onkeydown = (e) => {
          if (e.key === "Enter") q("[data-act=add]").click();
        };
      },
      act(k, v) {
        if (k === "tick") doc.tasks[v][1] = !doc.tasks[v][1];
        if (k === "open") s.id = +v;
        if (k === "add") {
          if (!q("#task").reportValidity()) return;
          doc.tasks.push([q("#task").value, false]);
        }
        if (k === "create" || k === "new") {
          const x = examples[v];
          s.id =
            s.docs.push(
              x
                ? { title: x[1], body: x[2], tasks: x.slice(3).map((t) => [t, false]) }
                : { title: "", body: "", tasks: [] },
            ) - 1;
          return go("workspace");
        }
        draw();
      },
    };
  },
  `header{padding:13px 5vw}header b{font-size:22px}.hero{display:grid;grid-template-columns:1fr 1fr;align-items:center;padding:7vw 6vw}.hero{position:relative;padding-bottom:9vw}.slip{position:absolute;right:6%;bottom:4%;background:var(--paper);box-shadow:0 9px 35px #0002;min-width:19%;max-width:35%;border:1px solid var(--line);padding:12px 18px;transform:rotate(-4deg);border-radius:10px}.slip hr{margin:6px 0}.slip button{display:block;padding:3px;font-weight:450}.slip button:hover{text-decoration:line-through}@media(max-width:680px){.slip{position:relative;right:auto;max-width:82%;margin:-6vw auto 0}.slip button{min-height:26px}}.hero h1{font-weight:800;letter-spacing:-.06em}.hero p{font-size:19px}.hero svg{transform:rotate(calc(-6deg * var(--scroll,0)))}.templates,.tour{padding:5vw 6vw}.templates>div{display:grid;grid-template-columns:repeat(3,1fr);gap:var(--space);margin:26px 0}.templates article{padding:26px;background:#e4ebfc;color:#161616;border-radius:var(--radius)}.templates article:nth-child(2){background:#fce9c6}.templates article:last-child{background:#def6e8}.templates h3,.templates p{margin:19px 0}.tour{margin:2vw 6vw;background:var(--soft)}.desk{display:grid;grid-template-columns:26% 1fr}.desk aside{background:var(--soft);padding:18px;gap:5px;grid-template-columns:minmax(0,1fr)}aside button{text-align:left;padding:9px}.active{background:var(--line);border-radius:6px}.desk article{padding:8vw 7vw;grid-template-columns:1fr}.desk article>*{min-width:0}#subject,textarea{border:0;padding:0}#subject{font-size:clamp(24px,4vw,58px);font-weight:700;letter-spacing:-.04em}label:has(:checked){text-decoration:line-through;opacity:.65}@media(max-width:680px){.hero,.desk{display:block}header b{font-size:17px}header button{font-size:12px}header .solid{padding:8px 10px}header.spread{gap:5px}.templates>div{grid-template-columns:1fr}.hero svg{width:68%;margin:14px auto}.desk aside{display:flex;flex-wrap:wrap;gap:8px}.desk aside input{width:100%}}`,
);

register(
  "vercel",
  "Vercel",
  [],
  "templates",
  "deploy",
  "Geometric engineering grid with strict monochrome type and restrained spectral accents",
  "Select a starter → configure environment → simulate build logs → promote or roll back",
  function vercel({ s, page, project, draw, go, q, b, link, name, jump, title, esc, subtitle, cta, tabs }) {
    const templates = ["Portfolio", "Commerce", "Knowledge base"];
    s.kit ??= 0;
    s.env ??= 0;
    s.jobs ??= [{ label: "atlas", env: "Production", type: "Portfolio", status: "Ready" }];
    s.id ??= 0;
    s.label ??=
      project?.name
        ?.toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .slice(0, 32)
        .replace(/^-|-$/g, "") || "new-project";
    s.prod ??= 0;
    const current = s.jobs[s.id];
    const mesh = `<svg viewBox="0 0 900 300" aria-hidden="true"><defs><linearGradient id="spectrum"><stop stop-color="#00c9ff"/><stop offset=".46" stop-color="#2c69ff"/><stop offset=".67" stop-color="#eb44be"/><stop offset="1" stop-color="#f7b21e"/></linearGradient></defs>${Array.from({ length: 65 }, (_, i) => `<path d="M-10 ${92 + i * 4}Q180 ${315 - i * 6} 450 124T910 ${86 + i * 3}" stroke="url(#spectrum)" fill="none" opacity=".64"/>`).join("")}<path d="M450 26L359 179H541Z" fill="var(--ink)"/></svg>`;
    const grid = `<section id="starters"><h2>Start with a template.</h2><div class="tiles">${templates.map((t, i) => b(`<div class="blueprint draft${i}"></div>${t}　↗`, "pick", i)).join("")}</div></section>`;
    const html =
      page === "home"
        ? `<header class="spread"><b>▲　${name}</b>${jump("Templates", "starters")}${link("Deployments", "history")}</header><main class="grid"><section class="head"><h1>${title("Build. Ship. Repeat.")}</h1><p>${subtitle("Move from a prototype to a production release with a preview for every change.")}</p><div class="row">${link(cta("Start deploying"), "deploy", "solid")}${link("Browse starters", "templates", "line")}</div>${mesh}</section>
 ${grid}<section class="network"><small>PRODUCTION　/　${esc(s.jobs[s.prod].label)}</small><h2>Every release has a history.</h2>${link("Manage deployments →", "history")}</section></main>`
        : page === "templates"
          ? `<main>${grid}</main>`
          : page === "deploy"
            ? `<main class="console stack"><h2>${title("New project")}</h2>${tabs(templates, s.kit, "kit")}<label>Project name<input id="project" required pattern="[a-z0-9]+(-[a-z0-9]+)*" maxlength="32" value="${esc(s.label)}"></label><small>Lowercase letters, digits and single hyphens</small>${tabs(["Preview", "Production"], s.env, "env")}${b("Deploy", "run", "", "solid")}</main>`
            : page === "history"
              ? `<main class="console stack"><h2>Deployments</h2>${s.jobs
                  .map((j, i) =>
                    b(
                      `<div class="spread"><strong>●  ${esc(j.label)}</strong><small>${i === s.prod ? "Production" : j.status} · #${i + 1}</small></div>`,
                      "job",
                      i,
                      "job",
                    ),
                  )
                  .reverse()
                  .join("")}${link("New project", "deploy", "line")}</main>`
              : `<main class="console stack"><small>BUILD #${s.id + 1}　/　${esc(current.env)}</small><h2>${esc(current.label)}</h2><pre role="status">→ ${current.type}\n${["Resolving dependencies", "Compiling client", "Publishing preview", "Ready"].slice(0, (current.step ?? 3) + 1).join("\n→ ")}</pre>
 ${current.status === "Ready" ? (s.id === s.prod ? "● Current production" : b(s.id < s.prod ? "Roll back to this build" : "Promote to production", "promote", "", "solid")) : b("Cancel build", "cancel", "", "line")}${link("View all deployments", "history")}</main>`;
    return {
      html,
      ready() {
        if (q("#project")) q("#project").oninput = (e) => (s.label = e.target.value);
        if (page === "log" && current.status === "Building") {
          const t = setTimeout(() => {
            if (++current.step === 3) {
              current.status = "Ready";
              if (current.env === "Production") s.prod = s.id;
            }
            draw();
          }, 540);
          return () => clearTimeout(t);
        }
      },
      act(k, v) {
        if (k === "job") {
          s.id = +v;
          return go("log");
        }
        if (k === "cancel") {
          current.status = "Cancelled";
          return go("history");
        }
        if (k === "promote") s.prod = s.id;
        else if (k === "run") {
          if (!q("#project").reportValidity()) return;
          s.id =
            s.jobs.push({
              type: templates[s.kit],
              label: s.label,
              env: s.env ? "Production" : "Preview",
              status: "Building",
              step: 0,
            }) - 1;
          return go("log");
        } else s[k] = +v;
        draw();
      },
    };
  },
  `header{padding:13px 4vw;border-bottom:1px solid var(--line)}header b{font:700 23px var(--type);letter-spacing:-.065em}.grid{margin:0 5vw;border-inline:1px solid var(--line)}section{border-bottom:1px solid var(--line);position:relative}section:before,section:after{content:"+";position:absolute;bottom:-14px;font:24px monospace;left:-7px}section:after{left:auto;right:-7px}.head{text-align:center;padding:9vw 3vw 0;background:linear-gradient(transparent 98%,var(--line) 100%) 0 0/48px 48px,linear-gradient(90deg,transparent 98%,var(--line) 100%) 0 0/48px 48px}.head h1{font-weight:700;letter-spacing:-.065em}.head p{font-size:clamp(17px,2vw,24px);max-width:44ch;margin:24px auto;color:var(--muted)}.head .row{justify-content:center}.head svg{margin-top:30px;transform:translateY(calc(-24px * var(--scroll,0)))}#starters,.network{padding:6vw 4vw}.tiles{display:grid;grid-template-columns:repeat(3,1fr);margin-top:30px}.tiles button,.job{border:1px solid var(--line);padding:16px;text-align:left}.blueprint{height:112px;margin-bottom:22px;background:repeating-linear-gradient(45deg,var(--soft) 0 5px,var(--ink) 6px 7px)}.draft1{background:repeating-radial-gradient(circle,var(--ink) 0 1px,var(--paper) 2px 7px)}.draft2{background:conic-gradient(from 30deg,var(--paper),var(--ink))}.console{max-width:780px;margin:auto;padding:6vw}.console input{display:block;width:100%;margin-top:10px}.console pre{background:#0e0e0e;color:white;white-space:pre-wrap;min-height:250px;font:13px/2 monospace;padding:23px}@media(max-width:590px){.tiles{grid-template-columns:1fr}.head{padding-top:58px}.head svg{margin:38px 0}.tiles button{margin-bottom:10px}}`,
);
