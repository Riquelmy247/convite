import { Church } from "lucide-react";
import weddingData from "../data/data";
import AnimatedSection from "./AnimatedSection";

function EventCard({ icon: Icon, data }) {
  return (
    <div className="rounded-2xl border border-secondary/30 bg-white p-8 shadow-sm transition-shadow hover:shadow-md">
      <div className="flex items-center gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-secondary/20">
          <Icon size={18} className="text-primary" />
        </div>
        <h3 className="font-display text-xl text-primary">{data.title}</h3>
      </div>

      <div className="mt-6 space-y-3">
        <p className="font-display text-lg text-primary/80">{data.venue}</p>
        <p className="font-body text-base leading-relaxed text-primary/60">
          {data.address}
        </p>
        <p className="font-body text-sm tracking-[0.2em] text-primary/50 uppercase">
          {data.time}
        </p>
      </div>
    </div>
  );
}

export default function EventDetails() {
  const { event } = weddingData;

  return (
    <AnimatedSection
      id="event"
      className="px-6 py-20 sm:py-28"
    >
      <div className="mx-auto max-w-lg">
        <EventCard icon={Church} data={event.ceremony} />
      </div>
    </AnimatedSection>
  );
}
