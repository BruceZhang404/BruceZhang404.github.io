// Orthographic point sampling of a tube around a trefoil curve.
(() => {
  const canvas = document.querySelector("#knot");
  const desktop = matchMedia("(min-width: 741px)");
  if (!desktop.matches) {
    desktop.addEventListener("change", render, { once: true });
    return;
  }
  render();

  function render() {
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const { sin, cos, PI, hypot } = Math;
    const unit = v => v.map(n => n / hypot(...v));
    const cross = ([x,y,z], [a,b,c]) => [y*c-z*b, z*a-x*c, x*b-y*a];
    const points = [];
    let seed = 9;
    function random() {
      seed = seed * 16807 % 2147483647;
      return seed / 2147483647;
    }
    for (let i = 0; i < 440; i++) {
      const t = 2 * PI * i / 440;
      const center = [sin(t)+2*sin(2*t), cos(t)-2*cos(2*t), -sin(3*t)];
      const tangent = unit([cos(t)+4*cos(2*t), -sin(t)+4*sin(2*t), -3*cos(3*t)]);
      const a = unit(cross(tangent, [0,0,1]));
      const b = cross(tangent, a);
      for (let j = 0; j < 72; j++) {
        const u = 2 * PI * j / 72 + 2*t;
        const normal = a.map((n,k) => n*cos(u) + b[k]*sin(u));
        const jitter = random()-.5;
        const stray = random() < .06;
        const radius = .72 + jitter * (stray ? .92 : .025);
        const [x,y,z] = center.map((n,k) => n + normal[k]*radius);
        const v = y*cos(.46)-z*sin(.46);
        const depth = y*sin(.46)+z*cos(.46);
        if (normal[1]*sin(.46)+normal[2]*cos(.46) < 0) continue;
        points.push({
          x: x*cos(.29) - v*sin(.29), y: x*sin(.29) + v*cos(.29), depth, stray,
          light: (normal[0]+normal[1])*.32 + .5, size: .5+random()*.48
        });
      }
    }
    points.sort((a,b) => a.depth - b.depth);
    const xs = points.map(p => p.x), ys = points.map(p => p.y);
    const cx = (Math.max(...xs)+Math.min(...xs))/2, cy = (Math.max(...ys)+Math.min(...ys))/2;
    const scale = Math.min(320/(Math.max(...xs)-Math.min(...xs)), 266/(Math.max(...ys)-Math.min(...ys)));
    // Hide far-side points at crossings, keeping the dotted surface transparent.
    const depthMap = new Map();
    for (const p of points) {
      p.x = 180 + (p.x-cx)*scale;
      p.y = 140 + (p.y-cy)*scale;
      p.cell = Math.floor(p.x/4) + 100*Math.floor(p.y/4);
      if (!p.stray) depthMap.set(p.cell, p.depth);
    }
    const visible = points.filter(p => !depthMap.has(p.cell) || depthMap.get(p.cell) - p.depth < .78);
    ctx.scale(2,2);
    function draw() {
      const dark = document.documentElement.dataset.theme === "dark";
      ctx.clearRect(0,0,360,280);
      ctx.fillStyle = dark ? "#8cdfcc" : "#0c5554";
      for (const p of visible) {
        ctx.globalAlpha = Math.min(.98, .32 + .35*p.light + .09*p.depth);
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, 2*PI);
        ctx.fill();
      }
    }
    draw();
    new MutationObserver(draw).observe(document.documentElement, {attributeFilter:["data-theme"]});
  }
})();
