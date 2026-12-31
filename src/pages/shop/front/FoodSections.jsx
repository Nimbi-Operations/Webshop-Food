// Homepagesecties en categoriekop in de stijl Food (markt en magazine). De home is een weekeditie:
// - food_recipe: recept van de week met een boodschappenlijst; elk ingrediënt met een zoekterm wordt een product uit de
//   winkel, met één knop gaat alles wat aangevinkt is in het mandje (addLines uit ShopLook).
// - food_calendar: seizoenskalender, twaalf maanden met wat er vers is; deze maand vet.
// - food_market: deze week op de markt, marktetiketten in een rooster (geen carrousel).
// - food_makers: makers als portret met plaats en verhaal; zonder eigen makers de grootste merken uit de winkel.
// - food_packages: pakketten als brede etiketten met de inhoud als lijst en In mandje.
// - food_origins: register van landen uit een filterbaar kenmerk (standaard land).
// - food_opening: oudere opening met foto en afdelingen (blijft werken voor winkels die hem al hebben).
// FoodCategoryHead: de categorie als gang in de winkel (Gang 4, Olie en azijn), de onderafdelingen als schappen en
// filterchips op herkomst, dieet en maker. Tekst van de winkelier als tekst (React escapet), links via ThemeLink,
// beelden alleen https of /api/files (safeImg).

import React, { useContext, useEffect, useId, useMemo, useState } from 'react';
import { tNL, tNLt } from '../../../i18n/tNL';
import { ThemeLink } from './ShopChrome';
import { safeImg, linkHref, nodeSlug } from './themeKit';
import { useLoad, useAutoImage, useTopCategories, useSourceProducts, sourceLink } from './storeData';
import { ShopLook } from './proKit';
import { originList, productCount, seasonMonths, MONTHS, makersOf, listOf, firstOrderable, sizedSrc, srcSetOf } from './foodKit';
import { FoodProductGrid, MarketPrice } from './FoodCards';
import { tShop, winkelWoord } from './shopTexts';
import { productPath } from '../productPath';
import { ProIcon } from './ProIcons';
import { useSchuifFocus } from '../legal/a11y';
import { nieuw } from './vorm'; // vorige of nieuwe vorm van de winkel
import { Vanaf } from './geld';

const enc = encodeURIComponent;
const merkLink = (name) => ({ type: 'url', value: `/producten?merk=${enc(name)}` });

// ── Recept van de week ───────────────────────────────────────────────────────
/** Zoektermen → per term het eerste product dat de winkel vindt (null als er niets is, undefined zolang het laadt). */
export function useFirstMatches(api, termsIn) {
  const terms = (termsIn || []).map((t) => String(t || '').trim());
  const key = terms.join('|');
  const [found, setFound] = useState({});
  useEffect(() => {
    let live = true;
    terms.forEach((t) => {
      if (!t) return;
      api(`/products?search=${enc(t)}&limit=1`).then((d) => { if (live) setFound((x) => ({ ...x, [t]: d?.products?.[0] || null })); })
        .catch(() => { if (live) setFound((x) => ({ ...x, [t]: null })); });
    });
    return () => { live = false; };
  }, [api, key]); // eslint-disable-line react-hooks/exhaustive-deps
  return terms.map((t) => (t ? found[t] : null));
}
/** Producten (kaarten) in het mandje: per product de bestelbare variant met de kleinste inhoud. */
export async function putInCart(api, addLines, cards, first = []) {
  const lines = [...first];
  for (const c of cards) {
    const d = await api(`/products/${enc(c.ref)}`);
    const v = firstOrderable(d?.variants);
    if (v) lines.push({ ref: d.ref || c.ref, sku_ref: v.sku_ref, quantity: 1 });
  }
  if (!lines.length) throw new Error(tNL("Deze producten zijn nu niet leverbaar."));
  await addLines(lines);
  return lines.length;
}

/** Knop die een lijst producten in het mandje legt, met het totaal en daarna een link naar het mandje. */
export function AddAllButton({ api, cards, label, root, go, first = [], firstTotal = 0, showTotal = true }) {
  const { addLines, money } = useContext(ShopLook);
  const [state, setState] = useState({ busy: false, msg: null, err: null });
  if (!addLines || (!cards.length && !first.length)) return null;
  const total = cards.reduce((t, c) => t + Number(c.price || 0), Number(firstTotal) || 0);
  const run = async () => {
    setState({ busy: true, msg: null, err: null });
    try { const n = await putInCart(api, addLines, cards, first); setState({ busy: false, msg: n === 1 ? tNL("1 product in je mandje gelegd.") : tNLt`${n} producten in je mandje gelegd.`, err: null }); }
    catch (e) { setState({ busy: false, msg: null, err: e.message }); }
  };
  return (
    <div className="shop-food-addall">
      <button type="button" className="shop-food-btn shop-food-addall-btn" disabled={state.busy} onClick={run}>
        <span>{label}</span>{showTotal && <span className="shop-food-add-price">{money(total)}</span>}
      </button>
      <p className="shop-food-addall-msg" role="status" aria-live="polite">
        {state.msg && <>{state.msg} <a href={`${root}/winkelwagen`} onClick={(e) => { e.preventDefault(); go('/winkelwagen'); }}>{tNL("Naar je mandje")}</a></>}
        {state.err && <span className="shop-food-err">{state.err}</span>}
      </p>
    </div>
  );
}

export function FoodRecipe({ api, s, root, go }) {
  const { money } = useContext(ShopLook);
  const items = (Array.isArray(s.items) ? s.items : []).filter((x) => x?.label);
  const found = useFirstMatches(api, items.map((x) => x.search));
  const [off, setOff] = useState({});
  const img = safeImg(s.image);
  const id = useId();
  const steps = (Array.isArray(s.steps) ? s.steps : String(s.steps || '').split(/\n+/)).map((x) => String(x || '').trim()).filter(Boolean);
  const picked = items.map((it, i) => (found[i] && !off[i] ? found[i] : null)).filter(Boolean);
  return (
    <section className="shop-food-recipe" aria-labelledby={id} data-has-image={img ? '1' : '0'}>
      <div className="shop-food-wrap">
        <h2 id={id} className="shop-food-kicker">{s.title || tNL("Recept van de week")}</h2>
        <div className="shop-food-recipe-in">
          {img && <div className="shop-food-recipe-media"><img src={sizedSrc(img, 960)} srcSet={srcSetOf(img)} sizes="(max-width: 860px) 100vw, 55vw" alt={s.image_alt || ''} width="1200" height="900" loading="eager" fetchpriority="high" /></div>}
          <div className="shop-food-recipe-text">
            {s.dish && <h3 className="shop-food-display shop-food-recipe-dish">{s.dish}</h3>}
            {(s.time || s.serves) && <p className="shop-food-recipe-meta">{[s.time, ...(nieuw() ? [s.time && s.serves ? s.serves.charAt(0).toLowerCase() + s.serves.slice(1) : s.serves] : [s.serves])].filter(Boolean).join(', ')}</p>}
            {s.text && <p className="shop-food-recipe-lead">{s.text}</p>}
            {items.length > 0 && (
              <div className="shop-food-shopping">
                <h4>{tNL("Boodschappenlijst")}</h4>
                <ul>
                  {items.map((it, i) => {
                    const p = found[i];
                    const lid = `${id}-i${i}`;
                    return (
                      <li key={`${i}-${it.label}`} data-in-shop={p ? '1' : '0'}>
                        {p ? <input id={lid} type="checkbox" checked={!off[i]} onChange={() => setOff((x) => ({ ...x, [i]: !x[i] }))} /> : <span className="shop-food-shopping-dot" aria-hidden="true" />}
                        <label htmlFor={p ? lid : undefined}>
                          <span>{it.label}</span>
                          {p && <a href={`${root}${productPath(p)}`} onClick={(e) => { e.preventDefault(); go(productPath(p)); }}>{p.title}{p.brand ? `, ${p.brand}` : ''}</a>}
                        </label>
                        {p && <span className="shop-food-shopping-price"><Vanaf p={p} />{money(p.price)}</span>}
                      </li>
                    );
                  })}
                </ul>
                <AddAllButton api={api} cards={picked} label={tNL("Alles voor dit recept in je mandje")} root={root} go={go} />
              </div>
            )}
          </div>
        </div>
        {steps.length > 0 && (
          <div className="shop-food-steps">
            <h4>{tNL("Bereiding")}</h4>
            <ol>{steps.map((t, i) => <li key={`${i}-${t.slice(0, 12)}`}>{t}</li>)}</ol>
          </div>
        )}
      </div>
    </section>
  );
}

// ── Seizoenskalender ─────────────────────────────────────────────────────────
export function FoodCalendar({ s, now = new Date() }) {
  const months = seasonMonths(s.months);
  const names = MONTHS();
  const cur = now.getMonth();
  const row = useSchuifFocus();
  const id = useId();
  // Telefoon: de rij begint bij deze maand.
  useEffect(() => {
    const el = row.current;
    const li = el?.children?.[cur];
    if (el && li && el.scrollWidth > el.clientWidth + 4) el.scrollLeft = li.offsetLeft - el.children[0].offsetLeft;
  }, [cur, row]);
  return (
    <section className="shop-food-calendar" aria-labelledby={id}>
      <div className="shop-food-wrap">
        <div className="shop-food-sechead">
          <h2 id={id} className="shop-food-display">{s.title || tNL("Seizoenskalender")}</h2>
          {s.text && <p>{s.text}</p>}
        </div>
        <ol ref={row} className="shop-food-months" aria-labelledby={id}>
          {months.map((m, i) => (
            <li key={names[i]} aria-current={i === cur ? 'date' : undefined}>
              <span className="shop-food-month">{names[i]}</span>
              <span className="shop-food-month-list">{m}</span>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

// ── Deze week op de markt ────────────────────────────────────────────────────
export function FoodMarket({ api, s, root, go }) {
  const src = s.source || { type: 'list', value: 'new' };
  const [products] = useSourceProducts(api, src, Math.max(4, Math.min(12, Number(s.limit) || 8)));
  const id = useId();
  const more = sourceLink(src);
  if (!products?.length) return null;
  return (
    <section className="shop-food-market" aria-labelledby={id}>
      <div className="shop-food-wrap">
        <div className="shop-food-sechead shop-food-sechead--row">
          <h2 id={id} className="shop-food-display">{s.title || tNL("Deze week op de markt")}</h2>
          {more && <ThemeLink link={more} root={root} go={go} className="shop-food-more">{s.link_label || tNL("Alles bekijken")}</ThemeLink>}
        </div>
        <FoodProductGrid items={products} go={go} />
      </div>
    </section>
  );
}

// ── Makers ───────────────────────────────────────────────────────────────────
/** Zonder eigen makers: de drie merken met de meeste producten, met de foto van hun eerste product. */
function useMakerFallback(api, enabled) {
  const [list] = useLoad(api, 'food-makers', () => (enabled ? api('/products?limit=60') : Promise.resolve(null)));
  return useMemo(() => {
    const by = new Map();
    for (const p of list?.products || []) {
      if (!p?.brand) continue;
      const m = by.get(p.brand) || { name: p.brand, image: p.image, count: 0 };
      m.count += 1; by.set(p.brand, m);
    }
    return [...by.values()].sort((a, b) => b.count - a.count).slice(0, 3);
  }, [list]);
}
export function FoodMakers({ api, s, root, go }) {
  const own = (Array.isArray(s.items) ? s.items : []).filter((m) => m?.name);
  const auto = useMakerFallback(api, own.length === 0);
  const all = own.length ? own : auto;
  const list = all.slice(0, 3); // drie portretten; de rest als regel eronder
  const rest = all.slice(3, 12);
  const id = useId();
  if (!list.length) return null;
  return (
    <section className="shop-food-makers" aria-labelledby={id}>
      <div className="shop-food-wrap">
        <div className="shop-food-sechead">
          <h2 id={id} className="shop-food-display">{s.title || tNL("Makers")}</h2>
          {s.text && <p>{s.text}</p>}
        </div>
        <ul className="shop-food-makers-list">
          {list.map((m) => {
            const img = safeImg(m.image);
            return (
              <li key={m.name} className="shop-food-maker">
                <div className="shop-food-maker-media">{img && <img src={sizedSrc(img, 640)} srcSet={srcSetOf(img, 1280)} sizes="(max-width: 760px) 120px, 30vw" alt={m.image_alt || ''} width="800" height="1000" loading="lazy" decoding="async" />}</div>
                <h3 className="shop-food-maker-name">{m.name}</h3>
                {m.place && <p className="shop-food-maker-place">{m.place}</p>}
                {m.text && <p className="shop-food-maker-text">{m.text}</p>}
                {!m.text && m.count != null && <p className="shop-food-maker-place">{productCount(m.count)}</p>}
                <ThemeLink link={merkLink(m.name)} root={root} go={go} className="shop-food-more">{tNLt`Alles van ${m.name}`}</ThemeLink>
              </li>
            );
          })}
        </ul>
        {rest.length > 0 && (
          <p className="shop-food-makers-more">
            <span>{tNL("Ook in de winkel")}</span>
            {rest.map((m) => <ThemeLink key={m.name} link={merkLink(m.name)} root={root} go={go}>{m.place ? tNLt`${m.name} (${m.place})` : m.name}</ThemeLink>)}
          </p>
        )}
      </div>
    </section>
  );
}

// ── Pakketten ────────────────────────────────────────────────────────────────
function PackageRow({ api, c, root, go }) {
  const { money } = useContext(ShopLook);
  const [d] = useLoad(api, `food-pakket-${c.ref}`, () => api(`/products/${enc(c.ref)}`));
  const inhoud = listOf(Object.entries(d?.attributes || {}).find(([k]) => /inhoud_pakket|pakketinhoud/i.test(k))?.[1]);
  const img = safeImg(c.image);
  const to = productPath(c);
  return (
    <li className="shop-food-package">
      <a className="shop-food-package-media" href={`${root}${to}`} onClick={(e) => { e.preventDefault(); go(to); }} tabIndex={-1} aria-hidden="true">{img && <img src={sizedSrc(img, 640)} srcSet={srcSetOf(img, 1280)} sizes="(max-width: 760px) 100vw, 33vw" alt="" width="800" height="600" loading="lazy" decoding="async" />}</a>
      <div className="shop-food-package-text">
        <h3><a href={`${root}${to}`} onClick={(e) => { e.preventDefault(); go(to); }}>{c.title}</a></h3>
        {inhoud.length > 0 && <ul className="shop-food-package-list">{inhoud.slice(0, 8).map((x) => <li key={x}>{x}</li>)}</ul>}
        <div className="shop-food-package-buy">
          <MarketPrice text={money(c.price)} />
          <AddAllButton api={api} cards={[c]} label={winkelWoord("In mandje")} root={root} go={go} showTotal={false} />
        </div>
      </div>
    </li>
  );
}
export function FoodPackages({ api, s, root, go }) {
  const cat = String(s.category || 'Pakketten').trim();
  const [products] = useSourceProducts(api, { type: 'category', value: cat }, Math.max(1, Math.min(6, Number(s.limit) || 3)));
  const id = useId();
  if (!products?.length) return null;
  return (
    <section className="shop-food-packages" aria-labelledby={id}>
      <div className="shop-food-wrap">
        <div className="shop-food-sechead shop-food-sechead--row">
          <h2 id={id} className="shop-food-display">{s.title || tNL("Pakketten")}</h2>
          <ThemeLink link={{ type: 'category', value: cat }} root={root} go={go} className="shop-food-more">{tNL("Alle pakketten")}</ThemeLink>
        </div>
        {s.text && <p className="shop-food-sectext">{s.text}</p>}
        <ul className="shop-food-packages-list">{products.map((c) => <PackageRow key={c.ref} api={api} c={c} root={root} go={go} />)}</ul>
      </div>
    </section>
  );
}

// ── Opening (oudere opbouw) ──────────────────────────────────────────────────
function Shelf({ api, c, root, go }) {
  const img = useAutoImage(api, { type: 'category', value: c.path });
  return (
    <li>
      <ThemeLink link={{ type: 'category', value: c.path, slug: c.slug || undefined }} root={root} go={go} className="shop-food-shelf">
        <span className="shop-food-shelf-img" aria-hidden="true">{img && <img src={sizedSrc(img, 480)} srcSet={srcSetOf(img, 960)} sizes="(max-width: 760px) 45vw, 200px" alt="" width="600" height="600" loading="lazy" decoding="async" />}</span>
        <span className="shop-food-shelf-name">{c.name}</span>
        {c.count != null && <span className="shop-food-shelf-count">{productCount(c.count)}</span>}
      </ThemeLink>
    </li>
  );
}
export function FoodOpening({ api, s, root, go, first = false }) {
  const img = safeImg(s.image);
  const cats = useTopCategories(api, Math.max(3, Math.min(8, Number(s.shelves_limit) || 6)), s.shelves !== false);
  const id = useId();
  return (
    <section className="shop-food-opening" aria-labelledby={s.title ? id : undefined} aria-label={s.title ? undefined : tNL("Welkom")} data-has-image={img ? '1' : '0'}>
      <div className="shop-food-opening-media">
        {img && <img src={sizedSrc(img, 1280)} srcSet={srcSetOf(img)} sizes="100vw" alt={s.image_alt || ''} width="1600" height="900" fetchpriority="high" loading="eager" />}
      </div>
      <div className="shop-food-wrap">
        <div className="shop-food-opening-card">
          {s.title && (first ? <h1 id={id} className="shop-food-display">{s.title}</h1> : <h2 id={id} className="shop-food-display">{s.title}</h2>)}
          {s.text && <p>{s.text}</p>}
          {s.button_label && linkHref(s.button_link) && <ThemeLink link={s.button_link} root={root} go={go} className="shop-food-btn">{s.button_label}<ProIcon name="arrow" size={16} /></ThemeLink>}
        </div>
        {cats.length > 0 && (
          <ul className="shop-food-shelves" aria-label={tNL("Afdelingen")}>
            {cats.map((c) => <Shelf key={c.path} api={api} c={c} root={root} go={go} />)}
          </ul>
        )}
      </div>
    </section>
  );
}

// ── Herkomst ─────────────────────────────────────────────────────────────────
export function FoodOrigins({ api, s, root, go }) {
  const [attrs] = useLoad(api, 'attributes', () => api('/attributes'));
  const key = s.attribute || 'land';
  const def = (Array.isArray(attrs) ? attrs : []).find((a) => a?.key === key);
  const list = originList(def?.values, Math.max(3, Math.min(12, Number(s.limit) || 8)));
  const img = safeImg(s.image);
  const id = useId();
  if (!list.length) return null;
  const link = (v) => ({ type: 'url', value: `/producten?kenmerk=${enc(`${key}=${v}`)}` });
  return (
    <section className="shop-food-origins" aria-labelledby={id} data-has-image={img ? '1' : '0'}>
      <div className="shop-food-wrap shop-food-origins-in">
        {img && <div className="shop-food-origins-media"><img src={sizedSrc(img, 960)} srcSet={srcSetOf(img)} sizes="(max-width: 760px) 100vw, 45vw" alt={s.image_alt || ''} width="1200" height="900" loading="lazy" decoding="async" /></div>}
        <div className="shop-food-origins-text">
          <h2 id={id} className="shop-food-display">{s.title || tNL("Per land")}</h2>
          {s.text && <p>{s.text}</p>}
          <ul className="shop-food-register">
            {list.map((v) => (
              <li key={v.value}>
                <ThemeLink link={link(v.value)} root={root} go={go}>
                  <span className="shop-food-register-name">{tShop(v.value)}</span>
                  <span className="shop-food-num">{productCount(v.products)}</span>
                </ThemeLink>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

/** Secties van de stijl Food (HomeSections.SectionList). */
export function renderFoodSection(sec, i, { api, root, go, first = false }) {
  const s = sec.settings || {};
  const k = sec.id || `${sec.type}-${i}`;
  switch (sec.type) {
    case 'food_recipe': return <FoodRecipe key={k} api={api} s={s} root={root} go={go} />;
    case 'food_calendar': return <FoodCalendar key={k} s={s} />;
    case 'food_market': return <FoodMarket key={k} api={api} s={s} root={root} go={go} />;
    case 'food_makers': return <FoodMakers key={k} api={api} s={s} root={root} go={go} />;
    case 'food_packages': return <FoodPackages key={k} api={api} s={s} root={root} go={go} />;
    case 'food_opening': return <FoodOpening key={k} api={api} s={s} root={root} go={go} first={first} />;
    case 'food_origins': return <FoodOrigins key={k} api={api} s={s} root={root} go={go} />;
    default: return null;
  }
}

// ── Categorie als gang ───────────────────────────────────────────────────────
/** Huidige filterwaarde uit het adres: kenmerk=land=Italië → { attr: 'land=Italië', merk: '' }. */
function currentFilter() {
  try { const q = new URLSearchParams(window.location.search); return { attr: q.get('kenmerk') || '', merk: q.get('merk') || '' }; } catch { return { attr: '', merk: '' }; }
}
/** Filterchips op herkomst, dieet en maker; een chip zet het filter in het adres, nog een tik haalt het weg. */
function AisleChips({ api, node, go }) {
  const look = useContext(ShopLook);
  const [attrs, attrsReady] = useLoad(api, 'attributes', () => api('/attributes'));
  const path = node?.path || '';
  const [inCat, catReady] = useLoad(api, `food-gang-${path}`, () => (path ? api(`/products?categories=${enc(path)}&limit=100`) : Promise.resolve(null)));
  const cur = currentFilter();
  const base = node ? `/categorie/${nodeSlug(node)}` : '/producten';
  const values = (key) => originList((Array.isArray(attrs) ? attrs : []).find((a) => a?.key === key)?.values, 10);
  const makers = useMemo(() => {
    const own = new Set(makersOf(look.theme).map((m) => m.name));
    const seen = new Map();
    for (const p of inCat?.products || []) if (p?.brand) seen.set(p.brand, (seen.get(p.brand) || 0) + 1);
    return [...seen].sort((a, b) => (own.has(b[0]) - own.has(a[0])) || b[1] - a[1]).slice(0, 8).map(([b]) => b);
  }, [inCat, look.theme]);
  const groups = [
    { label: tNL("Herkomst"), items: values('land').map((v) => ({ label: v.value, on: cur.attr === `land=${v.value}`, to: `kenmerk=${enc(`land=${v.value}`)}` })) },
    { label: tNL("Dieet"), items: values('dieet').map((v) => ({ label: v.value, on: cur.attr === `dieet=${v.value}`, to: `kenmerk=${enc(`dieet=${v.value}`)}` })) },
    { label: tNL("Maker"), items: makers.map((b) => ({ label: b, on: cur.merk === b, to: `merk=${enc(b)}` })) },
  ].filter((g) => g.items.length);
  // Nog aan het laden: de drie rijen alvast neerzetten, zodat de producten eronder niet verspringen.
  if (!attrsReady || !catReady) {
    return (
      <div className="shop-food-chips" aria-hidden="true">
        {[tNL("Herkomst"), tNL("Dieet"), tNL("Maker")].map((l) => <div key={l} className="shop-food-chipgroup"><span className="shop-food-chiplabel">{l}</span><ul data-wacht="1" /></div>)}
      </div>
    );
  }
  if (!groups.length) return null;
  const pick = (it) => go(it.on ? base : `${base}?${it.to}`);
  return (
    <div className="shop-food-chips" role="group" aria-label={tNL("Filters")}>
      {groups.map((g) => (
        <div key={g.label} className="shop-food-chipgroup">
          <span className="shop-food-chiplabel">{g.label}</span>
          <ul>
            {g.items.map((it) => (
              <li key={it.label}><button type="button" aria-pressed={it.on} onClick={() => pick(it)}>{tShop(it.label)}</button></li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}

/**
 * Kop van een categorie of van alle producten (CategoryNav in ShopPage): het bord van de gang (nummer = plaats van de
 * hoofdafdeling in de boom), de naam met het aantal producten, de onderafdelingen als schappen en de filterchips.
 * Zonder categorie (alle producten) de gangen van de winkel.
 */
export function FoodCategoryHead({ tree = null, trail, node, kids, go, root = '', showTitle = true, showTrail = true, title = null }) {
  const { api = null } = useContext(ShopLook);
  const open = (e, n) => { if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return; e.preventDefault(); go(`/categorie/${nodeSlug(n)}`); };
  const parent = trail && trail.length > 1 ? trail[trail.length - 2] : null;
  const list = kids.length ? kids : (node && parent ? parent.children || [] : []);
  const top = kids.length ? node : parent;
  const head = trail?.[0] || null;
  const gang = head && Array.isArray(tree) ? tree.findIndex((n) => n.path === head.path) + 1 : 0;
  return (
    <div className="shop-food-cathead">
      {trail && showTrail && (
        <nav aria-label={tNL("Kruimelpad")} className="shop-food-crumbs">
          <a href={`${root}/producten`} onClick={(e) => { e.preventDefault(); go('/producten'); }}>{tNL("Alle gangen")}</a>
          {trail.slice(0, -1).map((n) => <React.Fragment key={n.path}><span aria-hidden="true">/</span><a href={`${root}/categorie/${nodeSlug(n)}`} onClick={(e) => open(e, n)}>{n.name}</a></React.Fragment>)}
        </nav>
      )}
      {node && showTitle && (
        <div className="shop-food-aisle">
          {gang > 0 && <span className="shop-food-aisle-no">{tNLt`Gang ${gang}`}</span>}
          <h1 className="shop-food-display">{title || node.name}</h1>
          {node.count != null && <span className="shop-food-num">{productCount(node.count)}</span>}
        </div>
      )}
      {list.length > 0 && (
        <nav aria-label={node ? tNL("Schappen") : tNL("Gangen")} className="shop-food-shelfnav">
          {top && <a href={`${root}/categorie/${nodeSlug(top)}`} aria-current={top === node ? 'page' : undefined} onClick={(e) => open(e, top)}>{tNL("Alles")}</a>}
          {list.map((k, i) => (
            <a key={k.path} href={`${root}/categorie/${nodeSlug(k)}`} aria-current={node && k.path === node.path ? 'page' : undefined} onClick={(e) => open(e, k)}>
              {!node && <span className="shop-food-shelfnav-no">{i + 1}</span>}
              {k.name}{k.count != null && <span className="shop-food-num">{k.count}</span>}
            </a>
          ))}
        </nav>
      )}
      {api && (node || !trail) && <AisleChips api={api} node={node} go={go} />}
    </div>
  );
}
