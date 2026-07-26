"use client";

import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
import { useEffect } from "react";
import type { MovieTrailer } from "@/types";

function youtubeEmbed(url: string) {
  const match = url.match(/(?:[?&]v=|youtu\.be\/|youtube\.com\/embed\/)([A-Za-z0-9_-]+)/);
  return match ? `https://www.youtube.com/embed/${match[1]}?autoplay=0&rel=0&playsinline=1` : "";
}

export function TrailerModal({
  open,
  onClose,
  trailer,
  trailerUrl = "",
  title,
}: {
  open: boolean;
  onClose: () => void;
  trailer?: MovieTrailer | null;
  trailerUrl?: string;
  title: string;
}) {
  const embed = trailer?.embedUrl ?? youtubeEmbed(trailerUrl);

  useEffect(() => {
    if (!open) return;

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") onClose();
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [onClose, open]);

  return (
    <AnimatePresence>
      {open ? (
        <motion.div
          className="fixed inset-0 z-[80] grid place-items-center bg-black/82 px-4 backdrop-blur-sm"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          role="dialog"
          aria-modal="true"
          aria-label={`${title} trailer`}
          onClick={onClose}
        >
          <motion.div
            className="relative w-full max-w-4xl overflow-hidden rounded-2xl bg-century-panel shadow-glow"
            initial={{ opacity: 0, scale: 0.96, y: 14 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: -10 }}
            transition={{ duration: 0.2, ease: [0.23, 1, 0.32, 1] }}
            onClick={(event) => event.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-white/10 px-5 py-4">
              <h2 className="font-heading text-lg font-bold text-white">{title}</h2>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close trailer"
                className="grid size-10 place-items-center rounded-full bg-white/[0.08] text-white transition-[background-color,scale] duration-150 active:scale-[0.96]"
              >
                <X className="size-5" aria-hidden="true" />
              </button>
            </div>
            {embed ? (
              <div className="aspect-video bg-black">
                <iframe
                  src={embed}
                  title={trailer?.name ? `${title}: ${trailer.name}` : `${title} trailer`}
                  allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  className="h-full w-full"
                />
              </div>
            ) : (
              <div className="grid min-h-[320px] place-items-center px-6 text-center">
                <div>
                  <p className="font-heading text-2xl font-bold text-white">Trailer coming soon.</p>
                  <p className="mt-3 max-w-md text-sm leading-6 text-century-muted">
                    This demo keeps the modal ready while the official trailer URL is added.
                  </p>
                </div>
              </div>
            )}
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
