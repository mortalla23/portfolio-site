/** Pied de page : copyright et retour en haut. */
export default function SiteFooter({ content, goto }) {
  return (
    <footer className="footer">
      <span>© {new Date().getFullYear()} <b>Mor Talla</b></span>
      <span className="footer-mid">{content.ui.footer}</span>
      <button className="footer-top" onClick={() => goto("hero")}>{content.ui.backTopBtn}</button>
    </footer>
  );
}
