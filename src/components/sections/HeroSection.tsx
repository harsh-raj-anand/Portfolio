import { motion } from 'motion/react';
import { ArrowDownRight, Download, Eye, Mail, MapPin } from 'lucide-react';
import {
  heroItemVariants,
  heroStagger,
  portraitRevealVariants,
} from '../../animations/variants';
import { profileData } from '../../data/profile';
import { socialLinks } from '../../data/socials';
import { assetUrl } from '../../utils/assetUrl';
import { FloatingGeometry, type GeometrySlot } from '../common/FloatingGeometry';
import { SocialIcon } from '../common/SocialIcons';

const HERO_CUBE_SLOTS: GeometrySlot[] = [
  { top: '6%', right: '5%', scale: 0.96 },
  { top: '12%', left: '4%', scale: 0.85 },
  { bottom: '10%', right: '6%', scale: 0.9 },
  { bottom: '14%', left: '44%', scale: 0.78 },
];

export function HeroSection() {
  const profileSocials = socialLinks.filter((s) => s.id !== 'email');

  return (
    <section
      id="home"
      aria-labelledby="hero-heading"
      className="relative overflow-x-clip pb-16 pt-10 sm:pb-24 sm:pt-14 lg:pb-28 lg:pt-20"
    >
      {/* Subtle randomized 3D geometric accent */}
      <FloatingGeometry
        variant="cube"
        slots={HERO_CUBE_SLOTS}
        className="absolute z-0 opacity-60 sm:opacity-85"
      />

      <div className="relative z-10 mx-auto grid max-w-6xl grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-[minmax(0,1.25fr)_minmax(280px,0.85fr)] lg:gap-14 lg:px-8">
        {/* Left copy */}
        <motion.div
          variants={heroStagger}
          initial="hidden"
          animate="visible"
          className="min-w-0"
        >
          <motion.div
            variants={heroItemVariants}
            className="mb-6 flex flex-wrap items-center gap-3"
          >
            <span className="inline-flex items-center gap-2 rounded-full border border-accent/25 bg-accent-soft px-3.5 py-1.5 text-xs font-semibold text-accent">
              <span className="h-2 w-2 rounded-full bg-accent" aria-hidden="true" />
              {profileData.statusBadge}
            </span>
            <span className="inline-flex items-center gap-1.5 font-mono text-xs text-text-secondary">
              <MapPin className="h-3.5 w-3.5 text-bronze-text" aria-hidden="true" />
              {profileData.location}
            </span>
          </motion.div>

          <motion.h1
            id="hero-heading"
            variants={heroItemVariants}
            className="font-display text-[clamp(2.4rem,6vw,4.35rem)] font-extrabold leading-[1.04] tracking-[-0.035em] text-text-primary"
          >
            {profileData.name}
          </motion.h1>

          <motion.p
            variants={heroItemVariants}
            className="mt-4 font-display text-[clamp(1.1rem,2.3vw,1.4rem)] font-semibold leading-snug text-accent"
          >
            {profileData.headline}
          </motion.p>

          <motion.p
            variants={heroItemVariants}
            className="mt-5 max-w-xl text-base leading-[1.7] text-text-secondary sm:text-[1.05rem]"
          >
            {profileData.summary}
          </motion.p>

          {/* Primary CTAs */}
          <motion.div
            variants={heroItemVariants}
            className="mt-8 flex flex-wrap items-center gap-3"
          >
            <a
              href="#projects"
              className="inline-flex h-11 items-center gap-2 rounded-xl bg-accent px-5 text-sm font-semibold text-accent-on transition-all hover:bg-accent-hover active:scale-[0.98]"
            >
              <span>View Projects</span>
              <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
            </a>

            <a
              href={assetUrl(profileData.resume.filePath)}
              download={profileData.resume.downloadFilename}
              className="inline-flex h-11 items-center gap-2 rounded-xl border border-line bg-bg-secondary px-5 text-sm font-semibold text-text-primary transition-all hover:border-accent hover:text-accent active:scale-[0.98]"
            >
              <Download className="h-4 w-4" aria-hidden="true" />
              <span>Download Resume</span>
            </a>

            <a
              href="#contact"
              className="inline-flex h-11 items-center gap-2 rounded-xl border border-line bg-bg-primary px-4 text-sm font-medium text-text-primary transition-colors hover:border-line-strong hover:text-accent"
            >
              <Mail className="h-4 w-4" aria-hidden="true" />
              <span>Contact Me</span>
            </a>
          </motion.div>

          {/* Secondary links */}
          <motion.div
            variants={heroItemVariants}
            className="mt-7 flex flex-wrap items-center gap-5 border-t border-line pt-6"
          >
            <div className="flex items-center gap-2.5">
              {profileSocials.map((social) => (
                <a
                  key={social.id}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  className="inline-flex h-10 items-center gap-2 rounded-xl border border-line bg-bg-secondary px-3.5 text-sm font-medium text-text-primary transition-colors hover:border-accent hover:text-accent"
                >
                  <SocialIcon kind={social.icon} className="h-4 w-4" />
                  <span>{social.label}</span>
                </a>
              ))}
            </div>

            <a
              href={assetUrl(profileData.resume.filePath)}
              target="_blank"
              rel="noopener noreferrer"
              className="editorial-link text-sm font-medium text-text-secondary transition-colors hover:text-accent"
            >
              <Eye className="h-4 w-4" aria-hidden="true" />
              <span>View Resume</span>
            </a>
          </motion.div>
        </motion.div>

        {/* Right portrait card */}
        <motion.div
          variants={portraitRevealVariants}
          initial="hidden"
          animate="visible"
          className="mx-auto w-full max-w-[340px] sm:max-w-[390px] lg:ml-auto lg:mr-0"
        >
          <div className="relative">
            {/* Subtle bronze corner frame accent */}
            <div
              className="pointer-events-none absolute -bottom-3 -right-3 h-full w-full rounded-[1.75rem] border border-bronze/45"
              aria-hidden="true"
            />
            <div className="card-surface relative overflow-hidden rounded-[1.6rem] p-2.5">
              <div className="overflow-hidden rounded-[1.15rem] bg-bg-tertiary">
                <picture>
                  <source
                    type="image/webp"
                    srcSet={`${assetUrl(profileData.portrait.webp480)} 480w, ${assetUrl(profileData.portrait.webp800)} 800w`}
                    sizes="(max-width: 640px) 340px, 390px"
                  />
                  <img
                    src={assetUrl(profileData.portrait.jpg800)}
                    alt={profileData.portrait.alt}
                    width={800}
                    height={800}
                    loading="eager"
                    fetchPriority="high"
                    className="aspect-square h-full w-full object-cover object-top"
                  />
                </picture>
              </div>
              <div className="mt-2.5 flex items-center justify-between gap-3 px-2 py-1.5">
                <div className="min-w-0">
                  <p className="font-mono text-[0.7rem] uppercase tracking-[0.12em] text-text-secondary">
                    B.Tech CSE · AI &amp; ML
                  </p>
                  <p className="truncate text-sm font-semibold text-text-primary">
                    BPMCE Madhepura
                  </p>
                </div>
                <span className="shrink-0 rounded-full border border-bronze/40 bg-bronze-soft px-2.5 py-1 font-mono text-[0.72rem] font-medium text-bronze-text">
                  {profileData.highlights
                    .find((h) => h.label === 'CGPA')
                    ?.value.replace(' / 10', '') ?? '7.57'}{' '}
                  CGPA
                </span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
