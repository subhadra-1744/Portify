/* 100% Unique visual template, color grading, fonts, layout & dynamic animations for every individual job role */
window.ROLE_SPECS = {
  // === 1. TECHNOLOGY & IT (10 roles — all unique arch, reveal, motion, colors, layout, fonts) ===
  "software-developer": {
    arch: "ide", heroFlip: false, bg: "blueprint", card: "cyber-top", layout: "single",
    workLayout: "grid-2", secStyle: "mono-bracket", skillStyle: "mono-chip",
    reveal: "glitch-snap", motion: "matrix-drift", hover: "border-trace", grade: "cinema-teal",
    fonts: { head: "'Space Grotesk',sans-serif", body: "'Inter',sans-serif", mono: "'JetBrains Mono',monospace" },
    colors: { bg: "#071019", panel: "#0e1a28", ink: "#e8f3ff", muted: "#8da6c2", accent: "#38f2af", line: "#1f3247", wash: "#112836", grad: "linear-gradient(135deg,#091a2a,#0f3b4c 58%,#1a6b6e)" },
    order: ["skills", "work", "exp", "edu", "certs", "achievements", "strengths", "languages", "hobbies"],
    tag: "FULL-STACK IDE", cmd: "whoami --role", viz: "code"
  },
  "data-analyst": {
    arch: "bi-dashboard", heroFlip: false, bg: "grid-fine", card: "left-accent", layout: "finance-grid",
    workLayout: "featured-first", secStyle: "overline-accent", skillStyle: "bordered-square",
    reveal: "tabular-pop", motion: "ticker-glide", hover: "lift-glow", grade: "arctic-blue",
    fonts: { head: "'IBM Plex Sans',sans-serif", body: "'IBM Plex Sans',sans-serif", mono: "'IBM Plex Mono',monospace" },
    colors: { bg: "#0b1220", panel: "#121d31", ink: "#f1f5f9", muted: "#94a3b8", accent: "#f59e0b", line: "#24344d", wash: "#1a2942", grad: "linear-gradient(135deg,#0f172a,#1e3a5f 60%,#b45309)" },
    order: ["skills", "work", "certs", "exp", "edu", "achievements", "strengths", "languages", "hobbies"],
    tag: "BI ANALYTICS", cmd: "SELECT * FROM insights", viz: "barchart"
  },
  "data-scientist": {
    arch: "notebook", heroFlip: true, bg: "dots", card: "glass-glow", layout: "single",
    workLayout: "list-wide", secStyle: "pill-tag", skillStyle: "pill",
    reveal: "neural-fade", motion: "pulse-aura", hover: "tilt-3d", grade: "cyber-neon",
    fonts: { head: "'Syne',sans-serif", body: "'Plus Jakarta Sans',sans-serif", mono: "'JetBrains Mono',monospace" },
    colors: { bg: "#110d22", panel: "#1b1535", ink: "#f6f3ff", muted: "#b2a7d6", accent: "#c084fc", line: "#33285c", wash: "#261d4a", grad: "linear-gradient(135deg,#1e1142,#5b21b6 58%,#9333ea)" },
    order: ["work", "skills", "exp", "edu", "certs", "achievements", "strengths", "languages", "hobbies"],
    tag: "JUPYTER LAB", cmd: "In [1]: model.fit(X, y)", viz: "scatter"
  },
  "ai-ml-engineer": {
    arch: "neural", heroFlip: false, bg: "aurora-mesh", card: "glass-glow", layout: "business-split",
    workLayout: "grid-2", secStyle: "boxed-number", skillStyle: "bar-tag",
    reveal: "horizon-zoom", motion: "breathing-mesh", hover: "scale-focus", grade: "cyber-neon",
    fonts: { head: "'Outfit',sans-serif", body: "'DM Sans',sans-serif", mono: "'JetBrains Mono',monospace" },
    colors: { bg: "#07080f", panel: "#101223", ink: "#f0f9ff", muted: "#93a3c7", accent: "#22d3ee", line: "#222949", wash: "#13233d", grad: "linear-gradient(135deg,#090d24,#1e1b4b 52%,#0891b2)" },
    order: ["work", "skills", "exp", "achievements", "certs", "edu", "strengths", "languages", "hobbies"],
    tag: "NEURAL ENGINE", cmd: "inference --precision=fp16", viz: "neural"
  },
  "cybersecurity-analyst": {
    arch: "soc-hud", heroFlip: true, bg: "scanline", card: "bracket-frame", layout: "single",
    workLayout: "grid-2", secStyle: "mono-bracket", skillStyle: "bordered-square",
    reveal: "skew-drop", motion: "radar-sweep", hover: "border-trace", grade: "emerald-matrix",
    fonts: { head: "'JetBrains Mono',monospace", body: "'IBM Plex Sans',sans-serif", mono: "'JetBrains Mono',monospace" },
    colors: { bg: "#040b07", panel: "#0a1710", ink: "#e4ffee", muted: "#7fb896", accent: "#10ff88", line: "#183926", wash: "#0d2618", grad: "linear-gradient(135deg,#04120b,#064e3b 60%,#059669)" },
    order: ["skills", "certs", "work", "exp", "achievements", "edu", "strengths", "languages", "hobbies"],
    tag: "SOC // ZERO-TRUST", cmd: "nmap -sV --shield=active", viz: "radar"
  },
  "cloud-devops": {
    arch: "pipeline", heroFlip: false, bg: "crosshair", card: "cyber-top", layout: "business-split",
    workLayout: "list-wide", secStyle: "overline-accent", skillStyle: "mono-chip",
    reveal: "blueprint-draw", motion: "shimmer-line", hover: "lift-glow", grade: "arctic-blue",
    fonts: { head: "'Space Grotesk',sans-serif", body: "'IBM Plex Sans',sans-serif", mono: "'IBM Plex Mono',monospace" },
    colors: { bg: "#091322", panel: "#111f36", ink: "#eef6ff", muted: "#8ca8cc", accent: "#60a5fa", line: "#223859", wash: "#162b4a", grad: "linear-gradient(135deg,#0c1e38,#1d4ed8 58%,#0284c7)" },
    order: ["work", "exp", "skills", "certs", "edu", "achievements", "strengths", "languages", "hobbies"],
    tag: "K8S // CI-CD", cmd: "kubectl rollout status", viz: "pipeline"
  },
  "ui-ux-designer": {
    arch: "figma", heroFlip: false, bg: "dots", card: "soft-bento", layout: "creative-masonry",
    workLayout: "masonry", secStyle: "editorial-split", skillStyle: "pill",
    reveal: "blur-focus", motion: "float-orb", hover: "tilt-3d", grade: "velvet-rose",
    fonts: { head: "'Plus Jakarta Sans',sans-serif", body: "'DM Sans',sans-serif", mono: "'DM Mono',monospace" },
    colors: { bg: "#fbf8f5", panel: "#ffffff", ink: "#1b1817", muted: "#756a66", accent: "#e11d48", line: "#e9dfd9", wash: "#fce7ec", grad: "linear-gradient(135deg,#3b0d1e,#be123c 58%,#fb7185)" },
    order: ["work", "skills", "exp", "edu", "certs", "achievements", "strengths", "languages", "hobbies"],
    tag: "DESIGN CANVAS", cmd: "FRAME 01 // 1440px", viz: "artboard"
  },
  "it-support": {
    arch: "servicedesk", heroFlip: true, bg: "grid-fine", card: "soft-bento", layout: "single",
    workLayout: "grid-2", secStyle: "pill-tag", skillStyle: "dot-list",
    reveal: "elastic-spring", motion: "orbit-spin", hover: "scale-focus", grade: "crisp-daylight",
    fonts: { head: "'Outfit',sans-serif", body: "'Inter',sans-serif", mono: "'DM Mono',monospace" },
    colors: { bg: "#f2f7f6", panel: "#ffffff", ink: "#132220", muted: "#58706c", accent: "#0d9488", line: "#d3e3e0", wash: "#dff3f0", grad: "linear-gradient(135deg,#0f3532,#0d9488 58%,#2dd4bf)" },
    order: ["skills", "exp", "work", "certs", "edu", "achievements", "strengths", "languages", "hobbies"],
    tag: "SLA COMMAND", cmd: "STATUS: 99.9% RESOLVED", viz: "sla"
  },
  "database-admin": {
    arch: "schema", heroFlip: false, bg: "pinstripe", card: "ledger-box", layout: "finance-grid",
    workLayout: "list-wide", secStyle: "boxed-number", skillStyle: "bordered-square",
    reveal: "slide-cascade", motion: "scan-beam", hover: "border-trace", grade: "noir-gold",
    fonts: { head: "'IBM Plex Mono',monospace", body: "'IBM Plex Sans',sans-serif", mono: "'IBM Plex Mono',monospace" },
    colors: { bg: "#101014", panel: "#181920", ink: "#f4f4f6", muted: "#989aa6", accent: "#fb923c", line: "#2b2d38", wash: "#261c15", grad: "linear-gradient(135deg,#181412,#7c2d12 58%,#ea580c)" },
    order: ["skills", "work", "exp", "certs", "edu", "achievements", "strengths", "languages", "hobbies"],
    tag: "SCHEMA ENGINE", cmd: "EXPLAIN ANALYZE", viz: "schema"
  },
  "technical-writer": {
    arch: "docs", heroFlip: false, bg: "paper", card: "editorial-rule", layout: "academic-sheet",
    workLayout: "list-wide", secStyle: "centered-rule", skillStyle: "underlined",
    reveal: "ink-settle", motion: "wave-shimmer", hover: "underline-sweep", grade: "crisp-daylight",
    fonts: { head: "'Fraunces',serif", body: "'IBM Plex Sans',sans-serif", mono: "'IBM Plex Mono',monospace" },
    colors: { bg: "#fcfbf7", panel: "#ffffff", ink: "#171c26", muted: "#616b7d", accent: "#2563eb", line: "#dfe4ed", wash: "#e8effd", grad: "linear-gradient(135deg,#172554,#1d4ed8 58%,#60a5fa)" },
    order: ["work", "skills", "exp", "edu", "certs", "achievements", "strengths", "languages", "hobbies"],
    tag: "DOCS v2.0", cmd: "GET /v1/clarity", viz: "docs"
  },

  // === 2. BUSINESS & MANAGEMENT (10 roles — all unique arch, reveal, motion, colors, layout) ===
  "business-analyst": {
    arch: "exec-matrix", heroFlip: false, bg: "grid-fine", card: "left-accent", layout: "business-split",
    workLayout: "list-wide", secStyle: "overline-accent", skillStyle: "bordered-square",
    reveal: "slide-cascade", motion: "ticker-glide", hover: "lift-glow", grade: "arctic-blue",
    fonts: { head: "'Plus Jakarta Sans',sans-serif", body: "'IBM Plex Sans',sans-serif", mono: "'IBM Plex Mono',monospace" },
    colors: { bg: "#f4f6fa", panel: "#ffffff", ink: "#111827", muted: "#5b6475", accent: "#1d4ed8", line: "#dce3ef", wash: "#e5edff", grad: "linear-gradient(135deg,#0f172a,#1e40af 58%,#3b82f6)" },
    order: ["work", "exp", "skills", "edu", "certs", "achievements", "strengths", "languages", "hobbies"],
    tag: "STRATEGY BRIEF", cmd: "SWOT // KPI MATRIX", viz: "quadrant"
  },
  "business-development": {
    arch: "growth-funnel", heroFlip: true, bg: "diagonal", card: "glass-glow", layout: "business-split",
    workLayout: "grid-2", secStyle: "boxed-number", skillStyle: "pill",
    reveal: "elastic-spring", motion: "shimmer-line", hover: "tilt-3d", grade: "cinema-teal",
    fonts: { head: "'Outfit',sans-serif", body: "'DM Sans',sans-serif", mono: "'DM Mono',monospace" },
    colors: { bg: "#09181c", panel: "#10252b", ink: "#ecfeff", muted: "#8cb6bf", accent: "#2dd4bf", line: "#1d3d46", wash: "#13353d", grad: "linear-gradient(135deg,#082f49,#0f766e 58%,#2dd4bf)" },
    order: ["work", "exp", "achievements", "skills", "edu", "certs", "strengths", "languages", "hobbies"],
    tag: "PARTNERSHIPS", cmd: "PIPELINE GROWTH", viz: "trajectory"
  },
  "marketing": {
    arch: "lookbook", heroFlip: false, bg: "paper", card: "editorial-rule", layout: "creative-masonry",
    workLayout: "masonry", secStyle: "editorial-split", skillStyle: "underlined",
    reveal: "curtain-unveil", motion: "float-orb", hover: "underline-sweep", grade: "warm-film",
    fonts: { head: "'Fraunces',serif", body: "'Plus Jakarta Sans',sans-serif", mono: "'DM Mono',monospace" },
    colors: { bg: "#f7f1ea", panel: "#fffdf9", ink: "#281c16", muted: "#7c675b", accent: "#c2410c", line: "#e5d7cb", wash: "#fde9dc", grad: "linear-gradient(135deg,#431407,#c2410c 58%,#fb923c)" },
    order: ["work", "skills", "exp", "achievements", "edu", "certs", "strengths", "languages", "hobbies"],
    tag: "BRAND STORY", cmd: "CAMPAIGN VOL. 01", viz: "palette"
  },
  "digital-marketer": {
    arch: "bi-dashboard", heroFlip: false, bg: "dots", card: "cyber-top", layout: "single",
    workLayout: "featured-first", secStyle: "pill-tag", skillStyle: "bar-tag",
    reveal: "tabular-pop", motion: "pulse-aura", hover: "lift-glow", grade: "cyber-neon",
    fonts: { head: "'Syne',sans-serif", body: "'Outfit',sans-serif", mono: "'Space Grotesk',sans-serif" },
    colors: { bg: "#140c24", panel: "#1f1436", ink: "#fdf8ff", muted: "#b7a6d9", accent: "#f43f5e", line: "#39275c", wash: "#34163d", grad: "linear-gradient(135deg,#3b0764,#be185d 55%,#f43f5e)" },
    order: ["work", "skills", "exp", "certs", "achievements", "edu", "strengths", "languages", "hobbies"],
    tag: "GROWTH & ROAS", cmd: "CTR · ROAS · REACH", viz: "barchart"
  },
  "hr-professional": {
    arch: "bento", heroFlip: true, bg: "aurora-mesh", card: "soft-bento", layout: "single",
    workLayout: "grid-2", secStyle: "centered-rule", skillStyle: "pill",
    reveal: "blur-focus", motion: "breathing-mesh", hover: "scale-focus", grade: "warm-film",
    fonts: { head: "'Cormorant Garamond',serif", body: "'Plus Jakarta Sans',sans-serif", mono: "'DM Mono',monospace" },
    colors: { bg: "#faf5f2", panel: "#ffffff", ink: "#2b1d1c", muted: "#7e6765", accent: "#b45309", line: "#eadcd5", wash: "#fceee4", grad: "linear-gradient(135deg,#451a03,#b45309 58%,#f59e0b)" },
    order: ["exp", "skills", "work", "achievements", "edu", "certs", "strengths", "languages", "hobbies"],
    tag: "PEOPLE & CULTURE", cmd: "TALENT · CULTURE · CARE", viz: "pulse"
  },
  "project-coordinator": {
    arch: "sprint", heroFlip: false, bg: "crosshair", card: "left-accent", layout: "business-split",
    workLayout: "list-wide", secStyle: "mono-bracket", skillStyle: "mono-chip",
    reveal: "blueprint-draw", motion: "kinetic-marquee", hover: "border-trace", grade: "crisp-daylight",
    fonts: { head: "'Space Grotesk',sans-serif", body: "'Inter',sans-serif", mono: "'IBM Plex Mono',monospace" },
    colors: { bg: "#f4f7f2", panel: "#ffffff", ink: "#172116", muted: "#5f6e5d", accent: "#15803d", line: "#d8e3d5", wash: "#e2f5e4", grad: "linear-gradient(135deg,#14532d,#15803d 58%,#4ade80)" },
    order: ["work", "exp", "skills", "certs", "edu", "achievements", "strengths", "languages", "hobbies"],
    tag: "DELIVERY BOARD", cmd: "PLAN → ALIGN → SHIP", viz: "roadmap"
  },
  "operations-analyst": {
    arch: "pipeline", heroFlip: true, bg: "pinstripe", card: "ledger-box", layout: "finance-grid",
    workLayout: "list-wide", secStyle: "boxed-number", skillStyle: "bordered-square",
    reveal: "skew-drop", motion: "scan-beam", hover: "border-trace", grade: "arctic-blue",
    fonts: { head: "'IBM Plex Sans',sans-serif", body: "'IBM Plex Sans',sans-serif", mono: "'IBM Plex Mono',monospace" },
    colors: { bg: "#0d161f", panel: "#14212e", ink: "#eef4fa", muted: "#8fa6bd", accent: "#38bdf8", line: "#24384c", wash: "#162d40", grad: "linear-gradient(135deg,#0c4a6e,#0284c7 60%,#38bdf8)" },
    order: ["work", "exp", "skills", "certs", "edu", "achievements", "strengths", "languages", "hobbies"],
    tag: "SYSTEM FLOW", cmd: "LEAN // THROUGHPUT", viz: "pipeline"
  },
  "sales-professional": {
    arch: "pitch", heroFlip: false, bg: "diagonal", card: "brutal-offset", layout: "business-split",
    workLayout: "featured-first", secStyle: "editorial-split", skillStyle: "bar-tag",
    reveal: "horizon-zoom", motion: "wave-shimmer", hover: "brutal-snap", grade: "noir-gold",
    fonts: { head: "'Outfit',sans-serif", body: "'DM Sans',sans-serif", mono: "'DM Mono',monospace" },
    colors: { bg: "#0d0c0b", panel: "#171513", ink: "#faf6ef", muted: "#a69c8e", accent: "#eab308", line: "#2e2a24", wash: "#292212", grad: "linear-gradient(135deg,#1c1917,#854d0e 58%,#eab308)" },
    order: ["achievements", "work", "exp", "skills", "edu", "certs", "strengths", "languages", "hobbies"],
    tag: "REVENUE & TRUST", cmd: "QUOTA // RETENTION", viz: "trajectory"
  },
  "product-manager": {
    arch: "figma", heroFlip: false, bg: "dots", card: "glass-glow", layout: "business-split",
    workLayout: "grid-2", secStyle: "pill-tag", skillStyle: "pill",
    reveal: "neural-fade", motion: "orbit-spin", hover: "tilt-3d", grade: "cinema-teal",
    fonts: { head: "'Plus Jakarta Sans',sans-serif", body: "'Inter',sans-serif", mono: "'JetBrains Mono',monospace" },
    colors: { bg: "#0a101d", panel: "#121b30", ink: "#f4f7ff", muted: "#98a7c7", accent: "#818cf8", line: "#253354", wash: "#1c254a", grad: "linear-gradient(135deg,#1e1b4b,#4338ca 58%,#818cf8)" },
    order: ["work", "skills", "exp", "achievements", "edu", "certs", "strengths", "languages", "hobbies"],
    tag: "PRD // ROADMAP", cmd: "NOW → NEXT → LATER", viz: "roadmap"
  },
  "entrepreneur": {
    arch: "launchpad", heroFlip: false, bg: "aurora-mesh", card: "brutal-offset", layout: "single",
    workLayout: "featured-first", secStyle: "boxed-number", skillStyle: "dot-list",
    reveal: "perspective-flip", motion: "card-breathe", hover: "brutal-snap", grade: "amber-studio",
    fonts: { head: "'Syne',sans-serif", body: "'DM Sans',sans-serif", mono: "'Space Grotesk',sans-serif" },
    colors: { bg: "#09090c", panel: "#14141a", ink: "#ffffff", muted: "#a1a1b3", accent: "#ff6b35", line: "#2a2a36", wash: "#2d1a14", grad: "linear-gradient(135deg,#18181b,#9a3412 55%,#ff6b35)" },
    order: ["work", "achievements", "exp", "skills", "edu", "certs", "strengths", "languages", "hobbies"],
    tag: "VENTURE DECK", cmd: "SLIDE 01 // THESIS", viz: "trajectory"
  },

  // === 3. CREATIVE & DESIGN (10 roles — all unique arch, reveal, motion, colors, layout) ===
  "graphic-designer": {
    arch: "poster", heroFlip: false, bg: "dots", card: "brutal-offset", layout: "creative-masonry",
    workLayout: "masonry", secStyle: "editorial-split", skillStyle: "bordered-square",
    reveal: "curtain-unveil", motion: "float-orb", hover: "brutal-snap", grade: "amber-studio",
    fonts: { head: "'Syne',sans-serif", body: "'DM Sans',sans-serif", mono: "'DM Mono',monospace" },
    colors: { bg: "#f4efe6", panel: "#fffdf8", ink: "#141311", muted: "#6c665d", accent: "#ff4500", line: "#dbd2c3", wash: "#ffe6dc", grad: "linear-gradient(135deg,#1c1917,#c2410c 58%,#ff4500)" },
    order: ["work", "skills", "exp", "achievements", "edu", "certs", "strengths", "languages", "hobbies"],
    tag: "SWISS POSTER", cmd: "GRID // CMYK // FORM", viz: "palette"
  },
  "video-editor": {
    arch: "nle-timeline", heroFlip: false, bg: "scanline", card: "bracket-frame", layout: "single",
    workLayout: "featured-first", secStyle: "mono-bracket", skillStyle: "mono-chip",
    reveal: "perspective-flip", motion: "scan-beam", hover: "border-trace", grade: "cinema-teal",
    fonts: { head: "'Space Grotesk',sans-serif", body: "'DM Sans',sans-serif", mono: "'JetBrains Mono',monospace" },
    colors: { bg: "#08090d", panel: "#12141c", ink: "#f5f7ff", muted: "#8c93a8", accent: "#f97316", line: "#252938", wash: "#2c1b12", grad: "linear-gradient(135deg,#0f172a,#115e59 50%,#ea580c)" },
    order: ["work", "skills", "exp", "achievements", "edu", "certs", "strengths", "languages", "hobbies"],
    tag: "NLE TIMELINE", cmd: "00:01:24:08 // 24FPS", viz: "timeline"
  },
  "motion-designer": {
    arch: "keyframe", heroFlip: true, bg: "aurora-mesh", card: "glass-glow", layout: "creative-masonry",
    workLayout: "grid-2", secStyle: "pill-tag", skillStyle: "bar-tag",
    reveal: "horizon-zoom", motion: "breathing-mesh", hover: "tilt-3d", grade: "cyber-neon",
    fonts: { head: "'Syne',sans-serif", body: "'Outfit',sans-serif", mono: "'JetBrains Mono',monospace" },
    colors: { bg: "#0e081c", panel: "#191030", ink: "#faf5ff", muted: "#b19cd9", accent: "#d946ef", line: "#322159", wash: "#33164a", grad: "linear-gradient(135deg,#2e1065,#a21caf 55%,#ec4899)" },
    order: ["work", "skills", "exp", "achievements", "edu", "certs", "strengths", "languages", "hobbies"],
    tag: "MOTION BEZIER", cmd: "60FPS ◆ KEYFRAME", viz: "bezier"
  },
  "photographer": {
    arch: "viewfinder", heroFlip: false, bg: "crosshair", card: "bracket-frame", layout: "creative-masonry",
    workLayout: "masonry", secStyle: "centered-rule", skillStyle: "underlined",
    reveal: "blur-focus", motion: "shimmer-line", hover: "scale-focus", grade: "editorial-bw",
    fonts: { head: "'Cormorant Garamond',serif", body: "'Inter',sans-serif", mono: "'IBM Plex Mono',monospace" },
    colors: { bg: "#0c0c0c", panel: "#161616", ink: "#f5f5f5", muted: "#999999", accent: "#e5e5e5", line: "#2b2b2b", wash: "#222222", grad: "linear-gradient(135deg,#000000,#262626 60%,#525252)" },
    order: ["work", "exp", "skills", "achievements", "edu", "certs", "strengths", "languages", "hobbies"],
    tag: "35MM VIEWFINDER", cmd: "f/1.8 · 1/250s · ISO 100", viz: "exif"
  },
  "content-creator": {
    arch: "bento", heroFlip: false, bg: "diagonal", card: "soft-bento", layout: "single",
    workLayout: "grid-2", secStyle: "pill-tag", skillStyle: "pill",
    reveal: "elastic-spring", motion: "pulse-aura", hover: "tilt-3d", grade: "velvet-rose",
    fonts: { head: "'Outfit',sans-serif", body: "'Plus Jakarta Sans',sans-serif", mono: "'DM Mono',monospace" },
    colors: { bg: "#140a18", panel: "#211228", ink: "#fff5fb", muted: "#c49fb8", accent: "#fb7185", line: "#3d2247", wash: "#381833", grad: "linear-gradient(135deg,#4c0519,#be185d 55%,#fb7185)" },
    order: ["work", "skills", "achievements", "exp", "edu", "certs", "strengths", "languages", "hobbies"],
    tag: "CREATOR STUDIO", cmd: "ON AIR ✦ STORY", viz: "pulse"
  },
  "animator": {
    arch: "storyboard", heroFlip: true, bg: "dots", card: "brutal-offset", layout: "creative-masonry",
    workLayout: "grid-2", secStyle: "boxed-number", skillStyle: "dot-list",
    reveal: "skew-drop", motion: "orbit-spin", hover: "brutal-snap", grade: "amber-studio",
    fonts: { head: "'Fraunces',serif", body: "'Plus Jakarta Sans',sans-serif", mono: "'DM Mono',monospace" },
    colors: { bg: "#fff9ed", panel: "#ffffff", ink: "#1e1a12", muted: "#756a54", accent: "#d97706", line: "#eadcc1", wash: "#fef0cc", grad: "linear-gradient(135deg,#451a03,#d97706 58%,#fbbf24)" },
    order: ["work", "skills", "exp", "edu", "achievements", "certs", "strengths", "languages", "hobbies"],
    tag: "ONION SKIN", cmd: "FRAME 01 · 02 · 03", viz: "frames"
  },
  "fashion-designer": {
    arch: "lookbook", heroFlip: false, bg: "paper", card: "editorial-rule", layout: "creative-masonry",
    workLayout: "masonry", secStyle: "centered-rule", skillStyle: "underlined",
    reveal: "slide-cascade", motion: "wave-shimmer", hover: "underline-sweep", grade: "velvet-rose",
    fonts: { head: "'Cormorant Garamond',serif", body: "'DM Sans',sans-serif", mono: "'DM Mono',monospace" },
    colors: { bg: "#f6f0ef", panel: "#fffafa", ink: "#221417", muted: "#7c6166", accent: "#9f1239", line: "#e5d5d8", wash: "#f9e4e8", grad: "linear-gradient(135deg,#3b0718,#9f1239 58%,#e11d48)" },
    order: ["work", "skills", "exp", "achievements", "edu", "certs", "strengths", "languages", "hobbies"],
    tag: "ATELIER COUTURE", cmd: "COLLECTION // A-W", viz: "palette"
  },
  "illustrator": {
    arch: "figma", heroFlip: true, bg: "paper", card: "brutal-offset", layout: "creative-masonry",
    workLayout: "featured-first", secStyle: "overline-accent", skillStyle: "pill",
    reveal: "neural-fade", motion: "card-breathe", hover: "tilt-3d", grade: "warm-film",
    fonts: { head: "'Instrument Serif',serif", body: "'DM Sans',sans-serif", mono: "'DM Mono',monospace" },
    colors: { bg: "#f8f4e8", panel: "#fffdf7", ink: "#211d15", muted: "#736a58", accent: "#047857", line: "#e2dac6", wash: "#dff3ea", grad: "linear-gradient(135deg,#064e3b,#047857 58%,#34d399)" },
    order: ["work", "skills", "exp", "achievements", "edu", "certs", "strengths", "languages", "hobbies"],
    tag: "INK & CANVAS", cmd: "BRUSH // OBSERVATION", viz: "artboard"
  },
  "interior-designer": {
    arch: "floorplan", heroFlip: false, bg: "blueprint", card: "bracket-frame", layout: "creative-masonry",
    workLayout: "list-wide", secStyle: "editorial-split", skillStyle: "bordered-square",
    reveal: "blueprint-draw", motion: "matrix-drift", hover: "scale-focus", grade: "warm-film",
    fonts: { head: "'Playfair Display',serif", body: "'IBM Plex Sans',sans-serif", mono: "'IBM Plex Mono',monospace" },
    colors: { bg: "#f1efe9", panel: "#faf9f5", ink: "#24221e", muted: "#706b61", accent: "#8c6239", line: "#dbd6ca", wash: "#ede5d8", grad: "linear-gradient(135deg,#362719,#8c6239 58%,#c69c6d)" },
    order: ["work", "skills", "exp", "edu", "certs", "achievements", "strengths", "languages", "hobbies"],
    tag: "SPATIAL SCALE 1:50", cmd: "SPACE · LIGHT · MATERIAL", viz: "palette"
  },
  "copywriter": {
    arch: "broadsheet", heroFlip: false, bg: "paper", card: "editorial-rule", layout: "academic-sheet",
    workLayout: "list-wide", secStyle: "centered-rule", skillStyle: "underlined",
    reveal: "ink-settle", motion: "kinetic-marquee", hover: "underline-sweep", grade: "editorial-bw",
    fonts: { head: "'Fraunces',serif", body: "'IBM Plex Sans',sans-serif", mono: "'IBM Plex Mono',monospace" },
    colors: { bg: "#f9f6f0", panel: "#ffffff", ink: "#18181b", muted: "#64646e", accent: "#b91c1c", line: "#e2ddd3", wash: "#fee2e2", grad: "linear-gradient(135deg,#450a0a,#b91c1c 58%,#ef4444)" },
    order: ["work", "skills", "exp", "achievements", "edu", "certs", "strengths", "languages", "hobbies"],
    tag: "EDITORIAL PRESS", cmd: "HEADLINE // VOICE", viz: "docs"
  },

  // === 4. EDUCATION & RESEARCH (8 roles — all unique arch, reveal, motion, colors, layout) ===
  "teacher": {
    arch: "lesson", heroFlip: false, bg: "paper", card: "soft-bento", layout: "academic-sheet",
    workLayout: "grid-2", secStyle: "pill-tag", skillStyle: "pill",
    reveal: "elastic-spring", motion: "pulse-aura", hover: "scale-focus", grade: "crisp-daylight",
    fonts: { head: "'Fraunces',serif", body: "'Plus Jakarta Sans',sans-serif", mono: "'DM Mono',monospace" },
    colors: { bg: "#f4f7f1", panel: "#ffffff", ink: "#1b261b", muted: "#5c6d5c", accent: "#2f855a", line: "#d9e4d3", wash: "#e2f5e6", grad: "linear-gradient(135deg,#1c4532,#2f855a 58%,#68d391)" },
    order: ["edu", "exp", "work", "skills", "certs", "achievements", "strengths", "languages", "hobbies"],
    tag: "CLASSROOM STUDIO", cmd: "CURIOSITY & GROWTH", viz: "pulse"
  },
  "lecturer": {
    arch: "monograph", heroFlip: false, bg: "pinstripe", card: "editorial-rule", layout: "academic-sheet",
    workLayout: "list-wide", secStyle: "centered-rule", skillStyle: "underlined",
    reveal: "ink-settle", motion: "wave-shimmer", hover: "underline-sweep", grade: "warm-film",
    fonts: { head: "'Cormorant Garamond',serif", body: "'IBM Plex Sans',sans-serif", mono: "'IBM Plex Mono',monospace" },
    colors: { bg: "#f5f2eb", panel: "#fdfcf8", ink: "#211d18", muted: "#6e665c", accent: "#7c2d12", line: "#dfd7ca", wash: "#f5e6de", grad: "linear-gradient(135deg,#2c140b,#7c2d12 58%,#c2410c)" },
    order: ["edu", "exp", "work", "achievements", "certs", "skills", "strengths", "languages", "hobbies"],
    tag: "SYMPOSIUM CV", cmd: "ACADEMIA // LECTURE", viz: "docs"
  },
  "researcher": {
    arch: "notebook", heroFlip: false, bg: "paper", card: "left-accent", layout: "academic-sheet",
    workLayout: "list-wide", secStyle: "boxed-number", skillStyle: "bordered-square",
    reveal: "curtain-unveil", motion: "shimmer-line", hover: "border-trace", grade: "arctic-blue",
    fonts: { head: "'Playfair Display',serif", body: "'IBM Plex Sans',sans-serif", mono: "'IBM Plex Mono',monospace" },
    colors: { bg: "#f6f8fa", panel: "#ffffff", ink: "#16202a", muted: "#586878", accent: "#0f4c81", line: "#dce3ea", wash: "#e4effa", grad: "linear-gradient(135deg,#0a2540,#0f4c81 58%,#3b82f6)" },
    order: ["edu", "work", "achievements", "exp", "certs", "skills", "strengths", "languages", "hobbies"],
    tag: "JOURNAL MONOGRAPH", cmd: "ISSN // PEER REVIEW", viz: "scatter"
  },
  "research-assistant": {
    arch: "docs", heroFlip: true, bg: "grid-fine", card: "left-accent", layout: "academic-sheet",
    workLayout: "grid-2", secStyle: "mono-bracket", skillStyle: "mono-chip",
    reveal: "tabular-pop", motion: "ticker-glide", hover: "lift-glow", grade: "arctic-blue",
    fonts: { head: "'Space Grotesk',sans-serif", body: "'IBM Plex Sans',sans-serif", mono: "'JetBrains Mono',monospace" },
    colors: { bg: "#f2f6fb", panel: "#ffffff", ink: "#131e30", muted: "#566782", accent: "#4f46e5", line: "#d8e1f0", wash: "#e8ebff", grad: "linear-gradient(135deg,#1e1b4b,#4f46e5 58%,#818cf8)" },
    order: ["edu", "work", "skills", "exp", "certs", "achievements", "strengths", "languages", "hobbies"],
    tag: "LAB DOSSIER", cmd: "METHODOLOGY // DATA", viz: "barchart"
  },
  "subject-expert": {
    arch: "broadsheet", heroFlip: false, bg: "pinstripe", card: "editorial-rule", layout: "single",
    workLayout: "featured-first", secStyle: "editorial-split", skillStyle: "bar-tag",
    reveal: "horizon-zoom", motion: "card-breathe", hover: "underline-sweep", grade: "noir-gold",
    fonts: { head: "'Cormorant Garamond',serif", body: "'DM Sans',sans-serif", mono: "'DM Mono',monospace" },
    colors: { bg: "#111015", panel: "#1a1820", ink: "#f7f4ec", muted: "#a59fa8", accent: "#e2b04a", line: "#2e2b38", wash: "#2a2315", grad: "linear-gradient(135deg,#181512,#785616 58%,#e2b04a)" },
    order: ["skills", "work", "exp", "edu", "certs", "achievements", "strengths", "languages", "hobbies"],
    tag: "KNOWLEDGE CODEX", cmd: "DOMAIN AUTHORITY", viz: "docs"
  },
  "education-creator": {
    arch: "nle-timeline", heroFlip: false, bg: "dots", card: "soft-bento", layout: "single",
    workLayout: "grid-2", secStyle: "pill-tag", skillStyle: "pill",
    reveal: "blur-focus", motion: "float-orb", hover: "tilt-3d", grade: "cyber-neon",
    fonts: { head: "'Outfit',sans-serif", body: "'Plus Jakarta Sans',sans-serif", mono: "'JetBrains Mono',monospace" },
    colors: { bg: "#0d1324", panel: "#151f38", ink: "#f3f7ff", muted: "#94a6cc", accent: "#38bdf8", line: "#26365c", wash: "#162c4d", grad: "linear-gradient(135deg,#0c1e4a,#0284c7 58%,#38bdf8)" },
    order: ["work", "skills", "exp", "edu", "certs", "achievements", "strengths", "languages", "hobbies"],
    tag: "COURSE PLAYER", cmd: "LESSON 01 ▶ PLAY", viz: "frames"
  },
  "instructional-designer": {
    arch: "sprint", heroFlip: false, bg: "blueprint", card: "cyber-top", layout: "business-split",
    workLayout: "list-wide", secStyle: "overline-accent", skillStyle: "dot-list",
    reveal: "blueprint-draw", motion: "matrix-drift", hover: "lift-glow", grade: "crisp-daylight",
    fonts: { head: "'Plus Jakarta Sans',sans-serif", body: "'DM Sans',sans-serif", mono: "'IBM Plex Mono',monospace" },
    colors: { bg: "#f3f5f8", panel: "#ffffff", ink: "#161d29", muted: "#5d697a", accent: "#7c3aed", line: "#dce2eb", wash: "#efe9fe", grad: "linear-gradient(135deg,#2e1065,#7c3aed 58%,#a78bfa)" },
    order: ["work", "skills", "exp", "edu", "certs", "achievements", "strengths", "languages", "hobbies"],
    tag: "ADDIE BLUEPRINT", cmd: "DESIGN → ENGAGE → ASSESS", viz: "roadmap"
  },
  "tutor": {
    arch: "bento", heroFlip: true, bg: "paper", card: "soft-bento", layout: "single",
    workLayout: "grid-2", secStyle: "centered-rule", skillStyle: "pill",
    reveal: "skew-drop", motion: "orbit-spin", hover: "scale-focus", grade: "warm-film",
    fonts: { head: "'Fraunces',serif", body: "'Outfit',sans-serif", mono: "'DM Mono',monospace" },
    colors: { bg: "#fbf7f0", panel: "#ffffff", ink: "#241e16", muted: "#756a5a", accent: "#ea580c", line: "#eadfcb", wash: "#ffedd5", grad: "linear-gradient(135deg,#431407,#ea580c 58%,#fdba74)" },
    order: ["skills", "exp", "work", "edu", "certs", "achievements", "strengths", "languages", "hobbies"],
    tag: "1-ON-1 MENTOR", cmd: "ADAPTIVE LEARNING", viz: "pulse"
  },

  // === 5. FINANCE & ADMINISTRATION (8 roles — all unique arch, reveal, motion, colors, layout) ===
  "accountant": {
    arch: "ledger", heroFlip: false, bg: "pinstripe", card: "ledger-box", layout: "finance-grid",
    workLayout: "list-wide", secStyle: "boxed-number", skillStyle: "bordered-square",
    reveal: "tabular-pop", motion: "scan-beam", hover: "border-trace", grade: "noir-gold",
    fonts: { head: "'IBM Plex Sans',sans-serif", body: "'IBM Plex Sans',sans-serif", mono: "'IBM Plex Mono',monospace" },
    colors: { bg: "#0a0d0c", panel: "#121715", ink: "#f2f7f4", muted: "#93a39b", accent: "#d4af37", line: "#26302b", wash: "#242114", grad: "linear-gradient(135deg,#0c1410,#3f3615 58%,#d4af37)" },
    order: ["exp", "certs", "edu", "skills", "work", "achievements", "strengths", "languages", "hobbies"],
    tag: "GENERAL LEDGER", cmd: "BALANCED // RECONCILED", viz: "schema"
  },
  "financial-analyst": {
    arch: "ticker", heroFlip: false, bg: "grid-fine", card: "cyber-top", layout: "finance-grid",
    workLayout: "featured-first", secStyle: "overline-accent", skillStyle: "bar-tag",
    reveal: "horizon-zoom", motion: "ticker-glide", hover: "lift-glow", grade: "cinema-teal",
    fonts: { head: "'Space Grotesk',sans-serif", body: "'IBM Plex Sans',sans-serif", mono: "'JetBrains Mono',monospace" },
    colors: { bg: "#061117", panel: "#0d1d26", ink: "#eaf7fa", muted: "#88aab8", accent: "#14b8a6", line: "#1d3745", wash: "#11333a", grad: "linear-gradient(135deg,#042f2e,#0f766e 58%,#2dd4bf)" },
    order: ["work", "skills", "exp", "certs", "edu", "achievements", "strengths", "languages", "hobbies"],
    tag: "EQUITY TERMINAL", cmd: "ROI · DCF · FORECAST", viz: "trajectory"
  },
  "banking": {
    arch: "monograph", heroFlip: false, bg: "pinstripe", card: "editorial-rule", layout: "finance-grid",
    workLayout: "list-wide", secStyle: "centered-rule", skillStyle: "underlined",
    reveal: "ink-settle", motion: "shimmer-line", hover: "underline-sweep", grade: "crisp-daylight",
    fonts: { head: "'Cormorant Garamond',serif", body: "'IBM Plex Sans',sans-serif", mono: "'IBM Plex Mono',monospace" },
    colors: { bg: "#f4f6f5", panel: "#ffffff", ink: "#12211b", muted: "#586b63", accent: "#065f46", line: "#d5dfd9", wash: "#e1f0e9", grad: "linear-gradient(135deg,#022c22,#065f46 58%,#10b981)" },
    order: ["exp", "certs", "skills", "work", "edu", "achievements", "strengths", "languages", "hobbies"],
    tag: "PRIVATE WEALTH", cmd: "TRUST // GOVERNANCE", viz: "barchart"
  },
  "auditor": {
    arch: "soc-hud", heroFlip: false, bg: "crosshair", card: "ledger-box", layout: "finance-grid",
    workLayout: "grid-2", secStyle: "mono-bracket", skillStyle: "mono-chip",
    reveal: "blueprint-draw", motion: "radar-sweep", hover: "border-trace", grade: "crisp-daylight",
    fonts: { head: "'IBM Plex Mono',monospace", body: "'IBM Plex Sans',sans-serif", mono: "'IBM Plex Mono',monospace" },
    colors: { bg: "#f5f5f7", panel: "#ffffff", ink: "#141419", muted: "#616170", accent: "#334155", line: "#dcdce2", wash: "#e8eaf0", grad: "linear-gradient(135deg,#0f172a,#334155 58%,#64748b)" },
    order: ["certs", "exp", "work", "skills", "edu", "achievements", "strengths", "languages", "hobbies"],
    tag: "ASSURANCE & AUDIT", cmd: "CONTROL: VERIFIED ✓", viz: "sla"
  },
  "tax-consultant": {
    arch: "docs", heroFlip: true, bg: "paper", card: "left-accent", layout: "finance-grid",
    workLayout: "list-wide", secStyle: "editorial-split", skillStyle: "dot-list",
    reveal: "curtain-unveil", motion: "wave-shimmer", hover: "tilt-3d", grade: "noir-gold",
    fonts: { head: "'Playfair Display',serif", body: "'IBM Plex Sans',sans-serif", mono: "'IBM Plex Mono',monospace" },
    colors: { bg: "#121110", panel: "#1b1a18", ink: "#f6f4ef", muted: "#9e988d", accent: "#c59b48", line: "#312e29", wash: "#292318", grad: "linear-gradient(135deg,#1c1917,#715622 58%,#c59b48)" },
    order: ["certs", "exp", "skills", "work", "edu", "achievements", "strengths", "languages", "hobbies"],
    tag: "TAX ADVISORY", cmd: "STATUTE // COMPLIANCE", viz: "docs"
  },
  "admin-executive": {
    arch: "exec-matrix", heroFlip: false, bg: "grid-fine", card: "soft-bento", layout: "business-split",
    workLayout: "grid-2", secStyle: "pill-tag", skillStyle: "pill",
    reveal: "slide-cascade", motion: "card-breathe", hover: "scale-focus", grade: "arctic-blue",
    fonts: { head: "'Plus Jakarta Sans',sans-serif", body: "'Inter',sans-serif", mono: "'DM Mono',monospace" },
    colors: { bg: "#f4f6f9", panel: "#ffffff", ink: "#171d29", muted: "#5f6b7e", accent: "#0369a1", line: "#dbe2ec", wash: "#e2f0fa", grad: "linear-gradient(135deg,#0c4a6e,#0369a1 58%,#38bdf8)" },
    order: ["exp", "skills", "work", "edu", "certs", "achievements", "strengths", "languages", "hobbies"],
    tag: "EXECUTIVE DESK", cmd: "ORDER // PRIORITY", viz: "roadmap"
  },
  "office-manager": {
    arch: "servicedesk", heroFlip: true, bg: "paper", card: "soft-bento", layout: "business-split",
    workLayout: "grid-2", secStyle: "centered-rule", skillStyle: "pill",
    reveal: "blur-focus", motion: "pulse-aura", hover: "scale-focus", grade: "warm-film",
    fonts: { head: "'Outfit',sans-serif", body: "'DM Sans',sans-serif", mono: "'DM Mono',monospace" },
    colors: { bg: "#f8f4ef", panel: "#ffffff", ink: "#241d17", muted: "#75675a", accent: "#9a3412", line: "#e6dcd1", wash: "#fae9dd", grad: "linear-gradient(135deg,#431407,#9a3412 58%,#ea580c)" },
    order: ["exp", "skills", "work", "achievements", "edu", "certs", "strengths", "languages", "hobbies"],
    tag: "WORKPLACE OPS", cmd: "PEOPLE & OPERATIONS", viz: "sla"
  },
  "data-entry": {
    arch: "schema", heroFlip: false, bg: "grid-fine", card: "ledger-box", layout: "single",
    workLayout: "list-wide", secStyle: "mono-bracket", skillStyle: "bordered-square",
    reveal: "skew-drop", motion: "matrix-drift", hover: "border-trace", grade: "crisp-daylight",
    fonts: { head: "'IBM Plex Mono',monospace", body: "'IBM Plex Sans',sans-serif", mono: "'IBM Plex Mono',monospace" },
    colors: { bg: "#f2f5f3", panel: "#ffffff", ink: "#16201a", muted: "#5c6c62", accent: "#047857", line: "#d5e0d9", wash: "#def3e8", grad: "linear-gradient(135deg,#064e3b,#047857 58%,#34d399)" },
    order: ["skills", "exp", "work", "certs", "edu", "achievements", "strengths", "languages", "hobbies"],
    tag: "PRECISION GRID", cmd: "99.9% ACCURACY", viz: "barchart"
  },

  // === 6. GENERAL & PROFESSIONAL (9 roles — all unique arch, reveal, motion, colors, layout) ===
  "student": {
    arch: "launchpad", heroFlip: false, bg: "aurora-mesh", card: "glass-glow", layout: "single",
    workLayout: "grid-2", secStyle: "pill-tag", skillStyle: "pill",
    reveal: "elastic-spring", motion: "breathing-mesh", hover: "tilt-3d", grade: "cyber-neon",
    fonts: { head: "'Outfit',sans-serif", body: "'Plus Jakarta Sans',sans-serif", mono: "'JetBrains Mono',monospace" },
    colors: { bg: "#0b1120", panel: "#131c33", ink: "#f8fafc", muted: "#94a3b8", accent: "#38bdf8", line: "#243354", wash: "#172a4a", grad: "linear-gradient(135deg,#0f172a,#2563eb 55%,#38bdf8)" },
    order: ["edu", "work", "skills", "certs", "achievements", "exp", "strengths", "languages", "hobbies"],
    tag: "NEXT-GEN LAUNCHPAD", cmd: "OPEN TO ROLES & INTERNSHIPS", viz: "pulse"
  },
  "freelancer": {
    arch: "pitch", heroFlip: false, bg: "dots", card: "brutal-offset", layout: "creative-masonry",
    workLayout: "masonry", secStyle: "editorial-split", skillStyle: "bar-tag",
    reveal: "perspective-flip", motion: "float-orb", hover: "brutal-snap", grade: "cyber-neon",
    fonts: { head: "'Syne',sans-serif", body: "'DM Sans',sans-serif", mono: "'DM Mono',monospace" },
    colors: { bg: "#100c1c", panel: "#1b152e", ink: "#faf5ff", muted: "#b4a7d6", accent: "#d6ff4f", line: "#352957", wash: "#2b2542", grad: "linear-gradient(135deg,#2e1065,#7c3aed 55%,#d6ff4f)" },
    order: ["work", "skills", "exp", "achievements", "certs", "edu", "strengths", "languages", "hobbies"],
    tag: "INDEPENDENT STUDIO", cmd: "AVAILABLE FOR PROJECTS", viz: "palette"
  },
  "general-professional": {
    arch: "bento", heroFlip: true, bg: "grid-fine", card: "soft-bento", layout: "single",
    workLayout: "featured-first", secStyle: "overline-accent", skillStyle: "pill",
    reveal: "blur-focus", motion: "pulse-aura", hover: "lift-glow", grade: "arctic-blue",
    fonts: { head: "'Plus Jakarta Sans',sans-serif", body: "'Inter',sans-serif", mono: "'DM Mono',monospace" },
    colors: { bg: "#f5f7fa", panel: "#ffffff", ink: "#141923", muted: "#626d82", accent: "#2563eb", line: "#dce3ed", wash: "#e5efff", grad: "linear-gradient(135deg,#1e293b,#2563eb 58%,#60a5fa)" },
    order: ["skills", "work", "exp", "edu", "certs", "achievements", "strengths", "languages", "hobbies"],
    tag: "MODERN FOLIO", cmd: "PORTFOLIO PROFILE", viz: "pulse"
  },
  "customer-support": {
    arch: "servicedesk", heroFlip: false, bg: "aurora-mesh", card: "soft-bento", layout: "single",
    workLayout: "grid-2", secStyle: "centered-rule", skillStyle: "dot-list",
    reveal: "horizon-zoom", motion: "orbit-spin", hover: "scale-focus", grade: "cinema-teal",
    fonts: { head: "'Outfit',sans-serif", body: "'DM Sans',sans-serif", mono: "'DM Mono',monospace" },
    colors: { bg: "#081417", panel: "#102328", ink: "#ecfeff", muted: "#8eb8bf", accent: "#34d399", line: "#1d3b42", wash: "#123438", grad: "linear-gradient(135deg,#064e3b,#0f766e 58%,#34d399)" },
    order: ["exp", "skills", "achievements", "work", "certs", "edu", "strengths", "languages", "hobbies"],
    tag: "CUSTOMER CARE HUB", cmd: "CSAT · EMPATHY · SPEED", viz: "sla"
  },
  "crm": {
    arch: "growth-funnel", heroFlip: true, bg: "diagonal", card: "left-accent", layout: "business-split",
    workLayout: "list-wide", secStyle: "boxed-number", skillStyle: "bordered-square",
    reveal: "slide-cascade", motion: "shimmer-line", hover: "lift-glow", grade: "velvet-rose",
    fonts: { head: "'Space Grotesk',sans-serif", body: "'Plus Jakarta Sans',sans-serif", mono: "'DM Mono',monospace" },
    colors: { bg: "#170e18", panel: "#241626", ink: "#fdf4ff", muted: "#bfa3c4", accent: "#f472b6", line: "#3d2540", wash: "#361a38", grad: "linear-gradient(135deg,#500724,#be185d 58%,#f472b6)" },
    order: ["exp", "work", "skills", "achievements", "edu", "certs", "strengths", "languages", "hobbies"],
    tag: "RETENTION & VALUE", cmd: "NPS · LIFECYCLE", viz: "trajectory"
  },
  "admin-assistant": {
    arch: "lesson", heroFlip: false, bg: "paper", card: "editorial-rule", layout: "single",
    workLayout: "list-wide", secStyle: "centered-rule", skillStyle: "underlined",
    reveal: "ink-settle", motion: "wave-shimmer", hover: "underline-sweep", grade: "crisp-daylight",
    fonts: { head: "'Plus Jakarta Sans',sans-serif", body: "'IBM Plex Sans',sans-serif", mono: "'IBM Plex Mono',monospace" },
    colors: { bg: "#f6f5f0", panel: "#ffffff", ink: "#1e201d", muted: "#676b63", accent: "#3f6212", line: "#dfe2d7", wash: "#eaf2de", grad: "linear-gradient(135deg,#1a2e05,#3f6212 58%,#84cc16)" },
    order: ["exp", "skills", "edu", "certs", "work", "achievements", "strengths", "languages", "hobbies"],
    tag: "ORGANIZED DESK", cmd: "COORDINATION // CARE", viz: "roadmap"
  },
  "virtual-assistant": {
    arch: "pipeline", heroFlip: false, bg: "dots", card: "glass-glow", layout: "single",
    workLayout: "grid-2", secStyle: "mono-bracket", skillStyle: "mono-chip",
    reveal: "glitch-snap", motion: "scan-beam", hover: "border-trace", grade: "arctic-blue",
    fonts: { head: "'JetBrains Mono',monospace", body: "'Inter',sans-serif", mono: "'JetBrains Mono',monospace" },
    colors: { bg: "#09101a", panel: "#111c2d", ink: "#f0f7ff", muted: "#8ea6c7", accent: "#a78bfa", line: "#223452", wash: "#1c2345", grad: "linear-gradient(135deg,#1e1b4b,#4f46e5 58%,#a78bfa)" },
    order: ["skills", "work", "exp", "certs", "edu", "achievements", "strengths", "languages", "hobbies"],
    tag: "REMOTE // ASYNC", cmd: "GLOBAL TIMEZONE READY", viz: "sla"
  },
  "career-changer": {
    arch: "bridge", heroFlip: true, bg: "diagonal", card: "left-accent", layout: "single",
    workLayout: "featured-first", secStyle: "editorial-split", skillStyle: "pill",
    reveal: "curtain-unveil", motion: "card-breathe", hover: "lift-glow", grade: "warm-film",
    fonts: { head: "'Fraunces',serif", body: "'DM Sans',sans-serif", mono: "'DM Mono',monospace" },
    colors: { bg: "#f5efe6", panel: "#fffdf9", ink: "#241d15", muted: "#756756", accent: "#b45309", line: "#e3d6c4", wash: "#fdebd2", grad: "linear-gradient(135deg,#451a03,#b45309 58%,#f59e0b)" },
    order: ["strengths", "skills", "work", "exp", "certs", "edu", "achievements", "languages", "hobbies"],
    tag: "NEXT CHAPTER BRIDGE", cmd: "TRANSFERABLE SUPERPOWERS", viz: "trajectory"
  },
  "multi-skilled": {
    arch: "poster", heroFlip: false, bg: "crosshair", card: "soft-bento", layout: "creative-masonry",
    workLayout: "masonry", secStyle: "boxed-number", skillStyle: "bar-tag",
    reveal: "skew-drop", motion: "kinetic-marquee", hover: "tilt-3d", grade: "cyber-neon",
    fonts: { head: "'Syne',sans-serif", body: "'Outfit',sans-serif", mono: "'Space Grotesk',sans-serif" },
    colors: { bg: "#0f1018", panel: "#181a28", ink: "#f8f9ff", muted: "#9ca3c4", accent: "#2dd4bf", line: "#2b2f47", wash: "#173236", grad: "linear-gradient(135deg,#1e1b4b,#0f766e 58%,#2dd4bf)" },
    order: ["skills", "work", "exp", "achievements", "certs", "edu", "strengths", "languages", "hobbies"],
    tag: "VERSATILE MATRIX", cmd: "MULTI-DISCIPLINARY", viz: "quadrant"
  }
};

window.renderRoleWidget = function(spec, d, p, esc) {
  const v = spec.viz;
  const topSkills = d.skills.slice(0, 4);
  if (v === "code") {
    const stack = topSkills.map(s => `"${esc(s)}"`).join(", ") || '"Systems", "Code"';
    return `<pre class="role-widget code-card"><code><span class="c-k">const</span> <span class="c-v">engineer</span> = {
  <span class="c-p">role</span>: <span class="c-s">"${esc(p.shortLabel || p.label)}"</span>,
  <span class="c-p">builds</span>: <span class="c-n">${d.projects.length}</span>,
  <span class="c-p">stack</span>: [${stack}]
};</code></pre>`;
  }
  if (v === "barchart") {
    const vals = [58, 76, 92, 84];
    return `<div class="role-widget viz-card">
      <div class="viz-head"><span>${esc(spec.tag)}</span><b>${esc(spec.cmd)}</b></div>
      <div class="viz-bars">${vals.map((val, i) => `<div class="viz-bar-col"><i style="height:${val}%"></i><small>${esc(topSkills[i] || `KPI ${i+1}`)}</small></div>`).join("")}</div>
    </div>`;
  }
  if (v === "scatter") {
    return `<div class="role-widget viz-card">
      <div class="viz-head"><span>${esc(spec.tag)}</span><b>${esc(spec.cmd)}</b></div>
      <svg class="viz-svg" viewBox="0 0 220 74" fill="none">
        <line x1="10" y1="64" x2="210" y2="10" stroke="var(--folio-accent)" stroke-width="1.5" stroke-dasharray="4 4"/>
        <circle cx="32" cy="54" r="4" fill="var(--folio-accent)"/><circle cx="64" cy="48" r="5" fill="var(--folio-accent)" opacity=".7"/>
        <circle cx="96" cy="36" r="4" fill="var(--folio-accent)"/><circle cx="132" cy="30" r="6" fill="var(--folio-accent)" opacity=".85"/>
        <circle cx="168" cy="20" r="4" fill="var(--folio-accent)"/><circle cx="195" cy="14" r="5" fill="var(--folio-accent)"/>
      </svg>
    </div>`;
  }
  if (v === "neural") {
    return `<div class="role-widget viz-card">
      <div class="viz-head"><span>${esc(spec.tag)}</span><b>${esc(spec.cmd)}</b></div>
      <svg class="viz-svg" viewBox="0 0 220 74" fill="none">
        <g stroke="var(--folio-accent)" stroke-opacity=".4" stroke-width="1.2">
          <line x1="30" y1="18" x2="110" y2="14"/><line x1="30" y1="18" x2="110" y2="38"/><line x1="30" y1="18" x2="110" y2="60"/>
          <line x1="30" y1="54" x2="110" y2="14"/><line x1="30" y1="54" x2="110" y2="38"/><line x1="30" y1="54" x2="110" y2="60"/>
          <line x1="110" y1="14" x2="190" y2="37"/><line x1="110" y1="38" x2="190" y2="37"/><line x1="110" y1="60" x2="190" y2="37"/>
        </g>
        <circle cx="30" cy="18" r="5" fill="var(--folio-accent)"/><circle cx="30" cy="54" r="5" fill="var(--folio-accent)"/>
        <circle cx="110" cy="14" r="5" fill="var(--folio-accent)"/><circle cx="110" cy="38" r="5" fill="var(--folio-accent)"/><circle cx="110" cy="60" r="5" fill="var(--folio-accent)"/>
        <circle cx="190" cy="37" r="7" fill="var(--folio-accent)"/>
      </svg>
    </div>`;
  }
  if (v === "radar") {
    return `<div class="role-widget viz-card">
      <div class="viz-head"><span>${esc(spec.tag)}</span><b>${esc(spec.cmd)}</b></div>
      <div class="radar-row">
        <svg class="radar-svg" viewBox="0 0 80 80" fill="none">
          <circle cx="40" cy="40" r="34" stroke="var(--folio-accent)" stroke-opacity=".35"/>
          <circle cx="40" cy="40" r="22" stroke="var(--folio-accent)" stroke-opacity=".35"/>
          <circle cx="40" cy="40" r="10" stroke="var(--folio-accent)" stroke-opacity=".5"/>
          <line class="radar-beam" x1="40" y1="40" x2="68" y2="18" stroke="var(--folio-accent)" stroke-width="2"/>
          <circle cx="40" cy="40" r="3" fill="var(--folio-accent)"/>
        </svg>
        <div class="radar-meta"><span>THREAT POSTURE: HARDENED</span><span>ASSESSMENTS: ${d.projects.length}</span><span>CERTS: ${d.certifications.length}</span></div>
      </div>
    </div>`;
  }
  if (v === "pipeline" || v === "roadmap") {
    const steps = v === "pipeline" ? ["BUILD", "TEST", "DEPLOY", "SCALE"] : ["DISCOVER", "DEFINE", "BUILD", "SHIP"];
    return `<div class="role-widget viz-card">
      <div class="viz-head"><span>${esc(spec.tag)}</span><b>${esc(spec.cmd)}</b></div>
      <div class="pipe-row">${steps.map(st => `<span><i></i>${st}</span>`).join("<b>→</b>")}</div>
    </div>`;
  }
  if (v === "artboard" || v === "palette") {
    return `<div class="role-widget viz-card">
      <div class="viz-head"><span>${esc(spec.tag)}</span><b>${esc(spec.cmd)}</b></div>
      <div class="swatch-row"><i style="background:var(--folio-accent)"></i><i style="background:var(--folio-ink)"></i><i style="background:var(--folio-muted)"></i><i style="background:var(--folio-wash)"></i><span>8px GRID · SYSTEM</span></div>
    </div>`;
  }
  if (v === "schema") {
    return `<div class="role-widget viz-card">
      <div class="viz-head"><span>${esc(spec.tag)}</span><b>${esc(spec.cmd)}</b></div>
      <div class="schema-table"><div><b>PK</b><span>profile_id</span><em>UUID</em></div><div><b>IX</b><span>work_items</span><em>${d.projects.length} ROWS</em></div><div><b>FK</b><span>credentials</span><em>${d.certifications.length} ROWS</em></div></div>
    </div>`;
  }
  if (v === "trajectory") {
    return `<div class="role-widget viz-card">
      <div class="viz-head"><span>${esc(spec.tag)}</span><b>${esc(spec.cmd)}</b></div>
      <svg class="viz-svg" viewBox="0 0 220 70" fill="none">
        <path class="draw-path" d="M10 58 Q 70 50, 115 34 T 210 10" stroke="var(--folio-accent)" stroke-width="2.5"/>
        <circle cx="210" cy="10" r="5" fill="var(--folio-accent)"/>
      </svg>
    </div>`;
  }
  if (v === "timeline") {
    return `<div class="role-widget viz-card">
      <div class="viz-head"><span>${esc(spec.tag)}</span><b>${esc(spec.cmd)}</b></div>
      <div class="nle-tracks"><div class="trk"><span>V1</span><i style="width:72%"></i></div><div class="trk"><span>A1</span><i style="width:88%"></i></div><div class="trk"><span>FX</span><i style="width:54%"></i></div></div>
    </div>`;
  }
  if (v === "bezier") {
    return `<div class="role-widget viz-card">
      <div class="viz-head"><span>${esc(spec.tag)}</span><b>${esc(spec.cmd)}</b></div>
      <svg class="viz-svg" viewBox="0 0 220 70" fill="none">
        <path class="draw-path" d="M15 58 C 75 58, 125 12, 205 12" stroke="var(--folio-accent)" stroke-width="2.5"/>
        <rect x="11" y="54" width="8" height="8" transform="rotate(45 15 58)" fill="var(--folio-accent)"/>
        <rect x="201" y="8" width="8" height="8" transform="rotate(45 205 12)" fill="var(--folio-accent)"/>
      </svg>
    </div>`;
  }
  if (v === "exif") {
    return `<div class="role-widget viz-card">
      <div class="viz-head"><span>${esc(spec.tag)}</span><b>${esc(spec.cmd)}</b></div>
      <div class="exif-grid"><span>APERTURE<b>f/1.8</b></span><span>SHUTTER<b>1/250s</b></span><span>ISO<b>100</b></span></div>
    </div>`;
  }
  if (v === "frames") {
    return `<div class="role-widget viz-card">
      <div class="viz-head"><span>${esc(spec.tag)}</span><b>${esc(spec.cmd)}</b></div>
      <div class="frame-strip"><span>F01</span><span>F02</span><span class="active">F03</span><span>F04</span></div>
    </div>`;
  }
  if (v === "quadrant") {
    return `<div class="role-widget viz-card">
      <div class="viz-head"><span>${esc(spec.tag)}</span><b>${esc(spec.cmd)}</b></div>
      <div class="quad-grid"><span>STRATEGY</span><span>EXECUTION</span><span>INSIGHT</span><span>IMPACT</span></div>
    </div>`;
  }
  if (v === "sla") {
    return `<div class="role-widget viz-card">
      <div class="viz-head"><span>${esc(spec.tag)}</span><b>${esc(spec.cmd)}</b></div>
      <div class="sla-row"><span><i></i> SYSTEMS OPERATIONAL</span><b>${d.skills.length} TOOLS</b></div>
    </div>`;
  }
  if (v === "docs") {
    return `<div class="role-widget viz-card">
      <div class="viz-head"><span>${esc(spec.tag)}</span><b>${esc(spec.cmd)}</b></div>
      <div class="docs-lines"><i></i><i style="width:78%"></i><i style="width:55%"></i></div>
    </div>`;
  }
  return `<div class="role-widget viz-card">
    <div class="viz-head"><span>${esc(spec.tag)}</span><b>${esc(spec.cmd)}</b></div>
    <div class="pulse-quote">“${esc(p.quote)}”</div>
  </div>`;
};
