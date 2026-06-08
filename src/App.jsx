import { useState, useEffect } from "react";
import { AnimatePresence } from "framer-motion";
import weddingData from "./data/data";
import LoadingScreen from "./components/LoadingScreen";
import Navbar from "./components/Navbar";
import BottomNav from "./components/BottomNav";
import Hero from "./components/Hero";
import Countdown from "./components/Countdown";
import Story from "./components/Story";
import PhotoSections from "./components/PhotoSections";
import ActionCards from "./components/ActionCards";
import EventDetails from "./components/EventDetails";
import Footer from "./components/Footer";
import BackToTop from "./components/BackToTop";
import FloralCorner from "./components/FloralCorner";

export default function App() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    document.title = weddingData.seo.title;

    const timer = setTimeout(() => setLoading(false), 2200);
    return () => clearTimeout(timer);
  }, []);

  return (
    <>
      <AnimatePresence mode="wait">
        {loading && <LoadingScreen key="loading" />}
      </AnimatePresence>

      {!loading && (
        <>
          <FloralCorner position="top-left" />
          <FloralCorner position="top-right" />
          <FloralCorner position="bottom-left" />
          <FloralCorner position="bottom-right" />

          <Navbar />
          <BottomNav />
          <main className="pb-20 md:pb-0">
            <Hero />
            <Countdown />
            <Story />
            <PhotoSections />
            <ActionCards />
            <EventDetails />
          </main>
          <Footer />
          <BackToTop />
        </>
      )}
    </>
  );
}
