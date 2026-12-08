import { INITIAL_GARDEN } from "./config.js";
import { createSvgElement, createDaisy, createTulip, createLavender } from "./flowers.js";

const FLOWER_BUILDERS = {
  daisy: createDaisy,
  tulip: createTulip,
  lavender: createLavender
};

const LAYER_DEPTH_FACTOR = {
  back: 0.55,
  mid: 0.85,
  front: 1.15
};

export function buildGarden() {
  const layers = {
    back: document.getElementById("layer-back"),
    mid: document.getElementById("layer-mid"),
    front: document.getElementById("layer-front")
  };

  // Yeniden başlatma (Replay) durumunda katmanları temizle
  for (const layerEl of Object.values(layers)) {
    if (layerEl) layerEl.innerHTML = "";
  }

  const fragments = {
    back: document.createDocumentFragment(),
    mid: document.createDocumentFragment(),
    front: document.createDocumentFragment()
  };

  const windTargets = [];

  for (const item of INITIAL_GARDEN) {
    const builder = FLOWER_BUILDERS[item.type];
    const layerName = item.layer || "mid";
    if (!builder || !fragments[layerName]) continue;

    const flowerEl = builder(item);
    fragments[layerName].appendChild(flowerEl);

    windTargets.push({
      el: flowerEl,
      x: item.x,
      y: item.y,
      headY: item.y - item.height, // İmleç mesafesi hesabı için çiçek başı yüksekliği
      flex: Number(flowerEl.dataset.flex) * LAYER_DEPTH_FACTOR[layerName],
      currentPush: 0 // Fare etkileşimi için yumuşatılmış anlık açı
    });
  }

  for (const [name, fragment] of Object.entries(fragments)) {
    if (layers[name]) {
      layers[name].appendChild(fragment);
    }
  }

  return windTargets;
}

export function createParticles(count = 28) {
  const container = document.getElementById("particles-layer");
  if (!container) return [];

  container.innerHTML = "";
  const fragment = document.createDocumentFragment();
  const particles = [];

  for (let i = 0; i < count; i++) {
    const x = 120 + Math.random() * 1200;
    const y = 320 + Math.random() * 520;
    const radius = 3.5 + Math.random() * 5.5;

    const el = createSvgElement("circle", {
      cx: x.toFixed(1),
      cy: y.toFixed(1),
      r: radius.toFixed(1),
      fill: "url(#pollen-grad)"
    });

    fragment.appendChild(el);
    particles.push({
      el,
      baseX: x,
      y,
      speedY: 0.14 + Math.random() * 0.22,
      swayAmp: 12 + Math.random() * 22,
      swaySpeed: 0.0008 + Math.random() * 0.001,
      phase: Math.random() * Math.PI * 2
    });
  }

  container.appendChild(fragment);
  return particles;
}