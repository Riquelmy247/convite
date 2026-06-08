import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import weddingData from "../data/data";
import AnimatedSection from "./AnimatedSection";

function TimeUnit({ value, label }) {
  return (
    <motion.div
      className="flex flex-col items-center"
      whileHover={{ scale: 1.05 }}
      transition={{ type: "spring", stiffness: 300 }}
    >
      <div className="flex h-20 w-20 items-center justify-center rounded-2xl border border-secondary/30 bg-white shadow-sm sm:h-24 sm:w-24 md:h-28 md:w-28">
        <span className="font-display text-3xl text-primary sm:text-4xl md:text-5xl">
          {String(value).padStart(2, "0")}
        </span>
      </div>
      <span className="mt-3 font-body text-xs tracking-[0.2em] text-primary/50 uppercase sm:text-sm">
        {label}
      </span>
    </motion.div>
  );
}

export default function Countdown() {
  const { event, countdown } = weddingData;
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });

  useEffect(() => {
    const target = new Date(event.dateISO).getTime();

    const update = () => {
      const now = Date.now();
      const diff = Math.max(0, target - now);

      setTimeLeft({
        days: Math.floor(diff / (1000 * 60 * 60 * 24)),
        hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
        minutes: Math.floor((diff / (1000 * 60)) % 60),
        seconds: Math.floor((diff / 1000) % 60),
      });
    };

    update();
    const interval = setInterval(update, 1000);
    return () => clearInterval(interval);
  }, [event.dateISO]);

  return (
    <AnimatedSection
      id="countdown"
      className="px-6 py-20 sm:py-28"
    >
      <div className="mx-auto max-w-4xl text-center">
        <h2 className="font-display text-3xl tracking-wide text-primary sm:text-4xl">
          {countdown.title}
        </h2>
        <div className="mx-auto mt-4 h-px w-16 bg-secondary" />

        <div className="mt-12 grid grid-cols-2 gap-6 sm:grid-cols-4 sm:gap-8">
          <TimeUnit value={timeLeft.days} label={countdown.labels.days} />
          <TimeUnit value={timeLeft.hours} label={countdown.labels.hours} />
          <TimeUnit value={timeLeft.minutes} label={countdown.labels.minutes} />
          <TimeUnit value={timeLeft.seconds} label={countdown.labels.seconds} />
        </div>
      </div>
    </AnimatedSection>
  );
}
