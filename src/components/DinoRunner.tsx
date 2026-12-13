import { useEffect, useRef } from "react";
import { skills } from "../data/skills";

// Pixel sprites: '#' = ink, 'o' = background colour (eyes)
const S = 4;
// const DINO = [
//   "..########..", ".##########.", ".##oo##oo##.", ".##oo##oo##.", ".##########.", "..###..###..", "..########..",
// ];
// const LEGS = ["..#.#..#.#..", "..#..#.#..#."];
const CACTUS = [
  "...##...", "...##...", "#..##.#.", "#..##.#.", "#..##.#.", "##.##.##", ".######.", "...##...", "...##...", "...##...", "...##...",
];
const BIRD = [
  // Frame 1: Wing Up (facing left)
  [
    "......#.......",
    "......##......",
    "......####....",
    "...#..######..",
    "..##..#######.",
    "##.###########",
    "....########..",
    "......####....",
    ".............."
  ],
  // Frame 2: Wing Mid-Up (facing left)
  [
    "..............",
    "..............",
    "...#..........",
    "..##..######..",
    "##.###########",
    "....########..",
    "......#####...",
    ".......###....",
    "........##...."
  ],
  // Frame 3: Wing Down (facing left)
  [
    "...#..........",
    "..##..........",
    "##.###########",
    "....########..",
    ".......###....",
    ".......###....",
    "........##....",
    ".........#....",
    ".............."
  ],
  // Frame 4: Wing Mid-Down / Recovering (facing left)
  [
    "..............",
    "...#..###.....",
    "..##..####....",
    "##.###########",
    "...#########..",
    "....######....",
    ".....####.....",
    ".......##.....",
    ".............."
  ]
];



function sprite(c: CanvasRenderingContext2D, m: string[], x: number, y: number, ink: string, bg: string) {
  for (let r = 0; r < m.length; r++)
    for (let k = 0; k < m[r].length; k++) {
      const ch = m[r][k];
      if (ch === "#" || ch === "o") { c.fillStyle = ch === "#" ? ink : bg; c.fillRect(x + k * S, y + r * S, S, S); }
    }
}

export default function DinoRunner() {
  const ref = useRef<HTMLCanvasElement>(null);

  const monkeyFrames = useRef<HTMLImageElement[]>([]);

  useEffect(() => {
    const frame1 = new Image();
    const frame2 = new Image();
    const frame3 = new Image();
    const frame4 = new Image();

    frame1.src = "/images/Gemini_Generated_Image_01.png";
    frame2.src = "/images/Gemini_Generated_Image_02.png";
    frame3.src = "/images/Gemini_Generated_Image_03.png";
    frame4.src = "/images/Gemini_Generated_Image_04.png";

    monkeyFrames.current = [frame1, frame2, frame3, frame4];
  }, []);

  useEffect(() => {
    const cv = ref.current!;
    const c = cv.getContext("2d")!;
    const parent = cv.parentElement!;
    const labels = skills.flatMap((g) => g.tags);
    const H = 300, GX = 230, DX = 130, SP = 480, SPEED = 240, G = 2200, AIR = 0.62, V0 = (G * AIR) / 2;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let W = 0, off = 0, y = 0, vy = 0, last = 0, raf = 0, visible = true;

    let seed = 7; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
    const dashes = Array.from({ length: 90 }, () => ({ x: rnd() * 3000, y: 14 + rnd() * 52, w: 3 + rnd() * 12 }));
    const clouds = Array.from({ length: 5 }, (_, i) => ({ x: i * 520 + rnd() * 200, y: 30 + rnd() * 50 }));

    const resize = () => {
      W = parent.clientWidth;
      const dpr = window.devicePixelRatio || 1;
      cv.width = W * dpr; cv.height = H * dpr;
      cv.style.width = W + "px"; cv.style.height = H + "px";
      c.setTransform(dpr, 0, 0, dpr, 0, 0);
      c.imageSmoothingEnabled = false;
    };
    const ro = new ResizeObserver(resize); ro.observe(parent); resize();
    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; }, { threshold: 0.1 });
    io.observe(cv);

    const frame = (t: number) => {
      const dt = Math.min((t - last) / 1000, 0.05); last = t;
      const cs = getComputedStyle(document.documentElement);
      const ink = cs.getPropertyValue("--ink").trim() || "#171717";
      const bg = cs.getPropertyValue("--bg").trim() || "#F5F0E6";
      const total = Math.max(labels.length * SP, W + 300);
      const dinoC = DX + 46;

      if (!reduce && visible) {
        off += SPEED * dt;
        // auto-jump when a cactus is about half a jump away
        for (let i = 0; i < labels.length; i++) {
          const dx = ((((i * SP + 500 - off) % total) + total) % total) - 100 - dinoC;
          if (y === 0 && dx > 0 && dx <= (SPEED * AIR) / 2) { vy = V0; break; }
        }
        if (vy !== 0 || y > 0) { vy -= G * dt; y += vy * dt; if (y <= 0) { y = 0; vy = 0; } }
      }

      c.clearRect(0, 0, W, H);
      c.strokeStyle = ink; c.fillStyle = ink;

      // clouds (slow parallax)
      c.globalAlpha = 0.45; c.lineWidth = 2;
      for (const cl of clouds) {
        const x = ((((cl.x - off * 0.25) % 2600) + 2600) % 2600) - 150;
        c.beginPath(); c.arc(x + 20, cl.y, 12, Math.PI, 0); c.arc(x + 44, cl.y - 6, 16, Math.PI, 0); c.arc(x + 70, cl.y, 11, Math.PI, 0);
        c.moveTo(x + 4, cl.y); c.lineTo(x + 81, cl.y); c.stroke();
      }
      c.globalAlpha = 1;

      // ground + dashes
      c.lineWidth = 3; c.beginPath(); c.moveTo(0, GX + 2); c.lineTo(W, GX + 2); c.stroke();
      c.globalAlpha = 0.6;
      for (const d of dashes) { const x = ((((d.x - off) % 3000) + 3000) % 3000) - 100; c.fillRect(x, GX + d.y, d.w, 2); }
      c.globalAlpha = 1;

      // labels, cactuses, birds
      c.font = "700 16px 'Space Mono', monospace"; c.textAlign = "center"; c.textBaseline = "middle";
      const flap = Math.floor(t / 180) % 4;
      
      let active = -1;
      for (let i = 0; i < labels.length; i++) {
        const cx = ((((i * SP + 500 - off) % total) + total) % total) - 100;
        const bx = ((((i * SP + 500 + SP / 2 - off) % total) + total) % total) - 100;
        if (bx > -80 && bx < W + 80) sprite(c, BIRD[flap], bx - 28, GX - 215 + Math.sin(t / 500 + i) * 4, ink, bg);
        if (cx < -120 || cx > W + 120) continue;
        sprite(c, CACTUS, cx - 16, GX - CACTUS.length * S, ink, bg);
        if (!reduce && y > 6 && Math.abs(cx - dinoC) < 70) active = i;
        const w = c.measureText(labels[i]).width;
        const on = active === i;
        if (on) { c.fillStyle = ink; c.beginPath(); c.roundRect(cx - w / 2 - 12, GX - 194, w + 24, 30, 6); c.fill(); }
        c.fillStyle = on ? bg : ink; c.globalAlpha = on ? 1 : 0.85;
        c.fillText(labels[i], cx, GX - 179); c.globalAlpha = 1;
      }


      // monkey runner
      const monkey = monkeyFrames.current;

      if (
        monkey.length === 4 &&
        monkey.every(img => img.complete && img.naturalWidth > 0)
      ) {
        const frameIndex = y > 0 ? 0 : Math.floor(t / 130) % 4;

        const img = monkey[frameIndex];

        // Actual monkey boundaries in the original 1536x1024 images
        const crops = [
          { sx: 24, sy: 28, sw: 169, sh: 188 },
          { sx: 16, sy: 40, sw: 173, sh: 186 },
          { sx: 21, sy: 42, sw: 173, sh: 188 },
          { sx: 28, sy: 31, sw: 174, sh: 191 }
        ];

        const crop = crops[frameIndex];

        // Maintain original aspect ratio
        const monkeyW = 53;
        const monkeyH = 53;

        // Keep monkey's feet exactly on the ground
        const monkeyX = DX;
        const monkeyY = GX - y - monkeyH + 2;
        c.globalCompositeOperation = "multiply";
        c.drawImage(
          img,
          crop.sx,
          crop.sy,
          crop.sw,
          crop.sh,
          monkeyX,
          monkeyY,
          monkeyW,
          monkeyH
        );
        c.globalCompositeOperation = "source-over";
      }


      raf = requestAnimationFrame(frame);
    };
    raf = requestAnimationFrame(frame);
    return () => { cancelAnimationFrame(raf); ro.disconnect(); io.disconnect(); };
  }, []);

  return (
    <div className="nb-card overflow-hidden bg-card px-0">
      <canvas ref={ref} role="img" aria-label={`Animated dino jumping over cacti labelled with skills: ${skills.flatMap((g) => g.tags).join(", ")}`} />
    </div>
  );
}
