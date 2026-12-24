import { useEffect, useRef } from "react";
import Icon from "../ui/Icon";
import RichText from "../ui/RichText";
import SectionHead from "../ui/SectionHead";
import { spotlight } from "../ui/pointer-effects";

/** Remplit la ligne de la timeline (--fill de 0 à 1) au fil du défilement. */
function useTimelineFill(timelineRef) {
  useEffect(() => {
    let ticking = false;
    const update = () => {
      ticking = false;
      const tl = timelineRef.current;
      if (!tl) return;
      const r = tl.getBoundingClientRect();
      const fill = Math.min(1, Math.max(0, (window.innerHeight * 0.6 - r.top) / r.height));
      tl.style.setProperty("--fill", fill.toFixed(3));
    };
    const onScroll = () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => { window.removeEventListener("scroll", onScroll); window.removeEventListener("resize", onScroll); };
  }, [timelineRef]);
}

/** Parcours : une entrée par entreprise, avec un ou plusieurs postes. */
export default function ExperienceSection({ content }) {
  const timelineRef = useRef(null);
  useTimelineFill(timelineRef);
  return (
    <section id="experience" className="wrap">
      <SectionHead heading={content.heads.experience} />
      <div className="tl" ref={timelineRef}>
        <div className="tl-line" aria-hidden="true"><div className="tl-line-fill" /></div>
        {content.experiences.map((exp, i) => (
          <article className="tl-row" key={i} data-reveal style={{ "--d": "0ms" }}>
            <div className="tl-dot" aria-hidden="true" />
            <div className="tl-meta">
              <span className="tl-period">{exp.period}</span>
              <span className="tl-loc"><Icon name="pin" size={13} /> {exp.location}</span>
            </div>
            <div className="tl-card spot" onMouseMove={spotlight}>
              <div className="tl-company">{exp.company}</div>
              {exp.roles.map((r, j) => (
                <div className="tl-role-block" key={j}>
                  <h3 className="tl-role">{r.role}</h3>
                  {r.period && <div className="tl-role-period">{r.period}</div>}
                  <ul className="bullets">
                    {r.tasks.map((t, k) => <li key={k}><RichText text={t} /></li>)}
                  </ul>
                  <div className="tags">{r.tags.map((t) => <span className="tag" key={t}>{t}</span>)}</div>
                </div>
              ))}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
