import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import weddingData from "../data/data";

export default function Navbar() {
  const { couple, navbar } = weddingData;
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <motion.nav
      className={`fixed top-0 right-0 left-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-white/90 shadow-sm backdrop-blur-md"
          : "bg-transparent"
      }`}
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, delay: 0.2 }}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4 md:justify-between">
        <button
          onClick={() => scrollTo("hero")}
          className="font-display text-xl tracking-[0.2em] text-primary transition-opacity hover:opacity-70"
        >
          {couple.initials}
        </button>

        <div className="hidden items-center gap-8 md:flex">
          {navbar.links.map((link) => (
            <button
              key={link.id}
              onClick={() => scrollTo(link.id)}
              className="font-body text-sm tracking-widest text-primary/70 uppercase transition-colors hover:text-primary"
            >
              {link.label}
            </button>
          ))}
        </div>
      </div>
    </motion.nav>
  );
}
