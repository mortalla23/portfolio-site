// ─────────────────────────────────────────────
//  VISUEL ANIMÉ DU PROJET MESSAGERIE (SVG, sans image)
//  Format 16:10 comme les captures, fond sombre « écran ».
// ─────────────────────────────────────────────

const T = {
  fr: {
    convs: [["Vie scolaire", "Lycée Senghor"], ["Dr. Diop", "Cardiologie"], ["Parents 3ᵉB", "12 membres"]],
    e2e: "chiffré",
    msgs: ["Bonjour, les résultats sont disponibles.", "Merci, je les consulte ce soir.", "Accès réservé aux comptes vérifiés."],
    twofa: "Vérification 2FA",
    code: "Code envoyé sur votre téléphone",
    input: "Écrire un message…",
  },
  en: {
    convs: [["School office", "Senghor High"], ["Dr. Diop", "Cardiology"], ["Parents 9B", "12 members"]],
    e2e: "encrypted",
    msgs: ["Hello, the results are available.", "Thanks, I'll check them tonight.", "Access limited to verified accounts."],
    twofa: "2FA verification",
    code: "Code sent to your phone",
    input: "Write a message…",
  },
};

function Frame({ title, children, id }) {
  return (
    <svg className="pv" viewBox="0 0 800 500" role="img" aria-label={title} preserveAspectRatio="xMidYMid slice">
      <defs>
        <pattern id={`${id}-grid`} width="32" height="32" patternUnits="userSpaceOnUse">
          <path d="M32 0H0V32" fill="none" stroke="rgba(148,163,184,.07)" strokeWidth="1" />
        </pattern>
        <radialGradient id={`${id}-glow`} cx="70%" cy="20%" r="80%">
          <stop offset="0" stopColor="rgba(99,102,241,.22)" />
          <stop offset="1" stopColor="rgba(99,102,241,0)" />
        </radialGradient>
      </defs>
      <rect width="800" height="500" fill="#070c18" />
      <rect width="800" height="500" fill={`url(#${id}-grid)`} />
      <rect width="800" height="500" fill={`url(#${id}-glow)`} />
      {children}
    </svg>
  );
}

/** Messagerie : interface de chat, chiffrement et 2FA */
function MessagingVisual({ lang }) {
  const t = T[lang];
  const lock = (x, y, c) => (
    <g transform={`translate(${x} ${y})`} fill="none" stroke={c} strokeWidth="1.8" strokeLinecap="round">
      <rect x="0" y="6" width="12" height="9" rx="2" />
      <path d="M2.5 6 V4 a3.5 3.5 0 0 1 7 0 V6" />
    </g>
  );
  return (
    <Frame title="Messagerie sécurisée" id="ms">
      {/* fenêtre */}
      <rect x="28" y="28" width="744" height="444" rx="16" fill="rgba(11,18,34,.92)" stroke="rgba(139,92,246,.45)" />
      <circle cx="50" cy="50" r="5" fill="#f87171" /><circle cx="68" cy="50" r="5" fill="#fbbf24" /><circle cx="86" cy="50" r="5" fill="#34d399" />
      <path d="M28 72 H772" stroke="rgba(148,163,184,.12)" />

      {/* liste des conversations */}
      <path d="M236 72 V472" stroke="rgba(148,163,184,.12)" />
      {t.convs.map(([name, sub], i) => (
        <g key={name}>
          {i === 1 && <rect x="38" y={88 + i * 62} width="188" height="52" rx="10" fill="rgba(139,92,246,.16)" />}
          <circle cx="64" cy={114 + i * 62} r="15" fill={["#6366f1", "#8b5cf6", "#06b6d4"][i]} opacity=".85" />
          <text x="64" y={119 + i * 62} textAnchor="middle" fill="#fff" fontSize="12" fontWeight="700" className="pv-sans">{name[0] === "D" ? "D" : name[0]}</text>
          <text x="88" y={110 + i * 62} fill="#e2e8f0" fontSize="13" fontWeight="600" className="pv-sans">{name}</text>
          <text x="88" y={127 + i * 62} fill="#64748b" fontSize="11" className="pv-sans">{sub}</text>
        </g>
      ))}

      {/* en-tête de la conversation */}
      <circle cx="268" cy="104" r="15" fill="#8b5cf6" opacity=".85" />
      <text x="268" y="109" textAnchor="middle" fill="#fff" fontSize="12" fontWeight="700" className="pv-sans">D</text>
      <text x="292" y="101" fill="#e2e8f0" fontSize="14" fontWeight="600" className="pv-sans">{t.convs[1][0]}</text>
      <text x="292" y="118" fill="#64748b" fontSize="11" className="pv-sans">{t.convs[1][1]}</text>
      <rect x="606" y="90" width="146" height="26" rx="13" fill="rgba(52,211,153,.12)" stroke="rgba(52,211,153,.4)" />
      {lock(620, 94, "#34d399")}
      <text x="640" y="107.5" className="pv-mono" fill="#34d399" fontSize="11.5">E2E · {t.e2e}</text>
      <path d="M236 136 H772" stroke="rgba(148,163,184,.12)" />

      {/* messages qui apparaissent */}
      <g className="pv-msg" style={{ animationDelay: "0s" }}>
        <rect x="256" y="156" width="290" height="38" rx="12" fill="rgba(30,41,59,.95)" />
        <text x="272" y="180" fill="#cbd5e1" fontSize="12.5" className="pv-sans">{t.msgs[0]}</text>
      </g>
      <g className="pv-msg" style={{ animationDelay: ".9s" }}>
        <rect x="496" y="206" width="256" height="38" rx="12" fill="#7c3aed" />
        <text x="512" y="230" fill="#fff" fontSize="12.5" className="pv-sans">{t.msgs[1]}</text>
        <path d="M712 252 l4 4 l7 -8 M720 252 l4 4 l7 -8" fill="none" stroke="#a5b4fc" strokeWidth="1.6" strokeLinecap="round" />
      </g>
      <g className="pv-msg" style={{ animationDelay: "1.8s" }}>
        <rect x="256" y="270" width="290" height="38" rx="12" fill="rgba(30,41,59,.95)" />
        {lock(270, 279, "#a5b4fc")}
        <text x="290" y="294" fill="#cbd5e1" fontSize="12.5" className="pv-sans">{t.msgs[2]}</text>
      </g>

      {/* 2FA */}
      <g className="pv-2fa">
        <rect x="520" y="300" width="232" height="104" rx="14" fill="#0f172a" stroke="rgba(34,211,238,.55)" />
        {lock(538, 316, "#22d3ee")}
        <text x="558" y="329" fill="#e2e8f0" fontSize="13" fontWeight="600" className="pv-sans">{t.twofa}</text>
        <text x="538" y="350" fill="#64748b" fontSize="10.5" className="pv-sans">{t.code}</text>
        {"482917".split("").map((d, i) => (
          <g key={i}>
            <rect x={538 + i * 34} y="362" width="28" height="30" rx="7" fill="rgba(34,211,238,.08)" stroke="rgba(34,211,238,.35)" />
            <text x={552 + i * 34} y="383" textAnchor="middle" className="pv-mono pv-digit" fill="#e2e8f0" fontSize="15" style={{ animationDelay: `${2.4 + i * 0.25}s` }}>{d}</text>
          </g>
        ))}
      </g>

      {/* zone de saisie */}
      <rect x="256" y="420" width="496" height="36" rx="18" fill="rgba(30,41,59,.7)" stroke="rgba(148,163,184,.15)" />
      <text x="276" y="443" fill="#64748b" fontSize="12.5" className="pv-sans">{t.input}</text>
      <circle cx="734" cy="438" r="13" fill="#7c3aed" />
      <path d="M728 438 h11 m-4 -4 l4 4 l-4 4" fill="none" stroke="#fff" strokeWidth="1.8" strokeLinecap="round" />
    </Frame>
  );
}

export default function ProjectVisual({ kind, lang }) {
  if (kind === "messaging") return <MessagingVisual lang={lang} />;
  return null;
}
