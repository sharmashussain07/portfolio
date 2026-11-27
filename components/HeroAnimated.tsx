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
      <div className="meta mono hero-meta-anim">
        <span className="red">01 — INTRODUCTION</span>
        <span>{profile.role}</span>
        <span>{profile.location}</span>
      </div>

      <div className="hero-grid">
        <div className="hero-text">
          {/* Main Heading with line-by-line clip-mask reveal */}
          <h1 aria-label={`${profile.first} ${profile.last}`}>
            <span className="hero-title-line">
              <span>{profile.first}</span>
            </span>
            <span className="hero-title-line">
              <span>
                {profile.last}
                <span className="red">.</span>
              </span>
            </span>
          </h1>

          {/* Lead biography text */}
          <p className="lead hero-lead-anim">{profile.bio}</p>

          {/* Status badge with pulsing indicator */}
          <p className="status mono hero-status-anim">
            <span className="dot" aria-hidden="true" />
            {profile.currentStatus.toUpperCase()}
          </p>
        </div>

        {/* Profile portrait with scale, fade, and upward entrance */}
        <figure className="portrait hero-portrait-anim">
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
        </figure>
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
