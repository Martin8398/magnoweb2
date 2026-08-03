"use client";

import { AnimatePresence, motion } from "framer-motion";
import Image from "next/image";
import { useEffect, useState } from "react";
import { createPortal } from "react-dom";

interface Props {
  open: boolean;
  image: string;
  title: string;
  onClose: () => void;
  onNext: () => void;
  onPrev: () => void;
}

export default function GalleryLightbox({
  open,
  image,
  title,
  onClose,
  onNext,
  onPrev,
}: Props) {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!open) return;

    const originalOverflow = document.body.style.overflow;

    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = originalOverflow;
    };
  }, [open]);

  if (!mounted) return null;

  return createPortal(
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[99999] flex items-center justify-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        >
          {/* Overlay */}
          <div className="absolute inset-0 bg-black/80 backdrop-blur-sm" />

          {/* Cerrar */}
          <button
            onClick={(e) => {
              e.stopPropagation();
              onClose();
            }}
            className="
              fixed
              top-6
              right-6
              z-[100000]

              w-11
              h-11

              rounded-full

              border
              border-[#eb5047]

              text-[#eb5047]

              flex
              items-center
              justify-center

              transition-all
              duration-300

              hover:bg-[#eb5047]
              hover:text-white
            "
          >
            ✕
          </button>

          {/* Flecha izquierda */}
          <button
            onClick={(e) => {
              e.stopPropagation();
              onPrev();
            }}
            className="
              fixed
              left-8
              top-1/2
              -translate-y-1/2
              z-[100000]
            "
          >
            <svg
              width="55"
              height="55"
              viewBox="0 0 40 40"
              fill="none"
              stroke="#eb5047"
            >
              <path
                d="M25 8 L13 20 L25 32"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>

          {/* Flecha derecha */}
          <button
            onClick={(e) => {
              e.stopPropagation();
              onNext();
            }}
            className="
              fixed
              right-8
              top-1/2
              -translate-y-1/2
              z-[100000]
            "
          >
            <svg
              width="55"
              height="55"
              viewBox="0 0 40 40"
              fill="none"
              stroke="#eb5047"
            >
              <path
                d="M15 8 L27 20 L15 32"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>

          {/* Imagen */}
          <motion.div
            onClick={(e) => e.stopPropagation()}
            initial={{ scale: 0.92 }}
            animate={{ scale: 1 }}
            exit={{ scale: 0.92 }}
            transition={{
              type: "spring",
              stiffness: 220,
              damping: 24,
            }}
            className="
              relative
              w-full
              max-w-6xl
              h-[85vh]
              px-10
            "
          >
            <Image
              src={image}
              alt={title}
              fill
              priority
              sizes="100vw"
              className="object-contain"
            />
          </motion.div>

          {/* Título */}
          <div
            className="
              fixed
              bottom-0
              left-0
              right-0

              p-8

              bg-gradient-to-t
              from-black/70
              to-transparent

              z-[100000]
            "
          >
            <h3 className="text-white text-2xl md:text-3xl font-light">
              {title}
            </h3>
          </div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body
  );
}