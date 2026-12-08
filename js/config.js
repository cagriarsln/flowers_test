export const SVG_NS = "http://www.w3.org/2000/svg";

export const WIND_CONFIG = {
  speed: 0.0014,      // Rüzgârın temel akış hızı
  waveSpread: 0.0045, // Soldan sağa dalga yayılma genişliği
  baseAngle: 3.2      // Maksimum eğilme açısı (derece)
};

// layer: "back" | "mid" | "front"
export const INITIAL_GARDEN = [
  // --- ARKA KATMAN (Daha uzakta, küçük, yumuşak odaklı) ---
  { layer: "back", type: "lavender", x: 160,  y: 840, height: 250, bend: -20, scale: 0.68, delay: 0.60 },
  { layer: "back", type: "daisy",    x: 290,  y: 835, height: 225, bend: 18,  scale: 0.64, delay: 0.45 },
  { layer: "back", type: "tulip",    x: 410,  y: 840, height: 255, bend: -16, scale: 0.66, delay: 0.30, palette: "rose" },
  { layer: "back", type: "lavender", x: 525,  y: 835, height: 270, bend: 22,  scale: 0.70, delay: 0.20 },
  { layer: "back", type: "daisy",    x: 640,  y: 840, height: 240, bend: -18, scale: 0.65, delay: 0.15 },
  { layer: "back", type: "tulip",    x: 760,  y: 835, height: 265, bend: 16,  scale: 0.68, delay: 0.25, palette: "peach" },
  { layer: "back", type: "lavender", x: 880,  y: 840, height: 260, bend: -22, scale: 0.66, delay: 0.35 },
  { layer: "back", type: "daisy",    x: 1015, y: 835, height: 230, bend: 20,  scale: 0.64, delay: 0.50 },
  { layer: "back", type: "tulip",    x: 1150, y: 840, height: 250, bend: -15, scale: 0.66, delay: 0.65, palette: "rose" },
  { layer: "back", type: "lavender", x: 1280, y: 835, height: 245, bend: 18,  scale: 0.65, delay: 0.80 },

  // --- ORTA KATMAN (Bahçenin ana omurgası) ---
  { layer: "mid", type: "daisy",    x: 210,  y: 860, height: 275, bend: -26, scale: 0.82, delay: 0.75 },
  { layer: "mid", type: "tulip",    x: 355,  y: 865, height: 315, bend: 24,  scale: 0.88, delay: 0.40, palette: "peach" },
  { layer: "mid", type: "lavender", x: 485,  y: 860, height: 340, bend: -22, scale: 0.90, delay: 0.25 },
  { layer: "mid", type: "daisy",    x: 615,  y: 865, height: 355, bend: -28, scale: 0.96, delay: 0.05 },
  { layer: "mid", type: "tulip",    x: 745,  y: 860, height: 335, bend: 25,  scale: 0.94, delay: 0.15, palette: "rose" },
  { layer: "mid", type: "lavender", x: 870,  y: 865, height: 345, bend: -24, scale: 0.92, delay: 0.30 },
  { layer: "mid", type: "daisy",    x: 995,  y: 860, height: 300, bend: 28,  scale: 0.86, delay: 0.45 },
  { layer: "mid", type: "tulip",    x: 1125, y: 865, height: 310, bend: -20, scale: 0.86, delay: 0.65, palette: "peach" },
  { layer: "mid", type: "daisy",    x: 1245, y: 860, height: 270, bend: 24,  scale: 0.80, delay: 0.85 },

  // --- ÖN KATMAN (Büyük, keskin ve odak noktası çiçekler) ---
  { layer: "front", type: "tulip",    x: 285,  y: 880, height: 335, bend: -26, scale: 1.04, delay: 0.55, palette: "rose" },
  { layer: "front", type: "daisy",    x: 545,  y: 885, height: 385, bend: 30,  scale: 1.12, delay: 0.10 },
  { layer: "front", type: "tulip",    x: 815,  y: 885, height: 375, bend: -28, scale: 1.10, delay: 0.20, palette: "peach" },
  { layer: "front", type: "lavender", x: 940,  y: 880, height: 365, bend: 26,  scale: 1.05, delay: 0.40 },
  { layer: "front", type: "daisy",    x: 1075, y: 885, height: 340, bend: -24, scale: 1.02, delay: 0.60 }
];