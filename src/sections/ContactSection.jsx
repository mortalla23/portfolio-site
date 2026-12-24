import { useState } from "react";
import { CV_URL, CV_NAME, CONTACT } from "../content/contact";
import Icon from "../ui/Icon";
import { spotlight } from "../ui/pointer-effects";

/** Contact : e-mail copiable, liens et CV. */
export default function ContactSection({ content }) {
  const ui = content.ui;
  const [isCopied, setIsCopied] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT.email);
      setIsCopied(true);
      setTimeout(() => setIsCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${CONTACT.email}`;
    }
  };

  return (
    <section id="contact" className="wrap">
      <div className="contact" data-reveal onMouseMove={spotlight}>
        <span className="sec-label">{content.heads.contact[0]} · {content.heads.contact[1]}</span>
        <h2 className="contact-title">
          {content.contactTitle[0]} <span className="grad">{content.contactTitle[1]}</span>
        </h2>
        <p className="contact-sub">{ui.contactSub}</p>
        <div className="contact-mail">
          <a href={`mailto:${CONTACT.email}`} className="mail-big">{CONTACT.email}</a>
          <button className="copy-btn" onClick={copyEmail} aria-label={ui.copyLabel}>
            <Icon name={isCopied ? "check" : "copy"} size={16} /> {isCopied ? ui.copied : ui.copy}
          </button>
        </div>
        <div className="contact-links">
          <a className="c-link" href={CONTACT.linkedin} target="_blank" rel="noreferrer"><Icon name="linkedin" size={18} /> LinkedIn</a>
          <a className="c-link" href={CONTACT.github} target="_blank" rel="noreferrer"><Icon name="github" size={18} /> GitHub</a>
          <a className="c-link" href={`tel:${CONTACT.phone}`}><Icon name="phone" size={18} /> {CONTACT.phoneLabel}</a>
          <a className="c-link strong" href={CV_URL} download={CV_NAME}><Icon name="download" size={18} /> {ui.cvPdf}</a>
        </div>
      </div>
    </section>
  );
}
