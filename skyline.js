// Procedural city plates. Every facade, sign and window is drawn locally.
export function skyline(ctx, w, h, day) {
  let seed = 386;
  const random = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const choose = (a) => a[Math.floor(random() * a.length)];
  const rect = (x, y, w, h, color) => {
    ctx.fillStyle = color;
    ctx.fillRect(x, y, w, h);
  };
  const grad = ctx.createLinearGradient(0, 0, 0, h * 0.72);
  const palette = day ? ["#2b619c", "#58bce6", "#ffc7b9"] : ["#030424", "#142270", "#743888"];
  palette.forEach((c, i) => grad.addColorStop(i / 2, c));
  rect(0, 0, w, h, grad);
  function haze(x, y, r, color) {
    const g = ctx.createRadialGradient(x, y, 0, x, y, r);
    g.addColorStop(0, color);
    g.addColorStop(1, "transparent");
    rect(x - r, y - r, 2 * r, 2 * r, g);
  }
  haze(w * 0.39, h * 0.34, 930, day ? "#fff8c4" : "#2994f4");
  haze(w * 0.65, h * 0.4, 630, day ? "#ffac86" : "#fa3d88aa");
  const bright = ["#ff2b94", "#62daff", "#ffd494", "#38caff", "#ef88ff"];
  function light(x, y, width, height, c) {
    ctx.shadowColor = c;
    ctx.shadowBlur = 11;
    rect(x, y, width, height, c);
    ctx.shadowBlur = 0;
  }
  for (let layer = 0; layer < 5; layer++) {
    let x = -100;
    while (x < w) {
      const width = 32 + random() * (62 + layer * 45);
      const y = h * (0.425 + layer * 0.086 - random() * (0.12 + layer * 0.06));
      const tint = choose(
        day ? ["#4167a0", "#435882", "#2c3b69"] : ["#081337", "#100a31", "#050c24", "#160d2a"],
      );
      const edge = choose(bright),
        step = 6 + layer * 2,
        lightness = (layer + 1) / 6;
      rect(x, y, width, h - y, tint);
      const side = width * 0.26;
      rect(x, y, side, h - y, "#0005");
      rect(x + side, y, 2, h - y, "#918aff60");
      for (let k = 0; k < 4; k++) {
        const q = x + width * 0.25 + random() * width * 0.48;
        const high = random() * width * 0.48;
        rect(q, y - high, 2, high, tint);
        if (k === 1) light(q, y - high, 3, 3, "#ff2051");
        rect(q, y - high * 0.2, random() * width * 0.13, high * 0.2, tint);
      }
      if (random() > 0.54) light(x + side, y, width - side, 3, edge);
      if (random() > 0.5) light(x + width - 6, y, 3, width * 1.64, edge);
      const win = choose(["#5ed3ff", "#99cbfc", "#ffac82", "#ed74fd"]);
      for (let u = y + 10; u < h; u += step) {
        if (random() > 0.91) continue;
        const a = random();
        const hue = a > 0.93 ? edge : win;
        for (let v = x + 4; v < x + width - 6; v += step * 0.68) {
          if (random() > 0.57) {
            ctx.globalAlpha = random() * (day ? 0.33 : 1);
            rect(v, u, step * 0.5, step * 0.4, hue);
          }
        }
        ctx.globalAlpha = 1;
        rect(x, u + step * 0.57, width, 0.9, "#6573ad30");
      }
      if (layer > 1 && random() > 0.44) {
        const str = choose([
          "光電",
          "シネマ",
          "便利店",
          "東京",
          "夜行",
          "電脳",
          "ゲーム",
          "新世界",
          "映画館",
        ]);
        const sz = step * 1.5;
        const px = x + side,
          py = y + width * 0.33;
        rect(px - 4, py - 4, sz + 8, sz * str.length + 10, tint);
        ctx.font = "900 " + sz + "px sans-serif";
        ctx.textBaseline = "top";
        ctx.fillStyle = edge;
        ctx.shadowBlur = 10;
        ctx.shadowColor = edge;
        [...str].forEach((c, i) => ctx.fillText(c, px, py + sz * i));
        ctx.shadowBlur = 0;
      }
      x += width + random() * 35;
    }
    ctx.globalAlpha = 0.19 - layer * 0.037;
    rect(0, 0, w, h, day ? "#d8efff" : "#627ddb");
    ctx.globalAlpha = 1;
  }
  // Broadcast tower with a lattice and observation decks
  const tx = w * 0.568,
    ty = h * 0.128;
  ctx.save();
  ctx.translate(tx, ty);
  let prev = 1;
  for (let i = 0; i < 38; i++) {
    const next = 1 + Math.pow(i / 36, 2.55) * 120;
    const color = day ? "#df5945" : i % 6 === 0 ? "#fff4d2" : "#ff5f32";
    ctx.shadowBlur = day ? 0 : 8;
    ctx.shadowColor = "#ff2a1a";
    ctx.strokeStyle = color;
    ctx.lineWidth = 3;
    for (const s of [-1, 1]) {
      ctx.beginPath();
      ctx.moveTo(s * prev, i * 18);
      ctx.lineTo(s * next, i * 18 + 18);
      ctx.lineTo(-s * prev, i * 18);
      ctx.stroke();
    }
    if (i === 10 || i === 20) {
      const b = i === 10 ? 21 : 54;
      rect(-b, i * 18, b * 2, 19, "#10183d");
      rect(-b, i * 18, b * 2, 6, color);
      rect(-b, i * 18 + 14, b * 2, 4, "#fff6b2");
    }
    prev = next;
  }
  ctx.restore();
  if (!day) {
    ctx.globalCompositeOperation = "screen";
    haze(tx, ty + 320, 255, "#f3252c75");
    haze(w * 0.31, h * 0.43, 370, "#1438dc");
    haze(w * 0.69, h * 0.63, 370, "#b31854");
    for (let i = 0; i < 920; i++) {
      let x = random() * w,
        y = random() * h;
      haze(x, y, 1 + random() ** 4 * 17, choose(bright) + "39");
    }
    ctx.globalCompositeOperation = "source-over";
  }
  // Wet glazing
  for (let i = 0; i < 8100; i++) {
    const x = random() * w,
      y = random() * h,
      r = random() ** 4 * 2.7 + 0.35;
    ctx.fillStyle = "#00062f5e";
    ctx.beginPath();
    ctx.ellipse(x, y, r, r * 1.5, 0, 0, Math.PI * 2);
    ctx.fill();
    rect(x - r * 0.65, y + r * 0.63, r * 1.35, r * 0.51, "#d9f8ff99");
    if (i % 15 === 0) rect(x, y - 48, r * 0.3, 48, "#c9fcff39");
  }
}
