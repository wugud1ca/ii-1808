// «Путь груза»: координаты в CSS-пикселях. Никаких внешних изображений.
export function paintJourney(c: CanvasRenderingContext2D, W: number, H: number, G: number, p: number) {
  const A = H - G,
    mob = W <= 670;
  const pi = Math.PI,
    { sin, cos, min, abs } = Math,
    blue = '#2160d3',
    orange = '#fa6416',
    ink = '#143665';
  let seed = 11;
  const mix = (x: number, y: number, k: number) => x + (y - x) * k;
  // Один и тот же пейзаж при движении вперёд и назад.
  const rand = () => (seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0) / 4294967296;
  function rect(x: number, y: number, w: number, h: number, col: string | CanvasGradient) {
    c.fillStyle = col;
    c.fillRect(x, y, w, h);
  }
  function dot(x: number, y: number, r: number, col: string) {
    c.fillStyle = col;
    c.beginPath();
    c.arc(x, y, r, 0, 2 * pi);
    c.fill();
  }
  function stroke(col: string, w = 1) {
    c.lineWidth = w;
    c.strokeStyle = col;
    c.stroke();
  }
  function path(a: number[]) {
    c.beginPath();
    c.moveTo(a[0], a[1]);
    for (let i = 2; i < a.length; i += 2) c.lineTo(a[i], a[i + 1]);
  }
  function poly(a: number[], col: string) {
    path(a);
    c.closePath();
    c.fillStyle = col;
    c.fill();
  }
  function ln(a: number[], col: string, w = 1) {
    path(a);
    stroke(col, w);
  }
  function text(
    s: string,
    x: number,
    y: number,
    size: number,
    color: string,
    align: CanvasTextAlign = 'center',
    weight = 800,
  ) {
    c.font = weight + ' ' + size + 'px system-ui,Arial';
    c.textAlign = align;
    c.fillStyle = color;
    c.fillText(s, x, y);
  }
  function grad(x: number, y: number, u: number, v: number, ...cs: string[]) {
    let g = c.createLinearGradient(x, y, u, v);
    cs.forEach((s, i) => g.addColorStop(i / (cs.length - 1), s));
    return g;
  }
  function glow(x: number, y: number, r: number, col: string) {
    let g = c.createRadialGradient(x, y, 0, x, y, r);
    g.addColorStop(0, col);
    g.addColorStop(1, col.slice(0, 7) + '00');
    rect(x - r, y - r, 2 * r, 2 * r, g);
  }
  function group(x: number, y: number, s: number, fn: () => void, angle = 0) {
    c.save();
    c.translate(x, y);
    c.rotate(angle);
    c.scale(s, s);
    fn();
    c.restore();
  }
  function veil(alpha = 0.9) {
    c.save();
    c.translate(W / 2, A * 0.49);
    c.scale(W * (mob ? 0.74 : 0.46), A * 0.84);
    let g = c.createRadialGradient(0, 0, 0.15, 0, 0, 1.1);
    g.addColorStop(0, `rgba(255,255,255,${alpha})`);
    g.addColorStop(0.58, `rgba(255,255,255,${alpha * 0.91})`);
    g.addColorStop(1, '#ffffff00');
    rect(-1.2, -1.2, 2.4, 2.4, g);
    c.restore();
  }
  function container(x: number, y: number, w: number, h: number, k: number, iso = false) {
    let [hi, mid, lo] = [
      ['#ffac54', '#fa701d', '#c2410c'],
      ['#749ee8', '#376dd1', '#204893'],
      ['#dae8f7', '#abc1da', '#7592b2'],
      ['#577399', '#24446e', '#172f51'],
    ][k];
    let q = h * 0.65,
      z = q * 0.48;
    if (iso) {
      poly([x, y, x + q, y - z, x + w + q, y - z, x + w, y], hi);
      poly([x + w, y, x + w + q, y - z, x + w + q, y + h - z, x + w, y + h], lo);
      for (let i = 1; i <= 3; i++)
        ln(
          [x + w + (q * i) / 4, y - (z * i) / 4 + 3, x + w + (q * i) / 4, y + h - (z * i) / 4 - 3],
          mid,
          1.6,
        );
    }
    rect(x, y, w, h, mid);
    rect(x, y, w, 2, hi);
    rect(x, y + h - 2, w, 2, lo);
    for (let i = 4; i < w - 3; i += h * 0.135) {
      rect(x + i, y + 4, h * 0.065, h - 8, '#00133320');
      rect(x + i, y + 4, 0.85, h - 8, '#ffffff53');
    }
    if (w > 78) {
      text('EXPRESS', x + 8, y + h * 0.56, min(w * 0.106, h * 0.31), k === 2 ? ink : 'white', 'left');
      text('TODAY', x + 8, y + h * 0.81, min(w * 0.078, h * 0.2), k === 2 ? ink : 'white', 'left');
    }
    rect(x + w - 9, y + 6, 5, 4, '#fff9');
    rect(x + w - 9, y + h - 9, 5, 4, '#ffc251');
  }
  function truck(x: number, y: number, s: number, k = 0) {
    group(x, y, s, () => {
      rect(-82, -13, 157, 6, ink);
      container(-80, -52, 115, 39, k);
      poly([39, -11, 39, -49, 57, -49, 69, -37, 74, -20, 74, -11], '#fcfdff');
      rect(38, -48, 4, 36, '#b7cee4');
      poly([53, -41, 62, -41, 69, -30, 53, -30], ink);
      rect(42, -28, 31, 3, orange);
      rect(69, -19, 5, 5, '#ffb045');
      rect(70, -11, 6, 5, ink);
      rect(46, -25, 4, 2, ink);
      rect(-39, -12, 43, 9, '#49647e');
      for (let a of [-69, -53, 18, 59]) {
        dot(a, -7, 8, '#102945');
        dot(a, -7, 4, '#b3c2d3');
        dot(a, -7, 2, '#304f6c');
      }
    });
  }
  function mountains(y: number, amp: number, dx: number, freq: number, col: string, n = 0) {
    let a = [-2, H];
    for (let x = -2; x < W + 6; x += 4) {
      let z = (x + dx) / freq;
      let v =
        0.45 +
        0.21 * sin(2 * z + n) +
        0.18 * cos(z * 4.6) +
        0.08 * sin(z * 9.1) +
        0.038 * sin(z * 18) +
        0.012 * cos(z * 47);
      a.push(x, y - amp * v);
    }
    a.push(W + 6, H);
    poly(a, col);
  }
  function fir(x: number, y: number, h: number, col: string) {
    rect(x - h * 0.02, y - h * 0.33, h * 0.04, h * 0.33, col);
    for (let i = 0; i < 3; i++) {
      let a = y - h * (1 - 0.23 * i),
        w = h * (0.12 + i * 0.045);
      poly([x - w, a + h * 0.42, x, a, x + w, a + h * 0.42], col);
    }
  }
  function tower(x: number, y: number, s: number) {
    group(x, y, s, () => {
      rect(-2, -331, 4, 125, ink);
      rect(-4, -292, 8, 64, blue);
      rect(-8, -255, 16, 19, ink);
      for (let i = -1; i < 1.01; i += 0.12) {
        ln([i * 26, 0, -i * 14, -237], '#5283af', 1.45);
        ln([i * 26, 0, i * 3, -162, -i * 14, -237], '#90bad9', 1);
      }
      for (let j = 0; j < 29; j++) {
        let v = j / 29,
          w = 5 + abs(v - 0.64) * 33;
        rect(-w, -v * 237, 2 * w, 1.3, '#3476ab');
      }
      rect(-17, -235, 34, 6, orange);
      rect(-20, -227, 40, 5, ink);
    });
  }
  function block(x: number, y: number, w: number, h: number, tone: string, skew = 0) {
    poly([x, y, x, y - h, x + w, y - h + skew, x + w, y], tone);
    poly([x + w * 0.7, y, x + w * 0.7, y - h + 0.7 * skew, x + w, y - h + skew, x + w, y], '#12366741');
    for (let i = 8; i < h - abs(skew); i += 7) rect(x + 3, y - i, w - 7, 1.4, '#ffffff83');
  }
  // Подписи маршрута остаются ниже дороги, а склад — под кнопками.
  const y = H - 68,
    s = mob ? min(0.74, G / 233, W / 560) : min(1.13, W / 1100, G / 170),
    start = mob ? 0.18 : 0.135,
    end = 1 - start;
  const routeX = (x: number) => mix(start, end, x) * W;
  const sceneryX = (x: number) => routeX(x) + (x - p) * W * 1.35;
  const weather = grad(0, 0, W, 0, '#ffe7c9', '#f1f8ff', '#cee6ff');
  rect(0, 0, W, H, weather);
  glow(W * (0.22 + 0.56 * p), y - H * 0.36, H * 0.27, '#fff6bbfa');
  dot(W * (0.22 + 0.56 * p), y - H * 0.36, H * 0.075, '#ffb573');
  mountains(y, H * 0.41, p * W * 0.34, 195, '#c6daec', 2);
  mountains(y, H * 0.28, p * W * 0.59, 128, '#94b6d5');
  mountains(y, H * 0.17, p * W, 137, '#7699b7', 5); // Гуанчжоу и Москва
  for (let v of [0, 1]) {
    group(sceneryX(v), y, s, () => {
      for (let i = -10; i < 11; i++) {
        let w = 18 + rand() * 12;
        block(i * 29, 0, w, 40 + rand() * 105, '#6793b9', rand() * 16);
      }
      if (!v) {
        tower(-45, 0, 1.1);
        block(50, 0, 43, 196, '#3972a4', 13);
        block(105, 0, 29, 239, '#5489b6', -9);
        block(-154, 0, 35, 142, '#4076a4');
        for (let j = 0; j < 2; j++)
          for (let i = 0; i < 3; i++) container(-190 + i * 108, -43 - j * 46, 105, 43, (i + j + 1) % 4, true);
      } else {
        block(-166, 0, 49, 221, '#4279af', -21);
        block(-106, 0, 42, 203, '#1e5489', 9);
        block(-48, 0, 42, 249, '#659ac6', -34);
        block(-9, 0, 50, 299, '#295e98', 39);
        block(54, 0, 53, 191, '#2d6c9d', -20);
        block(111, 0, 47, 218, '#4e81b6', 11);
        for (let i = 0; i < 14; i++) {
          let x = -215 + 16 * sin(i * 0.27);
          rect(x, -12 * i - 14, 41, 12, '#386298');
          ln([x, -12 * i, x + 41, -12 * i - 6], '#91c7ea', 3);
        }
        for (let i = 0; i < 10; i++) block(-230 + i * 54, 0, 48, 35 + rand() * 53, '#426889');
      }
    });
  }
  // Склад и таможня
  for (let n of [0.32, 0.68])
    group(sceneryX(n), y, s, () => {
      c.scale(1, mob ? 0.86 : 0.68);
      let warehouse = n < 0.5;
      rect(-160, -116, 320, 116, '#e1e4df');
      rect(-172, -123, 344, 17, blue);
      for (let j = -1; j < 2; j++) {
        rect(-40 + j * 95, -79, 80, 79, '#315073');
        for (let i = 1; i < 8; i++) rect(-39 + j * 95, -78 + i * 9, 78, 2, '#6483a2');
      }
      rect(-94, -151, 188, 42, ink);
      text(warehouse ? 'EXPRESS TODAY' : 'ТАМОЖНЯ', 0, -124, 18, 'white');
      for (let j = 0; j < 4; j++) rect(-155 + j * 99, -26, 7, 26, orange);
      if (warehouse) {
        container(-208, -46, 106, 43, 1, true);
        container(-209, -90, 106, 43, 0, true);
      } else {
        rect(172, -200, 4, 200, '#395373');
        rect(176, -193, 60, 35, 'white');
        rect(176, -181, 60, 12, '#245fc6');
        rect(176, -169, 60, 11, '#eb4341');
      }
    });
  seed = 35;
  for (let i = 0; i < 95; i++) {
    let x = ((i / 95) * 3.25 - 1.6 * p) * W;
    let r = rand();
    if (x < 0 || x > W) continue;
    if (
      abs(x - sceneryX(0.32)) < 185 * s ||
      abs(x - sceneryX(0.68)) < 185 * s ||
      abs(x - sceneryX(0)) < 125 * s ||
      abs(x - sceneryX(1)) < 120 * s
    )
      continue;
    fir(x, y, (29 + 88 * r) * s, '#396688');
  }
  veil(0.99);
  rect(0, y - 3, W, H - y + 3, '#36516f');
  rect(0, y + 3, W, 3, '#172a46');
  rect(0, y + 14, W, H - y, '#dbe9f5');
  for (let i = -(p * W * 2) % 60; i < W; i += 60) rect(i, y + 8, 29, 2, '#f8faff');
  rect(0, y + 14, W, H - y, grad(0, y + 14, 0, H, '#bed2e7', '#f1f7fe'));
  let x = routeX(p);
  truck(x, y, s * 1.26);
  const railY = y + 31;
  ln([routeX(0), railY, routeX(1), railY], '#7596bb', 2);
  ln([routeX(0), railY, x, railY], orange, 3);
  for (let [n, l] of [
    [0, 'Гуанчжоу'],
    [0.32, 'Склад'],
    [0.68, 'Таможня'],
    [1, 'Москва'],
  ] as const) {
    dot(routeX(n), railY, 6.6, 'white');
    dot(routeX(n), railY, 4.2, p + 0.001 >= n ? orange : '#6a86a9');
    text(l, routeX(n), railY + 22, mob ? 11 : 13, ink);
  }
  dot(x, railY, 7, 'white');
  dot(x, railY, 5, orange);
  c.beginPath();
  c.arc(x, railY, 10, 0, 2 * pi);
  stroke('#ea580ca6', 1.4);
}
