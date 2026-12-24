import MessagingVisual from "../projects/MessagingVisual";
import Icon from "../ui/Icon";
import RichText from "../ui/RichText";
import SectionHead from "../ui/SectionHead";
import { spotlight, tilt, untilt } from "../ui/pointer-effects";

/** Une réalisation mise en avant : visuel à gauche ou à droite, texte, tags et lien. */
function FeaturedProject({ project, number, isReversed, linkLabel, lang }) {
  return (
    <article className={`feat${isReversed ? " rev" : ""}`} data-reveal style={{ "--a": project.accent }}>
      <div className="feat-media" onMouseMove={tilt} onMouseLeave={untilt}>
        {project.visual === "messaging"
          ? <MessagingVisual lang={lang} />
          : <img src={project.image} alt="" loading="lazy" />}
        <div className="feat-media-shade" />
        <span className="feat-index">{String(number).padStart(2, "0")}</span>
      </div>
      <div className="feat-body">
        <div className="feat-type">{project.type} <span>·</span> {project.role}</div>
        <h3 className="feat-title">{project.title}</h3>
        <ul className="bullets">
          {project.tasks.map((t, j) => <li key={j}><RichText text={t} /></li>)}
        </ul>
        <div className="tags">{project.tags.map((t) => <span className="tag" key={t}>{t}</span>)}</div>
        {project.link && (
          <a className="feat-link" href={project.link} target="_blank" rel="noreferrer">
            {linkLabel} <Icon name="external" size={15} />
          </a>
        )}
      </div>
    </article>
  );
}

/** Réalisations : projets clients récents, projets d'école, puis autres projets. */
export default function ProjectsSection({ content, lang }) {
  const ui = content.ui;
  const groups = [
    { title: ui.recentTitle, projects: content.recentProjects, linkLabel: ui.visitSite, firstNumber: 1 },
    { title: ui.academicTitle, projects: content.featuredProjects, linkLabel: ui.seePrototype, firstNumber: content.recentProjects.length + 1 },
  ];
  return (
    <section id="projects" className="wrap">
      <SectionHead heading={content.heads.projects} />
      {groups.map((group, gi) => (
        <div className="proj-group" key={gi}>
          <h3 className="sub-head" data-reveal>{group.title}</h3>
          <div className="featured">
            {group.projects.map((project, i) => (
              <FeaturedProject key={i} project={project} number={group.firstNumber + i}
                isReversed={i % 2 === 1} linkLabel={group.linkLabel} lang={lang} />
            ))}
          </div>
        </div>
      ))}

      <h3 className="sub-head" data-reveal>{ui.otherProjects}</h3>
      <div className="mini-grid">
        {content.otherProjects.map((p, i) => (
          <article className="mini spot" key={i} data-reveal style={{ "--d": `${i * 90}ms`, "--a": p.accent }}
            onMouseMove={spotlight}>
            <div className="mini-top">
              <span className="mini-type">{p.type}</span>
              {p.inProgress && <span className="wip">{ui.inProgress}</span>}
            </div>
            <h4>{p.title}</h4>
            <p>{p.text}</p>
            <div className="tags">{p.tags.map((t) => <span className="tag" key={t}>{t}</span>)}</div>
          </article>
        ))}
      </div>
    </section>
  );
}
