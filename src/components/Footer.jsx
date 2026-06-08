import { motion } from "framer-motion";
import weddingData from "../data/data";

export default function Footer() {
  const { couple, footer } = weddingData;

  return (
    <footer className="relative overflow-hidden bg-primary px-6 py-16 text-white sm:py-20">
      <div className="absolute inset-0 opacity-10">
        <div className="absolute -top-20 -left-20 h-60 w-60 rounded-full bg-secondary" />
        <div className="absolute -right-20 -bottom-20 h-60 w-60 rounded-full bg-secondary" />
      </div>

      <div className="relative mx-auto max-w-2xl text-center">
        <motion.p
          className="font-display text-4xl tracking-[0.3em] text-secondary sm:text-5xl"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          {couple.initials}
        </motion.p>

        <div className="mx-auto mt-6 h-px w-16 bg-secondary/50" />

        <motion.p
          className="mt-8 font-body text-lg leading-relaxed text-white/80 italic sm:text-xl"
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          {footer.message}
        </motion.p>

        <p className="mt-12 font-body text-xs tracking-[0.2em] text-white/40 uppercase">
          {footer.copyright}
        </p>
      </div>
    </footer>
  );
}
