function makeLogoSvg({ bg1, bg2, shape, text, textColor = "#ffffff", accent = "#ffffff" }) {
  const gradId = `g_${Math.random().toString(36).slice(2, 9)}`;
  const shapes = {
    triangle: `<path d="M32 13L49 47H15L32 13Z" fill="none" stroke="${accent}" stroke-width="3.5" stroke-linejoin="round"/><path d="M32 23L39 39H25L32 23Z" fill="${accent}"/>`,
    fila: `<rect x="16" y="17" width="32" height="7" rx="3.5" fill="#ef4444"/><rect x="16" y="28" width="24" height="7" rx="3.5" fill="${accent}"/><rect x="16" y="39" width="8" height="10" rx="2" fill="${accent}"/>`,
    shield: `<path d="M32 12L48 19V32C48 42 41 49 32 52C23 49 16 42 16 32V19L32 12Z" fill="none" stroke="${accent}" stroke-width="3"/><text x="32" y="37" text-anchor="middle" fill="${textColor}" font-family="Plus Jakarta Sans, sans-serif" font-weight="800" font-size="13">${text}</text>`,
    lens: `<circle cx="26" cy="32" r="9" fill="none" stroke="${accent}" stroke-width="3"/><circle cx="38" cy="32" r="9" fill="none" stroke="${accent}" stroke-width="3" opacity="0.85"/>`,
    leaf: `<path d="M46 16C30 16 18 26 18 42C18 44 20 46 22 46C38 46 48 34 48 18C48 17 47 16 46 16Z" fill="none" stroke="${accent}" stroke-width="3"/><path d="M18 46C24 38 31 32 41 25" stroke="${accent}" stroke-width="3" stroke-linecap="round"/>`,
    pulse: `<path d="M13 33H22L27 20L34 44L39 29L43 33H51" fill="none" stroke="${accent}" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/>`,
    grid: `<rect x="17" y="17" width="12" height="12" rx="3" fill="${accent}"/><rect x="35" y="17" width="12" height="12" rx="3" fill="${accent}" opacity="0.65"/><rect x="17" y="35" width="12" height="12" rx="3" fill="${accent}" opacity="0.65"/><rect x="35" y="35" width="12" height="12" rx="3" fill="${accent}"/>`,
    oval: `<ellipse cx="32" cy="32" rx="20" ry="13" fill="none" stroke="${accent}" stroke-width="3"/><text x="32" y="37" text-anchor="middle" fill="${textColor}" font-family="Syne, sans-serif" font-weight="800" font-size="13">${text}</text>`,
    cross: `<rect x="27" y="15" width="10" height="34" rx="3" fill="${accent}"/><rect x="15" y="27" width="34" height="10" rx="3" fill="${accent}"/>`,
    wing: `<path d="M15 38L49 18L39 46L31 36L15 38Z" fill="none" stroke="${accent}" stroke-width="3" stroke-linejoin="round"/><path d="M31 36L49 18" stroke="${accent}" stroke-width="2.5"/>`,
    bag: `<path d="M20 25H44L47 47H17L20 25Z" fill="none" stroke="${accent}" stroke-width="3" stroke-linejoin="round"/><path d="M25 25V21C25 17 28 14 32 14C36 14 39 17 39 21V25" fill="none" stroke="${accent}" stroke-width="3" stroke-linecap="round"/>`,
    nodes: `<circle cx="21" cy="22" r="5" fill="${accent}"/><circle cx="43" cy="22" r="5" fill="${accent}"/><circle cx="32" cy="43" r="5" fill="${accent}"/><path d="M25 25L30 39M39 25L34 39M26 22H38" stroke="${accent}" stroke-width="2.5"/>`,
    lock: `<rect x="19" y="28" width="26" height="20" rx="5" fill="none" stroke="${accent}" stroke-width="3"/><path d="M24 28V22C24 17.5 27.5 14 32 14C36.5 14 40 17.5 40 22V28" fill="none" stroke="${accent}" stroke-width="3"/>`,
    blocks: `<rect x="17" y="29" width="13" height="13" rx="3" fill="${accent}"/><rect x="34" y="29" width="13" height="13" rx="3" fill="${accent}" opacity="0.75"/><rect x="25.5" y="16" width="13" height="13" rx="3" fill="#fde047"/>`,
    suitcase: `<rect x="18" y="22" width="28" height="25" rx="5" fill="none" stroke="${accent}" stroke-width="3"/><path d="M26 22V17C26 15.5 27 14.5 28.5 14.5H35.5C37 14.5 38 15.5 38 17V22" fill="none" stroke="${accent}" stroke-width="2.8"/><path d="M26 28V41M38 28V41" stroke="${accent}" stroke-width="2.2" opacity="0.8"/>`,
    monogram: `<circle cx="32" cy="32" r="21" fill="none" stroke="${accent}" stroke-width="2" opacity="0.5"/><text x="32" y="39" text-anchor="middle" fill="${textColor}" font-family="Syne, Plus Jakarta Sans, sans-serif" font-weight="800" font-size="18" letter-spacing="-0.5">${text}</text>`,
  };

  return `<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <defs>
      <linearGradient id="${gradId}" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="${bg1}"/>
        <stop offset="100%" stop-color="${bg2}"/>
      </linearGradient>
    </defs>
    <rect width="64" height="64" rx="16" fill="url(#${gradId})"/>
    ${shapes[shape] || shapes.monogram}
  </svg>`;
}

const PROJECTS = [
  // Shopify & eCommerce (26)
  { name: "boAt", track: "ecommerce", trackLabel: "Shopify & eCommerce", sector: "Consumer Audio · Web & App", color: "#e11d48", glow: "rgba(225, 29, 72, 0.38)", logo: { bg1: "#18181b", bg2: "#9f1239", shape: "triangle", accent: "#fb7185", text: "A" } },
  { name: "Forever52 Web", track: "ecommerce", trackLabel: "Shopify & eCommerce", sector: "Cosmetics & Beauty · Web", color: "#eab308", glow: "rgba(234, 179, 8, 0.35)", logo: { bg1: "#1c1917", bg2: "#422006", shape: "monogram", accent: "#fde047", textColor: "#fde047", text: "F52" } },
  { name: "Forever52 App", track: "ecommerce", trackLabel: "Shopify & eCommerce", sector: "Cosmetics & Beauty · App", color: "#f59e0b", glow: "rgba(245, 158, 11, 0.35)", logo: { bg1: "#713f12", bg2: "#1c1917", shape: "monogram", accent: "#fef08a", textColor: "#ffffff", text: "F52" } },
  { name: "GKB", track: "ecommerce", trackLabel: "Shopify & eCommerce", sector: "Eyewear & Optical", color: "#3b82f6", glow: "rgba(59, 130, 246, 0.38)", logo: { bg1: "#1e3a8a", bg2: "#2563eb", shape: "lens", accent: "#93c5fd", text: "GKB" } },
  { name: "Jawa", track: "ecommerce", trackLabel: "Shopify & eCommerce", sector: "Heritage Motorcycles", color: "#dc2626", glow: "rgba(220, 38, 38, 0.38)", logo: { bg1: "#450a0a", bg2: "#991b1b", shape: "shield", accent: "#fca5a5", text: "JW" } },
  { name: "BSA", track: "ecommerce", trackLabel: "Shopify & eCommerce", sector: "Classic Motorcycles", color: "#b91c1c", glow: "rgba(185, 28, 28, 0.38)", logo: { bg1: "#7f1d1d", bg2: "#18181b", shape: "shield", accent: "#fde047", text: "BSA" } },
  { name: "Nasher Miles", track: "ecommerce", trackLabel: "Shopify & eCommerce", sector: "Luggage & Travel Gear", color: "#0ea5e9", glow: "rgba(14, 165, 233, 0.38)", logo: { bg1: "#0c4a6e", bg2: "#0369a1", shape: "suitcase", accent: "#7dd3fc", text: "NM" } },
  { name: "Plenaire", track: "ecommerce", trackLabel: "Shopify & eCommerce", sector: "Clean Skincare & Beauty", color: "#f472b6", glow: "rgba(244, 114, 182, 0.36)", logo: { bg1: "#4c0519", bg2: "#9d174d", shape: "monogram", accent: "#fbcfe8", textColor: "#fdf2f8", text: "PL" } },
  { name: "Bonkers", track: "ecommerce", trackLabel: "Shopify & eCommerce", sector: "Streetwear D2C", color: "#84cc16", glow: "rgba(132, 204, 22, 0.35)", logo: { bg1: "#1a2e05", bg2: "#3f6212", shape: "monogram", accent: "#bef264", textColor: "#bef264", text: "BK" } },
  { name: "Fila", track: "ecommerce", trackLabel: "Shopify & eCommerce", sector: "Sportswear & Apparel", color: "#2563eb", glow: "rgba(37, 99, 235, 0.38)", logo: { bg1: "#0f172a", bg2: "#1e3a8a", shape: "fila", accent: "#ffffff", text: "F" } },
  { name: "Metro Active", track: "ecommerce", trackLabel: "Shopify & eCommerce", sector: "Activewear & Footwear", color: "#f97316", glow: "rgba(249, 115, 22, 0.38)", logo: { bg1: "#7c2d12", bg2: "#ea580c", shape: "pulse", accent: "#fed7aa", text: "MA" } },
  { name: "Lavie", track: "ecommerce", trackLabel: "Shopify & eCommerce", sector: "Handbags & Fashion", color: "#ec4899", glow: "rgba(236, 72, 153, 0.38)", logo: { bg1: "#831843", bg2: "#db2777", shape: "bag", accent: "#fbcfe8", text: "LV" } },
  { name: "Bagzone", track: "ecommerce", trackLabel: "Shopify & eCommerce", sector: "Travel & Accessories", color: "#38bdf8", glow: "rgba(56, 189, 248, 0.38)", logo: { bg1: "#0c4a6e", bg2: "#0284c7", shape: "bag", accent: "#bae6fd", text: "BZ" } },
  { name: "Spaces", track: "ecommerce", trackLabel: "Shopify & eCommerce", sector: "Home & Lifestyle", color: "#d97706", glow: "rgba(217, 119, 6, 0.36)", logo: { bg1: "#78350f", bg2: "#b45309", shape: "grid", accent: "#fde68a", text: "SP" } },
  { name: "Acerpure", track: "ecommerce", trackLabel: "Shopify & eCommerce", sector: "Smart Home Appliances", color: "#10b981", glow: "rgba(16, 185, 129, 0.38)", logo: { bg1: "#064e3b", bg2: "#059669", shape: "leaf", accent: "#a7f3d0", text: "AP" } },
  { name: "Epigamia", track: "ecommerce", trackLabel: "Shopify & eCommerce", sector: "FMCG & Nutrition", color: "#fb7185", glow: "rgba(251, 113, 133, 0.38)", logo: { bg1: "#881337", bg2: "#e11d48", shape: "monogram", accent: "#fecdd3", textColor: "#fff1f2", text: "Epi" } },
  { name: "GoatLabs", track: "ecommerce", trackLabel: "Shopify & eCommerce", sector: "Digital Brand & Lab", color: "#8b5cf6", glow: "rgba(139, 92, 246, 0.38)", logo: { bg1: "#2e1065", bg2: "#6d28d9", shape: "monogram", accent: "#ddd6fe", textColor: "#f5f3ff", text: "GL" } },
  { name: "Snooplay", track: "ecommerce", trackLabel: "Shopify & eCommerce", sector: "Toys & Collectibles", color: "#06b6d4", glow: "rgba(6, 182, 212, 0.38)", logo: { bg1: "#164e63", bg2: "#0891b2", shape: "blocks", accent: "#67e8f9", text: "SN" } },
  { name: "Nature Origin", track: "ecommerce", trackLabel: "Shopify & eCommerce", sector: "Wellness & Botanicals", color: "#22c55e", glow: "rgba(34, 197, 94, 0.38)", logo: { bg1: "#14532d", bg2: "#16a34a", shape: "leaf", accent: "#bbf7d0", text: "NO" } },
  { name: "L'Amar", track: "ecommerce", trackLabel: "Shopify & eCommerce", sector: "Luxury & Beauty", color: "#e11d48", glow: "rgba(225, 29, 72, 0.38)", logo: { bg1: "#500724", bg2: "#be185d", shape: "monogram", accent: "#fbcfe8", textColor: "#fdf2f8", text: "L'A" } },
  { name: "Akiki London", track: "ecommerce", trackLabel: "Shopify & eCommerce", sector: "UK Fashion & Apparel", color: "#a855f7", glow: "rgba(168, 85, 247, 0.38)", logo: { bg1: "#1e1b4b", bg2: "#581c87", shape: "monogram", accent: "#e9d5ff", textColor: "#faf5ff", text: "AK" } },
  { name: "Chumbak", track: "ecommerce", trackLabel: "Shopify & eCommerce", sector: "Lifestyle & Home Decor", color: "#ec4899", glow: "rgba(236, 72, 153, 0.38)", logo: { bg1: "#9d174d", bg2: "#f59e0b", shape: "blocks", accent: "#fbcfe8", text: "CH" } },
  { name: "trueBrowns", track: "ecommerce", trackLabel: "Shopify & eCommerce", sector: "Modern Ethnic Apparel", color: "#b45309", glow: "rgba(180, 83, 9, 0.38)", logo: { bg1: "#451a03", bg2: "#92400e", shape: "monogram", accent: "#fde68a", textColor: "#fef3c7", text: "tB" } },
  { name: "Pepe Jeans", track: "ecommerce", trackLabel: "Shopify & eCommerce", sector: "Denim & Casualwear", color: "#2563eb", glow: "rgba(37, 99, 235, 0.38)", logo: { bg1: "#172554", bg2: "#1d4ed8", shape: "shield", accent: "#fca5a5", text: "PJ" } },
  { name: "Voylla", track: "ecommerce", trackLabel: "Shopify & eCommerce", sector: "Jewelry & Accessories", color: "#d97706", glow: "rgba(217, 119, 6, 0.38)", logo: { bg1: "#422006", bg2: "#b45309", shape: "monogram", accent: "#fde047", textColor: "#fef08a", text: "VY" } },
  { name: "The Label Life", track: "ecommerce", trackLabel: "Shopify & eCommerce", sector: "Womenswear & Lifestyle", color: "#e11d48", glow: "rgba(225, 29, 72, 0.38)", logo: { bg1: "#0f172a", bg2: "#881337", shape: "monogram", accent: "#fda4af", textColor: "#ffffff", text: "TLL" } },

  // Web & Mobile Applications (20)
  { name: "MyanPro", track: "webapp", trackLabel: "Web & Mobile Apps", sector: "Enterprise Platform", color: "#38bdf8", glow: "rgba(56, 189, 248, 0.38)", logo: { bg1: "#0f172a", bg2: "#0369a1", shape: "monogram", accent: "#7dd3fc", textColor: "#e0f2fe", text: "MP" } },
  { name: "MyanGate", track: "webapp", trackLabel: "Web & Mobile Apps", sector: "Portal & Access", color: "#6366f1", glow: "rgba(99, 102, 241, 0.38)", logo: { bg1: "#1e1b4b", bg2: "#4338ca", shape: "nodes", accent: "#c7d2fe", text: "MG" } },
  { name: "MyanClinic", track: "webapp", trackLabel: "Web & Mobile Apps", sector: "Digital Healthcare", color: "#14b8a6", glow: "rgba(20, 184, 166, 0.38)", logo: { bg1: "#134e4a", bg2: "#0d9488", shape: "pulse", accent: "#99f6e4", text: "MC" } },
  { name: "Ovaltine", track: "webapp", trackLabel: "Web & Mobile Apps", sector: "Global FMCG Brand", color: "#f97316", glow: "rgba(249, 115, 22, 0.4)", logo: { bg1: "#9a3412", bg2: "#ea580c", shape: "oval", accent: "#fed7aa", textColor: "#ffffff", text: "OV" } },
  { name: "MyanShop", track: "webapp", trackLabel: "Web & Mobile Apps", sector: "E-Commerce Marketplace", color: "#f43f5e", glow: "rgba(244, 63, 94, 0.38)", logo: { bg1: "#881337", bg2: "#e11d48", shape: "bag", accent: "#fecdd3", text: "MS" } },
  { name: "WiserX", track: "webapp", trackLabel: "Web & Mobile Apps", sector: "Pharma & Prescriptions", color: "#10b981", glow: "rgba(16, 185, 129, 0.38)", logo: { bg1: "#064e3b", bg2: "#047857", shape: "monogram", accent: "#6ee7b7", textColor: "#ecfdf5", text: "Wx" } },
  { name: "Flyden", track: "webapp", trackLabel: "Web & Mobile Apps", sector: "Travel & Aviation", color: "#0ea5e9", glow: "rgba(14, 165, 233, 0.38)", logo: { bg1: "#0c4a6e", bg2: "#0284c7", shape: "wing", accent: "#bae6fd", text: "FD" } },
  { name: "Hospinity", track: "webapp", trackLabel: "Web & Mobile Apps", sector: "Hospitality & Health", color: "#f59e0b", glow: "rgba(245, 158, 11, 0.36)", logo: { bg1: "#78350f", bg2: "#d97706", shape: "shield", accent: "#fde68a", text: "HS" } },
  { name: "KargoPort", track: "webapp", trackLabel: "Web & Mobile Apps", sector: "Freight & Supply Chain", color: "#0284c7", glow: "rgba(2, 132, 199, 0.38)", logo: { bg1: "#082f49", bg2: "#0369a1", shape: "wing", accent: "#7dd3fc", text: "KP" } },
  { name: "Genex", track: "webapp", trackLabel: "Web & Mobile Apps", sector: "Next-Gen Web Platform", color: "#8b5cf6", glow: "rgba(139, 92, 246, 0.38)", logo: { bg1: "#2e1065", bg2: "#5b21b6", shape: "nodes", accent: "#ddd6fe", text: "GX" } },
  { name: "Tranzport", track: "webapp", trackLabel: "Web & Mobile Apps", sector: "Logistics & Transit", color: "#06b6d4", glow: "rgba(6, 182, 212, 0.38)", logo: { bg1: "#164e63", bg2: "#0e7490", shape: "wing", accent: "#a5f3fc", text: "TZ" } },
  { name: "Clippet", track: "webapp", trackLabel: "Web & Mobile Apps", sector: "Media & Content", color: "#d946ef", glow: "rgba(217, 70, 239, 0.38)", logo: { bg1: "#4a044e", bg2: "#a21caf", shape: "monogram", accent: "#f5d0fe", textColor: "#fdf4ff", text: "CL" } },
  { name: "Jivi Drivers", track: "webapp", trackLabel: "Web & Mobile Apps", sector: "Fleet & Driver App", color: "#22c55e", glow: "rgba(34, 197, 94, 0.38)", logo: { bg1: "#14532d", bg2: "#15803d", shape: "pulse", accent: "#bbf7d0", text: "JD" } },
  { name: "Zydus", track: "webapp", trackLabel: "Web & Mobile Apps", sector: "Healthcare & Pharma", color: "#0284c7", glow: "rgba(2, 132, 199, 0.4)", logo: { bg1: "#0c4a6e", bg2: "#1d4ed8", shape: "cross", accent: "#e0f2fe", text: "ZY" } },
  { name: "MediMall", track: "webapp", trackLabel: "Web & Mobile Apps", sector: "Healthcare Commerce", color: "#2dd4bf", glow: "rgba(45, 212, 191, 0.38)", logo: { bg1: "#115e59", bg2: "#0d9488", shape: "cross", accent: "#ccfbf1", text: "MM" } },
  { name: "AdsTime", track: "webapp", trackLabel: "Web & Mobile Apps", sector: "AdTech & Media", color: "#fb923c", glow: "rgba(251, 146, 60, 0.38)", logo: { bg1: "#7c2d12", bg2: "#c2410c", shape: "monogram", accent: "#fed7aa", textColor: "#fff7ed", text: "AT" } },
  { name: "Dvevija Ads", track: "webapp", trackLabel: "Web & Mobile Apps", sector: "AdTech & Campaigns", color: "#fb7185", glow: "rgba(251, 113, 133, 0.38)", logo: { bg1: "#7c2d12", bg2: "#e11d48", shape: "monogram", accent: "#fecdd3", textColor: "#fff1f2", text: "DA" } },
  { name: "MentorLink", track: "webapp", trackLabel: "Web & Mobile Apps", sector: "EdTech & Mentorship", color: "#38bdf8", glow: "rgba(56, 189, 248, 0.38)", logo: { bg1: "#1e3a8a", bg2: "#0284c7", shape: "nodes", accent: "#bae6fd", text: "ML" } },
  { name: "Falaina", track: "webapp", trackLabel: "Web & Mobile Apps", sector: "Identity & Security", color: "#3b82f6", glow: "rgba(59, 130, 246, 0.38)", logo: { bg1: "#172554", bg2: "#1d4ed8", shape: "lock", accent: "#93c5fd", text: "FL" } },
  { name: "CRM", track: "webapp", trackLabel: "Web & Mobile Apps", sector: "Enterprise CRM Suite", color: "#a855f7", glow: "rgba(168, 85, 247, 0.38)", logo: { bg1: "#3b0764", bg2: "#7e22ce", shape: "nodes", accent: "#e9d5ff", text: "CRM" } },
];

function makeSkillIcon(bg, fg, label) {
  return `<svg viewBox="0 0 32 32" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <rect width="32" height="32" rx="8" fill="${bg}"/>
    <text x="16" y="20" text-anchor="middle" fill="${fg}" font-family="Plus Jakarta Sans, sans-serif" font-weight="800" font-size="10">${label}</text>
  </svg>`;
}

const SKILL_CATEGORIES = [
  {
    title: "Delivery Methodologies & SDLC",
    subtitle: "Structured sprint execution across Agile, Scrum, Kanban & Waterfall models",
    badge: "Methodologies",
    badgeClass: "pill-gold",
    items: [
      { name: "Agile", color: "#10b981", svg: makeSkillIcon("#064E3B", "#6EE7B7", "AG") },
      { name: "Scrum", color: "#3b82f6", svg: makeSkillIcon("#1E3A8A", "#93C5FD", "SC") },
      { name: "Kanban", color: "#0ea5e9", svg: makeSkillIcon("#0C4A6E", "#7DD3FC", "KB") },
      { name: "Waterfall", color: "#6366f1", svg: makeSkillIcon("#312E81", "#A5B4FC", "WF") },
      { name: "Hybrid SDLC", color: "#8b5cf6", svg: makeSkillIcon("#2E1065", "#DDD6FE", "SDLC") },
      { name: "Sprint Planning", color: "#14b8a6", svg: makeSkillIcon("#134E4A", "#99F6E4", "SP") },
      { name: "Backlog Grooming", color: "#f59e0b", svg: makeSkillIcon("#451A03", "#FDE68A", "BL") },
      { name: "Release Management", color: "#e11d48", svg: makeSkillIcon("#4C0519", "#FDA4AF", "RM") },
    ],
  },
  {
    title: "Program Leadership & Governance",
    subtitle: "End-to-end ownership from requirement discovery through post-launch SLA",
    badge: "TPM Leadership",
    badgeClass: "pill-accent",
    items: [
      { name: "Stakeholder Alignment", color: "#059669", svg: makeSkillIcon("#064E3B", "#A7F3D0", "SH") },
      { name: "Risk & Mitigation", color: "#ef4444", svg: makeSkillIcon("#450A0A", "#FCA5A5", "RK") },
      { name: "Resource Allocation", color: "#0284c7", svg: makeSkillIcon("#0C4A6E", "#BAE6FD", "RA") },
      { name: "BRD / PRD / FRD", color: "#7c3aed", svg: makeSkillIcon("#2E1065", "#DDD6FE", "BRD") },
      { name: "UAT & Go-Live", color: "#16a34a", svg: makeSkillIcon("#14532D", "#86EFAC", "UAT") },
      { name: "KPI & SLA Tracking", color: "#d97706", svg: makeSkillIcon("#451A03", "#FCD34D", "KPI") },
      { name: "Change Management", color: "#ec4899", svg: makeSkillIcon("#500724", "#FBCFE8", "CM") },
      { name: "Client Demos", color: "#38bdf8", svg: makeSkillIcon("#082F49", "#7DD3FC", "CD") },
    ],
  },
  {
    title: "PM, Collaboration & AI Tooling",
    subtitle: "Workflow orchestration, team communication & AI-accelerated delivery",
    badge: "PM & AI Tools",
    badgeClass: "pill-app",
    items: [
      { name: "Jira", color: "#2684ff", svg: `<svg viewBox="0 0 32 32"><rect width="32" height="32" rx="8" fill="#0B1F44"/><path d="M16.5 7L24 14.5L19.5 19L15 14.5L19.5 10L15 7H16.5Z" fill="#2684FF"/><path d="M15 14.5L10.5 10L7 13.5L14.5 21L19 16.5L15 14.5Z" fill="#60A5FA"/></svg>` },
      { name: "Zoho", color: "#ef4444", svg: makeSkillIcon("#2A1215", "#FCA5A5", "ZH") },
      { name: "Trello", color: "#38bdf8", svg: `<svg viewBox="0 0 32 32"><rect width="32" height="32" rx="8" fill="#082F49"/><rect x="7" y="7" width="7" height="17" rx="2" fill="#38BDF8"/><rect x="18" y="7" width="7" height="11" rx="2" fill="#BAE6FD"/></svg>` },
      { name: "Slack", color: "#e879f9", svg: `<svg viewBox="0 0 32 32"><rect width="32" height="32" rx="8" fill="#2E1035"/><rect x="8" y="14" width="7" height="3.5" rx="1.7" fill="#36C5F0"/><rect x="17" y="14" width="7" height="3.5" rx="1.7" fill="#2EB67D"/><rect x="14" y="8" width="3.5" height="7" rx="1.7" fill="#E01E5A"/><rect x="14" y="17" width="3.5" height="7" rx="1.7" fill="#ECB22E"/></svg>` },
      { name: "Git & GitHub", color: "#cbd5e1", svg: makeSkillIcon("#0F172A", "#F8FAFC", "GIT") },
      { name: "Postman", color: "#fb923c", svg: makeSkillIcon("#431407", "#FDBA74", "PM") },
      { name: "VS Code", color: "#38bdf8", svg: makeSkillIcon("#0F243B", "#38BDF8", "VS") },
      { name: "AI Tools", color: "#a855f7", svg: makeSkillIcon("#23123A", "#D8B4FE", "AI") },
    ],
  },
  {
    title: "Platforms, Cloud & Quality Assurance",
    subtitle: "Technical architecture fluency across eCommerce, cloud & load readiness",
    badge: "Tech & QA",
    badgeClass: "pill-app",
    items: [
      { name: "Shopify & Liquid", color: "#95bf47", svg: makeSkillIcon("#1A2E05", "#BEF264", "SH") },
      { name: "React & Next.js", color: "#61dafb", svg: makeSkillIcon("#083344", "#67E8F9", "RE") },
      { name: "Flutter", color: "#38bdf8", svg: makeSkillIcon("#0C4A6E", "#7DD3FC", "FL") },
      { name: "AWS", color: "#f59e0b", svg: makeSkillIcon("#271C0B", "#FBBF24", "AWS") },
      { name: "MongoDB", color: "#22c55e", svg: makeSkillIcon("#0B2918", "#4ADE80", "MDB") },
      { name: "MySQL", color: "#38bdf8", svg: makeSkillIcon("#0C4A6E", "#BAE6FD", "SQL") },
      { name: "JMeter", color: "#fb7185", svg: makeSkillIcon("#2E111B", "#FDA4AF", "JM") },
      { name: "CRO & Speed", color: "#10b981", svg: makeSkillIcon("#064E3B", "#6EE7B7", "CRO") },
    ],
  },
];

const state = {
  track: "all",
  query: "",
  view: "grid",
  modalIndex: 0,
};

const grid = document.getElementById("projectsGrid");
const emptyState = document.getElementById("emptyState");
const projectCounter = document.getElementById("projectCounter");
const searchInput = document.getElementById("projectSearch");
const filterTabsContainer = document.getElementById("filterTabs");
const filterGlider = document.getElementById("filterGlider");
const filterTabs = document.querySelectorAll(".filter-tab");
const resetBtn = document.getElementById("resetFiltersBtn");
const toastEl = document.getElementById("toast");
const backToTopBtn = document.getElementById("backToTop");
const scrollProgressBar = document.getElementById("scrollProgressBar");

let toastTimer = null;

function showToast(message) {
  toastEl.textContent = message;
  toastEl.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toastEl.hidden = true;
  }, 2400);
}

/* Populate Hero Mini Brand Chips (clickable!) */
function renderHeroMiniLogos() {
  const container = document.getElementById("heroMiniLogos");
  const featuredNames = ["boAt", "Fila", "Nasher Miles", "Zydus", "Ovaltine", "Acerpure"];
  featuredNames.forEach((name) => {
    const project = PROJECTS.find((p) => p.name === name);
    if (!project) return;
    const chip = document.createElement("button");
    chip.type = "button";
    chip.className = "mini-logo-chip";
    chip.innerHTML = `${makeLogoSvg(project.logo)}<span>${project.name.replace(" Web", "")}</span>`;
    chip.addEventListener("click", () => openBrandModal(project));
    container.appendChild(chip);
  });
}

/* Populate Dual-Track Marquee */
function createMarqueePill(project) {
  const btn = document.createElement("button");
  btn.type = "button";
  btn.className = "marquee-pill";
  btn.style.setProperty("--brand-color", project.color);
  btn.style.setProperty("--brand-glow", project.glow);
  btn.innerHTML = `
    <span class="marquee-logo">${makeLogoSvg(project.logo)}</span>
    <span class="marquee-meta">
      <span class="marquee-name">${project.name}</span>
      <span class="marquee-org ${project.track === "ecommerce" ? "is-ecom" : "is-app"}">${project.trackLabel}</span>
    </span>
  `;
  btn.addEventListener("click", () => openBrandModal(project));
  return btn;
}

function renderMarquee() {
  const row1 = document.getElementById("marqueeRow1");
  const row2 = document.getElementById("marqueeRow2");
  const ecommerceItems = PROJECTS.filter((p) => p.track === "ecommerce");
  const webappItems = PROJECTS.filter((p) => p.track === "webapp");

  [...ecommerceItems, ...ecommerceItems].forEach((project) =>
    row1.appendChild(createMarqueePill(project))
  );
  [...webappItems, ...webappItems].forEach((project) =>
    row2.appendChild(createMarqueePill(project))
  );
}

/* Render Technical Skills */
function renderSkills() {
  const container = document.getElementById("skillCategories");
  SKILL_CATEGORIES.forEach((cat, idx) => {
    const card = document.createElement("article");
    card.className = "skill-cat-card glass-panel reveal reveal-up";
    card.style.setProperty("--stagger", `${idx * 90}ms`);

    const chipsHtml = cat.items
      .map(
        (item) =>
          `<span class="skill-chip" style="--tool-color:${item.color}">${item.svg}<span>${item.name}</span></span>`
      )
      .join("");

    card.innerHTML = `
      <div class="skill-cat-header">
        <div>
          <h3>${cat.title}</h3>
          <p class="skill-cat-sub">${cat.subtitle}</p>
        </div>
        <span class="pill ${cat.badgeClass}">${cat.badge}</span>
      </div>
      <div class="skill-items-wrap">${chipsHtml}</div>
    `;
    container.appendChild(card);
  });
}

/* Filter & Render Project Grid */
function getFilteredProjects() {
  const q = state.query.trim().toLowerCase();
  return PROJECTS.filter((project) => {
    const matchesTrack = state.track === "all" || project.track === state.track;
    const matchesQuery =
      !q ||
      project.name.toLowerCase().includes(q) ||
      project.trackLabel.toLowerCase().includes(q) ||
      project.sector.toLowerCase().includes(q);
    return matchesTrack && matchesQuery;
  });
}

function renderProjects() {
  const items = getFilteredProjects();
  grid.innerHTML = "";
  grid.classList.toggle("is-compact", state.view === "compact");

  if (items.length === 0) {
    emptyState.hidden = false;
    projectCounter.textContent = "Showing 0 projects";
    return;
  }

  emptyState.hidden = true;
  projectCounter.textContent = `Showing ${items.length} project${items.length === 1 ? "" : "s"}`;

  const fragment = document.createDocumentFragment();
  items.forEach((project, idx) => {
    const card = document.createElement("article");
    card.className = "project-card scroll-reveal";
    card.tabIndex = 0;
    card.style.transitionDelay = `${Math.min((idx % 8) * 45, 320)}ms`;
    card.style.setProperty("--brand-color", project.color);
    card.style.setProperty("--brand-glow", project.glow);

    card.innerHTML = `
      <div class="project-card-header">
        <div class="brand-logo-box">${makeLogoSvg(project.logo)}</div>
        <span class="project-org-badge ${project.track === "ecommerce" ? "org-ecom" : ""}">${project.trackLabel}</span>
      </div>
      <div class="project-body-compact">
        <h3 class="project-title">${project.name}</h3>
        <div class="project-footer">
          <span class="project-sector">${project.sector}</span>
          <span class="project-inspect">Inspect →</span>
        </div>
      </div>
    `;

    card.addEventListener("mousemove", (e) => {
      const rect = card.getBoundingClientRect();
      card.style.setProperty("--mouse-x", `${e.clientX - rect.left}px`);
      card.style.setProperty("--mouse-y", `${e.clientY - rect.top}px`);
    });

    card.addEventListener("click", () => openBrandModal(project));
    card.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        openBrandModal(project);
      }
    });

    fragment.appendChild(card);
  });

  grid.appendChild(fragment);
  observeProjectCards();
}

let projectCardObserver = null;
function observeProjectCards() {
  const cards = grid.querySelectorAll(".project-card.scroll-reveal");
  if (!("IntersectionObserver" in window)) {
    cards.forEach((c) => c.classList.add("is-visible"));
    return;
  }
  if (projectCardObserver) projectCardObserver.disconnect();
  projectCardObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          projectCardObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.08, rootMargin: "0px 0px -30px 0px" }
  );
  cards.forEach((c) => projectCardObserver.observe(c));
}

/* Sliding Glider for Filter Tabs */
function updateFilterGlider() {
  const activeTab = filterTabsContainer.querySelector(".filter-tab.active");
  if (!activeTab || !filterGlider) return;
  const containerRect = filterTabsContainer.getBoundingClientRect();
  const tabRect = activeTab.getBoundingClientRect();
  const offsetX = tabRect.left - containerRect.left - 5;
  filterGlider.style.width = `${tabRect.width}px`;
  filterGlider.style.transform = `translateX(${offsetX}px)`;
}

/* Modal Spotlight Deck */
const modal = document.getElementById("brandModal");
const modalCloseBtn = document.getElementById("modalCloseBtn");
const modalPrevBtn = document.getElementById("modalPrevBtn");
const modalNextBtn = document.getElementById("modalNextBtn");
const modalCounter = document.getElementById("modalCounter");

function renderModalProject(project, deckList) {
  const isEcommerce = project.track === "ecommerce";
  const idx = deckList.findIndex((p) => p.name === project.name);
  state.modalIndex = idx >= 0 ? idx : 0;

  modalCounter.textContent = `${state.modalIndex + 1} / ${deckList.length}`;
  document.getElementById("modalLogoWrap").innerHTML = makeLogoSvg(project.logo);
  document.getElementById("modalBadges").innerHTML = `
    <span class="pill ${isEcommerce ? "pill-accent" : "pill-app"}">${project.trackLabel}</span>
    <span class="pill">${project.sector}</span>
  `;
  document.getElementById("modalBrandTitle").textContent = project.name;
  document.getElementById("modalBrandOrg").textContent = isEcommerce
    ? "Shopify & eCommerce Delivery Track"
    : "Web & Mobile Application Delivery Track";
  document.getElementById("modalBrandDesc").textContent = isEcommerce
    ? "Directed end-to-end Shopify storefront planning, custom theme & Liquid implementation, third-party app integrations, UX/CRO optimization, and post-launch maintenance."
    : "Led cross-functional Agile/Scrum delivery across frontend, backend, mobile, design, and QA engineers—defining scope, architecture alignment, scalability, and timely releases.";

  const stack = isEcommerce
    ? ["Shopify", "Liquid", "JavaScript", "Jira", "Slack", "CRO & Speed"]
    : ["React", "Next.js", "Flutter", "AWS", "MongoDB", "Jira"];

  document.getElementById("modalTools").innerHTML = stack
    .map((t) => `<span class="tag">${t}</span>`)
    .join("");
}

function openBrandModal(project) {
  const deckList = getFilteredProjects().some((p) => p.name === project.name)
    ? getFilteredProjects()
    : PROJECTS;
  renderModalProject(project, deckList);
  modal.hidden = false;
}

function stepModal(delta) {
  const deckList = getFilteredProjects().length ? getFilteredProjects() : PROJECTS;
  const nextIdx = (state.modalIndex + delta + deckList.length) % deckList.length;
  renderModalProject(deckList[nextIdx], deckList);
}

modalPrevBtn.addEventListener("click", () => stepModal(-1));
modalNextBtn.addEventListener("click", () => stepModal(1));

modalCloseBtn.addEventListener("click", () => {
  modal.hidden = true;
});

modal.addEventListener("click", (e) => {
  if (e.target === modal) modal.hidden = true;
});

document.addEventListener("keydown", (e) => {
  if (modal.hidden) return;
  if (e.key === "Escape") modal.hidden = true;
  if (e.key === "ArrowLeft") stepModal(-1);
  if (e.key === "ArrowRight") stepModal(1);
});

function setActiveTrack(track) {
  state.track = track;
  filterTabs.forEach((tab) => {
    const isActive = tab.dataset.track === track;
    tab.classList.toggle("active", isActive);
    tab.setAttribute("aria-selected", String(isActive));
  });
  updateFilterGlider();
  renderProjects();
}

filterTabs.forEach((tab) => {
  tab.addEventListener("click", () => setActiveTrack(tab.dataset.track));
});

searchInput.addEventListener("input", (event) => {
  state.query = event.target.value;
  renderProjects();
});

resetBtn.addEventListener("click", () => {
  state.query = "";
  searchInput.value = "";
  setActiveTrack("all");
});

document.querySelectorAll("[data-track-jump]").forEach((btn) => {
  btn.addEventListener("click", () => {
    setActiveTrack(btn.dataset.trackJump);
    document.getElementById("projects").scrollIntoView({ behavior: "smooth" });
  });
});

/* Grid / Compact View Toggle */
document.querySelectorAll(".view-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    state.view = btn.dataset.view;
    document.querySelectorAll(".view-btn").forEach((b) => b.classList.toggle("active", b === btn));
    renderProjects();
  });
});

/* 3D Magnetic Tilt for Hero & Experience Cards */
function setupTiltCards() {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  document.querySelectorAll(".tilt-card").forEach((card) => {
    card.addEventListener("mousemove", (e) => {
      const rect = card.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      card.style.transform = `perspective(900px) rotateX(${(-y * 5).toFixed(2)}deg) rotateY(${(x * 5).toFixed(2)}deg) translateY(-3px)`;
    });
    card.addEventListener("mouseleave", () => {
      card.style.transform = "";
    });
  });
}

/* Color Palette Switcher */
const paletteNames = {
  "emerald-indigo": "Emerald & Indigo",
  "champagne-rose": "Champagne & Rose Gold",
  "cyan-violet": "Cyan & Electric Violet",
};

function applyPalette(palette) {
  document.documentElement.setAttribute("data-palette", palette);
  document.querySelectorAll(".palette-dot").forEach((dot) => {
    dot.classList.toggle("is-selected", dot.dataset.setPalette === palette);
  });
}

const savedPalette = localStorage.getItem("portfolio-palette");
if (savedPalette && paletteNames[savedPalette]) {
  applyPalette(savedPalette);
}

document.querySelectorAll(".palette-dot").forEach((dot) => {
  dot.addEventListener("click", () => {
    const palette = dot.dataset.setPalette;
    applyPalette(palette);
    localStorage.setItem("portfolio-palette", palette);
    showToast(`Palette: ${paletteNames[palette]}`);
  });
});

/* Theme Toggle (Light Default) */
const themeToggle = document.getElementById("themeToggle");
const savedTheme = localStorage.getItem("portfolio-theme-v3");
if (savedTheme === "dark" || savedTheme === "light") {
  document.documentElement.setAttribute("data-theme", savedTheme);
}

themeToggle.addEventListener("click", () => {
  const current = document.documentElement.getAttribute("data-theme") || "light";
  const next = current === "light" ? "dark" : "light";
  document.documentElement.setAttribute("data-theme", next);
  localStorage.setItem("portfolio-theme-v3", next);
  showToast(`${next === "dark" ? "Dark" : "Light"} glass mode enabled`);
});

/* Copy to clipboard */
document.querySelectorAll("[data-copy]").forEach((btn) => {
  btn.addEventListener("click", async () => {
    const value = btn.dataset.copy;
    try {
      await navigator.clipboard.writeText(value);
      showToast(`Copied: ${value}`);
    } catch {
      showToast(value);
    }
  });
});

/* Resume Download Toast */
document.querySelectorAll("[data-resume-download]").forEach((link) => {
  link.addEventListener("click", () => {
    showToast("Downloading Swathi_P_Resume.pdf...");
  });
});

/* Scroll Progress, Parallax Orbs, Active Nav & Back to Top */
const parallaxEls = document.querySelectorAll("[data-parallax]");
function handleScroll() {
  const scrollTop = window.scrollY;
  const docHeight = document.documentElement.scrollHeight - window.innerHeight;
  const pct = docHeight > 0 ? Math.min(100, (scrollTop / docHeight) * 100) : 0;
  scrollProgressBar.style.width = `${pct.toFixed(1)}%`;
  backToTopBtn.hidden = scrollTop < 420;

  if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    parallaxEls.forEach((el) => {
      const speed = Number(el.dataset.parallax || 0);
      el.style.transform = `translate3d(0, ${(scrollTop * speed).toFixed(1)}px, 0)`;
    });
  }
}

window.addEventListener("scroll", handleScroll, { passive: true });
window.addEventListener("resize", updateFilterGlider);

backToTopBtn.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

function setupNavSpy() {
  const sections = document.querySelectorAll("main section[id]");
  const navLinks = document.querySelectorAll(".desktop-nav a[data-nav]");
  if (!("IntersectionObserver" in window)) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const id = entry.target.getAttribute("id");
          navLinks.forEach((link) => {
            link.classList.toggle("is-active", link.dataset.nav === id);
          });
        }
      });
    },
    { rootMargin: "-38% 0px -55% 0px" }
  );

  sections.forEach((sec) => observer.observe(sec));
}

/* Mobile Menu */
const mobileMenuBtn = document.getElementById("mobileMenuBtn");
const mobileNav = document.getElementById("mobileNav");

mobileMenuBtn.addEventListener("click", () => {
  const willOpen = mobileNav.hidden;
  mobileNav.hidden = !willOpen;
  mobileMenuBtn.setAttribute("aria-expanded", String(willOpen));
});

mobileNav.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    mobileNav.hidden = true;
    mobileMenuBtn.setAttribute("aria-expanded", "false");
  });
});

/* Contact Form */
const contactForm = document.getElementById("contactForm");
contactForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const name = document.getElementById("senderName").value.trim();
  const subject = document.getElementById("senderSubject").value.trim();
  const message = document.getElementById("senderMessage").value.trim();

  const body = `Hi Swathi,\n\n${message}\n\nBest regards,\n${name}`;
  const mailtoUrl = `mailto:swathipshetty0505@gmail.com?subject=${encodeURIComponent(
    subject
  )}&body=${encodeURIComponent(body)}`;

  window.location.href = mailtoUrl;
  showToast("Opening email client...");
});

/* Animated Count-Up */
function animateCounters() {
  document.querySelectorAll("[data-count]").forEach((el) => {
    const target = Number(el.dataset.count);
    let start = null;
    const duration = 900;

    function step(ts) {
      if (!start) start = ts;
      const progress = Math.min((ts - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      el.textContent = String(Math.round(target * eased));
      if (progress < 1) requestAnimationFrame(step);
    }

    requestAnimationFrame(step);
  });
}

/* Scroll Reveal */
function setupRevealObserver() {
  const revealEls = document.querySelectorAll(".reveal");
  if (!("IntersectionObserver" in window)) {
    revealEls.forEach((el) => el.classList.add("is-visible"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.1 }
  );

  revealEls.forEach((el) => observer.observe(el));
}

/* Specialty Keyword Rotator */
function startSpecialtyRotator() {
  const el = document.getElementById("specialtyRotator");
  if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const phrases = [
    "Shopify & eCommerce",
    "React & Next.js Apps",
    "Flutter Mobile Products",
    "Agile Release Governance",
    "46 Shipped Digital Brands",
  ];
  let idx = 0;
  setInterval(() => {
    el.classList.add("is-leaving");
    setTimeout(() => {
      idx = (idx + 1) % phrases.length;
      el.textContent = phrases[idx];
      el.classList.remove("is-leaving");
      el.classList.add("is-entering");
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          el.classList.remove("is-entering");
        });
      });
    }, 320);
  }, 2800);
}

/* Staggered Inner Cascade Delays */
function setupInnerCascades() {
  document
    .querySelectorAll(".exp-card, .skill-cat-card, .edu-card, .lang-card")
    .forEach((parent) => {
      const items = parent.querySelectorAll(".exp-bullets li, .skill-chip, .edu-item, .lang-pill");
      items.forEach((item, idx) => {
        item.style.setProperty("--item-delay", `${idx * 65}ms`);
      });
    });
}

/* Click Ripple Micro-Interaction */
function setupButtonRipples() {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  document.addEventListener("click", (e) => {
    const target = e.target.closest(".btn, .copy-chip");
    if (!target) return;
    const rect = target.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height);
    const ripple = document.createElement("span");
    ripple.className = "ripple-circle";
    ripple.style.width = `${size}px`;
    ripple.style.height = `${size}px`;
    ripple.style.left = `${e.clientX - rect.left - size / 2}px`;
    ripple.style.top = `${e.clientY - rect.top - size / 2}px`;
    target.appendChild(ripple);
    setTimeout(() => ripple.remove(), 580);
  });
}

/* Init */
const ecommerceCount = PROJECTS.filter((p) => p.track === "ecommerce").length;
const webappCount = PROJECTS.filter((p) => p.track === "webapp").length;

document.getElementById("year").textContent = String(new Date().getFullYear());
document.getElementById("countAll").textContent = String(PROJECTS.length);
document.getElementById("countEcommerce").textContent = String(ecommerceCount);
document.getElementById("countWebApp").textContent = String(webappCount);

const statTotal = document.getElementById("statTotalProjects");
const statEcom = document.getElementById("statEcommerceCount");
const statApps = document.getElementById("statAppsCount");
statTotal.dataset.count = String(PROJECTS.length);
statEcom.dataset.count = String(ecommerceCount);
statApps.dataset.count = String(webappCount);

renderHeroMiniLogos();
renderMarquee();
renderSkills();
setupInnerCascades();
renderProjects();
animateCounters();
setupRevealObserver();
setupTiltCards();
setupNavSpy();
setupButtonRipples();
startSpecialtyRotator();
handleScroll();
requestAnimationFrame(updateFilterGlider);
