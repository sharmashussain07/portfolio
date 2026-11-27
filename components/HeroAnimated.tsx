"use client";
import React from "react";
import { motion } from "motion/react";
import { easeEditorial, maskRevealVariants, portraitVariants } from "./animationVariants";
import { getAssetPath } from "@/data/portfolio";

interface Fact {
  label: string;
  value: string;
}

interface SocialLink {
  label: string;
  url: string;
}

interface HeroAnimatedProps {
  profile: {
    name: string;
    first: string;
    last: string;
    role: string;
    bio: string;
    location: string;
    currentStatus: string;
    portrait: string | null;
    resume: string | null;
    facts: Fact[];
  };
  social: SocialLink[];
}

export default function HeroAnimated({ profile, social }: HeroAnimatedProps) {
  const ext = { target: "_blank", rel: "noopener noreferrer" } as const;
  const linkAttrs = (u: string) => (u.startsWith("http") ? ext : {});

  return (
    <section id="about" className="hero">
      {/* 01 — INTRODUCTION top meta */}
      <motion.div
        className="meta mono"
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: easeEditorial, delay: 0.05 }}
      >
        <span className="red">01 — INTRODUCTION</span>
        <span>{profile.role}</span>
        <span>{profile.location}</span>
      </motion.div>

      <div className="hero-grid">
        <div className="hero-text">
          {/* Main Heading with line-by-line clip-mask reveal */}
          <h1 aria-label={`${profile.first} ${profile.last}`}>
            <span className="line-mask">
              <motion.span
                variants={maskRevealVariants}
                initial="hidden"
                animate="visible"
                custom={0.12}
              >
                {profile.first}
              </motion.span>
            </span>
            <span className="line-mask">
              <motion.span
                variants={maskRevealVariants}
                initial="hidden"
                animate="visible"
                custom={0.24}
              >
                {profile.last}
                <span className="red">.</span>
              </motion.span>
            </span>
          </h1>

          {/* Lead biography text */}
          <motion.p
            className="lead"
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: easeEditorial, delay: 0.45 }}
          >
            {profile.bio}
          </motion.p>

          {/* Status badge with pulsing indicator */}
          <motion.p
            className="status mono"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: easeEditorial, delay: 0.6 }}
          >
            <span className="dot" aria-hidden="true" />
            {profile.currentStatus.toUpperCase()}
          </motion.p>
        </div>

        {/* Profile portrait with scale, fade, and upward entrance */}
        <motion.figure
          className="portrait"
          variants={portraitVariants}
          initial="hidden"
          animate="visible"
        >
          {profile.portrait ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={getAssetPath(profile.portrait)}
              alt={`Portrait of ${profile.name}`}
            />
          ) : (
            <div className="initials" aria-hidden="true">
              SH
            </div>
          )}
        </motion.figure>
      </div>

      {/* Hero facts grid with staggered reveal */}
      <motion.dl
        className="facts"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.75, ease: easeEditorial, delay: 0.72 }}
      >
        {profile.facts.map((f, i) => (
          <motion.div
            key={f.label}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: easeEditorial, delay: 0.75 + i * 0.08 }}
          >
            <dt className="mono">{f.label}</dt>
            <dd>{f.value}</dd>
          </motion.div>
        ))}
      </motion.dl>

      {/* CTA buttons */}
      <motion.div
        className="cta mono"
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: easeEditorial, delay: 0.9 }}
      >
        <a className="btn solid" href="#work">
          SEE MY WORK ↓
        </a>
        {social.map((s) => (
          <a key={s.label} className="btn" href={s.url} {...linkAttrs(s.url)}>
            {s.label.toUpperCase()} ↗
          </a>
        ))}
        {profile.resume && (
          <a className="btn" href={getAssetPath(profile.resume)} {...ext}>
            RESUME ↗
          </a>
        )}
      </motion.div>
    </section>
  );
}
