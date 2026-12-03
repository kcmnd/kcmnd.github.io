(() => {
  "use strict";
  const terrain = document.querySelector("#terrain"),
    tc = terrain.getContext("2d", { alpha: false });
  const vehicle = document.querySelector("#vehicle"),
    vehicleCtx = vehicle.getContext("2d");
  const motion = document.querySelector("#motion"),
    ctx = motion.getContext("2d");
  const themeBtn = document.querySelector("#theme");
  let night = document.documentElement.dataset.theme === "night";
  let particleInk, particleHi;

  const sections = [...document.querySelectorAll("main > .scene[id]")];
  if (!sections.length) return;
  const nav = [...document.querySelectorAll(".nav nav a")];
  const rail = document.querySelector(".rail");
  const progress = document.querySelector("#progress");
  const counter = document.querySelector("#counter");
  const pause = document.querySelector("#pause");

  const shortcuts = sections.map((section) => {
    const link = document.createElement("a");
    link.href = "#" + section.id;
    link.setAttribute(
      "aria-label",
      section.dataset.sectionLabel ||
        section.querySelector("h2, h1")?.textContent ||
        section.id,
    );
    return link;
  });
  rail.append(...shortcuts);
  const sectionCount = String(sections.length).padStart(2, "0");
  const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const touch = matchMedia("(pointer: coarse)");
  const N = 3000,
    TAU = Math.PI * 2,
    MAX_CANVAS_PIXELS = 1_250_000,
    MAX_VEHICLE_PIXELS = 225_000,
    FRAME_INTERVAL = 1000 / 30;
  const mindforgeTrace =
    typeof createMindForgeTrace === "function" ? createMindForgeTrace(N) : null;
  const figurePlots = new Map([
    ["research", { element: mindforgeTrace?.plot, width: 2.8, height: 3.25 }],
    [
      "work",
      {
        element: document.querySelector(".stack-plot"),
        width: 3.45,
        height: 2.85,
      },
    ],
    [
      "projects",
      {
        element: document.querySelector(".spacecraft-plot"),
        width: 3.6,
        height: 3.15,
      },
    ],
  ]);
  const tracePlot = figurePlots.get("research");
  let paused = reduced,
    w = 0,
    h = 0,
    pixelRatio = 0,
    mobile = false,
    compactLandscape = false,
    duneRelief = 1,
    vehicleScale = 1,
    scene,
    target = 0,
    scrollTop = 0,
    focus = -1,
    clock = 0,
    particleYaw = 0.45,
    last = 0,
    centers = [],
    raf = 0;
  let resizePending = true,
    scrollDirty = true,
    terrainDirty = true;
  const clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x)),
    mix = (a, b, t) => a + (b - a) * t,
    smooth = (x) => {
      x = clamp(x);
      return x * x * (3 - 2 * x);
    };
  let seed = 7231;
  const rand = () => {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    return seed / 4294967296;
  };
  const rr = (a, b) => mix(a, b, rand());
  const pts = Array.from({ length: N }, (_, i) => ({
    u: rand(),
    v: rand(),
    q: rand(),
    r: rand(),
    s: rand(),
    a: rand(),
    size: rr(0.7, 2.5),
    phase: rr(0, TAU),
    i,
  }));
  const stars = Array.from({ length: 85 }, () => [
    rand(),
    rand(),
    rr(0.6, 2.1),
    rr(0.12, 0.52),
  ]);
  // Screen-space wind field: independent offsets preserve each particle's 3D target.
  const pointer = { x: 0, y: 0, active: false };
  const windX = new Float32Array(N),
    windY = new Float32Array(N);
  const clearPointer = () => {
    pointer.active = false;
  };
  addEventListener(
    "pointermove",
    (e) => {
      if (e.pointerType === "touch" || paused || reduced) {
        clearPointer();
        return;
      }
      pointer.x = e.clientX;
      pointer.y = e.clientY;
      pointer.active = true;
    },
    { passive: true },
  );
  document.documentElement.addEventListener("pointerleave", clearPointer);
  addEventListener("blur", clearPointer);
  addEventListener("pointercancel", clearPointer);
  function fit() {
    const width = Math.max(1, terrain.clientWidth);
    const height = Math.max(1, terrain.clientHeight);
    const dpr = devicePixelRatio || 1;
    const narrow = innerWidth <= 720;
    if (width === w && height === h && dpr === pixelRatio && narrow === mobile)
      return;

    w = width;
    h = height;
    pixelRatio = dpr;
    mobile = narrow;
    compactLandscape = mobile || h <= 480;
    // Keep the dune slopes proportional to the available width on tall screens.
    duneRelief = compactLandscape ? Math.min(1, (w * 0.55) / h) : 1;
    // Bound the backing stores independently of the screen resolution and pixel density.
    const scale = Math.min(
      pixelRatio,
      1.25,
      Math.sqrt(MAX_CANVAS_PIXELS / (w * h)),
    );
    const pixelWidth = Math.max(1, Math.floor(w * scale)),
      pixelHeight = Math.max(1, Math.floor(h * scale));
    for (const [canvas, context] of [
      [terrain, tc],
      [motion, ctx],
    ]) {
      if (canvas.width !== pixelWidth) canvas.width = pixelWidth;
      if (canvas.height !== pixelHeight) canvas.height = pixelHeight;
      context.setTransform(pixelWidth / w, 0, 0, pixelHeight / h, 0, 0);
    }

    vehicleScale = compactLandscape
      ? clamp(w / 1300, 0.48, 0.62)
      : clamp(w / 1300, 0.63, 1);

    // Lead with the figure on phones and assemble it on the first screen.
    centers = sections.map(
      (section) =>
        section.offsetTop +
        (mobile && figurePlots.get(section.id)?.element
          ? Math.min(h, section.offsetHeight)
          : section.offsetHeight) /
          2,
    );
    for (const plot of figurePlots.values()) {
      if (!plot.element) continue;
      const rect = plot.element.getBoundingClientRect();
      plot.left = rect.left;
      plot.top = rect.top + scrollY;
      plot.x = plot.left + rect.width / 2;
      plot.y = plot.top + rect.height / 2;
      plot.scale = Math.min(rect.width / plot.width, rect.height / plot.height);
    }
    terrainDirty = scrollDirty = true;
  }
  // Original hand-drawn procedural desert. Each layer is a dune crest with a windward slope and slip face.
  const palettes = {
    day: {
      sky: ["#e8d9ba", "#efe0bf", "#f3cf9a"],
      dunes: [
        ["#d9b18a", "#c79970"],
        ["#c99969", "#af754c"],
        ["#e0ae72", "#c18b53"],
        ["#bb7d47", "#965c37"],
        ["#d39b5d", "#af753f"],
      ],
      edge: "#f5d39b",
      ripple: "#78502f",
      dust: "#e3bb88",
    },
    night: {
      sky: ["#111725", "#1c263a", "#3a3c48"],
      dunes: [
        ["#444451", "#303745"],
        ["#383b48", "#292e3c"],
        ["#53505a", "#353541"],
        ["#34343e", "#272b35"],
        ["#454049", "#302c36"],
      ],
      edge: "#8b7a75",
      ripple: "#c4a18d",
      dust: "#90847b",
    },
  };
  const duneDefs = [
    [0.69, 0.032, 1.1, 0.012, 2.7],
    [0.76, 0.066, 2.1, 0.02, 1.7],
    [0.83, 0.085, -0.9, 0.017, 1.1],
    [0.91, 0.075, 2.6, 0.028, 3],
    [0.99, 0.059, -1.6, 0.025, 1.2],
  ];
  function ridge(t, j) {
    let [base, a, p, b, q] = duneDefs[j];
    return (
      h *
      (base +
        a * duneRelief * Math.sin(t * TAU * 1.02 + p) +
        b * duneRelief * Math.sin(t * TAU * 2.1 + q))
    );
  }
  function path(ctx, points, fill, stroke, width = 1) {
    ctx.beginPath();
    points.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)));
    ctx.closePath();
    if (fill) {
      ctx.fillStyle = fill;
      ctx.fill();
    }
    if (stroke) {
      ctx.strokeStyle = stroke;
      ctx.lineWidth = width;
      ctx.stroke();
    }
  }
  function dunePath(j) {
    tc.beginPath();
    tc.moveTo(0, h);
    tc.lineTo(0, ridge(0, j));
    for (let x = 0; x <= w + 5; x += 5) tc.lineTo(x, ridge(x / w, j));
    tc.lineTo(w, h);
    tc.closePath();
  }
  function drawTerrain() {
    let p = palettes[night ? "night" : "day"];
    const sky = tc.createLinearGradient(0, 0, 0, h);
    p.sky.forEach((v, i) => sky.addColorStop([0, 0.53, 1][i], v));
    tc.fillStyle = sky;
    tc.fillRect(0, 0, w, h);
    const sx = w * (mobile ? 0.78 : 0.79),
      sy = h * (mobile ? 0.25 : 0.17),
      sr = Math.min(w, h) * (mobile ? 0.087 : 0.083);
    if (night) {
      for (const s of stars) {
        tc.fillStyle = `rgba(243,226,202,${s[3] * 0.9})`;
        tc.fillRect(
          Math.round(s[0] * w),
          Math.round(s[1] * h * 0.78),
          s[2],
          s[2],
        );
      }
      tc.fillStyle = "#e9ddc3";
      tc.beginPath();
      tc.arc(sx, sy, sr * 0.53, 0, TAU);
      tc.fill();
      tc.fillStyle = "#182131";
      tc.beginPath();
      tc.arc(sx + sr * 0.23, sy - sr * 0.17, sr * 0.53, 0, TAU);
      tc.fill();
    } else {
      let haze = tc.createRadialGradient(sx, sy, sr * 0.3, sx, sy, sr * 2.2);
      haze.addColorStop(0, "#fff1bd80");
      haze.addColorStop(1, "#fff1bd00");
      tc.fillStyle = haze;
      tc.fillRect(sx - sr * 2.2, sy - sr * 2.2, sr * 4.4, sr * 4.4);
      tc.beginPath();
      tc.arc(sx, sy, sr, 0, TAU);
      tc.fillStyle = "#f7eac8";
      tc.fill();
    }
    // Fine atmospheric grain, deterministic and baked into the static background.
    for (let i = 0; i < 2800; i++) {
      let x = (((i * 15485863) % 99991) / 99991) * w,
        y = (((i * 32452843) % 99989) / 99989) * h * 0.77;
      tc.fillStyle = night ? "#c8b7a509" : "#7044250a";
      tc.fillRect(x, y, 1, 1);
    }
    for (let j = 0; j < 5; j++) {
      dunePath(j);
      let g = tc.createLinearGradient(0, h * (duneDefs[j][0] - 0.09), 0, h);
      g.addColorStop(0, p.dunes[j][0]);
      g.addColorStop(1, p.dunes[j][1]);
      tc.fillStyle = g;
      tc.fill();
      tc.save();
      tc.clip();
      // Curving wind ripples follow the dune, with perspective compression near the crest.
      for (let i = 1; i < 24; i++) {
        const gap = i * i * 0.56 + 2;
        tc.beginPath();
        for (let x = -5; x < w + 5; x += 7) {
          let t = x / w,
            y =
              ridge(t, j) +
              gap * (0.65 + 0.32 * Math.sin(t * TAU + 1.2 + j)) +
              i * 0.16 * Math.sin(t * TAU * 3 + j);
          if (x === -5) tc.moveTo(x, y);
          else tc.lineTo(x, y);
        }
        tc.strokeStyle = p.ripple;
        tc.globalAlpha = (j < 2 ? 0.055 : 0.1) * (1 - i / 35);
        tc.lineWidth = 0.7;
        tc.stroke();
      }
      // Broad, tapered shadow wedges give the wind-sculpted sand visible directional faces.
      for (let k = 0; k < 3; k++) {
        const t = (k * 0.41 + j * 0.13 + 0.13) % 1,
          xx = t * w,
          yy = ridge(t, j);
        tc.beginPath();
        tc.moveTo(xx, yy);
        tc.bezierCurveTo(
          xx + w * 0.05,
          yy + h * 0.027,
          xx + w * 0.14,
          yy + h * 0.1,
          xx + w * 0.27,
          yy + h * 0.18,
        );
        tc.bezierCurveTo(
          xx + w * 0.09,
          yy + h * 0.115,
          xx + w * 0.035,
          yy + h * 0.065,
          xx,
          yy,
        );
        tc.fillStyle = p.dunes[j][1];
        tc.globalAlpha = 0.25;
        tc.fill();
      }
      tc.restore();
      tc.beginPath();
      for (let x = 0; x <= w + 5; x += 5) {
        if (x === 0) tc.moveTo(x, ridge(0, j));
        else tc.lineTo(x, ridge(x / w, j));
      }
      tc.strokeStyle = p.edge;
      tc.globalAlpha = night ? 0.16 : 0.48;
      tc.lineWidth = 1.2;
      tc.stroke();
      tc.globalAlpha = 1;
    }
  }
  // Share one bounded high-density canvas between the car and campsite.
  function placeVehicleLayer(left, top, width, height) {
    const layerX = Math.round(left * pixelRatio) / pixelRatio;
    const layerY = Math.round(top * pixelRatio) / pixelRatio;
    const layerWidth = Math.ceil(width);
    const layerHeight = Math.ceil(height);
    const density = Math.min(
      pixelRatio,
      3,
      Math.sqrt(MAX_VEHICLE_PIXELS / (layerWidth * layerHeight)),
    );
    const pixelsWide = Math.max(1, Math.floor(layerWidth * density));
    const pixelsHigh = Math.max(1, Math.floor(layerHeight * density));
    if (vehicle.width !== pixelsWide) vehicle.width = pixelsWide;
    if (vehicle.height !== pixelsHigh) vehicle.height = pixelsHigh;
    if (vehicle.style.width !== `${layerWidth}px`)
      vehicle.style.width = `${layerWidth}px`;
    if (vehicle.style.height !== `${layerHeight}px`)
      vehicle.style.height = `${layerHeight}px`;
    vehicle.style.transform = `translate(${layerX}px, ${layerY}px)`;

    const sx = pixelsWide / layerWidth;
    const sy = pixelsHigh / layerHeight;
    vehicleCtx.setTransform(sx, 0, 0, sy, -layerX * sx, -layerY * sy);
    vehicleCtx.clearRect(layerX, layerY, layerWidth, layerHeight);
  }

  // Hand-built R51 side-profile sprite: white body, dark privacy glass, squared rear,
  // distinctive C-pillar handle, roof rails, integrated flares and alloy wheels.
  // 2012 R51 Pathfinder: hand-traced side-profile proportions; independent rotating wheels.
  const vehiclePaths = new Map();
  function car(x, y, angle, travel, direction = 1) {
    vehicleCtx.save();
    vehicleCtx.translate(x, y);
    vehicleCtx.rotate(angle);
    vehicleCtx.scale(direction * vehicleScale, vehicleScale);
    vehicleCtx.fillStyle = night
      ? compactLandscape
        ? "#0b0e17a0"
        : "#10131d75"
      : "#63412b4b";
    vehicleCtx.beginPath();
    vehicleCtx.ellipse(0, -0.4, 75, 4.7, 0, 0, TAU);
    vehicleCtx.fill();
    // Draw in a 640 x 480 reference coordinate system, then mirror to face right.
    vehicleCtx.scale(-0.253, 0.253);
    vehicleCtx.translate(-320, -356);
    const ink = (day, dark) => (night ? dark : day);
    const V = (d, fill, stroke, width = 1) => {
      let p = vehiclePaths.get(d);
      if (!p) {
        p = new Path2D(d);
        vehiclePaths.set(d, p);
      }
      if (fill) {
        vehicleCtx.fillStyle = fill;
        vehicleCtx.fill(p);
      }
      if (stroke) {
        vehicleCtx.strokeStyle = stroke;
        vehicleCtx.lineWidth = width;
        vehicleCtx.stroke(p);
      }
    };
    const L = (d, c, w = 1.5) => V(d, null, c, w);
    const G = (x0, y0, x1, y1, stops) => {
      const g = vehicleCtx.createLinearGradient(x0, y0, x1, y1);
      stops.forEach(([p, c]) => g.addColorStop(p, c));
      return g;
    };
    const E = (x, y, rx, ry, c) => {
      vehicleCtx.fillStyle = c;
      vehicleCtx.beginPath();
      vehicleCtx.ellipse(x, y, rx, ry, 0, 0, TAU);
      vehicleCtx.fill();
    };
    const edge = ink("#8f8d85", "#535965"),
      trim = ink("#303333", "#20242f"),
      silver = ink("#e1dfd8", "#9a9ca5");
    vehicleCtx.lineJoin = "round";
    vehicleCtx.lineCap = "round";
    // Recessed dark wheel wells, chassis and side step.
    V(
      "M 39 270 Q 65 231 120 234 Q 180 237 198 300 L 419 304 Q 434 236 492 234 Q 548 235 566 285 L 582 316 L 539 331 L 63 331 Z",
      ink("#393632", "#191c25"),
    );
    // Roof rails: the lifted black/silver pair and their mounting feet.
    V(
      "M 327 135 L 340 125 Q 345 122 359 122 L 530 119 Q 544 119 550 130 L 554 134 L 540 134 L 536 126 L 369 129 L 363 135 Z",
      trim,
    );
    L("M 345 125 L 530 122 Q 540 122 544 129", ink("#a7aaa7", "#666d77"), 3);
    V(
      "M 390 124 L 399 123 L 398 133 L 388 134 Z M 512 121 L 518 121 L 521 131 L 511 132 Z",
      trim,
    );
    // Main body: sloping hood, distinctive upright rear hatch, sculpted arch cutouts.
    const body = G(0, 131, 0, 330, [
      [0, ink("#fffef8", "#d1d3d8")],
      [0.32, ink("#eeeee9", "#aab2bd")],
      [0.52, ink("#f9f8f2", "#bec1c7")],
      [0.58, ink("#d0d0ca", "#858e9b")],
      [0.87, ink("#e0e0d9", "#949ba7")],
      [1, ink("#aaa9a0", "#646c79")],
    ]);
    V(
      "M 27 302 Q 23 291 28 268 Q 32 250 45 232 L 55 224 Q 89 212 132 205 L 182 198 Q 219 162 258 143 Q 276 135 301 135 L 544 130 Q 563 130 571 137 Q 587 158 594 190 L 600 243 L 609 250 Q 617 262 614 280 Q 611 290 601 294 L 551 308 C 551 271 532 247 494 246 C 455 246 432 273 431 315 L 427 327 L 190 326 L 178 314 C 178 273 158 246 120 246 C 80 246 57 275 57 311 L 48 315 Q 33 313 27 302 Z",
      body,
      edge,
      1.6,
    );
    // Hood highlight and the model's long, shallow shoulder crease.
    V(
      "M 43 231 Q 102 216 180 205 L 196 198 L 194 212 Q 111 217 52 242 Z",
      ink("#fffdf4", "#c1c4c9"),
    );
    L("M 185 210 Q 300 208 425 199 L 581 194", ink("#fdfdf8", "#ccd0d4"), 2);
    // Black window surrounds, three distinct side-window sections.
    const glass = G(0, 140, 0, 207, [
      [0, ink("#262c2d", "#171d29")],
      [0.52, ink("#465458", "#293544")],
      [1, ink("#22292b", "#1b2534")],
    ]);
    V(
      "M 202 203 Q 210 179 259 151 Q 281 142 318 142 Q 329 142 329 151 L 326 201 Q 325 206 316 206 L 210 209 Q 199 209 202 203 Z",
      trim,
    );
    V(
      "M 211 201 Q 221 179 265 156 Q 283 149 320 148 L 320 200 L 216 204 Z",
      glass,
    );
    V(
      "M 343 143 L 453 140 Q 460 141 459 150 L 451 194 Q 450 201 442 202 L 349 204 Q 343 204 343 198 Z",
      trim,
    );
    V("M 351 150 L 450 147 L 443 194 L 351 197 Z", glass);
    V(
      "M 476 140 L 567 137 Q 576 138 580 150 L 588 190 L 473 194 Q 469 194 471 185 Z",
      trim,
    );
    V("M 481 146 L 567 144 Q 576 151 580 185 L 478 187 Z", glass);
    // Reflections follow the glass, rather than flattening it into opaque blue rectangles.
    V(
      "M 220 188 Q 246 162 280 153 L 316 151 L 315 162 Q 257 169 220 188 Z",
      ink("#a5b5b75c", "#8395ae36"),
    );
    V(
      "M 353 153 L 447 150 L 444 160 L 353 178 Z M 483 148 L 567 146 L 573 158 L 481 171 Z",
      ink("#a7b7b64b", "#899ab93a"),
    );
    V(
      "M 395 149 L 400 149 L 400 196 L 395 196 Z M 414 148 L 417 148 L 417 195 L 414 195 Z",
      trim,
    );
    // Front wing mirror, mounted at the base of the front window.
    V(
      "M 209 193 Q 214 183 229 184 L 241 189 L 241 199 Q 231 204 213 201 Z",
      ink("#333a3a", "#232a36"),
    );
    L("M 215 186 Q 228 182 238 189", silver, 2.4);
    // Subtle side panels, door shut lines, fuel door and high rear-door handle.
    V(
      "M 195 243 Q 296 241 402 241 L 438 252 Q 420 276 418 304 L 191 304 Z",
      ink("#bbbdb94d", "#626e803b"),
    );
    L(
      "M 202 211 L 193 246 L 194 302 M 335 142 L 334 208 L 341 301 L 336 320 M 466 138 L 462 207 L 451 232 M 193 305 L 419 305",
      edge,
      1.5,
    );
    V(
      "M 529 211 Q 530 208 535 208 L 551 208 Q 555 208 555 213 L 555 225 Q 555 228 551 228 L 530 228 Z",
      null,
      edge,
      1.5,
    );
    V(
      "M 304 217 Q 308 213 315 213 L 327 215 L 332 220 L 327 224 L 307 225 L 302 221 Z",
      ink("#9b9e99", "#747e8c"),
    );
    L("M 308 217 L 327 217", silver, 2.2);
    V(
      "M 458 175 L 467 173 L 467 193 L 458 195 Z",
      ink("#deded7", "#a5acb7"),
      edge,
      1.2,
    );
    L("M 462 179 L 466 179 L 466 190", silver, 1.3);
    // Colour-matched flared fenders, highlighted edges, and lower door mouldings.
    const flare = G(0, 218, 0, 327, [
      [0, ink("#f2f2ed", "#b9c0cb")],
      [0.45, ink("#c6c9c4", "#8995a4")],
      [1, ink("#a6a8a3", "#606c7c")],
    ]);
    V(
      "M 48 308 C 48 253 79 218 119 218 C 166 218 195 253 195 306 L 190 326 L 176 318 L 176 308 C 176 270 154 246 120 246 C 83 246 57 273 57 310 L 57 314 Z",
      flare,
      edge,
      1.4,
    );
    V(
      "M 414 316 C 414 264 444 217 491 216 C 537 216 563 252 565 304 L 550 315 L 550 305 C 550 269 529 246 493 246 C 457 246 432 272 432 314 L 427 327 Z",
      flare,
      edge,
      1.4,
    );
    L(
      "M 55 271 Q 72 224 118 223 Q 163 223 184 265 M 425 269 Q 447 222 490 221 Q 536 221 554 263",
      ink("#fffff7", "#d0d2d6"),
      2.5,
    );
    V(
      "M 203 270 L 332 267 L 332 275 L 203 278 Z M 344 267 L 404 266 L 402 274 L 344 275 Z",
      silver,
      edge,
      1,
    );
    L("M 204 270 L 331 269 M 345 269 L 402 268", ink("#fffdf4", "#c3c9ce"), 2);
    V("M 191 309 L 420 308 L 427 315 L 416 321 L 192 322 L 184 318 Z", trim);
    L("M 198 311 L 414 311", ink("#848681", "#707785"), 3.2);
    // Wraparound front lamp and vertical red tail lamp; bumper inserts.
    V(
      "M 42 234 L 62 225 L 69 228 L 59 239 L 38 252 Z",
      ink("#f9f8e8", "#bfc6c8"),
      edge,
      1.5,
    );
    V("M 56 226 L 67 229 L 60 236 L 52 237 Z", ink("#c68343", "#b47b53"));
    V(
      "M 589 196 L 596 195 L 599 242 L 590 242 Z",
      ink("#a73332", "#8d4249"),
      edge,
      1,
    );
    L(
      "M 591 207 L 597 207 M 592 225 L 598 225",
      ink("#f19485", "#bc6864"),
      2.1,
    );
    V(
      "M 28 268 Q 36 259 42 257 L 38 280 L 28 283 Z",
      ink("#989c97", "#626b79"),
    );
    V("M 576 284 L 607 279 L 604 289 L 572 298 Z", ink("#c1c1bc", "#757e8a"));
    // Night campsite: the R51's top-hinged liftgate is raised, not a side-opening door.
    // The rear quarter panel and fixed tail lamp remain in place.
    if (night) {
      // Narrow glimpse of the cargo opening, with dark weather seal and warm interior spill.
      V(
        "M 570 139 Q 584 153 590 183 L 600 245 L 606 255 L 598 260 L 591 244 L 584 195 Q 580 164 567 147 Z",
        "#20232b",
        "#727680",
        1.3,
      );
      L("M 574 151 Q 585 174 589 201 L 596 245", "#c29a6d", 2.4);
      V("M 590 243 L 605 250 L 605 257 L 594 255 Z", "#8d7766");
      // Gas strut, visible behind the open hatch, with its polished piston.
      L("M 588 186 L 637 127", "#1c2028", 6);
      L("M 613 156 L 637 127", "#92949a", 2.8);
      // Hatch shell, hinge, rear glass and lower painted panel, in side/three-quarter view.
      V(
        "M 563 135 Q 572 126 586 124 L 705 101 Q 716 99 723 106 L 730 116 L 718 124 L 588 142 Q 573 145 563 139 Z",
        G(0, 100, 0, 145, [
          [0, "#d4d4d8"],
          [0.4, "#acb4bf"],
          [0.7, "#777e8b"],
          [1, "#343b48"],
        ]),
        "#545b67",
        1.8,
      );
      V("M 582 131 L 665 112 L 674 120 L 590 137 Z", "#26313f", "#7a8491", 1.1);
      L("M 587 130 L 665 112", "#9fa9b6", 1.4);
      V(
        "M 677 110 L 705 104 Q 715 103 720 110 L 724 116 L 681 123 Z",
        "#aeb4bd",
        "#858b96",
        1.2,
      );
      L("M 575 135 L 586 131", "#e0d9ce", 2.6);
      L("M 682 124 L 721 119", "#c3a17b", 2);
      V("M 710 105 L 720 106 L 723 110 L 712 110 Z", "#9e5150");
      V("M 700 123 L 711 121 L 710 125 L 702 127 Z", "#e0c196");
    }
    // Wheels: black rubber, inset rims, six split alloy spokes, and lug nuts.
    for (const wx of [120, 493]) {
      vehicleCtx.save();
      vehicleCtx.translate(wx, 307);
      const tire = vehicleCtx.createRadialGradient(-7, -9, 10, 0, 0, 49);
      tire.addColorStop(0, ink("#474746", "#30343e"));
      tire.addColorStop(0.68, ink("#373838", "#292d36"));
      tire.addColorStop(1, ink("#16191a", "#141822"));
      E(0, 0, 49, 49, tire);
      vehicleCtx.strokeStyle = ink("#171a1a", "#12151d");
      vehicleCtx.lineWidth = 2;
      vehicleCtx.stroke();
      E(0, 0, 37, 37, ink("#202322", "#191d26"));
      E(0, 0, 33, 33, ink("#c3c6c3", "#969ba6"));
      E(0, 0, 29, 29, ink("#343936", "#313943"));
      vehicleCtx.rotate(-travel);
      for (let j = 0; j < 6; j++) {
        vehicleCtx.save();
        vehicleCtx.rotate((j * TAU) / 6);
        V(
          "M -4 -8 L -10 -26 L -6 -29 L 0 -13 L 6 -29 L 10 -26 L 4 -8 Z",
          ink("#d2d5d0", "#a6aeb8"),
          ink("#8c918e", "#707887"),
          0.9,
        );
        vehicleCtx.restore();
      }
      E(0, 0, 9.5, 9.5, ink("#a6aaa6", "#838d99"));
      for (let j = 0; j < 6; j++) {
        let a = (j * TAU) / 6;
        E(Math.cos(a) * 6, Math.sin(a) * 6, 1.35, 1.35, trim);
      }
      E(0, 0, 3.1, 3.1, silver);
      vehicleCtx.restore();
    }
    vehicleCtx.restore();
  }
  function camp(ctx, x, y, s, t) {
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(s, s);
    const g = ctx.createRadialGradient(0, -5, 1, 0, -5, 88);
    g.addColorStop(0, "#ffb35260");
    g.addColorStop(0.35, "#eb873c25");
    g.addColorStop(1, "#eb873c00");
    ctx.save();
    ctx.scale(1, 0.47);
    ctx.fillStyle = g;
    ctx.fillRect(-90, -100, 180, 170);
    ctx.restore();
    ctx.fillStyle = "#211c24";
    ctx.beginPath();
    ctx.ellipse(0, 1, 13, 4, 0, 0, TAU);
    ctx.fill();
    for (let i = 0; i < 8; i++) {
      let a = (i * TAU) / 8;
      ctx.fillStyle = i % 2 ? "#76635c" : "#4f4850";
      ctx.beginPath();
      ctx.ellipse(Math.cos(a) * 12, Math.sin(a) * 4, 3.3, 2.1, 0, 0, TAU);
      ctx.fill();
    }
    ctx.strokeStyle = "#5a3628";
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(-9, 1);
    ctx.lineTo(8, -3);
    ctx.moveTo(-7, -3);
    ctx.lineTo(8, 1);
    ctx.stroke();
    let flick = Math.sin(t * 9) * 2 + Math.sin(t * 13) * 1.3;
    let flame = ctx.createLinearGradient(0, 1, 0, -28);
    flame.addColorStop(0, "#fff0ad");
    flame.addColorStop(0.42, "#ffb75d");
    flame.addColorStop(1, "#d85c34");
    ctx.fillStyle = flame;
    ctx.beginPath();
    ctx.moveTo(-7, -1);
    ctx.quadraticCurveTo(-14, -11, -5, -16);
    ctx.quadraticCurveTo(-1, -11, -1, -27 - flick);
    ctx.quadraticCurveTo(9, -17, 7, -10);
    ctx.quadraticCurveTo(15, -13, 8, -1);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = "#fff2bd";
    ctx.beginPath();
    ctx.moveTo(-3, -1);
    ctx.quadraticCurveTo(-7, -7, 2, -15);
    ctx.quadraticCurveTo(7, -6, 3, -1);
    ctx.fill();
    for (let i = 0; i < 13; i++) {
      let age = (t * 0.48 + i * 0.173) % 1,
        dx = Math.sin(i * 12.3 + age * 3) * age * 13 + age * 12;
      ctx.globalAlpha = (1 - age) * 0.75;
      ctx.fillStyle = "#ffb46e";
      ctx.fillRect(dx, -13 - age * 51, 1.2, 1.2);
    }
    ctx.globalAlpha = 1;
    ctx.restore();
  }
  // Small folding camping chairs, seen obliquely from behind, facing the fire.
  function chair(ctx, x, y, s, face, cloth) {
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(s * face, s);
    ctx.lineJoin = "round";
    ctx.lineCap = "round";
    ctx.fillStyle = "#11131b55";
    ctx.beginPath();
    ctx.ellipse(0, 1, 15, 4, 0, 0, TAU);
    ctx.fill();
    const line = (a, b, c, d, color, width) => {
      ctx.strokeStyle = color;
      ctx.lineWidth = width;
      ctx.beginPath();
      ctx.moveTo(a, b);
      ctx.lineTo(c, d);
      ctx.stroke();
    };
    // Far side frame and feet.
    line(-5, -18, 10, -1, "#25262d", 1.7);
    line(9, -17, -4, 0, "#34363b", 1.6);
    line(-5, -2, -2, -1, "#24252a", 2);
    line(9, -1, 12, 0, "#24252a", 2);
    // Sagging canvas seat, tilted towards the fire.
    path(
      ctx,
      [
        [-10, -16],
        [3, -19],
        [12, -15],
        [1, -10],
        [-10, -12],
      ],
      cloth,
      "#34343a",
      0.8,
    );
    // Tubular back supports and the backrest fabric.
    line(-13, -33, -10, -12, "#777473", 1.7);
    line(1, -35, 3, -15, "#777473", 1.6);
    path(
      ctx,
      [
        [-13, -33],
        [1, -35],
        [4, -19],
        [-10, -16],
      ],
      cloth,
      "#4b4846",
      0.85,
    );
    line(-12, -32, 1, -34, "#a39884", 0.7);
    line(1, -34, 3, -20, "#e2b784", 0.8);
    // Near X-frame, armrests and fabric edge catching the firelight.
    line(-10, -15, 8, 1, "#777471", 1.8);
    line(9, -14, -10, 0, "#777471", 1.8);
    line(-10, -15, 8, 1, "#b1a08d", 0.6);
    line(-11, 0, -8, 1, "#282930", 2.1);
    line(7, 1, 10, 1, "#282930", 2.1);
    line(-11, -22, 3, -20, "#3b3b3c", 2.5);
    line(2, -24, 12, -21, "#5e554a", 2.4);
    line(12, -21, 9, -14, "#898079", 1.3);
    line(3, -20, 1, -11, "#888078", 1.3);
    ctx.restore();
  }
  function drawLife(t) {
    const scale = vehicleScale;
    const route = (x) => ridge(x / w, 2) + h * 0.008;
    if (night) {
      const x = w * (compactLandscape ? 0.66 : 0.76);
      const fx = x - (compactLandscape ? 94 : 110) * scale;
      const leftChairX = fx - 39 * scale;
      // Park on a level patch below the crest, with the fire just in front.
      const y = compactLandscape
        ? Math.max(route(x), route(leftChairX)) + 14 * scale
        : ridge(x / w, 2) + h * 0.048;
      const fy = compactLandscape
        ? y + 2 * scale
        : ridge(fx / w, 2) + h * 0.048;

      // Include the lifted hatch, the fire's glow and sparks, and both chairs.
      const left = fx - 104 * scale;
      const top = Math.min(y - 74 * scale, fy - 76 * scale);
      const right = x + 82 * scale;
      const bottom = Math.max(y + 9 * scale, fy + 40 * scale);
      placeVehicleLayer(left, top, right - left, bottom - top);
      car(x, y, compactLandscape ? 0 : -0.045, 0);
      camp(vehicleCtx, fx, fy, scale * 1.12, t);
      // Chairs occupy the foreground around the fire, clear of the lifted hatch.
      chair(vehicleCtx, leftChairX, fy - 2 * scale, scale * 1.02, 1, "#797863");
      chair(
        vehicleCtx,
        fx + 37 * scale,
        fy + 14 * scale,
        scale * 1.1,
        -1,
        "#6e6255",
      );
      return;
    }
    // A continuous out-and-back traverse, eased at each end.
    const phase = t * 0.085 + 0.75,
      dir = Math.sin(phase) >= 0 ? -1 : 1;
    const inset = Math.min(w / 2, 100 * scale);
    const x = compactLandscape
      ? w / 2 + (w / 2 - inset) * Math.cos(phase)
      : w * (0.55 + 0.36 * Math.cos(phase));
    // On compact screens, sample the ground across the wheelbase.
    const halfWheelbase = compactLandscape ? 47 * scale : 4;
    const leftY = route(x - halfWheelbase),
      rightY = route(x + halfWheelbase);
    const y = compactLandscape ? (leftY + rightY) / 2 : route(x);
    const angle = Math.atan2(rightY - leftY, 2 * halfWheelbase);
    for (let i = 0; i < 27; i++) {
      let age = (t * 0.55 + i / 27) % 1,
        dx = x - dir * (65 + age * 83) * scale,
        dy = route(dx) - age * 14 * scale + Math.sin(i * 4.2) * age * 7;
      ctx.globalAlpha = (1 - age) * 0.19;
      ctx.fillStyle = "#f4d4a3";
      ctx.beginPath();
      ctx.ellipse(
        dx,
        dy,
        scale * (2 + age * 9),
        scale * (1 + age * 4),
        angle,
        0,
        TAU,
      );
      ctx.fill();
    }
    ctx.globalAlpha = 1;
    const size = Math.ceil(240 * scale);
    placeVehicleLayer(x - size / 2, y - size / 2, size, size);
    car(x, y, angle, t * 4, dir);
  }
  function setTheme(value) {
    night = value === "night";
    document.documentElement.dataset.theme = night ? "night" : "day";
    themeBtn.querySelector("span").textContent = night ? "Day" : "Night";
    themeBtn.querySelector("svg").innerHTML = night
      ? '<circle cx="12" cy="12" r="4"/><path d="M12 2v3m0 14v3M2 12h3m14 0h3M5 5l2 2m10 10 2 2M19 5l-2 2M7 17l-2 2"/>'
      : '<path d="M20.6 15.2A8.8 8.8 0 0 1 8.8 3.4 9 9 0 1 0 20.6 15.2Z"/>';
    themeBtn.setAttribute(
      "aria-label",
      night ? "Switch to day mode" : "Switch to night mode",
    );
    let styles = getComputedStyle(document.documentElement);
    particleInk = styles.getPropertyValue("--particle").trim();
    particleHi = styles.getPropertyValue("--particle-hi").trim();
    terrainDirty = true;
    requestFrame();
  }
  themeBtn.addEventListener("click", () => setTheme(night ? "day" : "night"));

  function createComputeStack() {
    const core = [];
    const detail = [];
    const rim = [1.53, 1, 0.1];
    const seam = [0.91, 0.63, 0.53];
    const track = [1.13, 0.82, 0.27];
    const contact = [1.58, 0.95, 0.14];
    const via = [0.98, 0.72, 0.47];

    function wire(vertices, style) {
      for (let i = 1; i < vertices.length; i++) {
        const [a, b] = [vertices[i - 1], vertices[i]];
        const length = Math.hypot(b[0] - a[0], b[1] - a[1], b[2] - a[2]);
        const steps = Math.max(1, Math.ceil(length / 0.067));
        for (let j = 0; j < steps; j++) {
          core.push([...a.map((v, k) => mix(v, b[k], j / steps)), ...style]);
          if (length > 0.05) {
            for (const fraction of [1 / 3, 2 / 3]) {
              detail.push([
                ...a.map((v, k) => mix(v, b[k], (j + fraction) / steps)),
                style[0] * 0.83,
                style[1] * 0.72,
                style[2],
              ]);
            }
          }
        }
      }
    }

    function outline(r, y, bevel) {
      return [
        [-r + bevel, y, -r],
        [r - bevel, y, -r],
        [r, y, -r + bevel],
        [r, y, r - bevel],
        [r - bevel, y, r],
        [-r + bevel, y, r],
        [-r, y, r - bevel],
        [-r, y, -r + bevel * 1.45],
        [-r + bevel, y, -r],
      ];
    }

    function plate(r, y, thickness, bevel) {
      const top = outline(r, y, bevel);
      const bottom = outline(r, y + thickness, bevel);
      wire(top, rim);
      wire(bottom, seam);
      for (let i = 0; i < 8; i++) wire([top[i], bottom[i]], seam);
    }

    // Package substrate, routing interposer and silicon die in exploded view.
    const substrateY = 0.63;
    const interposerY = -0.04;
    const dieY = -0.76;
    plate(1.1, substrateY, 0.16, 0.12);
    plate(0.88, interposerY, 0.085, 0.09);
    plate(0.65, dieY, 0.095, 0.09);
    wire(outline(0.8, substrateY, 0.08), seam);

    // Route stepped tracks in from each side and line the substrate with pads.
    for (let side = 0; side < 4; side++) {
      const point = (u, y, v) =>
        [
          [u, y, v],
          [-v, y, u],
          [-u, y, -v],
          [v, y, -u],
        ][side];
      for (let pin = -4; pin <= 4; pin++) {
        const pitch = pin * 0.18;
        wire(
          [point(0.91, substrateY, pitch), point(1.04, substrateY, pitch)],
          contact,
        );
      }
      for (let lane = -2; lane <= 2; lane++) {
        const outer = lane * 0.21;
        const inner = lane * 0.115;
        const bend = 0.72 - 0.045 * Math.abs(lane);
        wire(
          [
            point(0.82, interposerY, outer),
            point(bend, interposerY, outer),
            point(bend - Math.abs(outer - inner), interposerY, inner),
            point(0.36, interposerY, inner),
          ],
          track,
        );
        core.push([...point(0.82, interposerY, outer), ...contact]);
        core.push([...point(0.36, interposerY, inner), ...contact]);
      }
    }

    // Four etched tiles on the die, with different trace directions in adjacent tiles.
    for (const x of [-1, 1]) {
      for (const z of [-1, 1]) {
        const tile = (a, b) => [x * a, dieY, z * b];
        wire(
          [
            tile(0.1, 0.1),
            tile(0.51, 0.1),
            tile(0.51, 0.51),
            tile(0.1, 0.51),
            tile(0.1, 0.1),
          ],
          track,
        );
        for (let row = 0; row < 4; row++) {
          const offset = 0.15 + row * 0.095;
          const points =
            x === z
              ? [tile(0.17, offset), tile(0.43, offset)]
              : [tile(offset, 0.17), tile(offset, 0.43)];
          wire(points, seam);
        }
        for (const [r, from, to] of [
          [0.56, dieY + 0.095, interposerY],
          [0.75, interposerY + 0.085, substrateY],
        ]) {
          wire(
            [
              [x * r, from, z * r],
              [x * r, to, z * r],
            ],
            via,
          );
          core.push([x * r, to, z * r, ...contact]);
        }
      }
    }

    // Put all structural features in the phone-sized subset, then mix in detail.
    for (let i = detail.length - 1; i > 0; i--) {
      const j = Math.floor(pts[i % N].u * (i + 1));
      [detail[i], detail[j]] = [detail[j], detail[i]];
    }
    const points = core.concat(detail);
    const shape = new Float32Array(N * 3);
    const style = new Float32Array(N * 3);
    for (let i = 0; i < N; i++) {
      const [x, y, z, size, opacity, tone] = points[i % points.length];
      shape.set([x, y, z], i * 3);
      style.set([size, opacity, tone], i * 3);
    }
    return { shape, style };
  }

  // A persistent set of particle identities, with a different 3D target per chapter.
  const computeStack = createComputeStack();
  const spacecraft =
    typeof createSpacecraft === "function" ? createSpacecraft(N) : null;
  const shapes = Array.from({ length: 5 }, (_, index) =>
    index === 2
      ? computeStack.shape
      : ((index === 3 ? spacecraft?.shape : null) ?? new Float32Array(N * 3)),
  );
  const traceShape = shapes.length;
  if (mindforgeTrace) shapes.push(mindforgeTrace.shape);
  function put(k, i, x, y, z) {
    const a = shapes[k];
    a[3 * i] = x;
    a[3 * i + 1] = y;
    a[3 * i + 2] = z;
  }
  for (const p of pts) {
    const { i, u, v, q } = p;
    put(0, i, (u - 0.5) * 4.8, (v - 0.5) * 3.2, (q - 0.5) * 1.8);
    put(1, i, (u - 0.5) * 4.1, (v - 0.5) * 2.6, (q - 0.5) * 2.3);
    put(4, i, (u - 0.5) * 4.5, (v - 0.5) * 3.2, (q - 0.5) * 1.7);
  }
  function requestFrame() {
    if (!raf && !document.hidden) raf = requestAnimationFrame(frame);
  }
  function updateScroll() {
    scrollTop = scrollY;
    const y = scrollTop + h / 2;
    let k = 0;
    while (k < centers.length - 1 && y > centers[k + 1]) k++;
    target =
      k === centers.length - 1
        ? k
        : k + clamp((y - centers[k]) / (centers[k + 1] - centers[k]));
    const scrollRange = Math.max(
      1,
      document.documentElement.scrollHeight - innerHeight,
    );
    progress.style.transform = `scaleX(${clamp(scrollTop / scrollRange)})`;
    const nextFocus = Math.round(target);
    if (focus === nextFocus) return;
    focus = nextFocus;
    counter.textContent =
      String(focus + 1).padStart(2, "0") + " / " + sectionCount;
    shortcuts.forEach((a, i) => a.classList.toggle("active", i === focus));
    nav.forEach((a) =>
      a.classList.toggle("active", a.hash === "#" + sections[focus].id),
    );
  }

  // Choose effects by section ID so sections can be added or reordered in HTML.
  const sandParticles = {
    shape: 1,
    x: 0.5,
    y: 0.48,
    brightness: 0.76,
    tilt: -0.12,
    figure: 0,
    sand: 1,
  };
  const traceScene = {
    shape: traceShape,
    style: mindforgeTrace?.style,
    plot: tracePlot,
    x: 0.75,
    y: 0.49,
    brightness: 1,
    tilt: -0.1,
    figure: 1,
    sand: 0,
  };
  const stackScene = {
    shape: 2,
    style: computeStack.style,
    plot: figurePlots.get("work"),
    x: 0.25,
    y: 0.5,
    brightness: 0.99,
    tilt: 0.48,
    figure: 1,
    sand: 0,
  };
  const spacecraftScene = {
    shape: 3,
    style: spacecraft?.style,
    plot: figurePlots.get("projects"),
    x: 0.75,
    y: 0.5,
    brightness: 1,
    tilt: 0.08,
    figure: 1,
    sand: 0,
  };
  const particleScenesById = new Map([
    [
      "home",
      {
        shape: 0,
        x: 0.5,
        y: 0.48,
        brightness: 0.04,
        tilt: -0.12,
        figure: 0,
        sand: 0,
      },
    ],
    ["about", sandParticles],
    ["research", mindforgeTrace ? traceScene : sandParticles],
    ["work", stackScene],
    ["projects", spacecraft ? spacecraftScene : sandParticles],
    ["contact", { ...sandParticles, shape: 4, y: 0.46, brightness: 0.73 }],
  ]);
  const sectionParticles = sections.map(
    (section) => particleScenesById.get(section.id) ?? sandParticles,
  );

  function drawParticles(dt) {
    const index = Math.min(
      Math.floor(scene),
      Math.max(0, sectionParticles.length - 2),
    );
    const from = sectionParticles[index],
      to = sectionParticles[index + 1] ?? from;
    const f = smooth((scene - index - 0.1) / 0.72),
      morph = Math.sin(Math.PI * f);
    const s0 = shapes[from.shape],
      s1 = shapes[to.shape];
    const cx = mix(from.x, to.x, f) * w,
      cy = mix(from.y, to.y, f) * h;
    const isShape = mix(from.figure, to.figure, f);
    const traceWeight = mix(
      from === traceScene ? 1 : 0,
      to === traceScene ? 1 : 0,
      f,
    );
    const fromSpacecraft = from === spacecraftScene;
    const toSpacecraft = to === spacecraftScene;
    const spacecraftWeight = mix(
      fromSpacecraft ? 1 : 0,
      toSpacecraft ? 1 : 0,
      f,
    );
    if (spacecraftWeight > 0) spacecraft.advance(clock);
    const fromStyle = from.style;
    const toStyle = to.style;
    const styledWeight = mix(fromStyle ? 1 : 0, toStyle ? 1 : 0, f);
    const timeline =
      traceWeight > 0 && !reduced ? mindforgeTrace.timeline : null;
    // Restart beyond the ends so the pulse fades out before returning to the top.
    const pulseAt = (clock % 7.4) / 5.8 - 0.13;
    const traceEvents = traceWeight > 0.98 ? mindforgeTrace.events : null;
    const eventLayer = mindforgeTrace?.eventLayer;
    const eventsHidden = !traceEvents;
    if (eventLayer && eventLayer.hidden !== eventsHidden)
      eventLayer.hidden = eventsHidden;
    const tipPadding = Math.min(118, w / 2);
    // Align the shared particles with their figure as each target assembles.
    const fromPlot = from.plot?.element ? from.plot : null;
    const toPlot = to.plot?.element ? to.plot : null;
    const centerX =
      (mobile ? mix(cx, w * 0.5, isShape) : cx) +
      mix(
        fromPlot ? fromPlot.x - w * (mobile ? 0.5 : from.x) : 0,
        toPlot ? toPlot.x - w * (mobile ? 0.5 : to.x) : 0,
        f,
      );
    const centerY =
      (mobile ? mix(cy, h * 0.27, isShape) : cy) +
      mix(
        fromPlot
          ? clamp(fromPlot.y - scrollTop, 0, h) - h * (mobile ? 0.27 : from.y)
          : 0,
        toPlot
          ? clamp(toPlot.y - scrollTop, 0, h) - h * (mobile ? 0.27 : to.y)
          : 0,
        f,
      );
    const baseScale = mobile
      ? Math.min(w * 0.31, h * 0.19)
      : Math.min(w * 0.17, h * 0.31);
    const scale = mix(
      fromPlot?.scale ?? baseScale,
      toPlot?.scale ?? baseScale,
      f,
    );
    if (!paused) particleYaw += dt * mix(0.12, 0.067, spacecraftWeight);
    const cs = Math.cos(particleYaw),
      sn = Math.sin(particleYaw);
    const tilt = mix(
        mix(from.tilt, to.tilt, f),
        0.08 + 0.29 * Math.sin(clock * 0.119),
        spacecraftWeight,
      ),
      ct = Math.cos(tilt),
      st = Math.sin(tilt);
    const roll =
      spacecraftWeight * (0.09 + 0.23 * Math.sin(clock * 0.157 + 0.6));
    const cr = Math.cos(roll),
      sr = Math.sin(roll);
    const opacity = mix(from.brightness, to.brightness, f);
    const count = mobile ? 1800 : N;
    const sand = mix(from.sand, to.sand, f);
    const streak = mix(1.1 + 0.72 * sand, 0.58, styledWeight);
    const windRadius = clamp(Math.min(w, h) * 0.065, 40, 65),
      windRadius2 = windRadius * windRadius;
    const windEnabled = pointer.active && !paused && !reduced;
    const pushEase = 1 - Math.exp(-dt * 19),
      returnEase = 1 - Math.exp(-dt * 9);
    ctx.lineWidth = 0.7;

    for (let i = 0; i < count; i++) {
      const p = pts[i],
        j = i * 3;
      let x = mix(s0[j], s1[j], f),
        y = mix(s0[j + 1], s1[j + 1], f),
        z = mix(s0[j + 2], s1[j + 2], f); // expand outward between shapes, then contract into the next one
      const animated = spacecraftWeight > 0 && i < spacecraft.trailStart;
      if (animated) {
        x += spacecraftWeight * (spacecraft.positions[j] - spacecraft.shape[j]);
        y +=
          spacecraftWeight *
          (spacecraft.positions[j + 1] - spacecraft.shape[j + 1]);
        z +=
          spacecraftWeight *
          (spacecraft.positions[j + 2] - spacecraft.shape[j + 2]);
      }
      x += (p.u - 0.5) * morph * 1.65;
      y += (p.v - 0.5) * morph * 1.2;
      z += (p.q - 0.5) * morph * 1.5;
      if (!paused) {
        x += Math.sin(clock * 0.55 + p.phase) * 0.015;
        y += Math.cos(clock * 0.43 + p.phase) * 0.015;
      }
      let rx = x * cs - z * sn,
        rz = x * sn + z * cs,
        ry = y * ct - rz * st;
      rz = y * st + rz * ct;
      if (spacecraftWeight > 0) {
        const rolledX = rx * cr - ry * sr;
        ry = rx * sr + ry * cr;
        rx = rolledX;
        if (i >= spacecraft.trailStart && i < spacecraft.trailEnd) {
          // Leave the trajectory in the scene as the spacecraft rotates.
          rx = mix(rx, spacecraft.shape[j], spacecraftWeight);
          ry = mix(ry, spacecraft.shape[j + 1], spacecraftWeight);
          rz = mix(rz, spacecraft.shape[j + 2], spacecraftWeight);
        }
      }
      const perspective = 3.8 / (3.8 + rz);
      let px = centerX + rx * scale * perspective,
        py = centerY + ry * scale * perspective;
      // A continuous, layered drift across the viewport. Wrap offscreen and fade at edges.
      // The same particle identities blend back into the 3D geometry on scroll.
      let sandEdge = 1;
      if (sand > 0.0001) {
        const speed = 12 + 34 * p.q,
          span = w + 120;
        const sx = ((((p.u * span + clock * speed) % span) + span) % span) - 60;
        const sy =
          h * (0.1 + 0.87 * Math.pow(p.v, 0.8)) +
          Math.sin(clock * 0.48 + p.phase) * (4 + 13 * p.q) +
          Math.sin(sx * 0.008 + p.phase) * 8;
        sandEdge = smooth((sx + 20) / 65) * smooth((w + 20 - sx) / 65);
        px = mix(px, sx, sand);
        py = mix(py, sy, sand);
      }
      // Gentle local expansion based on the undisplaced position; no large clearing.
      let tx = 0,
        ty = 0;
      if (windEnabled) {
        const dx = px - pointer.x,
          dy = py - pointer.y,
          d2 = dx * dx + dy * dy;
        if (d2 < windRadius2) {
          const d = Math.sqrt(d2),
            u = d / windRadius;
          const nx = d > 0.01 ? dx / d : 0,
            ny = d > 0.01 ? dy / d : 0;
          const push =
            Math.min(13, windRadius * 0.23) *
            Math.sin(Math.PI * u) *
            (1 - 0.25 * u) *
            (0.88 + 0.12 * p.r);
          tx = nx * push;
          ty = ny * push;
        }
      }
      if (paused || reduced) {
        windX[i] = windY[i] = 0;
      } else {
        const ease = tx !== 0 || ty !== 0 ? pushEase : returnEase;
        windX[i] = mix(windX[i], tx, ease);
        windY[i] = mix(windY[i], ty, ease);
      }
      px += windX[i];
      py += windY[i];
      const event = traceEvents?.get(i);
      if (event) {
        event.style.transform = `translate(${Math.round(px - tracePlot.left)}px, ${Math.round(py - tracePlot.top + scrollTop)}px)`;
        const tipOffset = clamp(px, tipPadding, w - tipPadding) - px;
        event.style.setProperty("--tip-offset", `${Math.round(tipOffset)}px`);
        event.classList.toggle("tip-below", py < 160);
      }
      if (px < 0 || px > w || py < 0 || py > h) continue;
      const progress = timeline?.[i] ?? -1;
      const pulse =
        progress >= 0
          ? smooth(1 - Math.abs(progress - pulseAt) / 0.075) * traceWeight
          : 0;
      const baseAlpha = (0.16 + 0.75 * p.a) * clamp(0.72 - rz * 0.18, 0.15, 1);
      const figureDepth = clamp(0.89 - rz * 0.12, 0.2, 1);
      let alpha =
        opacity *
        mix(
          fromStyle
            ? fromStyle[j + 1] *
                figureDepth *
                (animated && fromSpacecraft ? spacecraft.fades[i] : 1)
            : baseAlpha,
          toStyle
            ? toStyle[j + 1] *
                figureDepth *
                (animated && toSpacecraft ? spacecraft.fades[i] : 1)
            : baseAlpha,
          f,
        );
      if (isShape < 0.9) {
        let dx = (px - w * 0.5) / (w * 0.36),
          dy = (py - h * 0.48) / (h * 0.26);
        let mask = smooth((Math.hypot(dx, dy) - 0.65) / 0.65);
        alpha *= mix(mix(mask, 1, isShape), 0.33 + 0.67 * mask, sand);
      }
      alpha *= mix(1, sandEdge, sand);
      alpha = clamp(alpha * (night ? 1 : 1.2) * (1 + 0.27 * pulse));
      if (alpha < 0.012) continue;
      const baseSize =
        p.size *
        mix(perspective * (0.72 + isShape * 0.42), 0.91 + 0.21 * p.q, sand);
      const size =
        (1 + 0.17 * pulse) *
        mix(
          fromStyle ? fromStyle[j] * perspective : baseSize,
          toStyle ? toStyle[j] * perspective : baseSize,
          f,
        );
      const tone = mix(fromStyle?.[j + 2] ?? 0.7, toStyle?.[j + 2] ?? 0.7, f);
      ctx.fillStyle = ctx.strokeStyle =
        p.r > tone - 0.17 * pulse ? particleHi : particleInk;
      const knot = traceWeight > 0 && mindforgeTrace.style[j + 2] === 0;
      if (knot) {
        ctx.globalAlpha = alpha * traceWeight * 0.21;
        ctx.beginPath();
        ctx.arc(px, py, size * 1.45, 0, TAU);
        ctx.fill();
      }
      ctx.globalAlpha = alpha;
      if (p.s > 0.76 && !knot) {
        ctx.beginPath();
        ctx.moveTo(px - size * streak, py + 0.13 * size * sand);
        ctx.lineTo(px + size * streak, py - 0.13 * size * sand);
        ctx.stroke();
      } else {
        ctx.beginPath();
        ctx.arc(px, py, size * 0.58, 0, TAU);
        ctx.fill();
      }
    }
    ctx.globalAlpha = 1;
  }

  function frame(now) {
    raf = 0;
    if (resizePending) {
      resizePending = false;
      fit();
    }
    const redraw = terrainDirty || scrollDirty;
    if (scrollDirty) {
      scrollDirty = false;
      updateScroll();
    }
    // Keep ambient rendering at 30 fps, with immediate updates for scroll, resize and theme.
    if (!redraw && last && now - last < FRAME_INTERVAL - 1) {
      requestFrame();
      return;
    }
    const dt = last ? Math.min((now - last) / 1000, 0.05) : 0.016;
    last = now;
    // Match the phone’s native scroll and momentum without a second easing pass.
    scene =
      mobile || touch.matches || reduced || scene === undefined
        ? target
        : mix(scene, target, 1 - Math.exp(-dt * 9));
    if (!paused) clock += dt;
    if (terrainDirty) {
      terrainDirty = false;
      drawTerrain();
    }
    ctx.clearRect(0, 0, w, h);
    drawLife(clock);
    drawParticles(dt);
    if (!paused || Math.abs(target - scene) > 0.001) requestFrame();
  }
  function setPause() {
    if (paused) {
      clearPointer();
      windX.fill(0);
      windY.fill(0);
    }
    pause.textContent = paused ? "▷" : "Ⅱ";
    pause.setAttribute("aria-pressed", String(paused));
    pause.setAttribute(
      "aria-label",
      paused ? "Resume ambient animation" : "Pause ambient animation",
    );
    last = 0;
    requestFrame();
  }
  pause.addEventListener("click", () => {
    paused = !paused;
    setPause();
  });
  addEventListener(
    "scroll",
    () => {
      scrollDirty = true;
      requestFrame();
    },
    { passive: true },
  );
  addEventListener("resize", () => {
    clearPointer();
    resizePending = scrollDirty = true;
    requestFrame();
  });
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) {
      clearPointer();
      cancelAnimationFrame(raf);
      raf = 0;
    } else {
      last = 0;
      requestFrame();
    }
  });
  setTheme(night ? "night" : "day");
  setPause();
})();
