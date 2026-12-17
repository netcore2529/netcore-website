import { useEffect, useRef, useState } from "react";

// Growth-line waypoints as fractions of the canvas width/height
const GROWTH_POINTS = [
  [0.04, 0.9], [0.17, 0.78], [0.29, 0.82], [0.41, 0.62],
  [0.54, 0.55], [0.67, 0.36], [0.8, 0.28], [0.94, 0.1],
];
const CYCLE_MS = 10000;

function NetworkCanvas() {
  const ref = useRef(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas.getContext("2d");
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let w = 0, h = 0, particles = [], raf = 0, visible = true;
    const start = performance.now();

    function resize() {
      const rect = canvas.parentElement.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = rect.width;
      h = rect.height;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const count = Math.min(70, Math.round((w * h) / 15000));
      particles = Array.from({ length: count }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        vx: (Math.random() - 0.5) * 0.28,
        vy: (Math.random() - 0.5) * 0.28,
        r: 1 + Math.random() * 1.8,
      }));
    }

    function drawGrowthLine(t) {
      const phase = t % CYCLE_MS;
      const progress = reduced ? 1 : Math.min(1, phase / 6500);
      const alpha = reduced ? 1 : phase > 8800 ? Math.max(0, (CYCLE_MS - phase) / 1200) : 1;
      const pts = GROWTH_POINTS.map(([x, y]) => [x * w, y * h]);
      const lens = pts.slice(1).map((p, i) => Math.hypot(p[0] - pts[i][0], p[1] - pts[i][1]));
      const total = lens.reduce((a, b) => a + b, 0);
      let remaining = progress * total;
      let head = pts[0];

      ctx.save();
      ctx.globalAlpha = alpha;
      ctx.lineJoin = "round";
      ctx.lineCap = "round";
      ctx.strokeStyle = "#22c7e8";
      ctx.lineWidth = 3;
      ctx.shadowColor = "#22c7e8";
      ctx.shadowBlur = 14;
      ctx.beginPath();
      ctx.moveTo(pts[0][0], pts[0][1]);
      const reached = [pts[0]];
      for (let i = 0; i < lens.length; i++) {
        if (remaining >= lens[i]) {
          ctx.lineTo(pts[i + 1][0], pts[i + 1][1]);
          remaining -= lens[i];
          head = pts[i + 1];
          reached.push(pts[i + 1]);
        } else {
          const f = remaining / lens[i];
          head = [pts[i][0] + (pts[i + 1][0] - pts[i][0]) * f, pts[i][1] + (pts[i + 1][1] - pts[i][1]) * f];
          ctx.lineTo(head[0], head[1]);
          break;
        }
      }
      ctx.stroke();
      ctx.shadowBlur = 0;
      reached.forEach(([x, y]) => {
        ctx.fillStyle = "#22c7e833";
        ctx.beginPath();
        ctx.arc(x, y, 13, 0, 7);
        ctx.fill();
        ctx.fillStyle = "#bff3ff";
        ctx.beginPath();
        ctx.arc(x, y, 5, 0, 7);
        ctx.fill();
      });
      const pulse = reduced ? 0 : (Math.sin(t / 220) + 1) * 3;
      ctx.fillStyle = "#ffffff";
      ctx.beginPath();
      ctx.arc(head[0], head[1], 6 + pulse * 0.5, 0, 7);
      ctx.fill();
      ctx.restore();
    }

    function frame(now) {
      ctx.clearRect(0, 0, w, h);
      for (const p of particles) {
        if (!reduced) {
          p.x += p.vx;
          p.y += p.vy;
          if (p.x < 0 || p.x > w) p.vx *= -1;
          if (p.y < 0 || p.y > h) p.vy *= -1;
        }
      }
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const d = Math.hypot(particles[i].x - particles[j].x, particles[i].y - particles[j].y);
          if (d < 140) {
            ctx.strokeStyle = `rgba(34,199,232,${0.22 * (1 - d / 140)})`;
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.stroke();
          }
        }
        ctx.fillStyle = "rgba(160,225,255,0.7)";
        ctx.beginPath();
        ctx.arc(particles[i].x, particles[i].y, particles[i].r, 0, 7);
        ctx.fill();
      }
      drawGrowthLine(now - start);
      if (!reduced && visible) raf = requestAnimationFrame(frame);
    }

    resize();
    frame(start + 7000); // one static frame (line fully drawn)
    if (!reduced) raf = requestAnimationFrame(frame);

    const onResize = () => {
      resize();
      if (reduced) frame(start + 7000);
    };
    window.addEventListener("resize", onResize);

    // Pause the animation while the hero is off-screen
    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible && !reduced) {
        cancelAnimationFrame(raf);
        raf = requestAnimationFrame(frame);
      }
    });
    io.observe(canvas);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", onResize);
      io.disconnect();
    };
  }, []);

  return <canvas ref={ref} className="hero-canvas" aria-hidden="true" />;
}

export default function HeroBackground() {
  const [videoOn, setVideoOn] = useState(false);
  const reduced = typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  return (
    <div className="hero-bg" aria-hidden="true">
      <NetworkCanvas />
      {/* Optional: drop a /public/hero.mp4 to layer a looping video over the canvas.
          If the file is missing the canvas animation shows on its own. */}
      {!reduced && (
        <video
          className={videoOn ? "hero-video on" : "hero-video"}
          src="/hero.mp4"
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          onCanPlay={() => setVideoOn(true)}
          onError={() => setVideoOn(false)}
        />
      )}
      <div className="hero-overlay" />
    </div>
  );
}
