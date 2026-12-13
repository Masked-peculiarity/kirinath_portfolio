import { motion } from "motion/react";
import type { ReactNode } from "react";

const ease = [0.2, 0.8, 0.2, 1] as const;

export function Reveal({ children, delay = 0, className = "" }: { children: ReactNode; delay?: number; className?: string }) {
  return (
    <motion.div className={className} initial={{ opacity: 0, y: 28 }} whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }} transition={{ duration: 0.6, delay, ease }}>
      {children}
    </motion.div>
  );
}

/** Big numbered label + masked line-by-line text reveal. */
export default function SectionHeading({ num, lines }: { num: string; lines: string[] }) {
  return (
    // <div className="mb-12">
    //   <p className="mb-3 font-mono text-sm font-bold">{num} / {label}</p>
    //   <h2 className="font-heading text-4xl font-bold uppercase leading-[0.95] md:text-6xl">
    //     {lines.map((l, i) => (
    //       <span key={l} className="block overflow-hidden pb-1">
    //         <motion.span className="block" initial={{ y: "110%" }} whileInView={{ y: 0 }}
    //           viewport={{ once: true }} transition={{ duration: 0.7, delay: i * 0.12, ease }}>{l}</motion.span>
    //       </span>
    //     ))}
    //   </h2>
    // </div>
    <div className="relative mb-12 flex min-h-32 flex-col justify-center md:min-h-40">
      {/* faded number behind the title */}
      <motion.span
        aria-hidden
        initial={{ opacity: 0, scale: 0.9 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, ease }}
        className="pointer-events-none absolute left-0 top-1/2 -translate-y-1/2 select-none font-heading text-[3rem] font-bold leading-none text-ink/[0.07] md:text-[8rem]"
      >
        {num}
      </motion.span>

      {/* title + subtitle sit on top */}
      <div className="relative z-10">
        <motion.h2
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: "some" }}
          variants={{ hidden: {}, show: { transition: { staggerChildren: 0.12 } } }}
          className="font-heading text-4xl font-bold uppercase leading-[0.95] md:text-4xl"
        >
          {lines.map((l) => (
            <span key={l} className="block overflow-hidden pb-1">
              <motion.span
                className="block"
                variants={{ hidden: { y: "110%" }, show: { y: 0 } }}
                transition={{ duration: 0.7, ease }}
              >
                {l}
              </motion.span>
            </span>
          ))}
        </motion.h2>
      </div>
    </div>
  );
}
