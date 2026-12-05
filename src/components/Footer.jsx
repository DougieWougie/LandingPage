import './Footer.css';

export function Footer() {
  return (
    <footer className="footer">
      <div className="footer__container">
        <div className="footer__meta">
          <span className="footer__text">
            &copy; {new Date().getFullYear()} Dougie Richardson
          </span>
          <span className="footer__sep" aria-hidden="true">·</span>
          <span className="footer__version">{__SITE_VERSION__}</span>
        </div>

        <nav className="footer__links" aria-label="Footer">
          <a href="https://blog.dougals.me" target="_blank" rel="noopener noreferrer">Blog</a>
          <a href="https://play.google.com/store/apps/details?id=me.dougals.forage" target="_blank" rel="noopener noreferrer">Forage</a>
          <a href="https://github.com/DougieWougie" target="_blank" rel="noopener noreferrer">GitHub</a>
          <a href="https://www.linkedin.com/in/dougie-richardson/" target="_blank" rel="noopener noreferrer">LinkedIn</a>
          <a href="#top" className="footer__top">
            Top <span aria-hidden="true">↑</span>
          </a>
        </nav>
      </div>
    </footer>
  );
}
