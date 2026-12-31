import { useEffect, useState } from 'react';
import { story } from '../data/story';
import { ArrowRightIcon, HeartIcon } from './Icons';

const LINKS = [
  { href: '#year', label: 'Our year' },
  { href: '#film', label: 'On film' },
  { href: '#little-things', label: 'Little things' },
  { href: '#letter', label: 'The letter' },
] as const;

export function Header() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header className={`site-header ${scrolled ? 'is-stuck' : ''}`}>
      <a href="#top" className="brand" aria-label={`${story.names.himShort} and ${story.names.herShort} — back to the top`}>
        <span className="brand__letter">K</span>
        <HeartIcon className="brand__heart" filled />
        <span className="brand__letter">L</span>
      </a>

      <nav className="site-nav" aria-label="Story sections">
        {LINKS.map((link) => (
          <a key={link.href} href={link.href} className="site-nav__link">
            {link.label}
          </a>
        ))}
      </nav>

      <a href="#letter" className="header-cta">
        <span>Read my letter</span>
        <ArrowRightIcon />
      </a>
    </header>
  );
}
