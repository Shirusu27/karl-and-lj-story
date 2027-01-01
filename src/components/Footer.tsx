import { story } from '../data/story';
import { ArrowUpIcon, HeartIcon } from './Icons';

export function Footer() {
  const footer = story.footer;

  return (
    <footer className="footer">
      <div className="footer__inner">
        <div className="footer__top">
          <p className="footer__hand">{footer.hand}</p>
          <a href="#top" className="footer__replay">
            <ArrowUpIcon aria-hidden="true" />
            <span>{footer.replay}</span>
          </a>
        </div>

        <p className="footer__identity">
          <span>{footer.identityLead}</span>{' '}
          <span>{footer.identityTail}</span>{' '}
          <span className="footer__identity-accent">{footer.identityAccent}</span>
        </p>

        <div className="footer__bottom">
          <div className="footer__copy">
            <p className="footer__note">{footer.note}</p>
            <p className="footer__still">
              <HeartIcon filled aria-hidden="true" />
              {footer.still}
            </p>
          </div>

          <p className="footer__meta">
            <span>{footer.metaDate}</span>
            <span>{footer.metaMade}</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
