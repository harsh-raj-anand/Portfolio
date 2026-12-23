import { AnimatePresence, motion } from 'motion/react';
import { Download, Menu, X } from 'lucide-react';
import { useEffect, useMemo, useRef, useState } from 'react';
import { siteConfig } from '../../config/site';
import { profileData } from '../../data/profile';
import { useActiveSection } from '../../hooks/useActiveSection';
import { MOTION_EASE, SPRING_NAV } from '../../animations/variants';
import { assetUrl, cn } from '../../utils/assetUrl';
import { GlassToggle } from './GlassToggle';
import { ThemeToggle } from './ThemeToggle';

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  const sectionIds = useMemo(() => siteConfig.navItems.map((item) => item.id), []);
  const activeId = useActiveSection(sectionIds);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!drawerOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeButtonRef.current?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setDrawerOpen(false);
        menuButtonRef.current?.focus();
      }
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [drawerOpen]);

  const handleCloseDrawer = () => {
    setDrawerOpen(false);
  };

  return (
    <header
      className={cn(
        'sticky top-0 z-40 transition-all duration-200',
        scrolled
          ? 'nav-backdrop border-b border-line'
          : 'bg-transparent border-b border-transparent',
      )}
    >
      <div className="mx-auto flex h-[4.25rem] max-w-6xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        {/* Brand */}
        <a
          href="#home"
          className="group inline-flex shrink-0 items-center gap-2.5 rounded-lg py-1 text-text-primary transition-colors hover:text-accent"
        >
          <span className="relative flex h-9 w-9 items-center justify-center rounded-xl bg-accent font-display text-base font-extrabold text-accent-on transition-transform duration-200 group-hover:scale-105">
            {profileData.monogram}
            <span
              className="absolute -bottom-0.5 -right-0.5 h-2.5 w-2.5 rounded-full border-2 border-bg-primary bg-bronze"
              aria-hidden="true"
            />
          </span>
          <span className="hidden font-display text-[0.95rem] font-bold tracking-tight sm:inline">
            {profileData.shortName}
          </span>
        </a>

        {/* Desktop Nav */}
        <nav aria-label="Primary navigation" className="hidden items-center gap-0.5 lg:flex">
          {siteConfig.navItems.map((item) => {
            const isActive = activeId === item.id;
            return (
              <a
                key={item.id}
                href={item.href}
                aria-current={isActive ? 'page' : undefined}
                className={cn(
                  'relative rounded-lg px-3 py-2 text-[0.86rem] font-medium transition-colors',
                  isActive ? 'text-accent' : 'text-text-secondary hover:text-text-primary',
                )}
              >
                {isActive && (
                  <motion.span
                    layoutId="desktop-nav-indicator"
                    transition={SPRING_NAV}
                    className="absolute inset-0 rounded-lg bg-accent-soft"
                  />
                )}
                <span className="relative z-10">{item.label}</span>
              </a>
            );
          })}
        </nav>

        {/* Actions */}
        <div className="flex shrink-0 items-center gap-2">
          <ThemeToggle variant="compact" />
          <GlassToggle variant="compact" />
          <a
            href={assetUrl(profileData.resume.filePath)}
            download={profileData.resume.downloadFilename}
            className="hidden h-10 items-center gap-2 rounded-xl bg-accent px-4 text-sm font-semibold text-accent-on transition-all hover:bg-accent-hover active:scale-[0.98] sm:inline-flex"
          >
            <Download className="h-4 w-4" aria-hidden="true" />
            <span>Resume</span>
          </a>
          <button
            ref={menuButtonRef}
            type="button"
            onClick={() => setDrawerOpen(true)}
            aria-expanded={drawerOpen}
            aria-controls="mobile-navigation-drawer"
            aria-label="Open navigation menu"
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-line bg-bg-secondary text-text-primary transition-colors hover:border-line-strong lg:hidden"
          >
            <Menu className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {drawerOpen && (
          <div
            className="fixed inset-0 z-50 lg:hidden"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation"
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={handleCloseDrawer}
              className="fixed inset-0 bg-black/45 backdrop-blur-[2px]"
              aria-hidden="true"
            />
            <motion.div
              id="mobile-navigation-drawer"
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ duration: 0.28, ease: MOTION_EASE }}
              className="fixed right-0 top-0 flex h-dvh w-[min(86vw,340px)] flex-col border-l border-line bg-bg-secondary p-5 shadow-2xl"
            >
              <div className="flex items-center justify-between border-b border-line pb-4">
                <div className="flex items-center gap-2.5">
                  <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-accent font-display text-sm font-extrabold text-accent-on">
                    {profileData.monogram}
                  </span>
                  <span className="font-display text-sm font-bold text-text-primary">
                    {profileData.shortName}
                  </span>
                </div>
                <button
                  ref={closeButtonRef}
                  type="button"
                  onClick={handleCloseDrawer}
                  aria-label="Close navigation menu"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-line bg-bg-tertiary text-text-primary transition-colors hover:border-line-strong"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>

              <nav
                aria-label="Mobile navigation"
                className="mt-4 flex flex-1 flex-col gap-1 overflow-y-auto"
              >
                {siteConfig.navItems.map((item) => {
                  const isActive = activeId === item.id;
                  return (
                    <a
                      key={item.id}
                      href={item.href}
                      onClick={handleCloseDrawer}
                      aria-current={isActive ? 'page' : undefined}
                      className={cn(
                        'flex items-center justify-between rounded-xl px-3.5 py-3 text-[0.95rem] font-medium transition-colors',
                        isActive
                          ? 'bg-accent-soft text-accent'
                          : 'text-text-secondary hover:bg-bg-tertiary hover:text-text-primary',
                      )}
                    >
                      <span>{item.label}</span>
                      {isActive && (
                        <span
                          className="h-1.5 w-1.5 rounded-full bg-accent"
                          aria-hidden="true"
                        />
                      )}
                    </a>
                  );
                })}
              </nav>

              <div className="mt-4 space-y-2.5 border-t border-line pt-4">
                <ThemeToggle variant="segmented" />
                <GlassToggle variant="row" />
                <a
                  href={assetUrl(profileData.resume.filePath)}
                  download={profileData.resume.downloadFilename}
                  onClick={handleCloseDrawer}
                  className="flex h-11 w-full items-center justify-center gap-2 rounded-xl bg-accent px-4 text-sm font-semibold text-accent-on transition-colors hover:bg-accent-hover"
                >
                  <Download className="h-4 w-4" aria-hidden="true" />
                  <span>Download Resume</span>
                </a>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </header>
  );
}
