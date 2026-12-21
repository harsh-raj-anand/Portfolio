import type { NavItem } from '../types/portfolio';

export const siteConfig = {
  siteName: 'Harsh Raj Anand',
  siteTitle: 'Harsh Raj Anand — AI & ML Portfolio',
  siteUrl: (
    import.meta.env.VITE_SITE_URL || 'https://harsh-raj-anand.github.io/Portfolio/'
  ).replace(/\/?$/, '/'),
  copyrightYear: 2026,
  tagline:
    'B.Tech CSE (AI & ML) undergraduate exploring computer vision and Python engineering.',
  navItems: [
    { id: 'home', label: 'Home', href: '#home' },
    { id: 'about', label: 'About', href: '#about' },
    { id: 'skills', label: 'Skills', href: '#skills' },
    { id: 'projects', label: 'Projects', href: '#projects' },
    { id: 'training', label: 'Training', href: '#training' },
    { id: 'education', label: 'Education', href: '#education' },
    { id: 'certifications', label: 'Certifications', href: '#certifications' },
    { id: 'contact', label: 'Contact', href: '#contact' },
  ] satisfies NavItem[],
} as const;
