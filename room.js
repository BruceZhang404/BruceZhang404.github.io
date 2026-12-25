import { skyline } from "./skyline.js";
import * as T from "./assets/room/vendor/three.module.min.js";
import { RoundedBoxGeometry } from "./assets/room/vendor/RoundedBoxGeometry.js";

const stage = document.querySelector("#stage");
const scene = new T.Scene(),
  camera = new T.PerspectiveCamera(46, 1, 0.06, 90);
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
  const pine = "#28243b",
    cream = "#ffedca",
    black = "#12101e",
    white = "#fffaf3";
  const mats = new Map(),
    shapes = new Map();
  function mat(c) {
    if (c.isMaterial) return c;
    if (!mats.has(c))
      mats.set(c, new T.MeshStandardMaterial({ color: c, roughness: 0.4, metalness: 0.16 }));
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
      grad.addColorStop(0, "#000012ed");
      grad.addColorStop(0.56, "#01001488");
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
  const cyan = "#42f6ff",
    pink = "#ff318d",
    orange = "#ff9f4b",
    steel = "#686680";
  const flat = (color) => new T.MeshBasicMaterial({ color });
  const glowMap = painting((c) => {
    const g = c.createRadialGradient(256, 256, 0, 256, 256, 256);
    for (const [k, a] of [
      [0, 1],
      [0.13, 0.62],
      [0.36, 0.23],
      [1, 0],
    ])
      g.addColorStop(k, "rgba(255,255,255," + a + ")");
    c.fillStyle = g;
    c.fillRect(0, 0, 512, 512);
  });
  function halo(p, color, x, y, z, w, h, opacity = 0.46) {
    const m = plane(
      p,
      new T.MeshBasicMaterial({
        map: glowMap,
        color,
        transparent: true,
        opacity,
        depthWrite: false,
        blending: T.AdditiveBlending,
      }),
      x,
      y,
      z,
      w,
      h,
    );
    m.raycast = () => {};
  }
  function led(p, c, x, y, z, w, h = 0.022) {
    box(p, flat(c), x, y, z, w, h, 0.02);
    halo(p, c, x, y, z + 0.018, w * 1.55 + 0.23, h * 13 + 0.14, 0.75);
    halo(p, c, x, y, z + 0.02, w * 1.65 + 0.6, h * 33 + 0.35, 0.28);
  }
  function textPlate(p, str, x, y, z, w, h, c, italic = false) {
    const texture = painting(
      (ctx, W, H) => {
        ctx.font = (italic ? "italic " : "") + "900 " + H * 0.78 + "px Helvetica Neue, sans-serif";
        ctx.fillStyle = c;
        ctx.textBaseline = "middle";
        ctx.textAlign = "center";
        ctx.shadowColor = c;
        ctx.shadowBlur = 11;
        ctx.fillText(str, W / 2, H * 0.53, W * 0.98);
      },
      1024,
      Math.min(512, Math.round((1024 * h) / w)),
    );
    const m = plane(
      p,
      new T.MeshBasicMaterial({ map: texture, transparent: true, depthWrite: false }),
      x,
      y,
      z,
      w,
      h,
    );
    return m;
  }
  function cable(p, c, coords, r = 0.015) {
    const curve = new T.CatmullRomCurve3(coords.map((a) => new T.Vector3(...a)));
    return mesh(p, new T.TubeGeometry(curve, 38, r, 8, false), c, 0, 0, 0);
  }
  const ambient = new T.HemisphereLight(0x9fabff, 0x7967cb, 0.79);
  const sun = new T.DirectionalLight(0xffc0af, 1.45);
  sun.position.set(-2, 7, 4);
  sun.castShadow = true;
  Object.assign(sun.shadow.camera, { left: -8, right: 8, top: 7, bottom: -7, near: 0.1, far: 26 });
  sun.shadow.mapSize.set(2048, 2048);
  sun.shadow.normalBias = 0.011;
  sun.shadow.bias = -0.00014;
  scene.add(sun, ambient);
  const lightAt = (c, x, y, z, power, range) => place(scene, new T.PointLight(c, power, range), x, y, z);
  const lights = [
    lightAt("#206bff", -2.65, 3.8, 1.1, 14, 6),
    lightAt("#ff1768", 2.36, 3.25, 1.1, 15, 6),
    lightAt("#4bd5ff", -4, 2.77, 2.9, 9, 4),
    lightAt("#ff993a", 4.13, 2.8, 2.95, 8, 4),
    lightAt("#ff1546", 0, 2.05, 1.13, 5, 4),
    lightAt("#6453ff", -0.48, 0.68, 1.95, 5, 4),
  ];
  const nightLevels = lights.map((l) => l.intensity);
  const backdrop = plane(scene, flat("#08152a"), 0, 3, -3, 17, 9.5);
  function city(day) {
    return new T.MeshBasicMaterial({ map: painting((...a) => skyline(...a, day), 3072, 1716) });
  }
  const skies = [city(false)];
  backdrop.material = skies[0];
  box(scene, black, 0, -0.12, 1, 24, 0.24, 18);
  box(scene, black, 0, 6.05, 1, 24, 0.2, 16);
  for (const s of [-1, 1]) {
    box(scene, black, s * 6.58, 3, 1, 0.18, 6, 14);
    for (let i = 0; i < 8; i++) box(scene, pine, s * 6.39, 2.98, -2 + i * 0.95, 0.25, 5.96, 0.88, 0.035);
  }
  for (const x of [-6.33, -3.09, -1.89, 1.89, 3.09, 6.33]) {
    box(scene, black, x, 3, -1.46, 0.097, 6, 0.18, 0.014);
    box(scene, steel, x + 0.043, 3, -1.361, 0.009, 6, 0.01);
  }
  for (const y of [0.81, 1.14, 5.21, 5.57]) box(scene, black, 0, y, -1.43, 14, 0.092, 0.19);
  for (let i = 0; i < 12; i++)
    box(scene, black, 0, 5.35 + i * 0.087, -1.15, 13, 0.037, 0.39, 0.009).rotation.x = 0.2;
  for (const z of [-0.75, 0.24, 1.12, 2.55, 4.22]) {
    box(scene, pine, 0, 5.81, z, 14, 0.27, 0.24, 0.024);
    led(scene, z > 0 ? pink : cyan, 0, 5.699, z + 0.124, 11.4, 0.024);
  }
  for (let i = 0; i < 10; i++) {
    const s = i % 2 ? 1 : -1,
      y = 5.57 - rnd() * 0.47;
    cable(
      scene,
      black,
      [
        [4 * s, 5.89, 0.68],
        [2.6 * s, y - 0.28 * rnd(), 0.84],
        [1.8 * s, y, 0.88],
        [0.31 * s, 5.86, 0.41],
      ],
      0.012 + rnd() * 0.018,
    );
  }
  // Interior window reflections, neon shop sign
  for (const s of [-1, 1]) {
    halo(scene, s === 1 ? pink : cyan, s * 2.7, 3, -1.39, 1.8, 6, 0.33);
    for (let i = 0; i < 4; i++)
      box(scene, black, s * (2.28 + 0.14 * i), 5.59, -0.6, 0.08, 0.7, 0.15, 0.016);
  }
  const sign = group(scene, -2.18, 4.09, -0.85);
  for (const x of [-0.34, 0.34]) rod(sign, black, [x, 0.82, 0], [x, 1.9, 0], 0.015);
  box(sign, black, 0, 0, 0, 0.83, 1.88, 0.12, 0.057);
  for (const x of [-0.37, 0.37]) led(sign, pink, x, 0, 0.066, 0.016, 1.76);
  for (const y of [-0.88, 0.88]) led(sign, pink, 0, y, 0.067, 0.75, 0.014);
  for (const [ch, y] of [
    ["夜", 0.37],
    ["遊", -0.35],
  ]) {
    textPlate(sign, ch, 0, y, 0.081, 0.77, 0.84, "#ffb2eb");
    halo(sign, pink, 0, y, 0.079, 1.68, 1.62, 0.88);
  }
  const spines = Array.from({ length: 24 }, (_, i) => {
    return new T.MeshStandardMaterial({
      map: painting(
        (ctx, w, h) => {
          const dark = i % 4 === 1;
          ctx.fillStyle = dark
            ? "#13121f"
            : ["#d8d7c9", "#d96e54", "#7d94cb", "#eae2cd", "#f7c46b"][i % 5];
          ctx.fillRect(0, 0, w, h);
          ctx.fillStyle = dark ? "#fcf0da" : "#181326";
          ctx.textAlign = "center";
          ctx.font = "bold 49px serif";
          const name = [
            "一人之下",
            "日月同错",
            "妖怪名单",
            "王牌御史",
            "亚人",
            "蓦然回首",
            "再见绘梨",
            "杜王町",
          ][i % 8];
          [...name].forEach((ch, j) => ctx.fillText(ch, w / 2, 106 + j * 56));
          ctx.fillRect(0, 20, w, 8);
          ctx.fillRect(0, 308, w, 4);
          ctx.font = "bold 52px sans-serif";
          ctx.fillText(i + 1, w / 2, 378);
          ctx.fillRect(18, 430, 60, 40);
          ctx.fillStyle = "#fff";
          ctx.font = "21px sans-serif";
          ctx.fillText("JZ", 48, 458);
        },
        96,
        512,
      ),
    });
  });
  function shelfBank(s) {
    const unit = group(scene, s * 4.25, 0, 0.99, -s * 0.49),
      side = s < 0,
      color = side ? cyan : orange;
    unit.scale.x = 0.88;
    unit.userData.area = side ? 0 : 2;
    box(unit, black, 0, 2.97, -0.43, 3.33, 6.04, 0.16);
    for (const x of [-1.61, 1.61]) {
      box(unit, pine, x, 2.96, 0, 0.16, 5.98, 1.01, 0.028);
      box(unit, steel, x, 2.96, 0.515, 0.05, 5.98, 0.035, 0.009);
      for (let i = 0; i < 20; i++)
        tube(unit, black, x, i * 0.3 + 0.19, 0.537, 0.023, 0.009).rotation.x = PI / 2;
    }
    for (const [i, y] of [0.16, 1.04, 1.89, 2.97, 4.05, 5.05, 5.92].entries()) {
      box(unit, pine, 0, y, 0, 3.13, 0.109, 0.98, 0.018);
      box(unit, steel, 0, y + 0.03, 0.495, 3.1, 0.014, 0.015);
      if (i > 0) led(unit, color, 0, y - 0.056, 0.487, 2.93, 0.016);
      if (i > 0) halo(unit, color, 0, y - 0.12, 0.454, 4.72, 0.68, 0.18);
    }
    for (const y of [0.22, 1.105, 4.11, 5.12]) {
      let x = -1.47;
      while (x < 1.42) {
        const w = 0.075 + rnd() * 0.09,
          h = 0.54 + rnd() * 0.169;
        const c = pick(),
          z = rnd() * 0.052;
        box(unit, c, x + w * 0.5, y + h * 0.5, z, w - 0.006, h, 0.52);
        plane(unit, spines[Math.floor(rnd() * 24)], x + w * 0.5, y + h / 2, z + 0.261, w - 0.006, h);
        x += w;
      }
    }
    if (side) {
      for (let j = 0; j < 8; j++) {
        const x = ((j % 4) - 1.5) * 0.755,
          y = j < 4 ? 3.474 : 2.395;
        box(unit, black, x, y, 0.16, 0.649, 0.927, 0.17, 0.018);
        cover(unit, j, x, y, 0.251, 0.626, 0.91);
      }
    } else {
      for (let i = 0; i < 3; i++) {
        const x = (i - 1) * 0.936;
        box(unit, black, x, 2.422, 0.12, 0.647, 0.947, 0.22, 0.013);
        cover(unit, 8 + i, x, 2.422, 0.235, 0.63, 0.915);
      }
      stack(unit, -0.89, 3.04, 0.06, 5, 0.92, 0.68);
      row(unit, -0.27, 3.04, 0, 5, 0.81);
      plant(unit, 0.925, 3.05, 0, 0.727, black);
    }
    return unit;
  }
  const bookshelf = shelfBank(-1),
    rare = shelfBank(1);
  // Anodized desk with grain, carbon inlay, rack-mounted hardware
  const grain = painting(
    (ctx, w, h) => {
      ctx.fillStyle = "#453447";
      ctx.fillRect(0, 0, w, h);
      for (let i = 0; i < 5800; i++) {
        ctx.fillStyle = i % 2 ? "#0c0e202c" : "#c1795f1e";
        ctx.fillRect(rnd() * w, rnd() * h, rnd() * 380 + 0.5, rnd() * 1.6);
      }
    },
    1536,
    768,
  );
  const desk = new T.MeshStandardMaterial({
    map: grain,
    bumpMap: grain,
    bumpScale: 0.042,
    roughness: 0.27,
  });
  box(scene, desk, 0, 1.13, 1.1, 6.56, 0.175, 2.95, 0.047);
  box(scene, black, 0, 1.006, 1.06, 6.43, 0.131, 2.95, 0.034);
  led(scene, "#a654ff", 0, 1.063, 2.575, 6.36, 0.024);
  for (const s of [-1, 1]) {
    box(scene, black, 2.616 * s, 0.51, 1.16, 1.08, 0.981, 2.19, 0.03);
    for (const y of [0.19, 0.49, 0.79]) {
      box(scene, pine, 2.616 * s, y, 2.27, 1.014, 0.269, 0.045, 0.014);
      box(scene, steel, 2.616 * s, y + 0.067, 2.31, 0.441, 0.023, 0.035, 0.008);
    }
  }
  const screen = group(scene, 0, 2.56, 0.174);
  screen.userData.area = 1;
  box(screen, black, 0, 0, 0, 3.89, 1.94, 0.136, 0.053);
  box(screen, steel, 0, -0.955, 0.065, 3.73, 0.012, 0.01);
  const tv = cover(screen, "wide11", 0, 0.01, 0.075, 3.78, 1.806);
  led(screen, "#f85dff", 0, -0.917, 0.081, 0.178, 0.014);
  tube(screen, black, 0, -1.15, -0.1, 0.072, 0.521);
  box(screen, black, 0, -1.312, -0.01, 0.991, 0.054, 0.618, 0.03);
  halo(screen, "#ee1025", 0, 0.1, -0.13, 6.2, 4.25, 0.47);
  for (const s of [-1, 1]) {
    const speaker = group(scene, s * 2.28, 1.795, 0.532, -s * 0.202);
    speaker.userData.area = 1;
    box(speaker, black, 0, 0, 0, 0.571, 1.131, 0.649, 0.047);
    for (let j = 0; j < 2; j++) {
      const y = j ? 0.275 : -0.197,
        r = j ? 0.117 : 0.229;
      for (const [k, c] of [steel, black, "#45334c", black].entries())
        tube(speaker, c, 0, y, 0.322 + k * 0.018, r * (1 - k * 0.116), 0.026).rotation.x = PI / 2;
      ball(speaker, "#473241", 0, y, 0.375, r * 0.36, r * 0.36, 0.053);
      mesh(speaker, new T.TorusGeometry(r * 0.91, 0.007, 8, 48), flat(s < 0 ? cyan : pink), 0, y, 0.35);
    }
    led(speaker, s < 0 ? cyan : pink, 0, -0.491, 0.33, 0.128, 0.012);
    cable(
      scene,
      black,
      [
        [s * 2.38, 1.42, 0.19],
        [s * 2.05, 1.247, 0.004],
        [s * 1.19, 1.238, 0.286],
        [0, 1.341, -0.15],
      ],
      0.02,
    );
  }
  function frame(p, id, x, y, z, r, w, h) {
    const f = group(p, x, y, z, r);
    box(f, black, 0, 0, 0, w + 0.063, h + 0.063, 0.052, 0.017);
    return cover(f, id, 0, 0, 0.03, w, h);
  }
  const comicPrint = frame(scene, 6, -2.54, 3.08, 0.033, 0.52, 0.695, 1.014);
  const novel = frame(scene, 9, 2.53, 3.09, 0.033, -0.56, 0.715, 1.014);
  const keyboard = group(scene, -0.112, 1.255, 1.85, 0.034);
  keyboard.userData.area = 1;
  box(keyboard, black, 0, 0, 0, 2.29, 0.075, 0.823, 0.031);
  for (let j = 0; j < 6; j++) {
    for (let i = 0; i < 16; i++) {
      if (j === 5 && i > 3 && i < 9) continue;
      const wide = j === 5 && i === 3;
      const x = (i - 7.5 + (wide ? 2.5 : 0)) * 0.137,
        z = (j - 2.5) * 0.126;
      box(
        keyboard,
        (i + j) % 9 === 0 ? "#766487" : "#312947",
        x,
        0.076,
        z,
        wide ? 0.806 : 0.128,
        0.075,
        0.116,
        0.014,
      );
      box(
        keyboard,
        flat(i < 6 ? cyan : i < 11 ? "#c997ff" : pink),
        x,
        0.116,
        z,
        wide ? 0.42 : 0.042,
        0.005,
        0.012,
      );
    }
  }
  box(scene, black, 0, 1.224, 1.748, 3.71, 0.012, 1.43, 0.006);
  ball(scene, "#392447", 1.47, 1.307, 1.86, 0.162, 0.113, 0.294);
  led(scene, pink, 1.47, 1.33, 2.144, 0.082, 0.009);
  cable(scene, black, [
    [1.47, 1.27, 1.61],
    [1.52, 1.241, 1.07],
    [1.683, 1.244, 0.94],
    [1.76, 1.24, 0.31],
    [1.22, 1.28, -0.38],
  ]);
  stack(scene, -2.424, 1.224, 1.943, 2, 0.784, 0.974, 7);
  const pad = group(scene, -1.65, 1.34, 1.337, 0.24);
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
  const mug = group(scene, 2.4, 1.23, 1.962, -0.3);
  tube(mug, "#908493", 0, 0.258, 0, 0.224, 0.516, 0.21);
  tube(mug, black, 0, 0.517, 0, 0.208, 0.007);
  mesh(mug, new T.TorusGeometry(0.146, 0.032, 12, 32), steel, 0.233, 0.26, 0);
  textPlate(mug, "JZ.", 0, 0.267, 0.229, 0.288, 0.197, "#17152a", true);
  for (const [x, z, w, d] of [
    [2.4, 1.95, 1, 1],
    [0, 1.85, 3.21, 1.17],
    [-1.65, 1.3, 1.46, 0.806],
    [-2.42, 1.94, 1.49, 1.6],
    [2.28, 0.53, 1.35, 1.37],
    [-2.28, 0.53, 1.35, 1.37],
  ])
    ao(scene, x, z, w, d, 1.237);
  const head = group(scene, 2.806, 1.868, 1.06, -0.6);
  tube(head, black, 0, -0.62, 0, 0.29, 0.052);
  tube(head, steel, 0, -0.081, 0, 0.027, 1.07);
  for (const y of [0.05, 0.1]) mesh(head, new T.TorusGeometry(0.418, 0.037, 12, 44, PI), black, 0, y, 0);
  for (const s of [-1, 1]) {
    box(head, steel, 0.412 * s, -0.031, 0, 0.044, 0.381, 0.123, 0.018);
    for (const [i, c] of [black, steel, black].entries())
      tube(head, c, s * (0.319 + i * 0.072), -0.187, 0, 0.224, 0.08).rotation.z = PI / 2;
    mesh(head, new T.TorusGeometry(0.158, 0.015, 10, 33), flat(pink), s * 0.509, -0.187, 0).rotation.y =
      PI / 2;
  }
  plant(scene, -2.9, 1.209, 0.835, 0.8, black);
  const lamp = group(scene, 2.82, 3.865, -0.28);
  lamp.userData.light = true;
  rod(lamp, black, [0, 0, 0], [0, 2.1, 0], 0.014);
  tube(lamp, black, 0, 0.228, 0, 0.09, 0.38, 0.376);
  ball(lamp, flat("#fff2cc"), 0, 0.039, 0, 0.136, 0.103, 0.136);
  halo(lamp, orange, 0, -0.03, 0.15, 2.45, 2.05, 0.82);
  for (const s of [-1, 1]) {
    for (let j = 0; j < 8; j++) {
      const x = s * (3.15 + j * 0.106),
        z = 0.59 + rnd() * 0.15;
      const low = 4.19 + rnd() * 1.04;
      cable(
        scene,
        "#163240",
        [
          [x, 5.82, z],
          [x + 0.12 * s, 5.21, z + 0.08],
          [x, low, z + 0.12],
        ],
        0.01,
      );
      for (let i = 0; i < 9; i++) {
        const u = i / 9;
        const leaf = ball(
          scene,
          ["#136050", "#287869", "#315343"][i % 3],
          x + s * 0.12 * sin(PI * u),
          low + (5.72 - low) * u,
          z + 0.142,
          0.044,
          0.144,
          0.024,
        );
        leaf.rotation.z = (i % 2 ? 1 : -1) * (0.52 + rnd() * 0.67);
      }
    }
  }
  const labels = [...document.querySelectorAll("nav button")];
  let pan = 0,
    tilt = 0,
    zoomLevel = 1;
  const anchors = [
    new T.Vector3(-4.11, 3.985, 1.42),
    new T.Vector3(0, 3.624, 0.17),
    new T.Vector3(4.11, 2.946, 1.42),
  ];
  function view() {
    const w = stage.clientWidth,
      h = stage.clientHeight,
      aspect = w / h;
    const span = T.MathUtils.clamp(aspect * 8.63, 5.75, 13.68) / zoomLevel;
    camera.aspect = aspect;
    camera.fov = (2 * Math.atan(span / (2 * aspect * 8.91)) * 180) / PI;
    camera.position.set(pan * 1.72, 3.26 + tilt * 0.26, 8.91 - Math.abs(pan) * 0.92);
    camera.lookAt(pan * 4.32, 2.48 + tilt, 0);
    camera.updateProjectionMatrix();
    camera.updateMatrixWorld();
    for (const [i, b] of labels.entries()) {
      const v = anchors[i].clone().project(camera);
      // Keep all three shortcuts reachable even at full zoom.
      const edge = 83,
        gap = 156;
      b.style.left =
        T.MathUtils.clamp(((v.x + 1) * w) / 2, edge + gap * i, w - edge - gap * (2 - i)) + "px";
      b.style.top = T.MathUtils.clamp(((1 - v.y) * h) / 2 - 25, 136, h - 79) + "px";
    }
    redraw();
  }
  function resize() {
    renderer.setPixelRatio(Math.min(1.75, devicePixelRatio, 2180 / stage.clientWidth));
    renderer.setSize(stage.clientWidth, stage.clientHeight);
    view();
  }
  function light(dark) {
    if (!dark && !skies[1]) skies[1] = city(true);
    backdrop.material = skies[dark ? 0 : 1];
    lights.forEach((l, i) => (l.intensity = nightLevels[i] * (dark ? 1 : 0.28)));
    sun.intensity = dark ? 1.15 : 2.98;
    ambient.intensity = dark ? 0.68 : 2.3;
    redraw();
  }
  function display(id) {
    const target = id < 8 ? comicPrint : id < 11 ? novel : tv;
    target.material = image(id < 11 ? id : "wide" + id);
    target.userData.id = id;
    if (id >= 11)
      lights[4].color.set(["#ff1546", "#4db8ff", "#eb773b", "#beac9d", "#fff5cb", "#7eabff"][id - 11]);
    redraw();
  }
  window.addEventListener("displayWork", (e) => display(e.detail));
  document.querySelector("#homeView").onclick = () => {
    pan = tilt = 0;
    zoomLevel = 1;
    view();
  };
  stage.onwheel = (e) => {
    e.preventDefault();
    zoomLevel = T.MathUtils.clamp(zoomLevel - e.deltaY * 0.001, 1, 1.65);
    view();
  };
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
    drag = { x: e.clientX, y: e.clientY, pan, tilt };
  };
  stage.onpointermove = (e) => {
    if (drag) {
      const x = e.clientX - drag.x,
        y = e.clientY - drag.y;
      if (Math.hypot(x, y) > 5) drag.moved = true;
      if (!drag.moved) return;
      pan = T.MathUtils.clamp(drag.pan - (x / innerWidth) * 1.86, -1, 1);
      tilt = T.MathUtils.clamp(drag.tilt + (y / innerHeight) * 4.5, -1.28, 1.3);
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
