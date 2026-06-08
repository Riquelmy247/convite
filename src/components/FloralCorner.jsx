import { motion } from "framer-motion";

function FloralBranch({ className, flip = false }) {
  return (
    <svg
      viewBox="0 0 200 200"
      className={`${className} ${flip ? "scale-x-[-1]" : ""}`}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        d="M10 190 Q40 150 30 110 Q25 80 50 60 Q70 45 90 50"
        stroke="#A8C5A0"
        strokeWidth="1.5"
        fill="none"
        opacity="0.7"
      />
      <path
        d="M90 50 Q110 30 130 40 Q150 50 160 70"
        stroke="#2F4F3E"
        strokeWidth="1"
        fill="none"
        opacity="0.5"
      />
      <ellipse cx="50" cy="60" rx="12" ry="6" fill="#A8C5A0" opacity="0.4" transform="rotate(-30 50 60)" />
      <ellipse cx="70" cy="48" rx="10" ry="5" fill="#2F4F3E" opacity="0.25" transform="rotate(-20 70 48)" />
      <ellipse cx="90" cy="50" rx="11" ry="5.5" fill="#A8C5A0" opacity="0.35" transform="rotate(10 90 50)" />
      <ellipse cx="110" cy="38" rx="9" ry="4.5" fill="#A8C5A0" opacity="0.3" transform="rotate(-15 110 38)" />
      <ellipse cx="130" cy="42" rx="10" ry="5" fill="#2F4F3E" opacity="0.2" transform="rotate(20 130 42)" />
      <ellipse cx="150" cy="55" rx="8" ry="4" fill="#A8C5A0" opacity="0.35" transform="rotate(-10 150 55)" />
      <circle cx="30" cy="110" r="3" fill="#A8C5A0" opacity="0.5" />
      <circle cx="45" cy="85" r="2" fill="#2F4F3E" opacity="0.3" />
      <path
        d="M160 70 Q175 85 185 100 Q190 115 195 130"
        stroke="#A8C5A0"
        strokeWidth="1"
        fill="none"
        opacity="0.4"
      />
      <ellipse cx="175" cy="90" rx="7" ry="3.5" fill="#A8C5A0" opacity="0.3" transform="rotate(40 175 90)" />
    </svg>
  );
}

export default function FloralCorner({ position = "top-left" }) {
  const positions = {
    "top-left": "top-0 left-0",
    "top-right": "top-0 right-0",
    "bottom-left": "bottom-0 left-0",
    "bottom-right": "bottom-0 right-0",
  };

  const flip = position.includes("right");
  const rotate =
    position === "bottom-left"
      ? "rotate-180"
      : position === "bottom-right"
        ? "rotate-180 scale-x-[-1]"
        : "";

  return (
    <motion.div
      className={`pointer-events-none fixed z-10 ${positions[position]} ${rotate}`}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 1.5, delay: 0.5 }}
    >
      <FloralBranch
        className="h-32 w-32 sm:h-44 sm:w-44 md:h-56 md:w-56 opacity-60"
        flip={flip && !position.includes("bottom")}
      />
    </motion.div>
  );
}
