import { Home, Clock, Heart, Info, MapPin } from "lucide-react";
import weddingData from "../data/data";

const iconMap = {
  Home,
  Clock,
  Heart,
  Info,
  MapPin,
};

export default function BottomNav() {
  const { navbar } = weddingData;

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <nav className="fixed right-0 bottom-0 left-0 z-50 border-t border-secondary/30 bg-white/95 backdrop-blur-md md:hidden">
      <div className="mx-auto flex max-w-lg items-stretch justify-around px-2 py-2 pb-[max(0.5rem,env(safe-area-inset-bottom))]">
        {navbar.links.map((link) => {
          const Icon = iconMap[link.icon];
          return (
            <button
              key={link.id}
              onClick={() => scrollTo(link.id)}
              className="flex flex-1 flex-col items-center gap-1 px-1 py-1 text-primary/60 transition-colors active:text-primary"
            >
              <Icon size={20} strokeWidth={1.5} />
              <span className="font-body text-[10px] tracking-wide">{link.label}</span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}
