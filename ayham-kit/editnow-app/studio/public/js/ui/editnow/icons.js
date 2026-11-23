// Editnow Pro — line icons for the new view.
const SVG = (d, cls = "en-ic") => {
  const s = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  s.setAttribute("viewBox", "0 0 24 24"); s.setAttribute("class", cls); s.setAttribute("aria-hidden", "true");
  s.innerHTML = d;
  return s;
};
export const IC = {
  logo: '<rect x="2" y="2" width="20" height="20" rx="5" fill="url(#eng)"/><defs><linearGradient id="eng" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#14E0D0"/><stop offset="1" stop-color="#1B78F2"/></linearGradient></defs><rect x="6.5" y="6.6" width="9" height="2.5" rx="1.25" fill="#fff"/><rect x="6.5" y="10.8" width="6.4" height="2.5" rx="1.25" fill="#fff"/><path d="M14.6 10.6v2.9l2.5-1.45z" fill="#fff"/><rect x="6.5" y="15" width="9" height="2.5" rx="1.25" fill="#fff"/>',
  menu: '<path d="M4 7h16M4 12h16M4 17h16" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" fill="none"/>',
  undo: '<path d="M9 7 4 12l5 5M4.5 12H14a6 6 0 0 1 0 12" stroke="currentColor" stroke-width="1.8" fill="none" stroke-linecap="round" stroke-linejoin="round" transform="translate(0 -3)"/>',
  redo: '<path d="m15 7 5 5-5 5M19.5 12H10a6 6 0 0 0 0 12" stroke="currentColor" stroke-width="1.8" fill="none" stroke-linecap="round" stroke-linejoin="round" transform="translate(0 -3)"/>',
  export: '<path d="M12 15V4m0 0L8 8m4-4 4 4M5 14v4a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-4" stroke="currentColor" stroke-width="1.8" fill="none" stroke-linecap="round" stroke-linejoin="round"/>',
  layoutH: '<rect x="3" y="5" width="18" height="14" rx="2" stroke="currentColor" stroke-width="1.7" fill="none"/><path d="M3 14h18M9 5v9M15 5v9" stroke="currentColor" stroke-width="1.7"/>',
  layoutV: '<rect x="3" y="5" width="18" height="14" rx="2" stroke="currentColor" stroke-width="1.7" fill="none"/><path d="M15 5v14M3 14h12M9 5v9" stroke="currentColor" stroke-width="1.7"/>',
  min: '<path d="M6 12h12" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>',
  max: '<path d="M14 4h6v6M10 20H4v-6M20 4l-7 7M4 20l7-7" stroke="currentColor" stroke-width="1.7" fill="none" stroke-linecap="round" stroke-linejoin="round"/>',
  unmax: '<path d="M20 10h-6V4M4 14h6v6M14 10l7-7M10 14l-7 7" stroke="currentColor" stroke-width="1.7" fill="none" stroke-linecap="round" stroke-linejoin="round"/>',
  files: '<path d="M4 6a2 2 0 0 1 2-2h4l2 2h6a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2z" stroke="currentColor" stroke-width="1.7" fill="none"/>',
  text: '<path d="M5 6h14M5 10h14M5 14h9M5 18h6" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>',
  plan: '<rect x="3" y="4" width="8" height="7" rx="1.5" stroke="currentColor" stroke-width="1.6" fill="none"/><rect x="13" y="4" width="8" height="7" rx="1.5" stroke="currentColor" stroke-width="1.6" fill="none"/><rect x="3" y="13" width="8" height="7" rx="1.5" stroke="currentColor" stroke-width="1.6" fill="none"/><rect x="13" y="13" width="8" height="7" rx="1.5" stroke="currentColor" stroke-width="1.6" fill="none"/>',
  inspire: '<path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.2 1 2V16h5v-.1c0-.8.4-1.5 1-2A6 6 0 0 0 12 3z" stroke="currentColor" stroke-width="1.6" fill="none" stroke-linejoin="round"/>',
  cut: '<circle cx="6" cy="7" r="2.5" stroke="currentColor" stroke-width="1.6" fill="none"/><circle cx="6" cy="17" r="2.5" stroke="currentColor" stroke-width="1.6" fill="none"/><path d="M8 8.5 20 18M8 15.5 20 6" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/>',
  library: '<path d="M4 5h4v14H4zM10 5h4v14h-4zM16 6l3.6-.9 3 13.6-3.6.9z" stroke="currentColor" stroke-width="1.5" fill="none" stroke-linejoin="round"/>',
  claude: '<path d="M12 2.5 13.9 9l6.6 1.9-6.6 1.9L12 19.5l-1.9-6.7L3.5 10.9 10.1 9z" fill="currentColor"/><path d="M19 15.5l.8 2.2 2.2.8-2.2.8-.8 2.2-.8-2.2-2.2-.8 2.2-.8z" fill="currentColor"/>',
  props: '<path d="M4 7h10M18 7h2M4 17h4M12 17h8" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/><circle cx="16" cy="7" r="2" stroke="currentColor" stroke-width="1.7" fill="none"/><circle cx="10" cy="17" r="2" stroke="currentColor" stroke-width="1.7" fill="none"/>',
  chevron: '<path d="m7 10 5 5 5-5" stroke="currentColor" stroke-width="1.8" fill="none" stroke-linecap="round" stroke-linejoin="round"/>',
  check: '<path d="m5 12.5 4.5 4.5L19 7.5" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"/>',
};
export const icon = (k, cls) => SVG(IC[k] || "", cls);
