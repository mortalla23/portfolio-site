import Icon from "../ui/Icon";
import RichText from "../ui/RichText";
import SectionHead from "../ui/SectionHead";
import { spotlight } from "../ui/pointer-effects";

/** Formation : une carte par école, avec le lien vers le programme. */
export default function EducationSection({ content }) {
  return (
    <section id="education" className="wrap">
      <SectionHead heading={content.heads.education} />
      <div className="edu-grid">
        {content.education.map((e, i) => (
          <article className="edu spot" key={i} data-reveal style={{ "--d": `${i * 120}ms`, "--a": e.accent }}
            onMouseMove={spotlight}>
            <div className="edu-top">
              <div className="edu-logo">{e.logo}</div>
              <span className="edu-period">{e.period}</span>
            </div>
            <div className="edu-school">
              {e.link ? <a href={e.link} target="_blank" rel="noreferrer">{e.school}</a> : e.school}
            </div>
            <div className="edu-degree">{e.degree}</div>
            <div className="edu-spec">{e.specialty}</div>
            <ul className="bullets">
              {e.items.map((t, j) => <li key={j}><RichText text={t} /></li>)}
            </ul>
            {e.link && (
              <a className="edu-link" href={e.link} target="_blank" rel="noreferrer">
                {content.ui.seeProgram} <Icon name="external" size={14} />
              </a>
            )}
          </article>
        ))}
      </div>
    </section>
  );
}
