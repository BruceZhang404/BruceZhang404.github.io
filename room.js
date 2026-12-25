import * as T from "./assets/room/vendor/three.module.min.js";
import { RoundedBoxGeometry } from "./assets/room/vendor/RoundedBoxGeometry.js";

const stage = document.querySelector("#stage");
const scene = new T.Scene(),
  camera = new T.OrthographicCamera(-6, 6, 5, -5, 0.1, 80);
const canvas = document.createElement("canvas");
const context = canvas.getContext("webgl2", { antialias: true, alpha: true });
if (context) buildRoom(canvas, context);

function buildRoom(canvas, context) {
  const renderer = new T.WebGLRenderer({ canvas, context, antialias: true, alpha: true });
  canvas.addEventListener("webglcontextlost", () => document.body.classList.remove("ready"));
  canvas.addEventListener("webglcontextrestored", () => {
    document.body.classList.add("ready");
    renderer.shadowMap.needsUpdate = true;
    resize();
  });
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = T.PCFSoftShadowMap;
  renderer.shadowMap.autoUpdate = false;
  renderer.shadowMap.needsUpdate = true;
  stage.append(renderer.domElement);
  const PI = Math.PI,
    { sin, cos } = Math;
  let seed = 169;
  const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const colors = [
    "#d95136",
    "#efe3c3",
    "#537b87",
    "#f2b652",
    "#293640",
    "#f3dcc3",
    "#789076",
    "#9c4939",
  ];
  const pick = () => colors[Math.floor(rnd() * colors.length)];
  const oak = "#be7045",
    pine = "#edae6d",
    cream = "#ffedca",
    walnut = "#773f28",
    black = "#24212c",
    white = "#fffaf3",
    gold = "#ea902c";
  const mats = new Map(),
    shapes = new Map();
  function mat(c) {
    if (c.isMaterial) return c;
    if (!mats.has(c)) mats.set(c, new T.MeshStandardMaterial({ color: c, roughness: 0.84 }));
    return mats.get(c);
  }
  function place(parent, obj, x, y, z, ry = 0) {
    obj.position.set(x, y, z);
    obj.rotation.y = ry;
    parent.add(obj);
    return obj;
  }
  const group = (p, x = 0, y = 0, z = 0, r = 0) => place(p, new T.Group(), x, y, z, r);
  function mesh(p, g, c, x, y, z, r = 0) {
    const m = new T.Mesh(g, mat(c));
    m.castShadow = m.receiveShadow = true;
    return place(p, m, x, y, z, r);
  }
  function box(p, c, x, y, z, w, h, d, r = 0, ry = 0) {
    const key = [w, h, d, r].join();
    if (!shapes.has(key))
      shapes.set(key, r ? new RoundedBoxGeometry(w, h, d, 2, r) : new T.BoxGeometry(w, h, d));
    return mesh(p, shapes.get(key), c, x, y, z, ry);
  }
  const sphere = new T.SphereGeometry(1, 20, 14);
  function ball(p, c, x, y, z, w, h = w, d = w) {
    const b = mesh(p, sphere, c, x, y, z);
    b.scale.set(w, h, d);
    return b;
  }
  function tube(p, c, x, y, z, r, h, b = r, n = 32) {
    return mesh(p, new T.CylinderGeometry(r, b, h, n), c, x, y, z);
  }
  function rod(p, c, start, end, r) {
    const a = new T.Vector3(...start),
      b = new T.Vector3(...end),
      mid = a.clone().lerp(b, 0.5);
    const m = tube(p, c, ...mid, r, a.distanceTo(b), r, 10);
    m.quaternion.setFromUnitVectors(new T.Vector3(0, 1, 0), b.sub(a).normalize());
    return m;
  }
  function painting(fn, w = 512, h = w) {
    const el = document.createElement("canvas");
    el.width = w;
    el.height = h;
    fn(el.getContext("2d"), w, h);
    const tex = new T.CanvasTexture(el);
    tex.colorSpace = T.SRGBColorSpace;
    tex.anisotropy = 4;
    return tex;
  }
  function plane(p, c, x, y, z, w, h) {
    const m = mesh(p, new T.PlaneGeometry(w, h), c, x, y, z);
    m.castShadow = false;
    return m;
  }
  const shade = new T.MeshBasicMaterial({
    transparent: true,
    depthWrite: false,
    map: painting((ctx) => {
      const grad = ctx.createRadialGradient(256, 256, 0, 256, 256, 255);
      grad.addColorStop(0, "#30100380");
      grad.addColorStop(0.56, "#32130542");
      grad.addColorStop(1, "#30100300");
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, 512, 512);
    }),
  });
  function ao(p, x, z, w, d, y = 0.012) {
    plane(p, shade, x, y, z, w, d).rotation.x = -PI / 2;
  }
  let queued = false;
  function redraw() {
    if (queued) return;
    queued = true;
    requestAnimationFrame(() => {
      queued = false;
      renderer.render(scene, camera);
    });
  }
  const pics = {},
    loader = new T.TextureLoader();
  function image(id) {
    if (!pics[id]) {
      const map = loader.load("assets/room/" + id + ".webp", redraw);
      map.colorSpace = T.SRGBColorSpace;
      map.anisotropy = 8;
      pics[id] = new T.MeshBasicMaterial({ map });
    }
    return pics[id];
  }
  function cover(p, id, x, y, z, w, h) {
    const poster = plane(p, image(id), x, y, z, w, h);
    poster.receiveShadow = false;
    poster.userData.id = id;
    return poster;
  }
  const skyLight = new T.HemisphereLight(0xfff4e5, 0xffcbb6, 1.7);
  const sunlight = new T.DirectionalLight(0xffebc9, 2.15);
  sunlight.position.set(4, 10, 6);
  sunlight.castShadow = true;
  Object.assign(sunlight.shadow.camera, { left: -7, right: 7, top: 7, bottom: -7, near: 0.1, far: 26 });
  sunlight.shadow.mapSize.set(2048, 2048);
  sunlight.shadow.normalBias = 0.016;
  sunlight.shadow.bias = -0.00015;
  scene.add(sunlight, skyLight);
  const fill = new T.PointLight(0xffedc4, 12, 10);
  place(scene, fill, -2.86, 3.6, -1.5);
  const lampLight = new T.PointLight(0xffac54, 3, 5);
  place(scene, lampLight, 3.3, 2.49, -0.5);
  const tvLight = new T.PointLight(0xff4c34, 0, 5);
  place(scene, tvLight, 0.7, 1.5, -1.7);

  // Plank floor, cutaway walls and joinery
  box(scene, walnut, 0, -0.23, 0, 8.4, 0.38, 7, 0.08);
  box(scene, oak, 0, -0.092, 0, 8.4, 0.15, 7, 0.035);
  for (let i = 0; i < 17; i++) {
    const z = -3.2 + i * 0.4;
    let x = -4.1;
    while (x < 4.08) {
      const w = Math.min(i % 3 === 1 && x === -4.1 ? 1.3 : 2.4 + rnd() * 1.5, 4.1 - x);
      box(
        scene,
        ["#e7a56d", "#e5a065", "#efb577", "#e8a965"][i % 4],
        x + w / 2,
        -0.025,
        z,
        w - 0.009,
        0.05,
        0.393,
        0.006,
      );
      x += w;
    }
  }
  box(scene, "#ffdfae", -4.07, 2.18, 0, 0.21, 4.42, 6.84, 0.025);
  box(scene, "#72998b", 0.02, 2.18, -3.37, 8.3, 4.42, 0.22, 0.02);
  for (const y of [0.13, 4.4]) {
    box(scene, pine, -4.055, y, 0, 0.284, y < 1 ? 0.22 : 0.1, 6.91, 0.022);
    box(scene, pine, 0, y, -3.37, 8.37, y < 1 ? 0.22 : 0.1, 0.282, 0.022);
  }
  for (const [x, z] of [
    [-4.05, 3.36],
    [4.08, -3.37],
    [-3.95, -3.24],
  ])
    box(scene, oak, x, 2.19, z, 0.225, 4.41, 0.22, 0.018);
  for (let i = -3; i <= 3; i++) {
    ao(scene, i, -3.1, 3, 0.65);
    ao(scene, -3.86, i, 1, 2.4);
  }
  ao(scene, 0, 0, 13.6, 11, -0.46);

  // Window with a layered city skyline
  const win = group(scene, -3.91, 2.6, -1.7, PI / 2);
  function outside(night) {
    return new T.MeshBasicMaterial({
      map: painting((ctx, w, h) => {
        const g = ctx.createLinearGradient(0, 0, 0, h);
        g.addColorStop(0, night ? "#24275a" : "#60b9f0");
        g.addColorStop(0.76, night ? "#946288" : "#fff5cc");
        ctx.fillStyle = g;
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = "#fff8da";
        ctx.beginPath();
        ctx.arc(136, 114, 47, 0, PI * 2);
        ctx.fill();
        if (night) for (let i = 0; i < 46; i++) ctx.fillRect(rnd() * 512, rnd() * 235, 3, 3);
        else
          for (const [x, y] of [
            [24, 195],
            [309, 97],
            [417, 214],
          ])
            for (let i = 0; i < 4; i++) {
              ctx.beginPath();
              ctx.ellipse(x + i * 30, y, 42, 12 + 18 * sin(i), 0, 0, PI * 2);
              ctx.fill();
            }
        for (let l = 0; l < 3; l++) {
          for (let x = 0; x < w; x += 34) {
            const y = 300 + 72 * l - rnd() * 112;
            ctx.fillStyle = (
              night ? ["#584873", "#393862", "#292946"] : ["#c1d6da", "#85b1c9", "#578696"]
            )[l];
            ctx.fillRect(x, y, 35, h - y);
            ctx.fillStyle = night ? "#ffc468" : "#ffffff8c";
            for (let j = y + 8; j < h; j += 16)
              for (let k = x + 5; k < x + 29; k += 10) if (rnd() > 0.46) ctx.fillRect(k, j, 5, 8);
          }
        }
      }),
    });
  }
  const skies = [outside(false), outside(true)];
  const windowView = plane(win, skies[0], 0, 0, 0, 2.37, 2.59);
  for (const x of [-1.2, 0, 1.2]) box(win, cream, x, 0, 0.048, 0.083, 2.7, 0.092, 0.01);
  for (const y of [-1.32, 0.32, 1.32]) box(win, cream, 0, y, 0.05, 2.46, 0.09, 0.11, 0.012);
  box(win, pine, 0, -1.39, 0.13, 2.7, 0.12, 0.43, 0.025);
  for (let j = 0; j < 4; j++) box(win, oak, 0, 1.34 - j * 0.088, 0.12, 2.55, 0.055, 0.14, 0.016);

  function plant(p, x, y, z, s = 1, c = cream) {
    const pot = group(p, x, y, z);
    pot.scale.setScalar(s);
    ao(pot, 0, 0, 1.35, 1.35);
    tube(pot, c, 0, 0.26, 0, 0.35, 0.52, 0.273);
    tube(pot, c, 0, 0.48, 0, 0.37, 0.1);
    tube(pot, "#3c261c", 0, 0.534, 0, 0.324, 0.02);
    for (let j = 0; j < 15; j++) {
      const dir = group(pot, 0, 0.51, 0, j * 2.4);
      const h = 0.23 + rnd() * 0.8;
      const l = 0.56 - h * 0.39;
      rod(dir, "#3f6838", [0, 0, 0], [l, h, 0], 0.014);
      const leaf = ball(
        dir,
        ["#285244", "#438259", "#668f37", "#437553"][j % 4],
        l,
        h,
        0,
        0.165,
        0.325,
        0.064,
      );
      leaf.rotation.z = h * 1.3 - 1.8;
      leaf.rotation.y = 0.25;
    }
  }
  plant(win, 0.76, -1.32, 0.18, 0.52, "#be5328");
  plant(scene, -3.16, 0, -2.45, 1.36);
  function stack(p, x, y, z, n, w, d, id) {
    for (let j = 0; j < n; j++) {
      const b = group(p, x, y + 0.063 + j * 0.124, z, rnd() * 0.25 - 0.12);
      const color = pick();
      box(b, color, 0, 0, 0, w, 0.12, d, 0.01);
      box(b, cream, 0.012, 0, 0.008, w - 0.012, 0.082, d, 0.005);
      if (id !== undefined && j === n - 1) {
        const book = cover(b, id, 0, 0.062, 0, w, d);
        book.rotation.x = -PI / 2;
        return book;
      }
    }
  }
  function row(p, x, y, z, n, s) {
    for (let i = 0; i < n; i++) {
      const h = s * (0.76 + rnd() * 0.23),
        color = pick();
      box(p, color, x + i * 0.132, y + h / 2, z, 0.126, h, 0.393, 0.013);
      box(p, cream, x + i * 0.132, y + h, z, 0.103, 0.003, 0.355);
      for (const f of [0.17, 0.83])
        box(p, black, x + i * 0.132, y + h * f, z + 0.198, 0.096, 0.018, 0.004);
      box(p, white, x + i * 0.132, y + h * 0.63, z + 0.2, 0.066, 0.104, 0.004);
    }
  }
  const shelf = group(scene, -3.48, 0, 1.17, PI / 2);
  shelf.userData.area = 0;
  ao(shelf, 0, 0.08, 5.7, 1.74);
  box(shelf, "#84462f", 0, 1.785, -0.345, 3.69, 3.53, 0.08);
  for (const x of [-1.81, 1.81]) box(shelf, oak, x, 1.83, 0, 0.108, 3.59, 0.8, 0.017);
  for (const y of [0.13, 0.92, 1.78, 2.64, 3.52]) box(shelf, pine, 0, y, 0, 3.73, 0.104, 0.82, 0.015);
  for (let j = 0; j < 2; j++) {
    for (let i = 0; i < 4; i++) {
      const x = (i - 1.5) * 0.865,
        y = 2.24 + j * 0.86,
        id = (1 - j) * 4 + i;
      box(shelf, black, x, y, 0.168, 0.51, 0.722, 0.105, 0.01);
      cover(shelf, id, x, y, 0.223, 0.5, 0.716);
      if (i < 3) row(shelf, x + 0.351, y - 0.4, 0.003, 2, 0.7);
    }
  }
  row(shelf, -1.66, 0.974, 0, 15, 0.68);
  stack(shelf, 0.75, 0.974, 0.04, 4, 0.88, 0.54);
  row(shelf, 1.32, 0.974, 0, 3, 0.66);
  for (const x of [-1.16, 0, 1.16]) {
    box(shelf, oak, x, 0.54, 0.015, 1.14, 0.66, 0.71, 0.025);
    box(shelf, walnut, x, 0.66, 0.379, 0.31, 0.05, 0.045, 0.018);
  }
  plant(shelf, -1.27, 3.575, 0, 0.72, "#c4572c");
  stack(shelf, 1.15, 3.575, 0, 3, 0.72, 0.54);
  // Framed prints and media console
  function frame(p, x, y, z, w, h, id) {
    box(p, walnut, x, y, z, w + 0.16, h + 0.16, 0.095, 0.022);
    box(p, white, x, y, z + 0.05, w + 0.091, h + 0.091, 0.022);
    return cover(p, id, x, y, z + 0.064, w, h);
  }
  frame(scene, -2.97, 3.11, -3.17, 1.08, 1.57, 11);
  frame(scene, -1.65, 3.11, -3.17, 1.07, 1.57, 12);
  const comicPrint = frame(scene, 3.25, 3.06, -3.17, 0.93, 1.25, 6);
  const media = group(scene, 0.83, 0, -2.53);
  media.userData.area = 1;
  ao(media, 0, 0, 7.7, 2.35);
  for (const x of [-2.29, 2.29])
    for (const z of [-0.36, 0.36]) tube(media, walnut, x, 0.15, z, 0.084, 0.3, 0.065);
  box(media, walnut, 0, 0.62, -0.46, 5, 0.67, 0.11);
  for (const y of [0.27, 0.94]) box(media, pine, 0, y, 0, 5.23, 0.119, 1.14, 0.04);
  for (const x of [-2.5, -1.32, 0, 1.35, 2.5]) box(media, oak, x, 0.6, 0, 0.1, 0.6, 1);
  for (const x of [-1.91, 1.92]) {
    box(media, oak, x, 0.61, 0.49, 1.046, 0.56, 0.08, 0.01);
    for (let i = 0; i < 12; i++)
      box(media, pine, x - 0.46 + i * 0.084, 0.61, 0.536, 0.042, 0.54, 0.025, 0.005);
  }
  row(media, -1.19, 0.33, 0.22, 9, 0.52);
  box(media, black, 0.69, 0.47, 0.12, 1, 0.24, 0.67, 0.05);
  box(media, white, 0.69, 0.74, 0.12, 1, 0.21, 0.67, 0.04);
  box(media, black, 0.69, 0.76, 0.46, 0.66, 0.025, 0.01);
  const panel = group(media, 0, 1.06, -0.04);
  box(panel, black, 0, 1.07, 0, 3.58, 1.88, 0.145, 0.047);
  const tv = cover(panel, "wide11", 0, 1.07, 0.077, 3.45, 1.746);
  for (const x of [-1.18, 1.18]) {
    rod(panel, black, [x, 0.17, 0], [x * 1.12, -0.05, 0.24], 0.037);
    rod(panel, black, [x, 0.17, 0], [x * 1.12, -0.05, -0.24], 0.037);
  }
  for (const x of [-2.14, 2.14]) {
    box(media, black, x, 1.45, 0, 0.47, 0.89, 0.47, 0.055);
    for (let j = 0; j < 2; j++) {
      const y = 1.28 + j * 0.385,
        r = j ? 0.092 : 0.176;
      tube(media, "#574745", x, y, 0.24, r, 0.036).rotation.x = PI / 2;
      ball(media, "#14121b", x, y, 0.26, r * 0.65, r * 0.65, 0.044);
    }
  }

  // Reading nook
  const reading = group(scene, 2.58, 0, 1.02, -1.14);
  reading.userData.area = 2;
  ao(reading, 0, 0, 3.65, 3.45);
  for (const x of [-0.84, 0.84])
    for (const z of [-0.67, 0.67]) rod(reading, walnut, [x, 0.05, z], [x * 0.82, 0.56, z * 0.8], 0.077);
  box(reading, "#bb5425", 0, 0.55, 0, 2.04, 0.44, 1.86, 0.17);
  box(reading, "#e87a26", 0, 1.21, -0.7, 2.04, 1.68, 0.56, 0.21).rotation.x = -0.13;
  box(reading, "#f59938", 0, 0.87, 0.15, 1.64, 0.41, 1.55, 0.165);
  for (const x of [-0.91, 0.91]) box(reading, "#dd691e", x, 0.97, 0.05, 0.395, 0.976, 1.87, 0.164);
  const cushion = box(reading, "#ffe1a3", 0.24, 1.45, -0.162, 0.95, 0.79, 0.37, 0.16);
  cushion.rotation.set(-0.28, 0.14, -0.24);
  const throwPillow = box(reading, "#356a64", -0.36, 1.36, 0.022, 0.701, 0.665, 0.385, 0.165);
  throwPillow.rotation.set(-0.32, 0.19, 0.23);
  const lamp = group(scene, 3.66, 0, -0.91);
  tube(lamp, walnut, 0, 0.056, 0, 0.376, 0.112);
  tube(lamp, "#48302b", 0, 1.475, 0, 0.036, 2.92);
  const glow = new T.MeshBasicMaterial({ color: "#ffedb2" });
  tube(lamp, glow, 0, 2.863, 0, 0.365, 0.69, 0.573);
  for (let j = 0; j < 32; j++) {
    const a = (PI * j) / 16;
    rod(
      lamp,
      "#f7c87b",
      [0.573 * cos(a), 2.52, 0.573 * sin(a)],
      [0.366 * cos(a), 3.21, 0.366 * sin(a)],
      0.009,
    );
  }
  ball(lamp, gold, 0, 3.22, 0, 0.065);
  const table = group(scene, 1.86, 0, 2.53, -0.54);
  table.userData.area = 2;
  ao(table, 0, 0, 2, 2);
  for (let i = 0; i < 3; i++) {
    const a = (PI * i * 2) / 3;
    rod(table, walnut, [0.51 * cos(a), 0, 0.51 * sin(a)], [0.34 * cos(a), 0.87, 0.34 * sin(a)], 0.051);
  }
  tube(table, pine, 0, 0.9, 0, 0.74, 0.118);
  const novel = stack(table, 0, 0.965, 0, 3, 0.594, 0.873, 9);
  const stand = group(scene, -2.56, 0, -1.31, 0.6);
  stand.userData.area = 2;
  ao(stand, 0, 0, 2.38, 1.13);
  box(stand, oak, 0, 0.47, 0, 1.79, 0.9, 0.62, 0.054);
  box(stand, pine, 0, 0.969, 0, 1.89, 0.12, 0.69, 0.029);
  for (let i = 0; i < 3; i++) {
    box(stand, black, (i - 1) * 0.57, 1.41, 0, 0.5, 0.75, 0.17, 0.012);
    cover(stand, 8 + i, (i - 1) * 0.57, 1.415, 0.089, 0.495, 0.742);
  }

  // Woven rug, coffee table and controller
  const textile = painting((ctx, w, h) => {
    ctx.fillStyle = "#ffe5b5";
    ctx.fillRect(0, 0, w, h);
    for (const [r, c, l] of [
      [489, "#c35734", 10],
      [467, "#c35734", 4],
      [384, "#c35734", 5],
      [366, "#355b58", 5],
      [342, "#355b58", 4],
    ]) {
      ctx.lineWidth = l;
      ctx.strokeStyle = c;
      ctx.beginPath();
      ctx.arc(512, 512, r, 0, PI * 2);
      ctx.stroke();
    }
    ctx.translate(512, 512);
    for (let j = 0; j < 56; j++) {
      ctx.rotate(PI / 28);
      ctx.fillStyle = j % 2 ? "#bd5333" : "#336059";
      ctx.beginPath();
      ctx.moveTo(390, 0);
      ctx.lineTo(423, -20);
      ctx.lineTo(458, 0);
      ctx.lineTo(423, 20);
      ctx.fill();
    }
    for (let i = 0; i < 27000; i++) {
      ctx.fillStyle = i % 2 ? "#41281116" : "#fff9";
      ctx.fillRect(rnd() * 1024 - 512, rnd() * 1024 - 512, 2, 1);
    }
  }, 1024);
  const rug = mesh(
    scene,
    new T.CircleGeometry(2.21, 96),
    new T.MeshStandardMaterial({ map: textile }),
    -0.28,
    0.016,
    0.45,
  );
  rug.rotation.x = -PI / 2;
  const coffee = group(scene, -0.55, 0, 0.4, -0.33);
  ao(coffee, 0, 0, 3.05, 2.4, 0.024);
  for (const x of [-0.74, 0.74])
    for (const z of [-0.43, 0.43]) rod(coffee, walnut, [x, 0.022, z], [x * 0.72, 0.69, z * 0.65], 0.062);
  box(coffee, pine, 0, 0.714, 0, 2.269, 0.167, 1.425, 0.081);
  stack(coffee, -0.5, 0.805, -0.073, 2, 0.57, 0.82, 7);
  const pad = group(coffee, 0.4, 0.878, 0.224, 0.25);
  pad.userData.area = 1;
  box(pad, black, 0, 0, 0, 0.89, 0.13, 0.38, 0.06);
  for (const sign of [-1, 1]) {
    ball(pad, black, 0.347 * sign, 0, 0.069, 0.147, 0.105, 0.236);
    tube(pad, "#595360", 0.15 * sign, 0.074, 0.04, 0.063, 0.058);
  }
  for (const x of [-1, 1])
    for (const z of [-1, 1]) tube(pad, pick(), 0.32 + 0.043 * x, 0.106, 0.053 * z, 0.031, 0.04);
  box(pad, "#9495a3", -0.337, 0.113, 0, 0.16, 0.022, 0.049);
  box(pad, "#9495a3", -0.337, 0.113, 0, 0.047, 0.024, 0.156);
  tube(coffee, cream, 0.702, 0.971, -0.335, 0.155, 0.333, 0.129);
  tube(coffee, walnut, 0.702, 1.14, -0.335, 0.133, 0.003);
  mesh(coffee, new T.TorusGeometry(0.095, 0.029, 10, 24), cream, 0.853, 0.96, -0.335);
  plant(scene, -2.54, 0, 2.799, 0.942, "#cc5b34");

  function display(id) {
    const target = id < 8 ? comicPrint : id < 11 ? novel : tv;
    target.material = image(id < 11 ? id : "wide" + id);
    target.userData.id = id;
    if (id >= 11)
      tvLight.color.set(["#ff4c34", "#4db8ff", "#eb773b", "#beac9d", "#fff5cb", "#7eabff"][id - 11]);
    redraw();
  }
  window.addEventListener("displayWork", (e) => display(e.detail));
  lamp.userData.light = true;
  const labels = [...document.querySelectorAll("nav button")];
  const anchors = [
    [-3.17, 3.73, 1.33],
    [1, 2.98, -2.53],
    [2.6, 1.69, 1.14],
  ];
  let angle = 0.718,
    pitch = 0.52;
  function view() {
    const w = stage.clientWidth,
      h = stage.clientHeight;
    const portrait = w / h < 0.8;
    const fit = 10.64 + Math.max(0, pitch - 0.52) * 6;
    const width = Math.max(portrait ? 11.8 : 12.95, (fit * w) / h);
    const height = (width * h) / w;
    const y = 1.82 + (portrait ? height * 0.012 : 0);
    camera.position.set(24 * sin(angle) * cos(pitch), y + 24 * sin(pitch), 24 * cos(angle) * cos(pitch));
    camera.lookAt(0, y, 0);
    Object.assign(camera, { left: -width / 2, right: width / 2, top: height / 2, bottom: -height / 2 });
    camera.updateProjectionMatrix();
    camera.updateMatrixWorld();
    labels.forEach((b, i) => {
      const v = new T.Vector3(...anchors[i]).project(camera);
      const x = ((v.x + 1) * w) / 2,
        top = ((1 - v.y) * h) / 2;
      const hi = portrait && i === 0 ? w / 2 - 50 : w - 56,
        lo = portrait && i === 1 ? w / 2 + 50 : 56;
      b.style.left = T.MathUtils.clamp(x, lo, hi) + "px";
      const edge = portrait
        ? i === 2
          ? Math.min(h * 0.81, h * 0.5 + w * 0.55)
          : Math.max(120, h * 0.5 - w * 0.47)
        : top - 24;
      b.style.top = Math.max(56, edge) + "px";
      b.style.setProperty("--stem", Math.max(12, i === 2 && portrait ? edge - top : top - edge) + "px");
    });
    redraw();
  }
  function resize() {
    renderer.setPixelRatio(Math.min(2, devicePixelRatio));
    renderer.setSize(stage.clientWidth, stage.clientHeight);
    view();
  }
  function light(dark) {
    skyLight.intensity = dark ? 0.84 : 1.7;
    skyLight.color.set(dark ? 0x9aafff : 0xfff4e5);
    sunlight.color.set(dark ? 0x768dff : 0xffebc9);
    sunlight.intensity = dark ? 0.78 : 2.15;
    fill.intensity = dark ? 7 : 12;
    fill.color.set(dark ? 0x789cff : 0xffedc4);
    lampLight.intensity = dark ? 14 : 3;
    tvLight.intensity = dark ? 5 : 0;
    windowView.material = skies[+dark];
    redraw();
  }
  const ray = new T.Raycaster();
  function hit(e) {
    ray.setFromCamera(
      { x: (e.clientX / innerWidth) * 2 - 1, y: 1 - (e.clientY / innerHeight) * 2 },
      camera,
    );
    let obj = ray.intersectObjects(scene.children, true)[0]?.object;
    while (obj) {
      const { id, area } = obj.userData;
      if (obj.userData.light) return ["lamp"];
      if (typeof id === "number") return [id < 8 ? 0 : id <= 10 ? 2 : 1, id];
      if (area !== undefined) return [area];
      obj = obj.parent;
    }
  }
  let drag;
  stage.onpointerdown = (e) => {
    stage.setPointerCapture(e.pointerId);
    drag = { x: e.clientX, y: e.clientY, angle, pitch };
  };
  stage.onpointermove = (e) => {
    if (drag) {
      const x = e.clientX - drag.x,
        y = e.clientY - drag.y;
      if (Math.hypot(x, y) > 5) drag.moved = true;
      if (!drag.moved) return;
      angle = T.MathUtils.clamp(drag.angle - (x / innerWidth) * 2, 0.1, 1.475);
      pitch = T.MathUtils.clamp(drag.pitch + y / innerHeight, 0.31, 0.82);
      view();
    } else if (e.pointerType === "mouse") {
      const target = hit(e);
      labels.forEach((b, i) => b.classList.toggle("over", target?.[0] === i));
      stage.style.cursor = target ? "pointer" : "grab";
    }
  };
  stage.onpointerup = (e) => {
    if (drag && !drag.moved) {
      const target = hit(e);
      if (target?.[0] === "lamp") document.querySelector("#light").click();
      else if (target) openArea(...target);
    }
    drag = null;
  };
  stage.onpointercancel = () => (drag = null);
  window.addEventListener("resize", resize);
  window.addEventListener("lighting", (e) => light(e.detail));
  light(document.body.classList.contains("night"));
  document.body.classList.add("ready");
  resize();
}
