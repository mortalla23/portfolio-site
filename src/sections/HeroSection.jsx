import { CV_URL, CV_NAME } from "../content/contact";
import HeroCanvas from "../hero/HeroCanvas";
import { useTypewriter } from "../hooks/useTypewriter";
import Icon from "../ui/Icon";
import { magnet, unmagnet } from "../ui/pointer-effects";

const NAME = "Mor Talla";

/** Écran d'accueil : nom animé, rôle tapé à la machine, appels à l'action et portrait. */
export default function HeroSection({ content, goto }) {
  const ui = content.ui;
  const role = useTypewriter(content.roles);
  return (
    <section id="hero" className="hero">
      <div className="hero-bg" aria-hidden="true">
        <img src="/media/hero-network.webp" alt="" className="hero-img" fetchpriority="high" />
        <div className="hero-grid" />
        <div className="hero-fade" />
      </div>
      <HeroCanvas />

      <div className="hero-inner">
        <div className="hero-copy">
          <div className="hero-chip hero-in" style={{ "--d": "0ms" }}>
            <span className="pulse-dot" />
            {ui.chip}
          </div>

          <h1 className="hero-name" aria-label={NAME}>
            {NAME.split("").map((ch, i) => (
              <span key={i} className="char" style={{ "--i": i, "--p": `${(i / (NAME.length - 1)) * 100}%`, "--n": NAME.length }} aria-hidden="true">{ch === " " ? "\u00a0" : ch}</span>
            ))}
          </h1>

          <div className="hero-role hero-in" style={{ "--d": "650ms" }}>
            <span className="role-prompt">&gt;</span>
            <span>{role}</span>
            <span className="caret" />
          </div>

          <div className="hero-ctas hero-in" style={{ "--d": "950ms" }}>
            <button className="btn btn-primary" onClick={() => goto("projects")} onMouseMove={magnet} onMouseLeave={unmagnet}>
              {ui.seeProjects} <Icon name="arrow" size={17} />
            </button>
            <a className="btn btn-ghost" href={CV_URL} download={CV_NAME} onMouseMove={magnet} onMouseLeave={unmagnet}>
              <Icon name="download" size={17} /> {ui.downloadCv}
            </a>
            <button className="btn btn-link" onClick={() => goto("contact")}>{ui.contactMe}</button>
          </div>
        </div>

        <div className="hero-photo hero-in" style={{ "--d": "400ms" }}>
          <div className="photo-ring" />
          <div className="photo-frame">
            <img src="/avatar.webp" alt={ui.portraitAlt} width="800" height="1067" />
          </div>
          <div className="orbit-badge ob-1"><span className="pulse-dot" /> {ui.badges[0]}</div>
          <div className="orbit-badge ob-2">{ui.badges[1]}</div>
          <div className="orbit-badge ob-3">{ui.badges[2]}</div>
        </div>
      </div>

      <button className="scroll-hint" onClick={() => goto("about")} aria-label={ui.scrollHint}>
        <span className="mouse"><span /></span>
      </button>
    </section>
  );
}
