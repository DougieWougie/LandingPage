import { ThemeToggle } from './ThemeToggle';
import './Header.css';

export function Header({ theme, onToggle }) {
  return (
    <header className="header">
      <div className="header__container">
        <a href="#top" className="header__brand">
          <span className="header__tilde" aria-hidden="true">~/</span>
          dougals.me
        </a>

        <div className="header__controls">
          <nav className="header__nav" aria-label="Primary">
            <a href="#forage" className="header__link header__link--section">Forage</a>
            <a href="#tools" className="header__link header__link--section">Tools</a>
            <a href="#stack" className="header__link header__link--section">Stack</a>
            <a
              href="https://blog.dougals.me"
              target="_blank"
              rel="noopener noreferrer"
              className="header__link header__link--external"
            >
              Blog <span aria-hidden="true">↗</span>
            </a>
          </nav>
          <ThemeToggle theme={theme} onToggle={onToggle} />
        </div>
      </div>
    </header>
  );
}
