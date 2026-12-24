import SectionHead from "../ui/SectionHead";
import { spotlight } from "../ui/pointer-effects";

/** Stack technique, groupée par domaine. */
export default function SkillsSection({ content }) {
  return (
    <section id="skills" className="wrap">
      <SectionHead heading={content.heads.skills} />
      <div className="skill-grid">
        {content.skillGroups.map((g, i) => (
          <div className="skill-card spot" key={i} data-reveal style={{ "--d": `${i * 80}ms`, "--a": g.color }}
            onMouseMove={spotlight}>
            <div className="skill-head"><span className="skill-dot" />{g.name}</div>
            <div className="tags">{g.items.map((s) => <span className="tag" key={s}>{s}</span>)}</div>
          </div>
        ))}
      </div>
    </section>
  );
}
