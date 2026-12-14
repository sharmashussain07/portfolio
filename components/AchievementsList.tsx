"use client";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { getAssetPath, type Achievement } from "@/data/portfolio";
import MotionReveal from "./MotionReveal";
import { easeEditorial } from "./animationVariants";

export default function AchievementsList({ items }: { items: Achievement[] }) {
  const [selected, setSelected] = useState<Achievement | null>(null);

  useEffect(() => {
    if (!selected) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelected(null);
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [selected]);

  return (
    <>
      <div className="awards-list">
        {items.map((a, i) => (
          <MotionReveal key={a.event} delay={i * 0.08}>
            <div className="award">
              <div className="big red">{a.headline}</div>
              <div className="award-card">
                <div className="mono muted award-meta">
                  {(a.category || a.event).toUpperCase()}
                  {a.date ? ` — ${a.date.toUpperCase()}` : ""}
                </div>

                {a.image && (
                  <button
                    type="button"
                    className="award-photo"
                    onClick={() => setSelected(a)}
                    aria-label={`Open larger view of ${a.event}`}
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={getAssetPath(a.image)}
                      alt={a.imageAlt || `${a.event} — ${a.result}`}
                      loading="lazy"
                    />
                    <span className="photo-zoom mono" aria-hidden="true">
                      VIEW FULL ↗
                    </span>
                  </button>
                )}

                <span className="badge mono">{a.badge || "WINNER"}</span>
                <h3>{a.category === "Competition / Achievement" ? a.event : `${a.event} — ${a.result}`}</h3>
                {a.description && <p className="muted">{a.description}</p>}
              </div>
            </div>
          </MotionReveal>
        ))}
      </div>

      <AnimatePresence>
        {selected && selected.image && (
          <motion.div
            className="lightbox-backdrop"
            role="dialog"
            aria-modal="true"
            aria-label={selected.event}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2, ease: easeEditorial }}
            onClick={() => setSelected(null)}
          >
            <motion.div
              className="lightbox-panel"
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              transition={{ duration: 0.25, ease: easeEditorial }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="lightbox-bar">
                <span className="mono lightbox-title">
                  {selected.badge || selected.result} — {selected.event}
                </span>
                <button
                  type="button"
                  className="lightbox-close mono"
                  onClick={() => setSelected(null)}
                  autoFocus
                >
                  CLOSE ✕
                </button>
              </div>
              <div className="lightbox-img-wrap">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={getAssetPath(selected.image)}
                  alt={selected.imageAlt || `${selected.event} — ${selected.result}`}
                />
              </div>
              {selected.description && <p className="lightbox-cap muted">{selected.description}</p>}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
