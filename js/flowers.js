import { SVG_NS } from "./config.js";

export function createSvgElement(tag, attrs = {}) {
  const el = document.createElementNS(SVG_NS, tag);
  for (const [key, value] of Object.entries(attrs)) {
    el.setAttribute(key, value);
  }
  return el;
}

function getPointOnQuadratic(p0, p1, p2, t) {
  const invT = 1 - t;
  return {
    x: invT * invT * p0.x + 2 * invT * t * p1.x + t * t * p2.x,
    y: invT * invT * p0.y + 2 * invT * t * p1.y + t * t * p2.y
  };
}

// Tüm çiçekleri rüzgâr motoruna bağlayan ortak kök sarmalayıcı
function createWindWrapper({ x, y, delay, flex }) {
  const unit = createSvgElement("g", {
    class: "flower-unit",
    "data-x": x,
    "data-y": y,
    "data-flex": flex
  });
  unit.style.setProperty("--base-delay", `${delay}s`);
  return unit;
}

// 1. PAPATYA ÜRETİCİSİ
export function createDaisy({ x, y, height, bend, scale, delay }) {
  const unit = createWindWrapper({ x, y, delay, flex: 1.0 });

  const p0 = { x, y };
  const p1 = { x: x + bend, y: y - height * 0.5 };
  const p2 = { x: x + bend * -0.4, y: y - height };

  unit.appendChild(
    createSvgElement("path", {
      class: "flower-stem",
      pathLength: "1",
      stroke: "url(#stem-grad)",
      "stroke-width": (5.5 * scale).toFixed(1),
      d: `M ${p0.x},${p0.y} Q ${p1.x},${p1.y} ${p2.x},${p2.y}`
    })
  );

  const leftPos = getPointOnQuadratic(p0, p1, p2, 0.38);
  const leftLeaf = createSvgElement("path", {
    class: "flower-leaf flower-leaf--left",
    fill: "url(#leaf-grad)",
    d: `M ${leftPos.x},${leftPos.y} Q ${leftPos.x - 58 * scale},${leftPos.y - 10 * scale} ${leftPos.x - 78 * scale},${leftPos.y - 58 * scale} Q ${leftPos.x - 24 * scale},${leftPos.y - 52 * scale} ${leftPos.x},${leftPos.y} Z`
  });

  const rightPos = getPointOnQuadratic(p0, p1, p2, 0.62);
  const rightLeaf = createSvgElement("path", {
    class: "flower-leaf flower-leaf--right",
    fill: "url(#leaf-grad)",
    d: `M ${rightPos.x},${rightPos.y} Q ${rightPos.x + 58 * scale},${rightPos.y - 10 * scale} ${rightPos.x + 78 * scale},${rightPos.y - 58 * scale} Q ${rightPos.x + 24 * scale},${rightPos.y - 52 * scale} ${rightPos.x},${rightPos.y} Z`
  });

  unit.append(leftLeaf, rightLeaf);

  const head = createSvgElement("g", {
    class: "flower-head",
    transform: `translate(${p2.x}, ${p2.y}) scale(${scale})`
  });

  head.appendChild(
    createSvgElement("path", {
      class: "flower-sepal",
      fill: "#4e7a5b",
      d: "M -14,4 Q 0,-12 14,4 Q 0,14 -14,4 Z"
    })
  );

  for (let i = 0; i < 8; i++) {
    const angle = 45 * i;
    const petalDelay = 1.95 + Math.abs(i - 4) * 0.05;
    const wrapper = createSvgElement("g", { transform: `rotate(${angle})` });
    const petal = createSvgElement("path", {
      class: "flower-petal",
      fill: "url(#daisy-petal-grad)",
      d: "M 0,0 C -11,-22 -9,-56 0,-66 C 9,-56 11,-22 0,0 Z"
    });
    petal.style.setProperty("--petal-delay", `${petalDelay.toFixed(2)}s`);
    wrapper.appendChild(petal);
    head.appendChild(wrapper);
  }

  for (let i = 0; i < 8; i++) {
    const angle = 45 * i + 22.5;
    const petalDelay = 2.25 + Math.abs(i - 4) * 0.04;
    const wrapper = createSvgElement("g", { transform: `rotate(${angle})` });
    const petal = createSvgElement("path", {
      class: "flower-petal",
      fill: "url(#daisy-petal-grad)",
      d: "M 0,0 C -9,-18 -7,-46 0,-54 C 7,-46 9,-18 0,0 Z"
    });
    petal.style.setProperty("--petal-delay", `${petalDelay.toFixed(2)}s`);
    wrapper.appendChild(petal);
    head.appendChild(wrapper);
  }

  const centerGroup = createSvgElement("g", { class: "flower-center" });
  centerGroup.appendChild(
    createSvgElement("circle", { cx: "0", cy: "0", r: "15", fill: "url(#daisy-center-grad)" })
  );

  const dots = [
    [-5, -4, 1.5], [5, -5, 1.5], [0, -8, 1.3],
    [-6, 4, 1.4], [6, 4, 1.4], [0, 6, 1.5]
  ];
  for (const [cx, cy, r] of dots) {
    centerGroup.appendChild(
      createSvgElement("circle", { cx, cy, r, fill: "#9e470e", opacity: "0.65" })
    );
  }

  head.appendChild(centerGroup);
  unit.appendChild(head);
  return unit;
}

// 2. LALE ÜRETİCİSİ (Daha kalın gövdeli olduğu için flex: 0.75)
export function createTulip({ x, y, height, bend, scale, delay, palette = "peach" }) {
  const unit = createWindWrapper({ x, y, delay, flex: 0.75 });

  const p0 = { x, y };
  const p1 = { x: x + bend, y: y - height * 0.55 };
  const p2 = { x: x + bend * -0.3, y: y - height };

  unit.appendChild(
    createSvgElement("path", {
      class: "flower-stem",
      pathLength: "1",
      stroke: "url(#stem-grad)",
      "stroke-width": (6.8 * scale).toFixed(1),
      d: `M ${p0.x},${p0.y} Q ${p1.x},${p1.y} ${p2.x},${p2.y}`
    })
  );

  const leftPos = getPointOnQuadratic(p0, p1, p2, 0.22);
  const leftLeaf = createSvgElement("path", {
    class: "flower-leaf flower-leaf--left",
    fill: "url(#leaf-grad)",
    d: `M ${leftPos.x},${leftPos.y} Q ${leftPos.x - 42 * scale},${leftPos.y - 65 * scale} ${leftPos.x - 24 * scale},${leftPos.y - 145 * scale} Q ${leftPos.x - 4 * scale},${leftPos.y - 75 * scale} ${leftPos.x},${leftPos.y} Z`
  });

  const rightPos = getPointOnQuadratic(p0, p1, p2, 0.34);
  const rightLeaf = createSvgElement("path", {
    class: "flower-leaf flower-leaf--right",
    fill: "url(#leaf-grad)",
    d: `M ${rightPos.x},${rightPos.y} Q ${rightPos.x + 44 * scale},${rightPos.y - 60 * scale} ${rightPos.x + 28 * scale},${rightPos.y - 135 * scale} Q ${rightPos.x + 6 * scale},${rightPos.y - 70 * scale} ${rightPos.x},${rightPos.y} Z`
  });

  unit.append(leftLeaf, rightLeaf);

  const head = createSvgElement("g", {
    class: "flower-head",
    transform: `translate(${p2.x}, ${p2.y}) scale(${scale})`
  });

  const backFill = `url(#tulip-${palette}-back)`;
  const frontFill = `url(#tulip-${palette}-front)`;

  const petals = [
    [0, "M 0,4 C -22,-15 -20,-62 0,-74 C 20,-62 22,-15 0,4 Z", backFill, 1.90],
    [-14, "M -2,4 C -26,-16 -24,-58 -4,-70 C 12,-56 14,-16 -2,4 Z", backFill, 2.02],
    [14, "M 2,4 C 26,-16 24,-58 4,-70 C -12,-56 -14,-16 2,4 Z", backFill, 2.02],
    [-22, "M -3,5 C -32,-12 -28,-52 -6,-65 C 10,-48 12,-14 -3,5 Z", frontFill, 2.15],
    [22, "M 3,5 C 32,-12 28,-52 6,-65 C -10,-48 -12,-14 3,5 Z", frontFill, 2.15],
    [0, "M 0,6 C -20,-12 -18,-52 0,-64 C 18,-52 20,-12 0,6 Z", frontFill, 2.28]
  ];

  for (const [angle, d, fill, pDelay] of petals) {
    const wrapper = createSvgElement("g", { transform: `rotate(${angle})` });
    const petal = createSvgElement("path", {
      class: "flower-petal",
      fill,
      d
    });
    petal.style.setProperty("--petal-delay", `${pDelay}s`);
    wrapper.appendChild(petal);
    head.appendChild(wrapper);
  }

  unit.appendChild(head);
  return unit;
}

// 3. LAVANTA ÜRETİCİSİ (İnce saplı olduğu için rüzgârda daha esnek: flex: 1.35)
export function createLavender({ x, y, height, bend, scale, delay }) {
  const unit = createWindWrapper({ x, y, delay, flex: 1.35 });

  const p0 = { x, y };
  const p1 = { x: x + bend, y: y - height * 0.5 };
  const p2 = { x: x + bend * 0.2, y: y - height };

  unit.appendChild(
    createSvgElement("path", {
      class: "flower-stem",
      pathLength: "1",
      stroke: "url(#stem-grad)",
      "stroke-width": (3.8 * scale).toFixed(1),
      d: `M ${p0.x},${p0.y} Q ${p1.x},${p1.y} ${p2.x},${p2.y}`
    })
  );

  const leftPos = getPointOnQuadratic(p0, p1, p2, 0.25);
  const leftLeaf = createSvgElement("path", {
    class: "flower-leaf flower-leaf--left",
    fill: "url(#leaf-grad)",
    d: `M ${leftPos.x},${leftPos.y} Q ${leftPos.x - 35 * scale},${leftPos.y - 18 * scale} ${leftPos.x - 48 * scale},${leftPos.y - 52 * scale} Q ${leftPos.x - 14 * scale},${leftPos.y - 38 * scale} ${leftPos.x},${leftPos.y} Z`
  });

  const rightPos = getPointOnQuadratic(p0, p1, p2, 0.35);
  const rightLeaf = createSvgElement("path", {
    class: "flower-leaf flower-leaf--right",
    fill: "url(#leaf-grad)",
    d: `M ${rightPos.x},${rightPos.y} Q ${rightPos.x + 35 * scale},${rightPos.y - 18 * scale} ${rightPos.x + 48 * scale},${rightPos.y - 52 * scale} Q ${rightPos.x + 14 * scale},${rightPos.y - 38 * scale} ${rightPos.x},${rightPos.y} Z`
  });

  unit.append(leftLeaf, rightLeaf);

  const tiers = 7;
  for (let i = 0; i < tiers; i++) {
    const progress = i / (tiers - 1);
    const t = 0.64 + progress * 0.36;
    const pos = getPointOnQuadratic(p0, p1, p2, t);
    const tierScale = scale * (1 - progress * 0.42);
    const floretDelay = 1.65 + progress * 0.65;

    const node = createSvgElement("g", {
      transform: `translate(${pos.x.toFixed(1)}, ${pos.y.toFixed(1)}) scale(${tierScale.toFixed(2)})`
    });

    const buds = [
      [-32, "M 0,0 C -10,-6 -12,-20 -2,-24 C 6,-18 5,-6 0,0 Z"],
      [32, "M 0,0 C 10,-6 12,-20 2,-24 C -6,-18 -5,-6 0,0 Z"],
      [0, "M 0,2 C -8,-6 -7,-22 0,-26 C 7,-22 8,-6 0,2 Z"]
    ];

    for (const [angle, d] of buds) {
      const wrapper = createSvgElement("g", { transform: `rotate(${angle})` });
      const floret = createSvgElement("path", {
        class: "flower-petal",
        fill: "url(#lavender-grad)",
        d
      });
      floret.style.setProperty("--petal-delay", `${floretDelay.toFixed(2)}s`);
      wrapper.appendChild(floret);
      node.appendChild(wrapper);
    }

    unit.appendChild(node);
  }

  return unit;
}