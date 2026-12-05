import { useInView } from '../hooks/useInView';
import './FeaturedLinks.css';

const tools = [
  {
    title: 'Running Paces',
    domain: 'run.dougals.me',
    category: 'Web Tool · Running',
    description:
      'Quickly calculate target splits and pace across any race distance and finish time.',
    tags: ['Pace', 'Splits', 'Race times'],
    url: 'https://run.dougals.me/',
    color: 'var(--terracotta)',
    accentText: 'var(--terracotta-text)',
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" />
      </svg>
    ),
  },
  {
    title: 'Tax calculator',
    domain: 'tax.dougals.me',
    category: 'Web Tool · UK Finance',
    description:
      'Compare pre-tax and post-tax deductions to see real take-home pay, including military pensions exempt from National Insurance.',
    tags: ['UK Tax', 'National Insurance', 'Pensions'],
    url: 'https://tax.dougals.me/',
    color: 'var(--gold)',
    accentText: 'var(--gold-text)',
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <line x1="3" y1="22" x2="21" y2="22" />
        <line x1="6" y1="18" x2="6" y2="11" />
        <line x1="10" y1="18" x2="10" y2="11" />
        <line x1="14" y1="18" x2="14" y2="11" />
        <line x1="18" y1="18" x2="18" y2="11" />
        <polygon points="12 2 2 7 22 7 12 2" />
      </svg>
    ),
  },
];

export function FeaturedLinks() {
  const { ref, inView } = useInView();

  return (
    <section id="tools" aria-labelledby="tools-heading" className="links" ref={ref}>
      <div className="links__container">
        <div className="section-header">
          <div className="links__header-left">
            <span className="section-eyebrow">02 / Tools</span>
            <h2 id="tools-heading" className="links__heading">Selected Tools</h2>
          </div>
          <a
            href="https://github.com/DougieWougie"
            target="_blank"
            rel="noopener noreferrer"
            className="links__all"
          >
            More on GitHub <span aria-hidden="true">↗</span>
          </a>
        </div>

        <div className="links__grid">
          {tools.map((tool, i) => (
            <a
              key={tool.title}
              href={tool.url}
              target="_blank"
              rel="noopener noreferrer"
              className={`links__card ${inView ? 'links__card--visible' : ''}`}
              style={{
                '--card-color': tool.color,
                '--card-accent-text': tool.accentText,
                '--card-delay': `${i * 100}ms`,
              }}
            >
              <div className="links__card-glow" aria-hidden="true" />

              <div className="links__card-top">
                <span className="links__card-icon">{tool.icon}</span>
                <span className="links__card-domain">{tool.domain}</span>
                <span className="links__card-arrow" aria-hidden="true">↗</span>
              </div>

              <h3 className="links__card-title">{tool.title}</h3>
              <p className="links__card-desc">{tool.description}</p>

              <div className="links__card-footer">
                <span className="links__card-category">{tool.category}</span>
                <ul className="links__card-tags" aria-label="Features">
                  {tool.tags.map((tag) => (
                    <li key={tag} className="links__card-tag">{tag}</li>
                  ))}
                </ul>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
