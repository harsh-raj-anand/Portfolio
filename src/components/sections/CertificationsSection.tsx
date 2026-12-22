import { AnimatePresence, motion } from 'motion/react';
import { ExternalLink, Eye, Search, ShieldAlert, X } from 'lucide-react';
import { useMemo, useState } from 'react';
import { cardItemVariants, SPRING_NAV } from '../../animations/variants';
import { certificateCategories, certificationsData } from '../../data/certifications';
import type { CertificateCategory, CertificateItem } from '../../types/portfolio';
import { assetUrl, cn } from '../../utils/assetUrl';
import { SectionHeader } from '../common/SectionHeader';

interface CertificationsSectionProps {
  onSelectCertificate: (certificate: CertificateItem, orderedList: CertificateItem[]) => void;
}

export function CertificationsSection({ onSelectCertificate }: CertificationsSectionProps) {
  const [selectedCategory, setSelectedCategory] = useState<CertificateCategory>('All');
  const [query, setQuery] = useState('');
  const [sortBy, setSortBy] = useState<'newest' | 'title'>('newest');

  const filtered = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    const list = certificationsData.filter((cert) => {
      if (selectedCategory !== 'All' && cert.category !== selectedCategory) return false;
      if (!normalized) return true;
      return (
        cert.title.toLowerCase().includes(normalized) ||
        cert.issuer.toLowerCase().includes(normalized) ||
        cert.skills.some((skill) => skill.toLowerCase().includes(normalized)) ||
        (cert.credentialId?.toLowerCase().includes(normalized) ?? false)
      );
    });

    return [...list].sort((a, b) => {
      if (sortBy === 'title') {
        return a.title.localeCompare(b.title);
      }
      return b.sortDate.localeCompare(a.sortDate);
    });
  }, [selectedCategory, query, sortBy]);

  return (
    <section
      id="certifications"
      aria-labelledby="certifications-heading"
      className="border-t border-line bg-bg-tertiary/40 py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          id="certifications-heading"
          eyebrow="Certifications"
          title="Certifications &amp; coursework"
          description={`Proctored exams, internship programs, and technical courses across programming, machine learning, and soft skills (${certificationsData.length} total).`}
        />

        {/* Controls */}
        <div className="mb-8 space-y-4">
          <div
            className="flex flex-wrap gap-1.5"
            role="group"
            aria-label="Filter certificates by category"
          >
            {certificateCategories.map((category) => {
              const active = selectedCategory === category;
              const count =
                category === 'All'
                  ? certificationsData.length
                  : certificationsData.filter((c) => c.category === category).length;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setSelectedCategory(category)}
                  aria-pressed={active}
                  className={cn(
                    'relative inline-flex items-center gap-1.5 rounded-xl border px-3.5 py-2 text-xs font-semibold transition-colors sm:text-sm',
                    active
                      ? 'border-accent text-accent-on'
                      : 'border-line bg-bg-secondary text-text-secondary hover:border-line-strong hover:text-text-primary',
                  )}
                >
                  {active && (
                    <motion.span
                      layoutId="cert-category-pill"
                      transition={SPRING_NAV}
                      className="absolute inset-0 rounded-[11px] bg-accent"
                    />
                  )}
                  <span className="relative z-10">{category}</span>
                  <span
                    className={cn(
                      'relative z-10 rounded-full px-1.5 py-0.5 font-mono text-[0.68rem]',
                      active
                        ? 'bg-black/15 text-accent-on'
                        : 'bg-bg-tertiary text-text-secondary',
                    )}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="relative flex-1 sm:max-w-md">
              <Search
                className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-text-secondary"
                aria-hidden="true"
              />
              <input
                type="search"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Search title, issuer, skill, or ID…"
                aria-label="Search certificates"
                className="h-11 w-full rounded-xl border border-line bg-bg-secondary pl-10 pr-10 text-sm text-text-primary placeholder:text-text-secondary focus:border-accent focus:outline-none"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery('')}
                  aria-label="Clear search"
                  className="absolute right-2.5 top-1/2 inline-flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded-lg text-text-secondary hover:bg-bg-tertiary hover:text-text-primary"
                >
                  <X className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              )}
            </div>

            <div className="flex items-center justify-between gap-3 sm:justify-end">
              <span className="font-mono text-xs text-text-secondary" aria-live="polite">
                Showing {filtered.length} of {certificationsData.length}
              </span>
              <select
                value={sortBy}
                onChange={(event) => setSortBy(event.target.value as 'newest' | 'title')}
                aria-label="Sort certificates"
                className="h-11 rounded-xl border border-line bg-bg-secondary px-3 text-sm font-medium text-text-primary focus:border-accent focus:outline-none"
              >
                <option value="newest">Newest first</option>
                <option value="title">Title (A–Z)</option>
              </select>
            </div>
          </div>
        </div>

        {/* Grid */}
        {filtered.length === 0 ? (
          <div className="card-surface rounded-2xl p-10 text-center">
            <p className="font-display text-base font-bold text-text-primary">
              No matching certificates found
            </p>
            <p className="mt-1.5 text-sm text-text-secondary">
              Try clearing your search query or switching to another category.
            </p>
            <button
              type="button"
              onClick={() => {
                setQuery('');
                setSelectedCategory('All');
              }}
              className="mt-4 inline-flex h-10 items-center rounded-xl bg-accent px-4 text-sm font-semibold text-accent-on hover:bg-accent-hover"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <motion.div layout className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            <AnimatePresence mode="popLayout">
              {filtered.map((cert) => (
                <motion.article
                  layout
                  key={cert.id}
                  variants={cardItemVariants}
                  initial="hidden"
                  animate="visible"
                  exit="exit"
                  className="card-surface card-surface-interactive group flex flex-col overflow-hidden rounded-2xl"
                >
                  {/* Lazy thumbnail trigger */}
                  <div className="relative aspect-[4/3] w-full overflow-hidden border-b border-line bg-bg-tertiary">
                    <button
                      type="button"
                      onClick={() => onSelectCertificate(cert, filtered)}
                      className="block h-full w-full text-left focus-visible:outline-offset-[-3px]"
                      aria-label={`Preview ${cert.title}`}
                    >
                      <img
                        src={assetUrl(cert.thumbnailPath)}
                        alt={`Thumbnail of ${cert.title} certificate from ${cert.issuerShort}`}
                        width={960}
                        height={680}
                        loading="lazy"
                        decoding="async"
                        className="h-full w-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                      />
                    </button>
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 flex items-end justify-between bg-gradient-to-t from-black/45 via-transparent to-transparent p-3 opacity-0 transition-opacity duration-200 group-hover:opacity-100"
                    >
                      <span className="inline-flex items-center gap-1.5 rounded-lg bg-bg-secondary/95 px-2.5 py-1 text-xs font-semibold text-text-primary">
                        <Eye className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
                        Quick Preview
                      </span>
                    </div>
                    {cert.badge && (
                      <span className="pointer-events-none absolute right-2.5 top-2.5 rounded-full border border-bronze/40 bg-bg-secondary/95 px-2.5 py-0.5 font-mono text-[0.68rem] font-semibold text-bronze-text shadow-xs">
                        {cert.badge}
                      </span>
                    )}
                  </div>

                  <div className="flex flex-1 flex-col justify-between p-5">
                    <div>
                      <div className="flex items-center justify-between gap-2 text-xs">
                        <span className="font-mono font-medium text-bronze-text">
                          {cert.issuerShort}
                        </span>
                        <span className="shrink-0 font-mono text-[0.72rem] text-text-secondary">
                          {cert.issueDate}
                        </span>
                      </div>

                      <h3 className="mt-2 font-display text-[1rem] font-bold leading-snug text-text-primary">
                        {cert.title}
                      </h3>

                      {cert.credentialId && (
                        <p className="mt-2 truncate font-mono text-[0.72rem] text-text-secondary">
                          ID: <span className="text-text-primary">{cert.credentialId}</span>
                        </p>
                      )}

                      {cert.privacyNote && (
                        <p className="mt-2 inline-flex items-center gap-1.5 text-[0.72rem] text-bronze-text">
                          <ShieldAlert className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                          <span>Reg. no. hidden</span>
                        </p>
                      )}
                    </div>

                    <div className="mt-5 flex flex-wrap items-center gap-2 border-t border-line pt-3.5">
                      <button
                        type="button"
                        onClick={() => onSelectCertificate(cert, filtered)}
                        className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-accent px-3.5 text-xs font-semibold text-accent-on transition-colors hover:bg-accent-hover"
                      >
                        <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>View</span>
                      </button>

                      {cert.verificationUrl && (
                        <a
                          href={cert.verificationUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-bronze/40 bg-bronze-soft px-3 text-xs font-semibold text-bronze-text transition-colors hover:border-bronze"
                        >
                          <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Verify</span>
                        </a>
                      )}
                    </div>
                  </div>
                </motion.article>
              ))}
            </AnimatePresence>
          </motion.div>
        )}
      </div>
    </section>
  );
}
