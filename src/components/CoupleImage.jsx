import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

export default function CoupleImage({
  src,
  alt,
  className = "",
  parallax = true,
}) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], parallax ? [40, -40] : [0, 0]);

  return (
    <div ref={ref} className="overflow-hidden rounded-2xl">
      <motion.img
        src={src}
        alt={alt}
        style={{ y: parallax ? y : 0 }}
        className={`transition-transform duration-700 hover:scale-[1.03] ${className}`}
        loading="lazy"
        onError={(e) => {
          e.target.style.display = "none";
          e.target.parentElement.classList.add(
            "bg-gradient-to-br",
            "from-secondary/30",
            "to-primary/10",
            "min-h-[200px]"
          );
        }}
      />
    </div>
  );
}
