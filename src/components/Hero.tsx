import styles from "./Hero.module.css";

export default function Hero() {
  return (
    <section id="home" aria-labelledby="intro-name" className={styles.hero}>
      <div className="relative z-10 px-5 text-center">
        <p className="font-mono text-xs tracking-[0.18em] text-blue-200 uppercase sm:text-sm">
          Full-stack developer
        </p>
        <h1
          id="intro-name"
          className="mt-5 font-serif text-[clamp(2.75rem,15vw,9rem)] leading-none tracking-[-0.065em]"
        >
          Aman <span className="italic">Verma</span>
        </h1>
        <p className="mx-auto mt-5 max-w-[46ch] text-base leading-relaxed text-balance text-white/70 sm:text-lg">
          I&apos;m a student building tools for people learning to code.
          With CodeOps, you can write and run code in your browser.
        </p>
      </div>
      <div aria-hidden="true" className={styles.horizon} />
    </section>
  );
}
