function createSpacecraft(particleCount) {
  const tau = 2 * Math.PI;
  const core = [];
  const detail = [];
  const rim = [1.48, 1, 0.11];
  const frame = [1.16, 0.87, 0.26];
  const mesh = [0.86, 0.65, 0.46];
  const fitting = [1.37, 0.92, 0.18];
  const zero = [0, 0, 0];
  let seed = 4903;
  function random() {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    return seed / 4294967296;
  }

  function basis(direction) {
    const length = Math.hypot(...direction);
    const axis = direction.map((n) => n / length);
    const horizontal = Math.hypot(axis[0], axis[2]);
    const right = [-axis[2] / horizontal, 0, axis[0] / horizontal];
    const up = [
      axis[1] * right[2],
      axis[2] * right[0] - axis[0] * right[2],
      -axis[1] * right[0],
    ];
    return {
      axis,
      point(origin, distance, u = 0, v = 0) {
        return axis.map(
          (n, i) => origin[i] + n * distance + right[i] * u + up[i] * v,
        );
      },
    };
  }

  function sample(count, at, style) {
    for (let i = 0; i < count; i++) {
      core.push([...at(i / count), ...style]);
      for (const offset of [1 / 3, 2 / 3]) {
        detail.push([
          ...at((i + offset) / count),
          style[0] * 0.79,
          style[1] * 0.72,
          style[2],
        ]);
      }
    }
  }

  function wire(a, b, style = frame, pitch = 0.042) {
    const count = Math.max(
      1,
      Math.ceil(Math.hypot(...b.map((n, i) => n - a[i])) / pitch),
    );
    sample(count, (t) => a.map((n, i) => n + (b[i] - n) * t), style);
  }

  const antenna = basis([-0.68, -0.58, -0.44]);
  const nozzles = [
    {
      direction: basis([0.82, 0.48, -0.33]),
      origin: [0.25, 0.18, -0.08],
      start: 1.4,
    },
    {
      direction: basis([-0.52, 0.24, -0.82]),
      origin: [-0.13, 0.16, -0.23],
      start: 6.7,
    },
    {
      direction: basis([-0.35, 0.32, 0.88]),
      origin: [-0.1, 0.19, 0.22],
      start: 11.4,
    },
  ];
  const waves = [];
  const exhaust = [];
  const pointsPerWave = 46;
  for (let band = 0; band < 3; band++) {
    for (let i = 0; i < pointsPerWave; i++) {
      const angle = (i / pointsPerWave) * tau + band * 0.04;
      waves.push(antenna.point(zero, 0, Math.cos(angle), Math.sin(angle)));
      core.push([...antenna.point(zero, 0.69), 0.96, 0.72, 0.36]);
    }
  }
  for (const nozzle of nozzles) {
    const exit = nozzle.direction.point(nozzle.origin, 0.115);
    for (let i = 0; i < 18; i++) {
      const angle = random() * tau;
      exhaust.push({
        exit,
        axis: nozzle.direction.axis,
        spread: nozzle.direction.point(
          zero,
          0,
          Math.cos(angle),
          Math.sin(angle),
        ),
        start: nozzle.start + random() * 0.21,
        speed: 0.62 + random() * 0.79,
        width: 0.055 + random() * 0.16,
      });
      core.push([...exit, 0.8 + random() * 0.6, 0.95, 0.16]);
    }
  }

  const trailStart = core.length;
  for (let i = 0; i < 56; i++) {
    const age = (i + 1) / 56;
    core.push([
      0.08 - 1.72 * age,
      0.08 + 0.98 * age + 0.18 * Math.sin(Math.PI * age),
      0.28,
      1.01,
      0.46 * (1 - age) ** 0.58,
      0.7,
    ]);
  }
  const trailEnd = core.length;

  // A true paraboloid: the surface advances along its axis with radius squared.
  const dishRadius = 0.69;
  const dishDepth = 0.212;
  const dishVertex = 0.255;
  const dishPoint = (radius, angle) =>
    antenna.point(
      zero,
      dishVertex + dishDepth * radius ** 2,
      dishRadius * radius * Math.cos(angle),
      dishRadius * radius * Math.sin(angle),
    );
  for (const radius of [0.18, 0.33, 0.49, 0.65, 0.8, 0.94]) {
    sample(Math.ceil(84 * radius), (t) => dishPoint(radius, t * tau), mesh);
  }
  sample(130, (t) => dishPoint(1, t * tau), rim);
  for (let i = 0; i < 18; i++) {
    const angle = (i / 18) * tau;
    sample(12, (t) => dishPoint(t, angle), mesh);
  }
  const feed = antenna.point(
    zero,
    dishVertex + dishRadius ** 2 / (4 * dishDepth),
  );
  wire(antenna.point(zero, 0.12), dishPoint(0, 0), fitting);
  for (let i = 0; i < 3; i++)
    wire(dishPoint(0.94, 0.5 + (i / 3) * tau), feed, frame);
  sample(
    26,
    (t) =>
      antenna.point(
        feed,
        0,
        0.052 * Math.cos(t * tau),
        0.052 * Math.sin(t * tau),
      ),
    fitting,
  );
  wire(feed, antenna.point(zero, 0.94), fitting);

  // Octagonal equipment bus with inset instrument panels and nozzle bells.
  const busRing = (y, radius) =>
    Array.from({ length: 8 }, (_, i) => [
      radius * Math.cos((i / 8) * tau),
      y,
      radius * Math.sin((i / 8) * tau),
    ]);
  const upper = busRing(-0.14, 0.265);
  const lower = busRing(0.25, 0.29);
  for (let i = 0; i < 8; i++) {
    const j = (i + 1) % 8;
    wire(upper[i], upper[j], rim);
    wire(lower[i], lower[j], rim);
    wire(upper[i], lower[i], frame);
    if (i % 2 === 0) wire(upper[i], lower[j], mesh);
  }
  for (const nozzle of nozzles) {
    for (const [distance, radius] of [
      [0.052, 0.032],
      [0.115, 0.058],
    ]) {
      sample(
        12,
        (t) =>
          nozzle.direction.point(
            nozzle.origin,
            distance,
            radius * Math.cos(t * tau),
            radius * Math.sin(t * tau),
          ),
        fitting,
      );
    }
  }

  // Twin struts taper into the instrument pods.
  for (const [startA, startB, tip] of [
    [
      [0.23, -0.05, -0.08],
      [0.22, 0.19, 0.08],
      [1.32, 0.16, -0.2],
    ],
    [
      [-0.13, 0.21, 0.19],
      [0.02, 0.24, 0.25],
      [-0.62, 1.15, 0.36],
    ],
    [
      [0.12, 0.22, -0.19],
      [0.25, 0.16, -0.08],
      [0.54, 1.0, -0.57],
    ],
  ]) {
    wire(startA, tip, frame);
    wire(startB, tip, frame);
    for (const t of [0.28, 0.56]) {
      const a = startA.map((n, i) => n + (tip[i] - n) * t);
      const b = startB.map((n, i) => n + (tip[i] - n) * t);
      wire(a, b, mesh);
    }
    for (let plane = 0; plane < 3; plane++) {
      sample(
        12,
        (t) =>
          tip.map(
            (n, i) =>
              n +
              (i === plane
                ? 0
                : i === (plane + 1) % 3
                  ? 0.061 * Math.sin(t * tau)
                  : 0.061 * Math.cos(t * tau)),
          ),
        fitting,
      );
    }
  }

  // Preserve every outline and animated effect at the phone particle count.
  for (let i = detail.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    [detail[i], detail[j]] = [detail[j], detail[i]];
  }
  const points = core.concat(detail);
  const shape = new Float32Array(particleCount * 3);
  const style = new Float32Array(particleCount * 3);
  for (let i = 0; i < particleCount; i++) {
    const [x, y, z, size, opacity, tone] = points[i % points.length];
    shape.set([x, y, z], i * 3);
    style.set([size, opacity, tone], i * 3);
  }

  const positions = new Float32Array(trailStart * 3);
  const fades = new Float32Array(trailStart);
  function advance(time) {
    for (let band = 0; band < 3; band++) {
      const age = (time / 4.8 + band / 3) % 1;
      const radius = 0.2 + age * 0.54;
      const distance = 0.75 + age * 0.71;
      const fade = Math.min(1, age / 0.15) * (1 - age) ** 1.5 * 0.68;
      for (let i = band * pointsPerWave; i < (band + 1) * pointsPerWave; i++) {
        const vector = waves[i];
        for (let axis = 0; axis < 3; axis++) {
          positions[i * 3 + axis] =
            antenna.axis[axis] * distance + vector[axis] * radius;
        }
        fades[i] = fade;
      }
    }
    for (let i = 0; i < exhaust.length; i++) {
      const jet = exhaust[i];
      const slot = waves.length + i;
      const age = (time % 15) - jet.start;
      const travel = Math.max(0, Math.min(0.49, age));
      fades[slot] =
        age < 0 ? 0 : Math.max(0, 1 - age / 0.49) * Math.min(1, age / 0.075);
      for (let axis = 0; axis < 3; axis++) {
        positions[slot * 3 + axis] =
          jet.exit[axis] +
          travel * (jet.axis[axis] * jet.speed + jet.spread[axis] * jet.width);
      }
    }
  }

  return { shape, style, positions, fades, trailStart, trailEnd, advance };
}
