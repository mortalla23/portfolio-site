// Effets qui suivent le pointeur, branchés en onMouseMove / onMouseLeave.
import { prefersReducedMotion } from "./reduced-motion";

/** Met à jour --mx/--my sur l'élément survolé (effet « spotlight »). */
export const spotlight = (e) => {
  const el = e.currentTarget;
  const r = el.getBoundingClientRect();
  el.style.setProperty("--mx", `${e.clientX - r.left}px`);
  el.style.setProperty("--my", `${e.clientY - r.top}px`);
};

/** Bouton « magnétique » qui suit légèrement le curseur. */
export const magnet = (e) => {
  if (prefersReducedMotion()) return;
  const el = e.currentTarget;
  const r = el.getBoundingClientRect();
  const x = (e.clientX - r.left - r.width / 2) * 0.22;
  const y = (e.clientY - r.top - r.height / 2) * 0.32;
  el.style.transform = `translate(${x}px, ${y}px)`;
};
export const unmagnet = (e) => { e.currentTarget.style.transform = ""; };

/** Inclinaison 3D légère d'une carte. */
export const tilt = (e) => {
  spotlight(e);
  if (prefersReducedMotion()) return;
  const el = e.currentTarget;
  const r = el.getBoundingClientRect();
  const rx = ((e.clientY - r.top) / r.height - 0.5) * -6;
  const ry = ((e.clientX - r.left) / r.width - 0.5) * 6;
  el.style.transform = `perspective(1000px) rotateX(${rx}deg) rotateY(${ry}deg) translateY(-4px)`;
};
export const untilt = (e) => { e.currentTarget.style.transform = ""; };
