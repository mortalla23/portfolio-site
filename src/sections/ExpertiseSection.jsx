import Icon from "../ui/Icon";
import SectionHead from "../ui/SectionHead";
import { spotlight } from "../ui/pointer-effects";

/** Ce que je fais : une carte par domaine d'expertise. */
export default function ExpertiseSection({ content }) {
  return (
    <section id="expertise" className="wrap">
      <SectionHead heading={content.heads.expertise} />
      <div className="pillars">
        {content.pillars.map((p, i) => (
          <article className="pillar spot" key={p.id} data-reveal style={{ "--d": `${i * 110}ms`, "--a": p.accent }}
            onMouseMove={spotlight}>
            <div className="pillar-icon"><Icon name={p.icon} size={24} /></div>
            <h3>{p.title}</h3>
            <p>{p.text}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
