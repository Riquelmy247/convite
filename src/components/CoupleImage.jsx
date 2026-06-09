import { useRef, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

export default function CoupleImage({
  src,
  alt,
  className = "",
  parallax = true,
}) {
  const ref = useRef(null);
  const [failedToLoad, setFailedToLoad] = useState(false);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], parallax ? [40, -40] : [0, 0]);

  return (
    <div
      ref={ref}
      className={`overflow-hidden rounded-2xl ${failedToLoad ? "bg-gradient-to-br from-secondary/30 to-primary/10" : ""}`}
    >
      {failedToLoad ? (
        <div className="flex min-h-[200px] items-center justify-center px-6 py-10 text-center text-sm text-primary/80">
          Nao foi possivel carregar esta imagem. Use JPG, PNG ou WebP para garantir compatibilidade.
        </div>
      ) : (
        <motion.img
          src={src}
          alt={alt}
          style={{ y: parallax ? y : 0 }}
          className={`transition-transform duration-700 hover:scale-[1.03] ${className}`}
          loading="lazy"
          onError={() => {
            setFailedToLoad(true);
          }}
        />
      )}
    </div>
  );
}
