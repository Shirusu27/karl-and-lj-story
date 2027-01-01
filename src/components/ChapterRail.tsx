import { useEffect, useState } from 'react';
import { story } from '../data/story';

/** A slim keepsake index on the right edge; lights up whichever chapter is in view. */
export function ChapterRail() {
  const [active, setActive] = useState(story.chapters[0]?.number ?? '01');

  useEffect(() => {
    const sections = Array.from(document.querySelectorAll<HTMLElement>('.chapter[data-chapter]'));
    if (!sections.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        const number = visible?.target.getAttribute('data-chapter');
        if (number) setActive(number);
      },
      { rootMargin: '-40% 0px -40% 0px', threshold: 0 },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  return (
    <nav className="chapter-rail" aria-label="Keepsake chapters">
      <ol>
        {story.chapters.map((chapter) => {
          const isActive = active === chapter.number;
          return (
            <li key={chapter.id}>
              <a
                href={`#ch-${chapter.number}`}
                className={isActive ? 'is-active' : undefined}
                aria-current={isActive ? 'location' : undefined}
              >
                <span className="chapter-rail__tag">
                  <span className="chapter-rail__num">{chapter.number}</span>
                  <span className="chapter-rail__label">{chapter.tag}</span>
                </span>
                <span className="chapter-rail__dot" aria-hidden="true" />
              </a>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
