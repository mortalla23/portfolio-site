import { useEffect } from "react";
import { prefersReducedMotion } from "../ui/reduced-motion";

/** Ajoute .is-in aux éléments [data-reveal] quand ils entrent à l'écran. Relancé quand `dep` change. */
export function useReveal(dep) {
  useEffect(() => {
    const els = document.querySelectorAll("[data-reveal]:not(.is-in)");
    if (prefersReducedMotion()) { els.forEach((el) => el.classList.add("is-in")); return; }
    const obs = new IntersectionObserver(
      (entries) => entries.forEach((e) => {
        if (e.isIntersecting) { e.target.classList.add("is-in"); obs.unobserve(e.target); }
      }),
      { threshold: 0.12, rootMargin: "0px 0px -6% 0px" }
    );
    els.forEach((el) => obs.observe(el));
    return () => obs.disconnect();
  }, [dep]);
}
