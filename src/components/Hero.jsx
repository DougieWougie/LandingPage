import introHtml from '../content/intro.md';
import { GitHubIcon, LinkedInIcon } from './icons';
import { BlogCta } from './BlogCta';
import './Hero.css';

export function Hero() {
  return (
    <section id="top" className="hero">
      <div className="hero__container">
        <div className="hero__content">
          <p className="hero__kicker">Scotland · Architecture · Software</p>

          <h1 className="hero__name">
            <span className="hero__name-line">Dougie</span>
            <span className="hero__name-line hero__name-line--accent">Richardson</span>
          </h1>

          {/* Content is repo-owned markdown rendered to HTML at build time */}
          <div className="hero__intro" dangerouslySetInnerHTML={{ __html: introHtml }} />

          <div className="hero__actions">
            <BlogCta />

            <div className="hero__social-links">
              <a
                href="https://github.com/DougieWougie"
                className="hero__social-link"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub profile"
              >
                <GitHubIcon size={18} />
                <span>GitHub</span>
              </a>
              <a
                href="https://www.linkedin.com/in/dougie-richardson/"
                className="hero__social-link"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn profile"
              >
                <LinkedInIcon size={18} />
                <span>LinkedIn</span>
              </a>
            </div>
          </div>
        </div>

        <figure className="hero__portrait">
          <div className="hero__frame">
            <picture>
              <source srcSet="/ProfilePicture.webp" type="image/webp" />
              <img
                src="/ProfilePicture.png"
                alt="Illustrated portrait of Dougie Richardson giving a thumbs up"
                className="hero__image"
                width="640"
                height="681"
                loading="eager"
                fetchPriority="high"
              />
            </picture>
            <figcaption className="hero__caption">
              <span>FIG. 01</span>
              <span>SCOTLAND</span>
            </figcaption>
          </div>
        </figure>
      </div>
    </section>
  );
}
