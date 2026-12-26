// Stijl Food (layout 'food'): pure hulpjes voor de food-winkel. Inhoud uit de maat van een variant ("250 g",
// "1 l", "2 x 400 g") en de prijs per kilo of liter (Prijzenbesluit: bij levensmiddelen per kilo of liter), de
// productgegevens die een levensmiddel nodig heeft (Verordening (EU) 1169/2011: ingrediënten met de allergenen
// benadrukt, bewaren, houdbaarheid, herkomst, voedingswaarde) uit de kenmerken van de feed, en de allergenen in de
// ingrediëntenlijst vet. Geen API, geen DOM: los te testen (foodKit.test.js).

import { tNL, tNLt } from '../../../i18n/tNL';

/** Gebruikt het thema iets van de stijl Food? */
export const usesFood = (layout = {}) => ['header', 'card_style', 'product_page', 'category_header', 'footer'].some((k) => layout?.[k] === 'food');

/** Naam van de keuze op de productpagina. */
export const keuzeNaam = () => tNL("Inhoud");

// ── Inhoud en prijs per eenheid ──────────────────────────────────────────────
const UNIT = { g: ['kg', 0.001], gr: ['kg', 0.001], gram: ['kg', 0.001], kg: ['kg', 1], kilo: ['kg', 1], mg: ['kg', 0.000001],
  ml: ['l', 0.001], cl: ['l', 0.01], dl: ['l', 0.1], l: ['l', 1], ltr: ['l', 1], liter: ['l', 1] };
const num = (s) => Number(String(s).replace(',', '.'));
/**
 * Inhoud uit een maat: "250 g" → { amount: 0.25, base: 'kg' }, "1 l" → { amount: 1, base: 'l' }, "2 x 400 g" → 0,8 kg.
 * Iets anders (een maat als "M", "Pakket") → null.
 */
export function parseQuantity(size) {
  const s = String(size || '').trim().toLowerCase();
  const m = /^(?:(\d+)\s*[x×]\s*)?(\d+(?:[.,]\d+)?)\s*(kg|kilo|gram|gr|g|mg|liter|ltr|ml|cl|dl|l)\.?$/.exec(s);
  if (!m) return null;
  const [base, factor] = UNIT[m[3]];
  const amount = (m[1] ? Number(m[1]) : 1) * num(m[2]) * factor;
  return amount > 0 ? { amount, base } : null;
}
/** Prijs per kilo of liter: { value, base } of null als de inhoud onbekend is. */
export function unitPrice(price, size) {
  const q = parseQuantity(size);
  const p = Number(price);
  if (!q || !Number.isFinite(p) || p <= 0) return null;
  return { value: Math.round((p / q.amount) * 100) / 100, base: q.base };
}
/** "€ 35,80 per kg" / "€ 33,90 per liter" (money = prijs in de gekozen valuta). */
export function unitPriceText(price, size, money) {
  const u = unitPrice(price, size);
  if (!u) return null;
  return u.base === 'kg' ? tNLt`${money(u.value)} per kg` : tNLt`${money(u.value)} per liter`;
}
/** Kleinste inhoud uit een lijst maten (de goedkoopste verpakking op een kaart), of null. */
export function smallestSize(sizes) {
  const list = (Array.isArray(sizes) ? sizes : []).map((s) => ({ s, q: parseQuantity(s) })).filter((x) => x.q);
  if (!list.length) return null;
  return list.sort((a, b) => a.q.amount - b.q.amount)[0].s;
}
/**
 * Regel op een productkaart: inhoud en prijs per eenheid. Eén maat: "250 g" en "€ 35,80 per kg". Meer maten: alle maten
 * en de prijs per eenheid van de kleinste verpakking (die hoort bij de vanafprijs).
 */
export function cardMeasure(p, money) {
  const sizes = [...new Set((p?.sizes || []).map((s) => String(s || '').trim()).filter(Boolean))];
  if (!sizes.length) return { sizes: null, unit: null };
  const small = smallestSize(sizes);
  const unit = small ? unitPriceText(p.price, small, money) : null;
  return { sizes: sizes.join(', '), unit: unit && sizes.length > 1 ? tNLt`${unit} bij ${small}` : unit };
}

// ── Productgegevens van een levensmiddel ─────────────────────────────────────
// Sleutels uit de feed (onderste deel van een pad als "extra.herkomst") en hun nette naam.
export const FOOD_FACTS = ['herkomst', 'inhoud_pakket', 'ingredienten', 'allergenen', 'kan_bevatten', 'bewaren', 'houdbaarheid', 'voedingswaarde',
  'gebruik', 'dieet', 'oogst', 'zuurgraad', 'melk', 'branding', 'verzending', 'lekker_met'];
const ALIAS = { ingrediënten: 'ingredienten', ingredients: 'ingredienten', allergens: 'allergenen', origin: 'herkomst', land_van_herkomst: 'herkomst',
  storage: 'bewaren', bewaaradvies: 'bewaren', shelf_life: 'houdbaarheid', nutrition: 'voedingswaarde', voedingswaarden: 'voedingswaarde',
  sporen: 'kan_bevatten', may_contain: 'kan_bevatten', bereiding: 'gebruik', gebruiksadvies: 'gebruik', pakketinhoud: 'inhoud_pakket', combinaties: 'lekker_met', past_bij: 'lekker_met' };
export const factLabel = (k) => ({ herkomst: tNL("Herkomst"), inhoud_pakket: tNL("In dit pakket"), ingredienten: tNL("Ingrediënten"), allergenen: tNL("Allergenen"),
  kan_bevatten: tNL("Kan sporen bevatten van"), bewaren: tNL("Bewaaradvies"), houdbaarheid: tNL("Houdbaarheid"), voedingswaarde: tNL("Voedingswaarde"),
  gebruik: tNL("Gebruik"), dieet: tNL("Dieet"), oogst: tNL("Oogst"), zuurgraad: tNL("Zuurgraad"), melk: tNL("Melk"), branding: tNL("Branding"),
  verzending: tNL("Verzending"), lekker_met: tNL("Lekker met") })[k] || k;
/** Sleutel van een kenmerk zoals foodFacts hem leest ("extra.Ingrediënten" → "ingredienten"). */
export const factKey = (k) => {
  const last = String(k || '').split(/[.:/]/).map((x) => x.trim()).filter(Boolean).pop() || '';
  const norm = last.toLowerCase().replace(/[\s-]+/g, '_');
  return ALIAS[norm] || norm;
};
/** Kenmerken → { facts: { herkomst, allergenen, ... }, rest: [[sleutel, waarde]] } (alleen tekst en getallen). */
export function foodFacts(attrs) {
  const facts = {}; const rest = [];
  for (const [k, v] of Object.entries(attrs || {})) {
    if (v == null || v === '' || typeof v === 'object') continue;
    const key = factKey(k);
    if (FOOD_FACTS.includes(key)) { if (!facts[key]) facts[key] = String(v).trim(); } else rest.push([k, v]);
  }
  return { facts, rest };
}
/** Geen allergenen? ("Geen", "geen allergenen", "-") */
/** Aantal producten als tekst, enkelvoud bij één. */
export const productCount = (n) => (Number(n) === 1 ? tNL("1 product") : tNLt`${n} producten`);

export const noAllergens = (v) => /^(geen|geen allergenen|none|nee|-)\.?$/i.test(String(v || '').trim());
/** Pakketinhoud "Spaghetti 500 g; Rigatoni 500 g" → ['Spaghetti 500 g', 'Rigatoni 500 g']. */
export const listOf = (v) => String(v || '').split(/\s*[;\n]\s*/).map((x) => x.trim()).filter(Boolean);

/**
 * Voedingswaarde "Per 100 ml: Energie 3389 kJ / 824 kcal; Vetten 91,6 g; waarvan verzadigd 13,8 g" →
 * { basis: 'ml' | 'g', rows: [{ label, value, sub }] }. Onleesbaar → null.
 */
export function nutritionRows(text) {
  let s = String(text || '').trim();
  if (!s) return null;
  let basis = 'g';
  const per = /^per\s+100\s*(g|ml)\s*:?\s*/i.exec(s);
  if (per) { basis = per[1].toLowerCase(); s = s.slice(per[0].length); }
  const rows = s.split(/\s*;\s*/).map((part) => {
    const m = /^(.+?)\s+(<?\s*\d[\d.,]*\s*(?:kj|kcal|g|mg|µg)\b.*)$/i.exec(part.trim());
    return m ? { label: m[1].trim(), value: m[2].trim(), sub: /^waarvan\b/i.test(m[1].trim()) } : null;
  }).filter(Boolean);
  return rows.length ? { basis, rows } : null;
}

// ── Allergenen in de ingrediëntenlijst ───────────────────────────────────────
// De 14 allergenen van bijlage II, met de woorden waarin ze in een Nederlandse ingrediëntenlijst staan. Hele woorden of
// samenstellingen (tarwebloem, roomboter, hazelnoten). Uitzonderingen die geen allergeen zijn: cacaoboter, kokosmelk.
const STEMS = ['tarwe', 'rogge', 'gerst', 'haver', 'spelt', 'kamut', 'gluten', 'melk', 'room', 'boter', 'kaas', 'lactose', 'yoghurt',
  'hazelno', 'amandel', 'walno', 'cashew', 'pecan', 'pistach', 'macadamia', 'parano', 'pinda', 'soja', 'selderij', 'mosterd', 'sesam', 'lupine',
  'sardine', 'ansjovis', 'tonijn', 'zalm', 'kabeljauw', 'garnal', 'krab', 'kreeft', 'mossel', 'oester', 'inktvis', 'sulfiet', 'zwaveldioxide'];
const WHOLE = ['ei', 'eieren', 'eigeel', 'eiwit', 'wei', 'vis', 'noten', 'noot'];
const NOT = /^(cacaoboter|kokosmelk|kokosroom|zonnebloem\p{L}*|shea\p{L}*|amandelolie)$/iu;
const WORD = /\p{L}+/gu;
const isAllergen = (w) => {
  const l = w.toLowerCase();
  if (NOT.test(l)) return false;
  return WHOLE.includes(l) || STEMS.some((s) => l.includes(s));
};
/** Ingrediënten → stukken [{ text, bold }] met de allergenen vet (zoals de wet het vraagt). */
export function markAllergens(text) {
  const s = String(text || '');
  const out = [];
  let last = 0;
  for (const m of s.matchAll(WORD)) {
    if (!isAllergen(m[0])) continue;
    if (m.index > last) out.push({ text: s.slice(last, m.index), bold: false });
    out.push({ text: m[0], bold: true });
    last = m.index + m[0].length;
  }
  if (last < s.length) out.push({ text: s.slice(last), bold: false });
  return out;
}

// ── Herkomst ─────────────────────────────────────────────────────────────────
/** Waarden van een kenmerk (uit /attributes, bv. land) met producten, meeste eerst, hoogstens limit. */
export function originList(values, limit = 8) {
  return (Array.isArray(values) ? values : []).filter((v) => v?.value && Number(v.products) > 0)
    .sort((a, b) => Number(b.products) - Number(a.products) || String(a.value).localeCompare(String(b.value), 'nl')).slice(0, limit);
}

// ── Week, seizoen en makers (kop als krant, seizoenskalender, etiket) ───────
/** ISO-weeknummer van een datum (week 1 = de week met de eerste donderdag van het jaar). */
export function isoWeek(date = new Date()) {
  const d = new Date(Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()));
  const day = d.getUTCDay() || 7;
  d.setUTCDate(d.getUTCDate() + 4 - day);
  const start = new Date(Date.UTC(d.getUTCFullYear(), 0, 1));
  return Math.ceil(((d - start) / 86400000 + 1) / 7);
}
/** Maandnamen voor de seizoenskalender. */
export const MONTHS = () => [tNL("januari"), tNL("februari"), tNL("maart"), tNL("april"), tNL("mei"), tNL("juni"), tNL("juli"), tNL("augustus"),
  tNL("september"), tNL("oktober"), tNL("november"), tNL("december")];
/** Wat er in Nederland per maand vers te krijgen is (standaard van de seizoenskalender; de winkelier past het aan). */
export const SEASON = () => [
  tNL("boerenkool, spruitjes, pastinaak, mandarijn"), tNL("witlof, prei, schorseneren, bloedsinaasappel"), tNL("postelein, raapstelen, prei, citroen"),
  tNL("asperges, rabarber, radijs, spinazie"), tNL("asperges, tuinbonen, aardbeien, rabarber"), tNL("aardbeien, kersen, doperwten, courgette"),
  tNL("tomaten, frambozen, sperziebonen, abrikozen"), tNL("tomaten, maïs, pruimen, bramen"), tNL("appels, peren, druiven, pompoen"),
  tNL("pompoen, paddenstoelen, walnoten, kweepeer"), tNL("knolselderij, spruitjes, kastanjes, rode kool"), tNL("spruitjes, mandarijn, rode kool, hazelnoten")];
/** De twaalf maanden: eigen tekst uit de sectie als die er is, anders de standaard. */
export function seasonMonths(custom) {
  const base = SEASON();
  return base.map((d, i) => String((Array.isArray(custom) ? custom[i] : '') || '').trim() || d);
}
/** Eerste twee dingen uit een maand, voor de datumregel in de kop ("spruitjes, mandarijn"). */
export const seasonShort = (text, n = 2) => String(text || '').split(',').map((x) => x.trim()).filter(Boolean).slice(0, n).join(', ');
/** De seizoenskalender in het thema (eerste food_calendar), of null. */
export const calendarOf = (theme) => (theme?.home?.sections || []).find((s) => s?.type === 'food_calendar' && s.enabled !== false)?.settings || null;
/** Makers uit het thema (sectie food_makers): naam (= merk in de feed), plaats, verhaal, foto. */
export function makersOf(theme) {
  const s = (theme?.home?.sections || []).find((x) => x?.type === 'food_makers');
  return (s?.settings?.items || []).filter((m) => m?.name);
}
/** Maker bij een merk (hoofdletters en spaties maken niet uit), of null. */
export function makerFor(theme, brand) {
  const b = String(brand || '').trim().toLowerCase();
  if (!b) return null;
  return makersOf(theme).find((m) => String(m.name).trim().toLowerCase() === b) || null;
}
/** Land uit een plaats: "Sicilië, Italië" → "Italië"; zonder komma de hele plaats. */
export const countryOf = (place) => String(place || '').split(',').pop().trim() || null;
/**
 * Prijs als op een marktlabel: hoofdbedrag groot, centen hoog. "€ 16,95" → { main: '€ 16', cents: '95' }; zonder centen
 * (of een vreemd formaat) alles in main.
 */
export function priceParts(text) {
  const s = String(text || '');
  const m = /^(.*\d)[.,](\d{2})(\D*)$/.exec(s);
  return m ? { main: m[1], cents: m[2], tail: m[3].trim() } : { main: s, cents: null, tail: '' };
}
/** Bestelbare variant met de kleinste inhoud (voor In mandje vanuit een recept of pakket), of null. */
export function firstOrderable(variants) {
  const list = (Array.isArray(variants) ? variants : []).filter((v) => v && v.in_stock !== false);
  if (!list.length) return null;
  return list.map((v, i) => ({ v, i, q: parseQuantity(v.size)?.amount ?? Infinity })).sort((a, b) => a.q - b.q || a.i - b.i)[0].v;
}
/** "Pecorino stagionato; Spaghetti" → ['Pecorino stagionato', 'Spaghetti'] (kenmerk lekker_met: producttitels). */
export const pairingList = (v, max = 3) => String(v || '').split(/\s*[;\n]\s*/).map((x) => x.trim()).filter(Boolean).slice(0, max);

/**
 * Foto's uit de eigen bestanden (/api/files/<sleutel>) hebben verkleinde webp-varianten op /api/beeld/<breedte>/<sleutel>.
 * sizedSrc: één variant (de kleine src); srcSetOf: de reeks voor srcset, de browser kiest zelf. Andere adressen (een CDN
 * uit de feed) blijven zoals ze zijn.
 */
const WIDTHS = [320, 480, 640, 960, 1280, 1920];
const OWN = /^(.*?)\/api\/files\/([^?#]+)$/;
export function sizedSrc(url, w) {
  const m = OWN.exec(String(url || ''));
  return m ? `/api/beeld/${w}/${m[2]}` : (url || undefined);
}
export function srcSetOf(url, max = 1920) {
  if (!OWN.test(String(url || ''))) return undefined;
  return WIDTHS.filter((w) => w <= max).map((w) => `${sizedSrc(url, w)} ${w}w`).join(', ');
}
