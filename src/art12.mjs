// Original, self-contained vectors. No external images, wordmarks or font files.
const repeat = (n, fn) => Array.from({ length: n }, (_, i) => fn(i)).join("");
export function illustration(s, j = 0) {
  const a = s.art,
    seed = [...s.id].reduce((n, c) => n + c.charCodeAt(0), j * 83),
    k = seed % 47;
  const path = (d, f = "url(#g)", p = "") => `<path d="${d}" fill="${f}" ${p}/>`;
  const rect = (x, y, w, h, r = 0, f = "url(#g)", p = "") =>
    `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${f}" ${p}/>`;
  const dot = (x, y, r, f = "url(#g)", p = "") => `<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" ${p}/>`;
  const A = s.accent,
    B = s.bg,
    I = s.ink,
    W = "#fffcf6",
    N = "#14191e",
    G = "url(#g)",
    R = "url(#r)",
    T = "url(#t)";
  const line = (d, w = 2, f = I) =>
    path(d, "none", `stroke="${f}" stroke-width="${w}" stroke-linecap="round"`);
  const group = (content, tr, op = 1) => `<g transform="${tr}" opacity="${op}">${content}</g>`;
  const rotate = (deg) => "rotate(" + deg + " 300 190)";
  const mountains = () =>
    rect(0, 0, 600, 380, 0, T) +
    dot(430 - k, 92 + k, 45, W) +
    repeat(5, (i) =>
      path(
        `M0 ${175 + i * 36} Q${125 + k} ${38 + i * 57} 280 ${162 + i * 38} T620 ${121 + i * 28} V400H0`,
        i % 2 ? A : N,
        `opacity="${0.25 + i * 0.115}"`,
      ),
    );
  const screen = () =>
    rect(150, 66, 300, 215, 12, N) +
    rect(159, 75, 282, 197, 6, G) +
    dot(341, 155, 81, R) +
    line("M181 101h81m-81 9h57", 4, W);
  const is = (...names) => names.includes(a);
  let art = "";
  if (is("coupe", "race", "touring", "compact", "wedge", "speed", "sedan")) {
    const peak = { coupe: 117, race: 125, touring: 90, compact: 86, wedge: 130, speed: 109, sedan: 100 }[a],
      hood = a === "compact" ? 152 : 119 - k;
    const rim = (x) =>
      dot(x, 256, 48, N) +
      dot(x, 256, 34, R) +
      dot(x, 256, 29, N) +
      repeat(9, (i) => group(line("M" + x + " 248l6 -17", 4, "#acb7bd"), `rotate(${i * 40} ${x} 256)`)) +
      dot(x, 256, 7, A);
    art =
      rect(0, 0, 600, 380, 0, T) +
      dot(396, 131, 110, R) +
      path("M0 251h600v129H0", N, 'opacity=".49"') +
      repeat(6, (i) => line("M0 " + (269 + i * 16) + "l600 " + i * 8, 1, "#ffffff38")) +
      path(
        `M37 233L51 175L${hood} 162 Q202 ${peak - 11} 280 ${peak} Q346 ${peak} 431 166 Q534 174 567 215 L578 253 Q503 267 39 257Z`,
        G,
      ) +
      path(
        `M${hood + 32} 161Q210 ${peak} 264 ${peak + 8}L278 164Z M276 ${peak + 8}Q320 ${peak} 413 167L290 164Z`,
        N,
      ) +
      line("M58 189 Q295 171 504 195L551 218L491 209", 4, W) +
      path("M199 232L394 208L384 235L199 246", N, 'opacity=".45"') +
      rim(148) +
      rim(451);
  } else if (is("villa", "meadow", "sky", "ocean", "dunes", "mountain", "summit", "sun")) {
    art = mountains();
    if (a === "villa")
      art += group(
        rect(60, 158, 318, 152, 0, W) +
          rect(90, 185, 260, 125, 0, N) +
          repeat(6, (i) => rect(95 + i * 43, 185, 38, 120, 0, T)) +
          rect(160, 114, 306, 85, 0, "#ccab7b") +
          rect(193, 128, 245, 66, 0, N) +
          rect(39, 197, 459, 11, 0, W) +
          path("M0 318h500l-29 70H0", "#77c7cd"),
        "translate(" + k + " 0)",
      );
    if (is("mountain", "summit"))
      art +=
        path("M78 316L317 45L550 316Z", N) + path("M317 45L249 163L307 147L335 188L346 145L396 168Z", W);
    if (is("meadow", "ocean", "dunes"))
      art += repeat(28, (i) =>
        line(`M0 ${212 + i * 7} Q180 ${110 + i * 12} 320 ${202 + i * 7} T650 ${235 + i * 6}`, 1, W),
      );
    if (a === "sun")
      art =
        dot(300, 190, 158, T) +
        repeat(60, (i) => group(path("M293 45L300 148L309 46Z", A), rotate(i * 6))) +
        dot(300, 190, 55, R);
  } else if (is("phone", "laptop", "desktop", "windows", "film", "terminal")) {
    art =
      rect(0, 0, 600, 380, 0, T) +
      group(
        screen() +
          (a === "desktop"
            ? rect(275, 281, 50, 35, 4, N) + rect(215, 307, 170, 16, 7, N)
            : a === "laptop"
              ? path("M149 280H451L495 323H105Z", R)
              : ""),
        a === "windows" ? "rotate(-14 300 190)" : "translate(0 0)",
      );
    if (a === "windows") art += group(screen(), "translate(139 110) scale(.77)");
    if (a === "film")
      art +=
        repeat(12, (i) => rect(161 + i * 23, 81, 12, 9, 1, N) + rect(161 + i * 23, 257, 12, 9, 1, N)) +
        path("M283 130L349 168L283 209Z", W);
    if (is("phone", "terminal"))
      art =
        rect(0, 0, 600, 380, 0, T) +
        repeat(a === "phone" ? 2 : 1, (i) =>
          group(
            rect(213, 22, 174, 338, 29, N) +
              rect(219, 28, 162, 326, 25, G) +
              dot(300, 162, 78, R) +
              rect(267, 32, 66, 14, 9, N) +
              (a === "terminal"
                ? repeat(12, (h) => rect(230 + (h % 3) * 51, 201 + Math.floor(h / 3) * 32, 40, 20, 6, N))
                : i
                  ? dot(258, 74, 25, N) + dot(311, 74, 25, N) + dot(258, 124, 25, N)
                  : ""),
            `translate(${a === "terminal" ? 0 : i ? 92 : -83} 0) rotate(${i ? 12 : -12} 300 190)`,
          ),
        );
  } else if (is("bag", "cup", "shoe", "book", "paper", "card")) {
    art = rect(0, 0, 600, 380, 0, T);
    let product = rect(183, 56, 234, 283, 7, G);
    if (a === "bag")
      product =
        line("M233 167V100A67 67 0 0 1 367 100V167", 14, N) +
        path("M167 117H433L466 337H134Z") +
        dot(231, 153, 6, W) +
        dot(369, 153, 6, W);
    if (a === "cup")
      product =
        path("M201 97H399L368 338H232Z") +
        rect(190, 79, 220, 30, 9, N) +
        rect(205, 60, 190, 24, 5, N) +
        dot(300, 213, 58, W) +
        dot(300, 213, 47, A);
    if (a === "shoe")
      product =
        path("M80 176L120 66Q189 167 240 92L257 62Q353 161 418 170T519 242 Q305 283 82 238Z") +
        path("M78 212Q272 262 514 216Q552 256 456 262T87 261Z", W) +
        repeat(5, (i) => line(`M${267 + i * 25} ${91 + i * 16}l-35 29`, 6, N)) +
        path("M110 112L207 181L112 153Z", N);
    if (is("book", "paper"))
      product =
        rect(173, 67, 254, 282, 7, N) +
        product +
        rect(201, 56, 4, 283, 0, I) +
        repeat(8, (i) => rect(224, 108 + i * 21, i === 7 ? 91 : 156, 6, 3, W));
    if (a === "card")
      product =
        rect(120, 77, 360, 226, 24, G) +
        rect(157, 152, 54, 39, 7, "#efca83") +
        repeat(4, (i) => line(`M${160 + i * 69} 250h45`, 8, W)) +
        dot(422, 130, 25, R);
    art += group(product, rotate(a === "shoe" ? -18 : 14 - k / 2));
  } else if (
    is(
      "clock",
      "disc",
      "coin",
      "ring",
      "globe",
      "rings",
      "orbit",
      "eclipse",
      "orb",
      "portal",
      "circles",
      "marble",
    )
  ) {
    art = rect(0, 0, 600, 380, 0, T) + dot(300, 190, 156, is("disc", "eclipse") ? N : R);
    if (is("disc", "coin", "rings"))
      art +=
        repeat(24, (i) =>
          dot(300, 190, 125 + i * 1.1, "none", `stroke="${W}" opacity=".34" stroke-width=".5"`),
        ) +
        dot(300, 190, a === "coin" ? 107 : 56, G) +
        dot(300, 190, 8, W);
    if (a === "clock")
      art +=
        repeat(60, (i) => group(line(i % 5 ? "M300 48v6" : "M300 48v16", 3, N), rotate(i * 6))) +
        line("M300 92v98l79 38", 8, N);
    if (a === "globe")
      art += repeat(
        13,
        (i) =>
          `<ellipse cx="300" cy="190" rx="${i * 12}" ry="155" fill="none" stroke="${I}"/>` +
          `<ellipse cx="300" cy="190" rx="155" ry="${i * 12}" fill="none" stroke="${I}"/>`,
      );
    if (is("ring", "rings", "portal", "orbit", "marble", "circles"))
      art += repeat(a === "ring" ? 1 : 8, (i) =>
        group(
          `<ellipse cx="300" cy="190" rx="${229 - i * 17}" ry="${98 - i * 6}" fill="none" stroke="url(#g)" stroke-width="${a === "ring" ? 41 : 6}"/>`,
          rotate(i * 21 - 26),
        ),
      );
  } else if (
    is(
      "track",
      "bars",
      "steps",
      "wave",
      "waves",
      "ribbon",
      "mesh",
      "beam",
      "beams",
      "rays",
      "plume",
      "mist",
      "flame",
    )
  ) {
    art = rect(0, 0, 600, 380, 0, T);
    if (is("bars", "steps", "wave"))
      art += repeat(42, (i) => {
        const h =
          a === "steps"
            ? 45 + 34 * Math.floor(i / 5)
            : 50 + Math.sin(i * 0.29) * Math.sin(i * 1.9) * 102 + 121;
        return rect(
          i * 14 + 10,
          a === "wave" ? 190 - h / 2 : 345 - h,
          10,
          h,
          a === "steps" ? 0 : 5,
          i % 4 ? G : A,
        );
      });
    else if (is("beam", "beams", "rays"))
      art += repeat(a === "beam" ? 3 : 36, (i) => group(path("M0 18L303 190L0 124Z", G), rotate(i * 10)));
    else
      art += repeat(40, (i) =>
        group(
          line(
            `M-100 ${165 + i * 5} C150 ${-160 + i * 14} 365 ${645 - i * 13} 710 ${i * 7}`,
            a === "ribbon" ? 6 : 2,
            i % 6 ? G : I,
          ),
          rotate(k - 23),
          0.83,
        ),
      );
  } else if (
    is(
      "controller",
      "visor",
      "faces",
      "drone",
      "rocket",
      "leaf",
      "snow",
      "street",
      "branch",
      "network",
      "chain",
      "nodes",
    )
  ) {
    art = rect(0, 0, 600, 380, 0, T);
    if (a === "controller" || a === "visor")
      art +=
        path("M106 291Q119 16 240 94H360Q481 16 494 291Q472 376 387 240H213Q122 364 106 291Z") +
        (a === "visor"
          ? rect(151, 107, 298, 107, 50, N)
          : line("M167 167h66m-33 -33v66", 14, N) +
            dot(397, 153, 13, W) +
            dot(431, 181, 13, N) +
            dot(254, 206, 23, N) +
            dot(350, 206, 23, N));
    if (a === "drone")
      art +=
        repeat(4, (i) =>
          group(
            line("M300 190l125 0", 22, N) + dot(426, 190, 58, R) + dot(426, 190, 13, N),
            rotate(i * 90 + 45),
          ),
        ) + rect(248, 120, 104, 140, 33, G);
    if (a === "rocket")
      art += group(
        path("M245 270Q231 75 300 20Q369 75 355 270Z") +
          dot(300, 153, 37, N) +
          path("M265 275L300 360L335 275Z", W),
        rotate(27),
      );
    if (a === "leaf") art += path("M299 342Q124 191 300 23Q490 205 299 342Z") + line("M300 110V372", 6, N);
    if (a === "snow")
      art += repeat(6, (i) =>
        group(line("M300 190V24M300 93L257 52M300 93L343 52", 11, I), rotate(i * 60)),
      );
    if (a === "faces")
      art += repeat(3, (i) =>
        group(
          dot(300, 190, 81, i === 1 ? R : G) +
            dot(277, 177, 6, N) +
            dot(322, 177, 6, N) +
            line("M275 208Q300 236 325 208", 6, N),
          `translate(${(i - 1) * 147} ${i % 2 ? -33 : 24})`,
        ),
      );
    if (a === "street")
      art +=
        repeat(
          10,
          (i) => line("M" + i * 70 + " 0l-83 380", 10, W) + line("M0 " + (i * 51 - 68) + "l600 104", 7, W),
        ) +
        line("M102 272L176 133L464 183L490 81", 10, N) +
        dot(102, 272, 19, A) +
        dot(490, 81, 19, N);
    if (is("nodes", "network", "chain", "branch"))
      art +=
        repeat(8, (i) => {
          const x = 60 + i * 68,
            y = 186 + Math.sin(i * 1.5) * 101;
          return line("M" + x + " " + y + "L300 190", 3, I) + dot(x, y, 24, R);
        }) + dot(300, 190, 49, G);
  } else {
    const count =
      {
        tiles: 4,
        boxes: 3,
        layers: 5,
        blocks: 3,
        shapes: 2,
        icons: 5,
        gears: 2,
        cells: 6,
        chip: 6,
        database: 3,
        coral: 5,
      }[a] || 1;
    let object =
      path("M300 46L453 129L300 217L147 129Z", R) +
      path("M147 129L300 217V366L147 273Z") +
      path("M453 129L300 217V366L453 273Z", T);
    if (is("prism", "crystal"))
      object =
        path("M300 29L485 316L236 267Z") +
        path("M300 29L236 267L115 316Z", R) +
        path("M115 316L236 267L485 316Z", T);
    if (is("database", "layers"))
      object = repeat(4, (i) => rect(115, 30 + i * 73, 370, 103, a === "database" ? 52 : 5, G));
    if (is("tiles", "icons", "chip", "blocks"))
      object = rect(120, 28, 360, 327, s.radius, G) + rect(171, 81, 258, 220, s.radius, T);
    if (is("coral", "shapes", "cells", "gears", "target"))
      object = repeat(7, (i) => dot(300, 190, 168 - i * 23, i % 2 ? T : R));
    art =
      rect(0, 0, 600, 380, 0, T) +
      repeat(count * count, (i) =>
        group(
          object,
          `translate(${(600 * (i % count)) / count} ${(380 * Math.floor(i / count)) / count}) scale(${1 / count}) rotate(${(i % 3) * 14 - k / 3} 300 190)`,
          0.6 + ((i + seed) % 5) / 10,
        ),
      );
  }
  if (s.id === "figma")
    art =
      rect(0, 0, 600, 380, 0, "#edf0f5") +
      group(
        rect(124, 30, 355, 320, 20, "#9063fb") +
          dot(205, 130, 80, "#ffd34e") +
          path("M95 315L307 110L447 315Z", "#fd6936") +
          rect(351, 185, 151, 146, 12, "#19b17d") +
          rect(119, 25, 365, 330, 1, "none", 'stroke="#017aff" stroke-width="4" stroke-dasharray="9"'),
        rotate(-4),
      );
  if (s.id === "linear.app")
    art =
      rect(0, 0, 600, 380, 0, "#13151e") +
      repeat(19, (i) =>
        group(
          '<ellipse cx="300" cy="190" rx="174" ry="' +
            (32 + i * 4) +
            '" fill="none" stroke="url(#g)" stroke-width="2"/>',
          rotate(4 * i + 15),
        ),
      ) +
      dot(300, 190, 58, R);
  if (s.id === "stripe")
    art =
      rect(0, 0, 600, 380, 0, "#6855ff") +
      repeat(20, (i) =>
        group(
          rect(
            i * 43 - 100,
            -180,
            70,
            750,
            0,
            ["#94e4f9", "#9d74f5", "#ff84a8", "#ffb456", A][Math.floor(i / 4)],
          ),
          rotate(35),
          0.2 + (i % 4) * 0.18,
        ),
      ) +
      path("M0 310L600 177V380H0Z", B);
  return `<svg class="art" viewBox="0 0 600 380" preserveAspectRatio="xMidYMid ${["car", "product", "shop"].includes(s.task) ? "meet" : "slice"}" aria-hidden="true" xmlns="http://www.w3.org/2000/svg"><defs><linearGradient id="g" x2=".87" y2="1"><stop stop-color="${W}"/><stop offset=".33" stop-color="${A}"/><stop offset="1" stop-color="${I}"/></linearGradient><linearGradient id="t" x2=".38" y2="1"><stop stop-color="${B}"/><stop offset=".74" stop-color="${A}" stop-opacity=".45"/><stop offset="1" stop-color="${I}" stop-opacity=".2"/></linearGradient><radialGradient id="r" cx=".31" cy=".24" r=".82"><stop stop-color="${W}"/><stop offset=".69" stop-color="${A}"/><stop offset="1" stop-color="${N}"/></radialGradient></defs><g class="drawing">${art}</g></svg>`;
}
