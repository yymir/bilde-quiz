// Rundene man kan velge på startsiden. "mappe" er mappenavnet under quizer.
const RUNDER = [
  { mappe: "runde1", navn: "Runde 1" },
  { mappe: "runde2", navn: "Runde 2" }
];

// VALGT er tom på startsiden
const VALGT = (new URLSearchParams(location.search).get("quiz") || "").replace(/[^\p{L}\p{N}_-]/gu, "");
const NAVN = VALGT || RUNDER[0].mappe;
// Kort kode som endrer seg når bildelisten endres, så nettleseren ikke viser gamle bilder på nye plasser
const kode = t => [...t].reduce((h, c) => (h * 31 + c.charCodeAt(0)) >>> 0, 7).toString(36);
const src = b => `quizer/${NAVN}/bilder/${encodeURIComponent(b.fil)}?v=${kode(b.fil + b.aar + b.tekst)}`;
const poengFor = avstand => (QUIZ.poeng.find(p => avstand <= p.innenfor) || { gir: 0 }).gir;
const poengregler = () => QUIZ.poeng.map(p => `${p.innenfor ? `Inntil ${p.innenfor} år unna` : "Riktig år"}: ${p.gir} poeng`);
const esc = t => String(t).replace(/[&<>"]/g, c => `&#${c.charCodeAt(0)};`);
document.write(`<script src="quizer/${NAVN}/quiz.js?t=${Date.now()}" onerror="document.body.textContent='Fant ikke quizen «${NAVN}».'"><\/script>`);
