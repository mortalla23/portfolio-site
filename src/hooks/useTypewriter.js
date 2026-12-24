import { useEffect, useState } from "react";
import { prefersReducedMotion } from "../ui/reduced-motion";

/** Fait défiler les mots un par un, effacés puis retapés lettre à lettre. */
export function useTypewriter(words) {
  const [text, setText] = useState(words[0]);
  const [shownWords, setShownWords] = useState(words);
  // Nouvelle liste (changement de langue) : repartir du premier mot, sans attendre l'effet.
  if (shownWords !== words) {
    setShownWords(words);
    setText(words[0]);
  }
  useEffect(() => {
    if (prefersReducedMotion()) return;
    let wi = 0, ci = words[0].length, del = true, t;
    const tick = () => {
      const w = words[wi];
      if (del) {
        ci -= 1;
        setText(w.slice(0, ci));
        if (ci === 0) { del = false; wi = (wi + 1) % words.length; }
        t = setTimeout(tick, 28);
      } else {
        const nw = words[wi];
        ci += 1;
        setText(nw.slice(0, ci));
        if (ci === nw.length) { del = true; t = setTimeout(tick, 2400); return; }
        t = setTimeout(tick, 55);
      }
    };
    t = setTimeout(tick, 3200);
    return () => clearTimeout(t);
  }, [words]);
  return text;
}
