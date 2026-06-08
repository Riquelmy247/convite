import { useState } from "react";
import { motion } from "framer-motion";
import { MapPin, CheckCircle, Gift, Heart } from "lucide-react";
import weddingData from "../data/data";
import AnimatedSection from "./AnimatedSection";
import PixModal from "./PixModal";

const iconMap = {
  MapPin,
  CheckCircle,
  Gift,
  Heart,
};

export default function ActionCards() {
  const { actions, location, confirmation, giftList } = weddingData;
  const [pixOpen, setPixOpen] = useState(false);

  const handleClick = (id) => {
    switch (id) {
      case "location":
        window.open(location.mapsUrl, "_blank", "noopener,noreferrer");
        break;
      case "confirmation":
        window.open(confirmation.whatsappUrl, "_blank", "noopener,noreferrer");
        break;
      case "giftList":
        window.open(giftList.url, "_blank", "noopener,noreferrer");
        break;
      case "pix":
        setPixOpen(true);
        break;
      default:
        break;
    }
  };

  return (
    <>
      <AnimatedSection
        id="actions"
        className="bg-gradient-to-b from-secondary/10 to-white px-6 py-20 sm:py-28"
      >
        <div className="mx-auto max-w-5xl text-center">
          <h2 className="font-display text-3xl tracking-wide text-primary sm:text-4xl">
            {actions.title}
          </h2>
          <div className="mx-auto mt-4 h-px w-16 bg-secondary" />

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {actions.cards.map((card, index) => {
              const Icon = iconMap[card.icon];
              return (
                <motion.button
                  key={card.id}
                  onClick={() => handleClick(card.id)}
                  className="group flex flex-col items-center rounded-2xl border border-secondary/30 bg-white p-8 shadow-sm transition-all hover:border-secondary hover:shadow-md"
                  whileHover={{ y: -4 }}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                >
                  <div className="flex h-14 w-14 items-center justify-center rounded-full bg-secondary/20 transition-colors group-hover:bg-secondary/40">
                    <Icon size={24} className="text-primary" />
                  </div>
                  <h3 className="mt-5 font-display text-lg text-primary">
                    {card.title}
                  </h3>
                  <p className="mt-2 font-body text-sm leading-relaxed text-primary/50">
                    {card.description}
                  </p>
                </motion.button>
              );
            })}
          </div>
        </div>
      </AnimatedSection>

      <PixModal isOpen={pixOpen} onClose={() => setPixOpen(false)} />
    </>
  );
}
