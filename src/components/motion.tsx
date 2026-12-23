"use client";
import { MotionConfig, motion, useScroll, useSpring } from "motion/react";
import { Fragment, useRef } from "react";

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

const CARETS = 9;
/** Deretan caret dari brand Tanjakode yang menanjak; yang terakhir adalah tanjak. */
export function Climb({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 1440 420" className={className} aria-hidden="true" preserveAspectRatio="xMidYMax meet">
      {Array.from({ length: CARETS }, (_, i) => {
        const x = 20 + i * 160, y = 385 - i * i * 5.2, last = i === CARETS - 1;
        return (
          <motion.path key={i} d={`M${x} ${y} l56 -76 l56 76${last ? ` M${x + 56} ${y - 76} l26 -21` : ""}`} fill="none"
            stroke={last ? "#2dd4bf" : "#1b3357"} strokeWidth={22} strokeLinecap="round" strokeLinejoin="round"
            initial={{ pathLength: 0, opacity: 0 }} animate={{ pathLength: 1, opacity: 1 }}
            transition={{ pathLength: { duration: 0.6, delay: 0.25 + i * 0.12, ease }, opacity: { duration: 0.01, delay: 0.25 + i * 0.12 } }} />
        );
      })}
    </svg>
  );
}

/** Garis menanjak yang tergambar mengikuti guliran halaman. */
export function ScrollLine() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.95", "end 0.35"] });
  const pathLength = useSpring(scrollYProgress, { stiffness: 120, damping: 28 });
  return (
    <div ref={ref} aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 hidden h-[280px] lg:block">
      <svg viewBox="0 0 1200 280" preserveAspectRatio="none" className="size-full overflow-visible">
      <path d="M8 218 L1200 -60" stroke="#2f8d85" strokeWidth={3} vectorEffect="non-scaling-stroke" fill="none" />
      <motion.path d="M8 218 L1200 -60" stroke="#f7f4ec" strokeWidth={3} vectorEffect="non-scaling-stroke" fill="none" style={{ pathLength }} />
      </svg>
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
