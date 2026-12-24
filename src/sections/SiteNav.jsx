import { CV_URL, CV_NAME, SECTIONS } from "../content/contact";
import Icon from "../ui/Icon";

/** Barre de navigation fixe : logo, liens de section, langue, CV et menu mobile. */
export default function SiteNav({ content, activeSection, isScrolled, isMenuOpen, onToggleMenu, onToggleLang, goto }) {
  const ui = content.ui;
  return (
    <header className={`topnav${isScrolled ? " scrolled" : ""}`}>
      <div className="nav-wrap">
        <button className="nav-logo" onClick={() => goto("hero")} aria-label={ui.backTop}>
          <span className="logo-mark">MT</span>
          <span className="logo-text">mor<em>.</em>talla</span>
        </button>
        <nav className={`nav-list${isMenuOpen ? " open" : ""}`} aria-label={ui.mainNav}>
          {SECTIONS.filter((s) => s !== "hero").map((s) => (
            <button key={s} className={`nav-btn${activeSection === s ? " active" : ""}`} onClick={() => goto(s)}>
              {content.nav[s]}
            </button>
          ))}
        </nav>
        <div className="nav-actions">
          <button className="icon-btn lang-btn" onClick={onToggleLang} aria-label={ui.langLabel}>
            {ui.lang}
          </button>
          <a className="nav-cv" href={CV_URL} download={CV_NAME}>
            <Icon name="download" size={15} /> CV
          </a>
          <button className={`burger${isMenuOpen ? " open" : ""}`} onClick={onToggleMenu}
            aria-label={ui.menu} aria-expanded={isMenuOpen}>
            <span /><span />
          </button>
        </div>
      </div>
    </header>
  );
}
