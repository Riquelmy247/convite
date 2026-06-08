import { motion } from "framer-motion";
import weddingData from "../data/data";
import CoupleImage from "./CoupleImage";

export default function Hero() {
  const { couple, hero, photos } = weddingData;

  return (
    <section
      id="hero"
      className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden px-6 pt-20 pb-16"
    >
      <div className="absolute inset-0 -z-10">
        <CoupleImage
          src={photos.hero}
          alt={couple.fullNames}
          className="h-full w-full object-cover opacity-10"
          parallax={false}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-white/80 via-white/90 to-white" />
      </div>

      <motion.p
        className="font-display text-6xl font-light tracking-[0.4em] text-primary sm:text-8xl md:text-9xl"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, ease: "easeOut" }}
      >
        {couple.initials}
      </motion.p>

      <motion.div
        className="my-6 h-px w-20 bg-secondary"
        initial={{ scaleX: 0 }}
        animate={{ scaleX: 1 }}
        transition={{ duration: 0.8, delay: 0.3 }}
      />

      <motion.blockquote
        className="max-w-lg text-center font-body text-lg leading-relaxed text-primary/70 italic sm:text-xl md:max-w-2xl md:text-2xl"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.5 }}
      >
        &ldquo;{hero.quote}&rdquo;
      </motion.blockquote>

      <motion.h1
        className="font-display mt-10 text-center text-4xl font-normal tracking-wide text-primary sm:text-5xl md:text-6xl"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.7 }}
      >
        {couple.fullNames}
      </motion.h1>

      <motion.p
        className="mt-6 max-w-md text-center font-body text-base tracking-wide text-primary/60 sm:text-lg"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.9 }}
      >
        {hero.invitation}
      </motion.p>

      <motion.div
        className="mt-10 flex flex-col items-center gap-2"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 1.1 }}
      >
        <p className="font-display text-2xl tracking-widest text-primary sm:text-3xl">
          {hero.date}
        </p>
        <p className="font-body text-lg tracking-[0.3em] text-primary/60 uppercase">
          {hero.time}
        </p>
      </motion.div>

      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
      >
        <div className="h-10 w-px bg-secondary/60" />
      </motion.div>
    </section>
  );
}
