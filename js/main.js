import { INITIAL_GARDEN, WIND_CONFIG } from "./config.js";
import { buildGarden, createParticles } from "./garden.js";
import { GardenAudio } from "./audio.js";

document.addEventListener("DOMContentLoaded", () => {
  const svg = document.getElementById("garden-svg");
  const replayBtn = document.getElementById("replay-btn");
  const audioBtn = document.getElementById("audio-btn");
  const iconMuted = document.getElementById("icon-muted");
  const iconUnmuted = document.getElementById("icon-unmuted");

  const audio = new GardenAudio();
  let windTargets = buildGarden();
  let particles = createParticles(28);

  const pointer = { x: -9999, y: -9999, lastX: -9999, speed: 0, active: false };

  function updatePointerPosition(clientX, clientY) {
    if (!svg) return;
    const ctm = svg.getScreenCTM();
    if (!ctm) return;
    const pt = svg.createSVGPoint();
    pt.x = clientX;
    pt.y = clientY;
    const svgPt = pt.matrixTransform(ctm.inverse());

    if (pointer.active) {
      pointer.speed = Math.abs(svgPt.x - pointer.lastX);
    }
    pointer.lastX = svgPt.x;
    pointer.x = svgPt.x;
    pointer.y = svgPt.y;
    pointer.active = true;
  }

  window.addEventListener("pointermove", (e) => {
    updatePointerPosition(e.clientX, e.clientY);
  }, { passive: true });

  window.addEventListener("pointerleave", () => {
    pointer.active = false;
    pointer.speed = 0;
  });

  function restartGarden() {
    windTargets = buildGarden();
    if (!audio.isMuted) {
      audio.scheduleGardenSymphony(INITIAL_GARDEN);
    }
  }

  // Ses Aç / Kapat Butonu
  if (audioBtn) {
    audioBtn.addEventListener("click", async () => {
      const isSoundOn = await audio.toggle();
      audioBtn.classList.toggle("is-active", isSoundOn);
      iconMuted.classList.toggle("hidden", isSoundOn);
      iconUnmuted.classList.toggle("hidden", !isSoundOn);

      // Ses ilk kez açıldığında çiçek senfonisini baştan dinlet
      if (isSoundOn) {
        restartGarden();
      } else {
        audio.clearScheduled();
      }
    });
  }

  // Yeniden İzle Butonu
  if (replayBtn) {
    replayBtn.addEventListener("click", restartGarden);
  }

  let isPaused = false;
  document.addEventListener("visibilitychange", () => {
    isPaused = document.hidden;
  });

  function animateScene(timestamp) {
    if (!isPaused) {
      const t = timestamp * WIND_CONFIG.speed;
      const globalWave = Math.sin(t);

      // İmleç hızını sönümle ve rüzgâr sesini modüle et
      pointer.speed *= 0.9;
      audio.modulateWind(globalWave, pointer.speed);

      // 1. Çiçek Rüzgârı + İmleç Hava Akımı
      for (let i = 0; i < windTargets.length; i++) {
        const flower = windTargets[i];
        const primaryWave = Math.sin(t - flower.x * WIND_CONFIG.waveSpread);
        const gust = Math.sin(t * 2.1 + flower.x * 0.01) * 0.3;
        const naturalAngle = (primaryWave + gust) * WIND_CONFIG.baseAngle * flower.flex;

        let targetPush = 0;
        if (pointer.active) {
          const dx = flower.x - pointer.x;
          const dy = flower.headY - pointer.y;
          const dist = Math.hypot(dx, dy);
          const influenceRadius = 175;

          if (dist < influenceRadius) {
            const strength = 1 - dist / influenceRadius;
            const direction = dx >= 0 ? 1 : -1;
            targetPush = direction * strength * 9.5 * flower.flex;
          }
        }

        flower.currentPush += (targetPush - flower.currentPush) * 0.08;
        const totalAngle = naturalAngle + flower.currentPush;

        flower.el.setAttribute(
          "transform",
          `rotate(${totalAngle.toFixed(2)}, ${flower.x}, ${flower.y})`
        );
      }

      // 2. Süzülen Polen Parçacıkları
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.y -= p.speedY;
        if (p.y < 240) {
          p.y = 850;
        }
        const currentX = p.baseX + Math.sin(timestamp * p.swaySpeed + p.phase) * p.swayAmp;
        const pulseOpacity = 0.35 + (Math.sin(timestamp * 0.002 + p.phase) + 1) * 0.3;

        p.el.setAttribute("cx", currentX.toFixed(1));
        p.el.setAttribute("cy", p.y.toFixed(1));
        p.el.setAttribute("opacity", pulseOpacity.toFixed(2));
      }
    }

    requestAnimationFrame(animateScene);
  }

  requestAnimationFrame(animateScene);
});