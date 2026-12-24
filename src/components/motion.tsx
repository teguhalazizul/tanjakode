"use client";
import { MotionConfig, motion, useScroll, useSpring, useTransform } from "motion/react";
import { Fragment, useRef } from "react";
import { MASKOT } from "@/components/kartun/orang";
import { Pejalan } from "@/components/kartun/tanjakan";

const ease = [0.22, 1, 0.36, 1] as const;

export function Motion({ children }: { children: React.ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}

/** Muncul sambil naik sedikit, sekali saja, saat masuk layar. */
export function Reveal({ children, delay = 0, y = 28, className }: { children: React.ReactNode; delay?: number; y?: number; className?: string }) {
  return (
    <motion.div data-reveal className={className} initial={{ opacity: 0, y }} whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -12% 0px" }} transition={{ duration: 0.7, delay, ease }}>
      {children}
    </motion.div>
  );
}

/** Judul hero: tiap kata naik dari bawah garisnya. */
export function RiseTitle({ text, className }: { text: string; className?: string }) {
  return (
    <h1 className={className}>
      {text.split(" ").map((word, i) => (
        <Fragment key={i}>
        <span className="-mb-[0.18em] inline-block overflow-hidden pb-[0.18em] align-bottom">
          <motion.span data-reveal className="inline-block" initial={{ y: "115%" }} animate={{ y: 0 }} transition={{ duration: 0.9, delay: 0.08 + i * 0.08, ease }}>
            {word}
          </motion.span>
        </span>{" "}
        </Fragment>
      ))}
    </h1>
  );
}

/** Garis menanjak yang tergambar mengikuti guliran halaman. */
export function ScrollLine() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.95", "end 0.35"] });
  const pathLength = useSpring(scrollYProgress, { stiffness: 120, damping: 28 });
  const left = useTransform(pathLength, [0, 1], ["0%", "91%"]);
  const top = useTransform(pathLength, [0, 1], [218, -35]);
  return (
    <div ref={ref} aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 hidden h-[280px] lg:block">
      <svg viewBox="0 0 1200 280" preserveAspectRatio="none" className="size-full overflow-visible">
      <path d="M8 218 L1200 -60" stroke="#0b1f3a" strokeOpacity={0.25} strokeWidth={5} vectorEffect="non-scaling-stroke" fill="none" />
      <motion.path d="M8 218 L1200 -60" stroke="#0b1f3a" strokeWidth={5} vectorEffect="non-scaling-stroke" fill="none" style={{ pathLength }} />
      </svg>
      <motion.div className="absolute" style={{ left, top }}><svg viewBox="-300 -810 600 830" data-tokoh className="block w-[136px] -translate-y-full overflow-visible"><Pejalan spek={MASKOT} celana="#0f766e" x={0} s={1} tangan="M118 214 L236 236" /></svg></motion.div>
    </div>
  );
}

export function Float({ children, className, delay = 0, from = 60 }: { children: React.ReactNode; className?: string; delay?: number; from?: number }) {
  return (
    <motion.div data-reveal className={className} initial={{ opacity: 0, y: from }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1.1, delay, ease }}>
      {children}
    </motion.div>
  );
}
