// Fixed coordinates refer to the native dimensions of the supplied panels.
// Each matte separates the still illustration from the moving scenery.
const portraits = [
  [
    "左若童",
    "三一门  /  逆生三重",
    "#9beaff",
    406,
    126,
    "M408 78 Q420 78 429 87 Q436 87 441 99 Q450 110 449 130 Q454 140 450 148 L451 157 447 153 Q448 179 458 199 L452 189 Q464 216 486 225 Q501 233 511 245 Q536 271 546 313 Q557 353 567 390 C581 430 605 444 615 473 Q625 501 630 543 Q632 557 639 571 Q647 594 635 627 C623 652 601 682 566 698 Q563 638 556 612 Q555 588 553 558 Q539 536 535 512 Q526 520 506 542 Q505 547 526 562 Q541 585 522 614 Q519 653 529 684 L524 700 Q520 711 519 739 C519 809 505 817 492 844 Q487 877 468 899 L466 918 476 956 Q484 974 490 989 Q492 1001 472 1003 L457 1001 454 989 444 978 445 956 440 940 450 889 438 844 Q454 789 433 702 Q436 793 425 850 L411 919 Q424 946 414 967 L405 1005 400 1037 Q394 1061 384 1080 Q379 1102 360 1104 L337 1100 Q327 1093 341 1077 Q365 1042 372 1001 Q342 975 354 942 L350 897 334 877 339 856 330 839 319 752 Q323 695 327 618 Q316 636 300 648 Q276 636 264 609 Q236 593 220 578 Q219 568 232 544 Q276 502 285 462 L295 370 Q305 331 305 311 Q304 284 315 275 Q315 266 333 250 Q365 219 379 205 Q381 197 382 177 L385 148 379 150 Q381 118 390 100 Q395 87 408 78Z",
  ],
  [
    "姜明子",
    "三真法门  /  常世明子",
    "#ffbe58",
    218,
    91,
    "M7 550 Q23 510 81.5 459 L79 339 C55 346 20 355 8.5 332 Q-6 299 42 263 Q56 236 68 229 Q78 220 105 209 Q127 184 148 173 L149 170 Q153 165 167 164 L179 159 180 146 182 140 192 135 194 130 Q187 121 183 108 Q168 102 173 90 L175 82 C162 96 148 102 136 117 Q142 105 153 93 L148 96 Q157 81 177 64 L191 62 175 63 177 39 154 41 C156 37 165 29 171 25 L185 8 Q190 1 208 2 Q218 4 235 2 L253 2 Q270 7 275 34 L265 32 Q270 48 269 63 Q274 75 277 99 Q273 94 269 86 Q270 104 258 108 Q252 122 244 132 Q264 139 256 156 C272 170 303 174 321 193 Q341 211 349 220 L357 221 Q366 226 374 240 C392 268 386 302 361 324 L322 353 302 366 L291 387 Q303 380 309 392 L324 414 336 449 L334 458 Q341 480 320 488 L322 550Z ",
  ],
  [
    "苏九儿",
    "九尾妖狐  /  青丘狐火",
    "#ff8bad",
    267,
    451,
    "M0 758 L0 673 C44 681 75 675 112 673 Q122 661 131 630 L149 604 L160 574 L165 553 L173 536 Q176 529 180 523 Q188 487 192 449 Q187 433 198 407 L206 376 C191 334 215 297 222 262 Q228 286 247 313 Q254 324 257 343 Q265 340 277 343 Q280 320 294 301 Q305 284 310 263 C318 296 341 342 326 376 Q343 427 341 448 Q348 483 355 518 Q368 530 373 551 L389 606 Q401 626 421 674 Q490 679 536 670 536 758Z",
  ],
  [
    "叶言",
    "打更人  /  八面煌妖幡",
    "#ffd451",
    252,
    187,
    "M169 484 Q172 469 173 451 L174 410 Q182 374 182 347 L162.8 336.5 Q181 296 189 272 Q191 264 198 262 Q231 251 237 246 Q240 244 238 225 L232 226 235 224 236 221 Q227 215 221 211 L222 218 Q211 201 205 188 L200 189 Q203 176 202 173 L206 158 L199 159 Q211 149 218 138 L218 134 222 135 229 129 Q230 115 237 113 Q236 120 238 122 L243 121 Q248 117 256 119 Q264 116 269 119 L275 117 272 124 Q286 133 290 143 L299 160 291 158 Q297 166 298 177 L286 158 Q289 182 298 189 L296 188 Q290 205 279 214 L277 218 278 224 269 223 Q267 240 269 242 Q274 249 287 248 L311 252 Q323 258 326 268 Q336 304 343 339 L335 344 C335 354 337 366 336 378 Q333 404 299 460 L300 484Z",
  ],
  [
    "东方定助",
    "杜王町  /  SOFT & WET",
    "#9dfffa",
    231,
    164,
    "M131 829 Q145 780 132 749 L125 735 118 685 110 694 L105 723 99 721 99 693 Q95 707 86 719 Q76 726 78 712 L89 668 102 647 132 610 124 590 161 566 194 538 Q177 493 175 472 L175 452 Q164 421 160 380 L151 378 Q138 366 145 323 L48 266 Q22 254 32 245 L49 216 Q54 199 53 192 L45 167 Q61 161 100 156 L137 134 148 125 151 126 168 110 Q172 109 170 119 L183 112 201 108 Q220 96 244 98 Q279 98 307 121 Q326 124 344 131 L340 155 325 150 324 179 Q314 195 297 209 Q296 224 303 229 L319 240 361 253 395 259 Q412 262 421 275 L463 302 Q482 310 498 318 L471 338 Q469 343 444 355 L454 400 Q463 407 469 431 L491 465 477 478 500 518 500 605 496 614 480 620 L471 650 453 647 C411 666 385 672 327 665 Q297 658 277 709 Q262 753 238 783 L255 829Z M93 249 Q95 227 113 206 L136 186 157 194 156 220 137 229 136 237 L160 238 Q169 257 175 263 L130 259 116 250 108 253 98 249Z M195 423 Q217 435 235 462 Q242 476 249 496 L212 522 L205 483 Q201 464 196 424Z M220 580 L258 556 259 568 249 569Z",
  ],
];
const cinema = document.querySelector("#cinema"),
  film = cinema.querySelector("canvas");
const ctx = film.getContext("2d", { alpha: false });
const PI = Math.PI,
  tau = PI * 2,
  { sin, cos } = Math;
const clamp = (n) => Math.min(1, Math.max(0, n));
const ease = (n) => 1 - (1 - clamp(n)) ** 3;

const noise = (i) => Math.abs(sin(i * 125.42 + 4.78) * 45394) % 1;
let active = 0,
  frame = 0;
const cast = portraits.map((data, i) => {
  const img = new Image();
  img.src = "assets/room/cast/" + i + ".webp";
  return { img, matte: new Path2D(data[5]) };
});
function renderActor(c, id) {
  const { img, matte } = cast[id];
  c.save();
  if (id === 1) {
    // The two straps cross open space behind the sleeve and the case.
    // Draw their narrow contours separately so no white pixels can fill the loops.
    const straps = new Path2D("M45 342 C18 377 -25 443 67 483 M84 342 Q15 440 25 520");
    c.lineCap = "round";
    c.strokeStyle = "#452628";
    c.lineWidth = 6.5;
    c.stroke(straps);
    c.strokeStyle = "#cba88e";
    c.lineWidth = 4.7;
    c.stroke(straps);
  }
  c.clip(matte, "evenodd");
  c.drawImage(img, 0, 0);
  if (id === 1) {
    // Solid ink at the narrow tips keeps the paper between strands out of the close-up.
    c.fillStyle = "#411411ca";
    c.fill(
      new Path2D("M130 119 L166 64 L184 64 165 79 166 91 138 121Z M268 63 L283 69 282 108 268 88Z"),
    );
  }
  c.lineJoin = "round";
  // Roll off the pale rim light just inside the ink. The inner line never
  // expands the silhouette onto the background.
  c.strokeStyle = ["#835a3b38", "#7a3d2e3f", "#4c1e350f", "#3b304120", "#111a3936"][id];
  c.lineWidth = [6, 5, 3, 2, 4][id];
  c.stroke(matte);
  c.lineWidth = [1.75, 1.55, 1, 1.12, 1.75][id];
  c.strokeStyle = ["#412927b0", "#3a0e12bd", "#4918334d", "#423942a8", "#091d31bc"][id];
  c.stroke(matte);
  c.restore();
}
function disk(x, y, r, fill, stroke = null, line = 1) {
  ctx.beginPath();
  ctx.arc(x, y, Math.max(0.001, r), 0, tau);
  if (fill) {
    ctx.fillStyle = fill;
    ctx.fill();
  }
  if (stroke) {
    ctx.strokeStyle = stroke;
    ctx.lineWidth = line;
    ctx.stroke();
  }
}
function glow(x, y, r, color) {
  const gradient = ctx.createRadialGradient(x, y, 0, x, y, r);
  gradient.addColorStop(0, color);
  gradient.addColorStop(1, color.slice(0, 7) + "00");
  disk(x, y, r, gradient);
}
function path(points, c, width) {
  ctx.beginPath();
  ctx.moveTo(...points[0]);
  for (const p of points.slice(1)) ctx.lineTo(...p);
  ctx.lineWidth = width;
  ctx.strokeStyle = c;
  ctx.stroke();
}
function dial(x, y, r, angle, hue) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(angle);
  for (const factor of [0.79, 0.843, 0.983, 1.02]) disk(0, 0, r * factor, null, hue, 1.25);
  for (let j = 0; j < 120; j++) {
    ctx.rotate(tau / 120);
    path(
      [
        [r * 0.86, 0],
        [r * (j % 5 ? 0.91 : 0.97), 0],
      ],
      hue,
      j % 5 ? 1 : 3,
    );
    if (j % 10 === 0) {
      ctx.save();
      ctx.translate(r * 0.729, 0);
      ctx.rotate(PI / 2);
      ctx.textAlign = "center";
      ctx.font = "bold " + r * 0.066 + "px serif";
      ctx.fillStyle = hue;
      ctx.fillText("子丑寅卯辰巳午未申酉戌亥"[j / 10], 0, 0);
      ctx.restore();
    }
  }
  ctx.restore();
}
function bubbles(t, w, h, front) {
  for (let j = 0; j < 22; j++) {
    const z = 0.2 + noise(j + 45) * 0.8;
    if (z > 0.91 !== front) continue;
    const r = h * z * z * 0.123,
      x = noise(j + 56) * w + sin(t + j) * r,
      y = h * 1.22 - ((noise(j + 92) * 1.6 + t * (0.09 + z * 0.14)) % 1.6) * h;
    const grad = ctx.createLinearGradient(x - r, y - r, x + r, y + r);
    ["#ffffb8", "#6ef5ff", "#ffe1fc", "#c37dff", "#80faff"].forEach((c, i) =>
      grad.addColorStop(i / 4, c),
    );
    disk(x, y, r, "#91daff17", grad, r * 0.037);
    disk(x, y, r * 0.948, null, "#ffffff9a", r * 0.011);
    ctx.beginPath();
    ctx.arc(x, y, 0.84 * r, 3.55, 4.35);
    ctx.strokeStyle = "#fff";
    ctx.lineWidth = r * 0.075;
    ctx.stroke();
    disk(x + 0.38 * r, y + 0.61 * r, 0.074 * r, "#fff");
    if (r > 36) {
      ctx.font = r * 0.88 + "px serif";
      ctx.textAlign = "center";
      ctx.fillStyle = "#edfbff65";
      ctx.fillText("⚓︎", x, y + 0.32 * r);
    }
  }
}
// Eight pennants are erected in pairs. The hems trail the motion of the poles.
function banners(t, x, y, h) {
  for (let j = 0; j < 4; j++)
    for (const sign of [-1, 1]) {
      const k = ease((t - 0.33 - 0.135 * j) * 2.6);
      if (!k) continue;
      const L = h * (0.78 - j * 0.057),
        b = h * 0.153;
      ctx.save();
      ctx.translate(x + sign * h * 0.114, y + h * 0.38);
      ctx.rotate(sign * (0.14 + j * 0.34 + (1 - k) * 1.17));
      ctx.scale(sign * k, k);
      path(
        [
          [0, 0],
          [0, -L],
        ],
        "#ffc666",
        h * 0.008,
      );
      const wave = (f) => sin(6 * f - 6 * t + j) * f * 0.036 * h;
      function strip(a, d, c) {
        ctx.fillStyle = c;
        ctx.beginPath();
        for (let i = 0; i <= 40; i++) ctx.lineTo((b * i) / 40, -L + a + wave(i / 40));
        for (let i = 40; i >= 0; i--) ctx.lineTo((b * i) / 40, -L + d + wave(i / 40));
        ctx.fill();
      }
      strip(0, b * 1.67, "#1e2032");
      strip(b * 0.14, b * 1.53, "#ffcd54");
      strip(b * 0.18, b * 1.48, "#ffe39a");
      ctx.translate(b * 0.5, -L + b * 0.83 + wave(0.5));
      ctx.scale(sign, 1);
      disk(0, 0, b * 0.376, null, "#be4126", b * 0.022);
      ctx.fillStyle = "#ae3925";
      ctx.font = "bold " + b * 0.53 + "px serif";
      ctx.textAlign = "center";
      ctx.fillText("魂", 0, b * 0.19);
      ctx.restore();
    }
}
function draw(id, t) {
  const [name, skill, color, eyeX, eyeY] = portraits[id],
    { img } = cast[id];
  const w = film.width,
    h = film.height,
    portrait = w < h * 0.97;
  const u = Math.min(h, w * 1.44),
    x = w * (portrait ? 0.5 : 0.635),
    y = h * (portrait ? 0.34 : 0.38);
  const k = ease((t - 0.21) / 1.01);
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  ctx.globalAlpha = 1;
  ctx.fillStyle = ["#082338", "#25111a", "#14091d", "#10111b", "#10598b"][id];
  ctx.fillRect(0, 0, w, h);
  glow(x, y, u * 0.983, ["#a3edef", "#cf4a1d", "#77334f", "#d26829", "#50d9ed"][id]);
  if (id === 0) {
    disk(x, y, u * (0.13 + 0.21 * k), "#f9f9e3cc");
    for (let j = 0; j < 10; j++) {
      ctx.beginPath();
      ctx.moveTo(0, h);
      for (let i = 0; i <= 240; i++) {
        const f = i / 240;
        ctx.lineTo(
          w * f,
          h *
            (0.34 +
              j * 0.069 +
              0.089 * sin(f * 13 + j + t * 0.12) +
              0.032 * sin(f * 47 + j) +
              0.016 * sin(f * 155 + j * 0.23) +
              0.009 * noise(i + j)),
        );
      }
      ctx.lineTo(w, h);
      ctx.fillStyle = "#07233040";
      ctx.fill();
    }
  }
  if (id === 1) {
    const r = u * (0.47 + 0.08 * k);
    const alpha = 1.7 * Math.exp(-1.6 * t) - 0.15 * t;
    glow(x, y, r * 1.32, "#ff9b20");
    disk(x, y, r * 0.68, "#ffcc72");
    disk(x + cos(alpha) * u * (1 - k) * 0.93 + u * 0.059, y + u * 0.035, r * 0.671, "#471d24");
    dial(x, y, r, alpha, "#ffc56b");
    dial(x, y, r * 0.758, -alpha * 1.81, "#ffe7a7");
  }
  if (id === 2) {
    for (let j = 0; j < 9; j++) {
      const a = -PI * 0.954 + j * 0.354 + sin(t * 2 + j) * 0.055;
      ctx.save();
      ctx.translate(x, y + u * 0.42);
      ctx.rotate(a + PI / 2);
      ctx.scale(u * k, u * k);
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.bezierCurveTo(-0.23, -0.64, 0.095, -0.54, -0.07, -0.933);
      ctx.bezierCurveTo(0.164, -0.784, 0.108, -0.592, 0.09, -0.43);
      ctx.quadraticCurveTo(0.062, -0.16, 0, 0);
      const brush = ctx.createLinearGradient(0, 0, 0, -0.94);
      brush.addColorStop(0, "#2e1027");
      brush.addColorStop(0.73, "#b45f9999");
      brush.addColorStop(1, "#ffd3ed");
      ctx.fillStyle = brush;
      ctx.fill();
      ctx.restore();
    }
  }
  if (id === 3) {
    for (let j = 0; j < 100; j++) {
      const a = tau * noise(j),
        r = u * (0.227 + noise(400 + j) * 0.43);
      path(
        [
          [x + cos(a) * r, y + sin(a) * r],
          [x + cos(a) * w * 2, y + sin(a) * w * 2],
        ],
        "#ffe27558",
        1 + noise(j + 66) * 5,
      );
    }
    banners(t, x, y, u);
  }
  if (id === 4) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(-0.34);
    for (let j = -15; j < 18; j++) {
      const a = u * (j * 0.116 + 0.06 * t);
      ctx.fillStyle = j % 3 ? "#46b8d880" : "#fffcd6a1";
      ctx.fillRect(-2 * w, a, 4 * w, j % 3 ? u * 0.01 : u * 0.046);
    }
    ctx.restore();
    bubbles(t, w, h, false);
  }
  // Camera punch-in to the eyes, then a dolly back to reveal the complete gesture.
  const focus = [0.206, 0.238, 0.395, 0.315, 0.204][id];
  const scale =
    (u / img.height) * ([1.19, 1.03, 1.52, 1.37, 1.27][id] + 0.038 * t) * (1 + 1.48 * (1 - k));
  const centerX =
    x +
    (w * 0.5 - x) * (1 - k) +
    (id === 3 ? sin(t * 49) * u * 0.014 * Math.exp(-8 * Math.abs(t - 0.83)) : 0);
  const centerY = (1 - k) * h * 0.5 + k * (portrait ? h * 0.29 : u * focus + h * 0.036);
  ctx.save();
  ctx.translate(centerX, centerY);
  ctx.scale(scale, scale);
  ctx.translate(-eyeX, -eyeY);
  // Flowing hair follows the silhouette with a fixed root and a delayed tip.
  if (id < 2) {
    for (let j = 0; j < 16; j++) {
      const side = j % 2 ? 1 : -1,
        a = sin(t * 3.1 + j * 0.4),
        root = id ? 29 : 19;
      const dx = side * (root + 3 * noise(j));
      ctx.beginPath();
      ctx.moveTo(eyeX + dx, eyeY - 19);
      const len = (id ? 58 : 90) * noise(j + 4) + 18;
      ctx.bezierCurveTo(
        eyeX + dx * 1.74,
        eyeY + 11,
        eyeX + dx * 1.45 + 14 * a,
        eyeY + len * 0.8,
        eyeX + dx * 2.1 + 26 * sin(t * 2.14 + j * 0.15),
        eyeY + len,
      );
      ctx.strokeStyle = id ? "#381815" : "#423028";
      ctx.lineWidth = 0.48 + noise(j);
      ctx.stroke();
    }
  }
  if (id === 2) {
    for (const sign of [-1, 1]) {
      for (let i = 0; i < 2; i++) {
        const a = sin(t * 3.5 + i * 4 + sign * 0.8);
        ctx.beginPath();
        ctx.moveTo(268 + sign * 70, 547);
        ctx.bezierCurveTo(
          268 + sign * 205,
          535 + a * 64,
          268 + sign * 158,
          410 - i * 40,
          268 + sign * 260,
          519 + a * 100,
        );
        ctx.bezierCurveTo(
          268 + sign * 155,
          461 - i * 40,
          268 + sign * 208,
          600 + a * 64,
          268 + sign * 70,
          571,
        );
        ctx.fillStyle = "#dec7ff77";
        ctx.fill();
      }
    }
  }
  renderActor(ctx, id);
  if (id === 2 || id === 3) {
    const blink = Math.max(0, 1 - Math.abs(t - (id === 2 ? 1.27 : 1.61)) / 0.105);
    if (blink > 0)
      for (const side of [-1, 1]) {
        const bx = eyeX + side * (id === 2 ? 25 : 17.4);
        ctx.save();
        ctx.translate(bx, eyeY);
        ctx.rotate(-side * 0.087);
        ctx.scale(1, blink);
        ctx.fillStyle = id === 2 ? "#d88d9b" : "#f7e7d7";
        ctx.beginPath();
        ctx.ellipse(0, 0, id === 2 ? 16 : 10.3, 12, 0, 0, tau);
        ctx.fill();
        ctx.beginPath();
        ctx.moveTo(-11, 0);
        ctx.quadraticCurveTo(0, 5, 11, 0);
        ctx.strokeStyle = "#401e26";
        ctx.lineWidth = 1.55;
        ctx.stroke();
        ctx.restore();
      }
  }
  ctx.restore();
  if (id === 0 || id === 1 || id === 2) {
    const originX = id === 2 ? x : u * 0.04 + x,
      originY = centerY + scale * [320, 106, 220][id];
    const count = [20, 14, 16][id];
    ctx.save();
    ctx.globalCompositeOperation = "lighter";
    if (id === 0) {
      ctx.beginPath();
      ctx.rect(0, 0, w, h);
      ctx.ellipse(centerX, centerY, 61 * scale, 81 * scale, 0, 0, tau);
      ctx.clip("evenodd");
    }
    if (id === 2) glow(x, originY, u * (0.136 + 0.024 * sin(t * 8)), "#ff98be");
    for (let j = 0; j < count; j++) {
      const pts = [];
      for (let i = 0; i <= 80; i++) {
        const q = i / 80,
          a = q * PI * 2.2 + j * 0.124 + 2.5 * t;
        let dx, dy;
        if (id === 0) {
          dx =
            sin(a) * (0.17 + q * 0.34) +
            0.03 * sin(j * 34 + q * 7) +
            0.066 * cos(q * 13 + t * 2 + j * 0.12);
          dy = 0.69 - q * 1.45 + 0.028 * cos(a * 2);
        } else if (id === 1) {
          dx = (q - 0.5) * 2.25;
          dy = dx * sin(t * 1.87 + j * 5.71 + q * 2.36) * 0.46;
        } else {
          dx = sin(a * 1.17) * q * 0.122;
          dy = -q * (0.142 + noise(j) * 0.143) + 0.012 * sin(a);
        }
        pts.push([originX + dx * u, originY + dy * u]);
      }
      path(
        pts,
        ["#e9fffd23", "#ff732c9a", "#ff639648"][id],
        id === 1 ? 1 : u * (0.001 + 0.008 * noise(j + 21)),
      );
    }
    ctx.restore();
  } else if (id === 3) {
    for (let i = 0; i < 3; i++) {
      const a = clamp((t - 0.6 - i * 0.25) / 1.37);
      if (a === 0 || a === 1) continue;
      ctx.globalAlpha = 1 - a;
      disk(x, y + u * 0.07, u * a * 0.86, null, "#ffe6a3", u * 0.012 * (1 - a));
      ctx.globalAlpha = 1;
    }
  } else bubbles(t, w, h, true);
  for (let i = 0; i < 155; i++) {
    const z = noise(i + 41),
      a = 1.35 + t * (0.05 + z * 0.18);
    const xx = noise(i) * w + u * 0.06 * sin(i + t),
      yy = (1 - ((noise(i + 19) + a) % 1)) * h;
    disk(xx, yy, u * 0.003 * z, color + "ac");
  }
  if (id === 2) {
    const vignette = ctx.createLinearGradient(0, h * 0.81, 0, h);
    vignette.addColorStop(0, "#13041b00");
    vignette.addColorStop(1, "#13041b");
    ctx.fillStyle = vignette;
    ctx.fillRect(0, h * 0.81, w, h * 0.19);
  }
  if (portrait) {
    const bottom = Math.min(h, centerY + (img.height - eyeY) * scale);
    const g = ctx.createLinearGradient(0, bottom - h * 0.17, 0, bottom);
    g.addColorStop(0, "#09061600");
    g.addColorStop(1, "#090616");
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, w, h);
  }
  const shade = portrait
    ? ctx.createLinearGradient(0, h * 0.56, 0, h)
    : ctx.createLinearGradient(w * 0.57, 0, 0, 0);
  shade.addColorStop(0, "#03051200");
  shade.addColorStop(1, "#010311fa");
  ctx.fillStyle = shade;
  ctx.fillRect(0, 0, w, h);
  const appear = ease((t - 0.68) / 0.73),
    size = Math.min(w * 0.132, h * 0.117);
  const left = w * 0.086 - (1 - appear) * size,
    base = h * (portrait ? 0.782 : 0.57);
  ctx.globalAlpha = appear;
  ctx.textAlign = "left";
  ctx.fillStyle = color;
  ctx.font = "bold " + size * 0.231 + "px monospace";
  ctx.fillText("0" + (id + 1) + "    ───    " + works[id][0], left, base - size * 1.23);
  ctx.fillStyle = "#fcfcf4";
  ctx.font = "900 " + size + 'px "Songti SC","STSong",serif';
  [...name].forEach((char, i) =>
    ctx.fillText(
      char,
      left + size * 1.057 * i,
      base + size * (1 - ease((t - 0.71 - i * 0.076) / 0.58)) * 0.55,
    ),
  );
  ctx.fillStyle = color;
  ctx.font = "bold " + size * 0.263 + "px sans-serif";
  ctx.fillText(skill, left, base + size * 0.563);
  ctx.globalAlpha = 1;
  const shutter = 1 - ease(t / 0.42);
  ctx.fillStyle = "#030410";
  ctx.fillRect(0, 0, w, h * 0.5 * shutter);
  ctx.fillRect(0, h * (1 - shutter * 0.5), w, h * shutter);
  ctx.fillStyle = color;
  ctx.fillRect(0, h - 3, (w * t) / 4.2, 3);
}
function stopIntro() {
  ++active;
  cancelAnimationFrame(frame);
  if (cinema.open) cinema.close();
}
async function showIntro(id, manual = false) {
  stopIntro();
  if (!cast[id] || (!manual && matchMedia("(prefers-reduced-motion: reduce)").matches)) return;
  const serial = active;
  try {
    await cast[id].img.decode();
  } catch {
    return;
  }
  if (!gallery.open || active !== serial || selected !== id) return;
  cinema.setAttribute("aria-label", portraits[id][0] + "出场动画");
  cinema.showModal();
  const start = performance.now();
  function play(now) {
    if (!cinema.open || serial !== active) return;
    const t = Math.max(0, (now - start) / 1000);
    if (t >= 4.2) {
      stopIntro();
      return;
    }
    const d = Math.min(1.6, devicePixelRatio, 1720 / innerWidth);
    const w = Math.round(innerWidth * d),
      h = Math.round(innerHeight * d);
    if (film.width !== w || film.height !== h) {
      film.width = w;
      film.height = h;
    }
    cinema.style.opacity = String(clamp((4.2 - t) / 0.24));
    draw(id, t);
    frame = requestAnimationFrame(play);
  }
  play(start);
}
cinema.querySelector("button").onclick = stopIntro;
cinema.oncancel = (e) => {
  e.preventDefault();
  stopIntro();
};
cinema.onkeydown = (e) => {
  if (e.key === "ArrowLeft" || e.key === "ArrowRight") {
    e.preventDefault();
    stopIntro();
    step(e.key === "ArrowLeft" ? -1 : 1);
  }
};
gallery.addEventListener("close", stopIntro);
window.addEventListener("displayWork", (e) => {
  const id = e.detail,
    button = document.querySelector("#replay");
  button.hidden = !cast[id];
  if (cast[id]) button.textContent = "▷  重播 · " + portraits[id][0];
  button.onclick = () => showIntro(id, true);
  showIntro(id);
});
