import { ArrowUp } from 'lucide-react';
import { siteConfig } from '../../config/site';
import { profileData } from '../../data/profile';
import { socialLinks } from '../../data/socials';
import { SocialIcon } from '../common/SocialIcons';

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="border-t border-line bg-bg-secondary">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-8 md:flex-row md:items-start md:justify-between">
          <div className="max-w-sm">
            <a href="#home" className="inline-flex items-center gap-2.5 text-text-primary">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-accent font-display text-sm font-extrabold text-accent-on">
                {profileData.monogram}
              </span>
              <span className="font-display text-base font-bold">{profileData.name}</span>
            </a>
            <p className="mt-3 text-sm leading-relaxed text-text-secondary">
              {siteConfig.tagline}
            </p>
          </div>

          <nav
            aria-label="Footer navigation"
            className="flex flex-wrap gap-x-5 gap-y-2.5 text-sm lg:flex-nowrap lg:pt-1"
          >
            {siteConfig.navItems.slice(1).map((item) => (
              <a
                key={item.id}
                href={item.href}
                className="editorial-link whitespace-nowrap text-text-secondary transition-colors hover:text-accent"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2.5">
            {socialLinks.map((social) => (
              <a
                key={social.id}
                href={social.href}
                target={social.external ? '_blank' : undefined}
                rel={social.external ? 'noopener noreferrer' : undefined}
                aria-label={social.label}
                className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-line bg-bg-primary text-text-secondary transition-colors hover:border-accent hover:text-accent"
              >
                <SocialIcon kind={social.icon} className="h-[18px] w-[18px]" />
              </a>
            ))}
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-4 border-t border-line pt-6 text-xs text-text-secondary sm:flex-row sm:items-center">
          <p>
            © {siteConfig.copyrightYear} {profileData.name}. Designed &amp; built with React
            and TypeScript.
          </p>
          <button
            type="button"
            onClick={scrollToTop}
            className="inline-flex items-center gap-1.5 rounded-lg border border-line bg-bg-primary px-3 py-2 font-medium text-text-primary transition-colors hover:border-accent hover:text-accent"
          >
            <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Back to top</span>
          </button>
        </div>
      </div>
    </footer>
  );
}
