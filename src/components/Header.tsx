import { useEffect, useState } from 'react';

const LINKS = [
  { href: '#ch-01', label: 'Keepsakes', className: 'site-nav__link--keepsakes' },
  { href: '#letter', label: 'The envelope', className: '' },
  { href: '#us', label: 'The heart', className: '' },
] as const;

export function Header() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header className={`site-header ${scrolled ? 'is-stuck' : ''}`}>
      <a href="#top" className="brand" aria-label="Alaala 2026 — back to the top">
        <span className="brand__mark" aria-hidden="true">
          <span />
        </span>
        <span className="brand__name">
          Alaala <span className="brand__year">2026</span>
        </span>
      </a>

      <nav className="site-nav" aria-label="Story sections">
        {LINKS.map((link) => (
          <a key={link.href} href={link.href} className={`site-nav__link ${link.className}`}>
            {link.label}
          </a>
        ))}
      </nav>
    </header>
  );
}
