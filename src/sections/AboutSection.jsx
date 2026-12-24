import Icon from "../ui/Icon";
import RichText from "../ui/RichText";
import SectionHead from "../ui/SectionHead";
import { spotlight } from "../ui/pointer-effects";

/** Profil : texte de présentation, atouts, et terminal « profile.yaml ». */
export default function AboutSection({ content }) {
  const lastLine = content.terminal.length - 1;
  return (
    <section id="about" className="wrap">
      <SectionHead heading={content.heads.about} />
      <div className="about-grid">
        <div className="about-text" data-reveal>
          {content.about.map((t, i) => <p key={i}><RichText text={t} /></p>)}
          <div className="chips">
            <span className="chip"><Icon name="pin" size={15} /> {content.location}</span>
            {content.assets.map((a, i) => (
              <span className="chip" key={i}><b>{a.label}</b>{a.value}</span>
            ))}
          </div>
        </div>

        <div className="terminal" data-reveal style={{ "--d": "120ms" }} onMouseMove={spotlight}>
          <div className="term-bar">
            <span className="tb-dot r" /><span className="tb-dot y" /><span className="tb-dot g" />
            <span className="term-title">~/mor-talla — profile.yaml</span>
          </div>
          <pre className="term-body">
<span className="c-mute"># profile.yaml</span>{"\n"}
<span className="c-key">name</span>: <span className="c-str">Mor Talla</span>{"\n"}
{content.terminal.map(([k, v, ok], i) => (
  <span key={k}>
    <span className="c-key">{k}</span>:{Array.isArray(v)
      ? v.map((x) => <span key={x}>{"\n"}{"  "}- <span className="c-str">{x}</span></span>)
      : <> <span className={ok ? "c-ok" : "c-str"}>{v}</span></>}
    {i === lastLine ? <> <span className="term-caret" /></> : "\n"}
  </span>
))}
          </pre>
        </div>
      </div>
    </section>
  );
}
