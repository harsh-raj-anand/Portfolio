import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import App from '../../src/App';
import { certificationsData } from '../../src/data/certifications';
import { projectsData } from '../../src/data/projects';
import { assetUrl } from '../../src/utils/assetUrl';

describe('Portfolio core data and utility checks', () => {
  it('resolves public assets relative to Vite BASE_URL without duplicate slashes', () => {
    expect(assetUrl('/resume/Harsh-Raj-Anand-Resume.pdf')).toMatch(
      /resume\/Harsh-Raj-Anand-Resume\.pdf$/,
    );
    expect(assetUrl('images/profile/harsh-raj-anand-800.webp')).not.toContain('//images');
  });

  it('contains 6 unique certificates with no duplicate IDs or fabricated URLs', () => {
    expect(certificationsData).toHaveLength(6);
    const ids = new Set(certificationsData.map((c) => c.id));
    expect(ids.size).toBe(6);

    const verifiedUrls = certificationsData.filter((c) => Boolean(c.verificationUrl));
    expect(verifiedUrls).toHaveLength(4);
    for (const cert of verifiedUrls) {
      expect(cert.verificationUrl).toMatch(/^https:\/\//);
    }
  });

  it('does not contain sensitive private data in public data modules', () => {
    const serialized = JSON.stringify({ certificationsData, projectsData });
    expect(serialized).not.toContain('99393');
    expect(serialized).not.toContain('813101');
    expect(serialized).not.toContain('23157128029');
  });
});

describe('Portfolio UI interactions', () => {
  it('renders hero identity, navigation, and verified sections', () => {
    render(<App />);
    expect(
      screen.getByRole('heading', { level: 1, name: /Harsh Raj Anand/i }),
    ).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /Skip to main content/i })).toBeInTheDocument();
    expect(
      screen.getByRole('heading', { level: 3, name: /Real-Time Object Detection System/i }),
    ).toBeInTheDocument();
    expect(screen.getByText(/Showing 6 of 6/i)).toBeInTheDocument();
  });

  it('filters projects by category', async () => {
    const user = userEvent.setup();
    render(<App />);

    await user.click(screen.getByRole('button', { name: 'Machine Learning' }));
    expect(
      screen.getByRole('heading', { level: 3, name: /Handwritten Digit Recognition System/i }),
    ).toBeInTheDocument();
    await waitFor(() => {
      expect(
        screen.queryByRole('heading', {
          level: 3,
          name: /Real-Time Object Detection System/i,
        }),
      ).not.toBeInTheDocument();
    });

    await user.click(screen.getByRole('button', { name: 'All' }));
    expect(
      screen.getByRole('heading', { level: 3, name: /Real-Time Object Detection System/i }),
    ).toBeInTheDocument();
  });

  it('filters and searches certificates accurately', async () => {
    const user = userEvent.setup();
    render(<App />);

    await user.click(screen.getByRole('button', { name: /Internship & Training\s*2/i }));
    expect(screen.getByText(/Showing 2 of 6/i)).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: /All\s*6/i }));
    const searchInput = screen.getByRole('searchbox', { name: /Search certificates/i });
    await user.type(searchInput, 'EzyIntern');
    expect(screen.getByText(/Showing 1 of 6/i)).toBeInTheDocument();
  });

  it('toggles light/dark theme modes and liquid glass preference in localStorage', async () => {
    const user = userEvent.setup();
    localStorage.clear();
    render(<App />);

    const toggle = screen.getByTestId('theme-toggle');
    // Starts in light (jsdom matchMedia returns false) -> dark -> light
    expect(document.documentElement.getAttribute('data-theme')).toBe('light');
    await user.click(toggle);
    expect(localStorage.getItem('hra-portfolio-theme')).toBe('dark');
    expect(document.documentElement.getAttribute('data-theme')).toBe('dark');

    await user.click(toggle);
    expect(localStorage.getItem('hra-portfolio-theme')).toBe('light');
    expect(document.documentElement.getAttribute('data-theme')).toBe('light');

    const glassToggle = screen.getByTestId('glass-toggle');
    expect(document.documentElement.getAttribute('data-glass')).toBe('off');
    await user.click(glassToggle);
    expect(localStorage.getItem('hra-portfolio-glass')).toBe('on');
    expect(document.documentElement.getAttribute('data-glass')).toBe('on');

    await user.click(glassToggle);
    expect(localStorage.getItem('hra-portfolio-glass')).toBe('off');
    expect(document.documentElement.getAttribute('data-glass')).toBe('off');
  });
});
