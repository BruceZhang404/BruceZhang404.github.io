// Fixed coordinates refer to the native dimensions of the supplied panels.
// Each matte separates the still illustration from the moving scenery.
const portraits = [
  [
    "左若童",
    "三一门  /  逆生三重",
    "#9beaff",
    406,
    126,
    "M338 1114 Q324 1084 364 1031 L369 1001 Q335 978 354 930 L349 895 332 876 334 842 319 736 327 619 300 651 257 615 Q198 586 240 542 Q285 490 295 385 L303 290 Q310 258 365 222 L384 189 378 148 384 115 Q412 45 446 105 L451 149 446 180 464 214 Q534 245 544 290 L564 389 612 485 Q666 598 625 625 L567 694 552 551 538 511 523 530 533 584 520 611 530 684 521 724 Q519 799 492 837 L483 888 467 905 463 942 491 996 453 1009 438 936 448 896 436 846 433 704 429 830 411 930 420 954 403 1025 386 1098 Z",
  ],
  [
    "姜明子",
    "三真法门  /  常世明子",
    "#ffbe58",
    218,
    91,
    "M0 550 L84 456 78 333 Q38 354 14 338 Q-16 307 41 263 L55 235 110 189 144 175 151 166 178 155 187 134 175 101 175 83 185 63 173 61 175 39 153 42 188 4 251 3 Q268 4 275 35 L267 32 268 63 274 97 263 103 248 137 260 158 Q310 180 345 218 Q385 236 386 281 Q383 328 308 351 L294 382 Q350 430 332 479 L322 488 326 550Z",
  ],
  [
    "苏九儿",
    "九尾妖狐  /  青丘狐火",
    "#ff8bad",
    267,
    451,
    "M0 758 L0 688 99 674 133 637 153 593 173 541 192 499 195 430 211 386 Q190 333 223 260 L258 344 277 343 310 262 Q345 349 318 385 L357 526 382 617 434 683 536 703 536 758Z",
  ],
  [
    "叶言",
    "打更人  /  八面煌妖幡",
    "#ffd451",
    252,
    187,
    "M169 484 L177 440 175 425 182 347 163 337 195 278 Q199 264 230 251 L232 234 219 221 210 198 203 205 210 187 200 190 209 172 204 175 216 160 212 160 225 140 226 116 233 129 247 120 261 122 274 119 271 124 291 144 288 144 301 170 295 165 299 184 294 178 293 201 281 214 270 230 270 243 306 261 317 271 344 340 333 344 334 391 285 484Z",
  ],
  [
    "东方定助",
    "杜王町  /  SOFT & WET",
    "#9dfffa",
    231,
    164,
    "M126 829 L129 752 152 671 125 668 92 726 74 719 94 648 136 604 124 588 193 546 176 460 163 439 169 368 139 350 147 330 69 294 39 278 24 249 52 192 44 166 118 150 151 123 171 108 169 115 218 99 Q263 89 312 124 L344 131 340 153 325 149 312 182 305 198 301 228 353 256 396 260 424 280 462 304 483 360 457 368 458 391 492 467 478 477 497 511 500 645 444 679 319 696 294 737 218 829Z M214 531 L194 492 181 466 190 420 224 451 254 494Z M94 247 L117 198 143 185 171 195 159 203 158 219 136 228 139 237 159 237 173 262 148 267Z",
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
    { img, matte } = cast[id];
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
        root = id ? 32 : 19;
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
      ctx.lineWidth = 0.65 + noise(j);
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
  ctx.save();
  ctx.clip(matte, "evenodd");
  ctx.drawImage(img, 0, 0);
  ctx.restore();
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
