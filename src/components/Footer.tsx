import { story } from '../data/story';
import { ArrowUpIcon, SparkleIcon } from './Icons';

const RIBBON = ['Karl loves LJ', '2026', 'Always', 'Here’s to us'] as const;

export function Footer() {
  const footer = story.footer;

  return (
    <footer className="footer">
      <div className="footer__ribbon" aria-hidden="true">
        <div className="footer__ribbon-row">
          {RIBBON.map((item, index) => (
            <span className="footer__ribbon-unit" key={item}>
              <span>{item}</span>
              {index < RIBBON.length - 1 ? <SparkleIcon className="footer__ribbon-star" /> : null}
            </span>
          ))}
        </div>
      </div>

      <div className="footer__inner">
        <div className="footer__top">
          <p className="footer__hand">{footer.hand}</p>
          <a href="#top" className="footer__replay">
            <ArrowUpIcon aria-hidden="true" />
            <span>{footer.topLabel}</span>
          </a>
        </div>

        <h2 className="footer__title">
          <span>{footer.titleLead}</span>{' '}
          <span className="footer__title-accent">{footer.titleAccent}</span>
        </h2>

        <div className="footer__bottom">
          <p className="footer__names">{footer.names}</p>
          <p className="footer__meta">{footer.meta}</p>
        </div>
      </div>
    </footer>
  );
}
