// Add, remove, or reorder links here — the page renders this array automatically.
const LINKS = [
  {
    label: "LinkedIn",
    url: "https://www.linkedin.com/in/igorpiquet",
    icon: "linkedin",
    primary: true,
  },
  {
    label: "igorpiquet@gmail.com",
    url: "mailto:igorpiquet@gmail.com",
    icon: "email",
  },
  {
    label: "WhatsApp",
    url: "https://wa.me/5511972916818",
    icon: "whatsapp",
  },
];

const ICONS = {
  linkedin: `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.86 0-2.15 1.45-2.15 2.94v5.67H9.34V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.38-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.07 2.07 0 1 1 0-4.13 2.07 2.07 0 0 1 0 4.13zM7.12 20.45H3.56V9h3.56v11.45z"/></svg>`,
  email: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/></svg>`,
  link: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M9 15L15 9"/><path d="M10 6l1-1a4 4 0 1 1 6 6l-1 1"/><path d="M14 18l-1 1a4 4 0 1 1-6-6l1-1"/></svg>`,
  whatsapp: `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12.02 2C6.5 2 2 6.48 2 12c0 1.85.5 3.58 1.36 5.07L2 22l5.08-1.33A9.96 9.96 0 0 0 12.02 22C17.54 22 22 17.52 22 12S17.54 2 12.02 2zm0 18.15c-1.6 0-3.13-.43-4.46-1.24l-.32-.19-3.02.79.8-2.94-.2-.3A8.14 8.14 0 0 1 3.85 12c0-4.5 3.67-8.15 8.17-8.15S20.19 7.5 20.19 12s-3.67 8.15-8.17 8.15zm4.48-6.1c-.25-.12-1.45-.71-1.67-.8-.22-.08-.39-.12-.55.13-.16.24-.63.79-.78.96-.14.16-.29.18-.54.06-.25-.12-1.04-.38-1.98-1.21-.73-.65-1.23-1.45-1.37-1.7-.14-.24-.02-.37.11-.5.11-.11.25-.29.37-.43.12-.15.16-.24.24-.4.08-.16.04-.3-.02-.43-.06-.12-.55-1.32-.75-1.81-.2-.48-.4-.41-.55-.42h-.47c-.16 0-.42.06-.64.3-.22.24-.84.82-.84 2s.86 2.32.98 2.48c.12.16 1.7 2.6 4.12 3.64.58.25 1.03.4 1.38.51.58.18 1.11.16 1.53.1.47-.07 1.45-.59 1.65-1.16.2-.57.2-1.06.14-1.16-.06-.1-.22-.16-.47-.28z"/></svg>`,
};

function renderLinks() {
  const container = document.getElementById("links");
  if (!container) return;

  container.innerHTML = LINKS.map((link) => {
    const isExternal = link.url.startsWith("http");
    const relAttrs = isExternal ? ' target="_blank" rel="noopener noreferrer"' : "";
    const btnClass = link.primary ? "btn btn--primary" : "btn";
    const icon = ICONS[link.icon] || ICONS.link;

    return `
      <a class="${btnClass}" href="${link.url}"${relAttrs}>
        <span class="btn__icon">${icon}</span>
        <span class="btn__label">${link.label}</span>
      </a>
    `;
  }).join("");
}

function renderYear() {
  const yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();
}

renderLinks();
renderYear();
