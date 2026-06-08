import { motion, AnimatePresence } from "framer-motion";
import { X, Copy, Check } from "lucide-react";
import { useState } from "react";
import weddingData from "../data/data";

export default function PixModal({ isOpen, onClose }) {
  const { pix } = weddingData;
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(pix.key);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      /* clipboard unavailable */
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="fixed inset-0 z-[60] flex items-center justify-center px-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <motion.div
            className="absolute inset-0 bg-primary/40 backdrop-blur-sm"
            onClick={onClose}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          />

          <motion.div
            className="relative w-full max-w-md rounded-3xl bg-white p-8 shadow-2xl"
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            transition={{ type: "spring", damping: 25, stiffness: 300 }}
          >
            <button
              onClick={onClose}
              className="absolute top-4 right-4 text-primary/40 transition-colors hover:text-primary"
              aria-label={pix.closeButton}
            >
              <X size={20} />
            </button>

            <h3 className="font-display text-center text-2xl text-primary">
              {pix.modalTitle}
            </h3>
            <div className="mx-auto mt-4 h-px w-12 bg-secondary" />

            <div className="mt-8 text-center">
              <p className="font-body text-sm tracking-widest text-primary/50 uppercase">
                {pix.beneficiaryLabel}
              </p>
              <p className="mt-1 font-display text-xl text-primary">
                {pix.beneficiary}
              </p>
            </div>

            <div className="mt-6 flex justify-center">
              <div className="rounded-2xl border border-secondary/30 p-4">
                <img
                  src={pix.qrCode}
                  alt={pix.qrCodeAlt}
                  className="h-40 w-40"
                />
              </div>
            </div>

            <div className="mt-6 rounded-xl bg-secondary/10 px-4 py-3 text-center">
              <p className="font-body text-sm text-primary/50">{pix.keyLabel}</p>
              <p className="mt-1 font-body text-base break-all text-primary">
                {pix.key}
              </p>
            </div>

            <button
              onClick={handleCopy}
              className="mt-6 flex w-full items-center justify-center gap-2 rounded-full bg-primary py-3 font-body text-sm tracking-wider text-white transition-all hover:bg-primary/90"
            >
              {copied ? <Check size={16} /> : <Copy size={16} />}
              {copied ? pix.copySuccess : pix.copyButton}
            </button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
