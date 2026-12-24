import { useEffect, useRef, useState } from "react";
import "./styles/portfolio.css";
import { SECTIONS } from "./content/contact";
import { CONTENT } from "./content/site-content";
import { useReveal } from "./hooks/useReveal";
import { prefersReducedMotion } from "./ui/reduced-motion";
import SiteNav from "./sections/SiteNav";
import HeroSection from "./sections/HeroSection";
import AboutSection from "./sections/AboutSection";
import ExpertiseSection from "./sections/ExpertiseSection";
import ExperienceSection from "./sections/ExperienceSection";
import ProjectsSection from "./sections/ProjectsSection";
import SkillsSection from "./sections/SkillsSection";
import EducationSection from "./sections/EducationSection";
import ContactSection from "./sections/ContactSection";
import SiteFooter from "./sections/SiteFooter";

/** Langue enregistrée, sinon celle du navigateur (français par défaut). */
function readInitialLang() {
  try {
    const saved = localStorage.getItem("lang");
    if (saved === "fr" || saved === "en") return saved;
  } catch { /* stockage indisponible */ }
  const browserLang = typeof navigator !== "undefined" ? (navigator.language || "fr") : "fr";
  return browserLang.toLowerCase().startsWith("fr") ? "fr" : "en";
}

/** Page unique : langue, navigation entre sections et effets globaux de défilement. */
export default function Portfolio() {
  const [lang, setLang] = useState(readInitialLang);
  const [activeSection, setActiveSection] = useState("hero");
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const progressRef = useRef(null);
  const glowRef = useRef(null);
  const content = CONTENT[lang];

  useReveal(lang);

  useEffect(() => {
    document.documentElement.lang = lang;
    document.title = content.meta.title;
  }, [lang, content]);

  const toggleLang = () => {
    const next = lang === "fr" ? "en" : "fr";
    setLang(next);
    try { localStorage.setItem("lang", next); } catch { /* stockage indisponible */ }
  };

  // Barre de progression et ombre de la nav
  useEffect(() => {
    let ticking = false;
    const update = () => {
      ticking = false;
      const total = document.documentElement.scrollHeight - window.innerHeight;
      const progress = total > 0 ? window.scrollY / total : 0;
      if (progressRef.current) progressRef.current.style.transform = `scaleX(${progress})`;
      setIsScrolled(window.scrollY > 24);
    };
    const onScroll = () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => { window.removeEventListener("scroll", onScroll); window.removeEventListener("resize", onScroll); };
  }, []);

  // Section active dans la nav
  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) setActiveSection(e.target.id); }),
      { rootMargin: "-45% 0px -50% 0px" }
    );
    SECTIONS.forEach((s) => { const el = document.getElementById(s); if (el) obs.observe(el); });
    return () => obs.disconnect();
  }, []);

  // Halo qui suit le curseur
  useEffect(() => {
    if (prefersReducedMotion() || window.matchMedia("(pointer: coarse)").matches) return;
    let x = 0, y = 0, cx = 0, cy = 0, raf;
    const move = (e) => { x = e.clientX; y = e.clientY; };
    const loop = () => {
      cx += (x - cx) * 0.12; cy += (y - cy) * 0.12;
      if (glowRef.current) glowRef.current.style.transform = `translate(${cx - 300}px, ${cy - 300}px)`;
      raf = requestAnimationFrame(loop);
    };
    window.addEventListener("mousemove", move, { passive: true });
    raf = requestAnimationFrame(loop);
    return () => { window.removeEventListener("mousemove", move); cancelAnimationFrame(raf); };
  }, []);

  const goto = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: prefersReducedMotion() ? "auto" : "smooth" });
    setIsMenuOpen(false);
  };

  return (
    <>
      <a className="skip" href="#about">{content.ui.skip}</a>
      <div className="noise" aria-hidden="true" />
      <div className="cursor-glow" ref={glowRef} aria-hidden="true" />
      <div className="progress" ref={progressRef} aria-hidden="true" />

      <SiteNav content={content} activeSection={activeSection} isScrolled={isScrolled} isMenuOpen={isMenuOpen}
        onToggleMenu={() => setIsMenuOpen((open) => !open)} onToggleLang={toggleLang} goto={goto} />

      <main>
        <HeroSection content={content} goto={goto} />
        <AboutSection content={content} />
        <ExpertiseSection content={content} />
        <ExperienceSection content={content} />
        <ProjectsSection content={content} lang={lang} />
        <SkillsSection content={content} />
        <EducationSection content={content} />
        <ContactSection content={content} />
      </main>

      <SiteFooter content={content} goto={goto} />
    </>
  );
}
