import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Cloud, Server, Star, Wrench, CheckCircle2, PieChart, FileText } from "lucide-react";

const roles = ["Full Stack Developer", "Systems Builder", "Aspiring Software Developer"];

// const floaters = [
//   { Icon: Cloud, pos: "left-[52%] top-2", d: 0 },
//   { Icon: Server, pos: "right-2 top-[28%]", d: 0.6 },
//   { Icon: Star, pos: "right-6 top-[52%]", d: 1.2 },
//   { Icon: CheckCircle2, pos: "left-[38%] top-[18%]", d: 0.9 },
//   { Icon: Wrench, pos: "left-[56%] top-[40%]", d: 0.3 },
//   { Icon: PieChart, pos: "left-[60%] top-[62%]", d: 1.5 },
// ];

export default function Hero({ dark }: { dark: boolean }) {
  const [i, setI] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setI((v) => (v + 1) % roles.length), 2400);
    return () => clearInterval(t);
  }, []);

  return (
    <section id="hero" className="mx-auto grid min-h-screen max-w-6xl items-center gap-10 px-5 pb-20 pt-36 md:grid-cols-2">
      <div>
        <motion.h1 initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, ease: [0.2, 0.8, 0.2, 1] }}
          className="font-heading text-6xl font-bold uppercase leading-[0.9] md:text-8xl">
          Hey, I'm<br />Kirinath
        </motion.h1>
        <div className="mt-6 h-12 overflow-hidden font-heading text-lg font-bold sm:text-2xl md:h-14 md:text-3xl">
        <AnimatePresence mode="wait">
           <motion.span key={roles[i]}
                  className="inline-block whitespace-nowrap rounded-md border-[3px] border-ink bg-brand px-3 py-0.5 text-white dark:text-[#171717]"
                  initial={{ y: 30, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: -30, opacity: 0 }} transition={{ duration: 0.35 }}>
              {roles[i]}
           </motion.span>
          </AnimatePresence>
        </div>
        <p className="mt-6 font-heading text-xl font-medium">Building Systems. Solving Problems.</p>
        <p className="mt-2 max-w-md text-muted">Still learning. Always building. Open for internships and cool collabs.</p>
        <div className="mt-8 flex flex-wrap gap-4">
          <a href="#projects" className="nb-btn bg-brand text-white">Explore work</a>
          <a href="/resume_sde_01.pdf" target="_blank" rel="noreferrer" className="nb-btn bg-card"><FileText size={16} /> Resume</a>
        </div>
      </div>

      <div className="relative mx-auto aspect-square w-full max-w-lg">
        <img src={dark ? "/images/hero-dark.gif" : "/images/hero-light.gif"} alt="Illustration of a developer working at a laptop"
          className="h-full w-full object-contain" style={{ mixBlendMode: dark ? "lighten" : "darken" }} />
        {/* {floaters.map(({ Icon, pos, d }, k) => (
          <motion.div key={k} className={`absolute ${pos} grid h-12 w-12 place-items-center rounded-lg border-[3px] border-ink bg-card shadow-[3px_3px_0_var(--ink)]`}
            animate={{ y: [0, -12, 0], rotate: [-3, 3, -3] }} transition={{ duration: 4 + k * 0.4, repeat: Infinity, ease: "easeInOut", delay: d }}>
            <Icon size={22} className={k % 2 ? "text-brand" : "text-ink"} aria-hidden />
          </motion.div>
        ))} */}
      </div>
    </section>
  );
}
