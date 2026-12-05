import skillsHtml from '../content/skills.md';
import { useInView } from '../hooks/useInView';
import './Skills.css';

function splitSkillGroups(html) {
  const firstHeading = html.indexOf('<h3>');
  if (firstHeading === -1) {
    return { introHtml: html, groups: [] };
  }

  const introHtml = html.slice(0, firstHeading);
  const groups = html
    .slice(firstHeading)
    .split(/(?=<h3>)/)
    .filter((chunk) => chunk.trim().length > 0);

  return { introHtml, groups };
}

export function Skills() {
  const { ref, inView } = useInView();
  const { introHtml, groups } = splitSkillGroups(skillsHtml);

  return (
    <section
      id="stack"
      aria-labelledby="stack-section-label"
      className={`skills ${inView ? 'skills--visible' : ''}`}
      ref={ref}
    >
      <div className="skills__container">
        <div className="section-header">
          <span id="stack-section-label" className="section-eyebrow">03 / Stack</span>
          <span className="section-meta">Capabilities &amp; Tooling</span>
        </div>

        {/* Content is repo-owned markdown rendered to HTML at build time */}
        <div className="skills__intro" dangerouslySetInnerHTML={{ __html: introHtml }} />

        {groups.length > 0 && (
          <div className="skills__grid">
            {groups.map((groupHtml, index) => (
              <div
                key={index}
                className="skills__group"
                dangerouslySetInnerHTML={{ __html: groupHtml }}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
