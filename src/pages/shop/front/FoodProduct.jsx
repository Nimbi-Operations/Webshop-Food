// Productpagina in de stijl Food (layout.product_page = 'food'). Alleen de weergave: de staat (product, variant, aantal,
// personalisatie) en de handelingen (in mandje, nu kopen, valideren) komen uit Product in ShopPage, net als bij de
// stijl High-end (ProProduct.jsx), zodat voorbestellen, beschikbaarheid in de winkel, verlanglijst, vergelijken, vragen,
// reviews en aanbevelingen hetzelfde werken.
// Links de foto. Rechts maker, naam, prijs met de prijs per kilo of liter, de inhoud als keuze, aantal en knop, de
// herkomst op een kaartje (streek, land, maker, oogst), de allergenen in een eigen vak en bewaren en houdbaarheid.
// Daaronder Lekker met (producten uit het kenmerk lekker_met) met Maak er een pakket van, het verhaal van de maker (uit
// de sectie Makers in het thema), de omschrijving, de ingrediënten met de allergenen vet en de voedingswaarde.

import React, { useContext, useEffect, useMemo, useRef, useState } from 'react';
import { tNL, tNLt } from '../../../i18n/tNL';
import { ProductExtras, Reviews, Questions, WidgetRows, MerchantScore } from '../ShopWidgets';
import { Personalisation, PreorderNotice } from '../checkout/ProductPlus';
import { BuyNowButton } from '../checkout/ExpressButtons';
import { StoreAvailability } from '../omni/OmniStorefront';
import { ProductQuestionLink } from '../service/ShopService';
import { CmsBlocks } from './CmsViews';
import { ProIcon } from './ProIcons';
import { shortText, shownAttributes, attrLabel, attrValue } from './ProProduct';
import { merchantHidden } from '../merchantVisibility';
import { tShop, winkelWoord } from './shopTexts';
import { deliveryText as estimateText } from '../levering';
import { productAlt } from '../legal/a11y';
import { ReportLink } from '../legal/LegalPages';
import UgcGallery from './UgcGallery';
import ProductSafety from './ProductSafety';
import { foodFacts, factKey, factLabel, unitPriceText, parseQuantity, markAllergens, nutritionRows, noAllergens, listOf, makerFor, countryOf, pairingList, sizedSrc, srcSetOf } from './foodKit';
import { ShopLook, productImg } from './proKit';
import { MarketPrice } from './FoodCards';
import { useFirstMatches, AddAllButton } from './FoodSections';
import { safeImg } from './themeKit';
import { productPath } from '../productPath';

const enc = encodeURIComponent;
function nav(go, to) { return (e) => { if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return; e.preventDefault(); go(to); }; }
// Vaste gegevens in het vak naast de koopknop; de rest van de kenmerken staat onder de omschrijving.
const SIDE_FACTS = ['bewaren', 'houdbaarheid', 'dieet', 'verzending'];
const BELOW = new Set(['herkomst', 'oogst', 'land', 'lekker_met', 'ingredienten', 'allergenen', 'kan_bevatten', 'voedingswaarde', 'inhoud_pakket', 'gebruik', ...SIDE_FACTS]);

/** Kleinste inhoud eerst (250 g, 500 g, 1 kg); varianten zonder inhoud houden hun volgorde achteraan. */
export function bySize(variants) {
  return [...(variants || [])].map((v, i) => ({ v, i, q: parseQuantity(v.size)?.amount ?? Infinity })).sort((a, b) => a.q - b.q || a.i - b.i).map((x) => x.v);
}

function Ingredients({ text }) {
  return <p className="shop-food-ingredients">{markAllergens(text).map((x, i) => (x.bold ? <b key={i}>{x.text}</b> : <React.Fragment key={i}>{x.text}</React.Fragment>))}</p>;
}

function Nutrition({ text }) {
  const n = nutritionRows(text);
  if (!n) return <p>{text}</p>;
  return (
    <table className="shop-food-nutrition">
      <thead><tr><th scope="col">{tNL("Gemiddelde waarden")}</th><th scope="col">{n.basis === 'ml' ? tNL("Per 100 ml") : tNL("Per 100 g")}</th></tr></thead>
      <tbody>{n.rows.map((r) => <tr key={r.label} data-sub={r.sub ? '1' : '0'}><th scope="row">{r.label}</th><td>{r.value}</td></tr>)}</tbody>
    </table>
  );
}

/** Herkomst op een kaartje: streek groot, land, maker en oogst. */
function OriginCard({ herkomst, oogst, maker, brand }) {
  if (!herkomst && !maker) return null;
  const parts = String(herkomst || maker?.place || '').split(',').map((x) => x.trim()).filter(Boolean);
  const land = parts.length > 1 ? parts[parts.length - 1] : countryOf(maker?.place);
  const streek = parts.length > 1 ? parts.slice(0, -1).join(', ') : (parts[0] || null);
  return (
    <section className="shop-food-origincard" aria-labelledby="shop-food-origin-h">
      <h2 id="shop-food-origin-h">{tNL("Herkomst")}</h2>
      {streek && <p className="shop-food-origincard-place">{streek}</p>}
      {land && land !== streek && <p className="shop-food-origincard-land">{land}</p>}
      <dl>
        {brand && <div><dt>{tNL("Maker")}</dt><dd>{brand}{maker?.place && maker.place !== herkomst ? `, ${maker.place}` : ''}</dd></div>}
        {oogst && <div><dt>{factLabel('oogst')}</dt><dd>{oogst}</dd></div>}
      </dl>
    </section>
  );
}

/** Lekker met: producten uit het kenmerk lekker_met (producttitels), aan te vinken, en samen met dit product in het mandje. */
function Pairings({ api, p, variant, qty, text, root, go }) {
  const { money } = useContext(ShopLook);
  const titles = pairingList(text, 3);
  const found = useFirstMatches(api, titles);
  const [off, setOff] = useState({});
  const list = found.map((c, i) => ({ c, i })).filter(({ c }) => c && c.ref !== p.ref);
  if (!list.length) return null;
  const picked = list.filter(({ i }) => !off[i]).map(({ c }) => c);
  const own = variant && (variant.in_stock || variant.in_stock == null) ? [{ ref: p.ref, sku_ref: variant.sku_ref, quantity: qty || 1 }] : [];
  return (
    <section className="shop-food-pairings" aria-labelledby="shop-food-pair-h">
      <h2 id="shop-food-pair-h" className="shop-food-display">{tNL("Lekker met")}</h2>
      <ul>
        {list.map(({ c, i }) => {
          const img = productImg(c.image);
          const id = `shop-food-pair-${i}`;
          return (
            <li key={c.ref} className="shop-food-pair">
              <input id={id} type="checkbox" checked={!off[i]} onChange={() => setOff((x) => ({ ...x, [i]: !x[i] }))} aria-label={tNLt`${c.title} meenemen`} />
              <a className="shop-food-pair-media" href={`${root}${productPath(c)}`} onClick={nav(go, productPath(c))} tabIndex={-1} aria-hidden="true">{img && <img src={sizedSrc(img, 320)} srcSet={srcSetOf(img, 320)} sizes="56px" alt="" width="112" height="112" loading="lazy" decoding="async" />}</a>
              <label htmlFor={id} className="shop-food-pair-text">
                <span className="shop-food-pair-title">{c.title}</span>
                {c.brand && <span className="shop-food-pair-brand">{c.brand}</span>}
              </label>
              <MarketPrice text={money(c.price)} />
            </li>
          );
        })}
      </ul>
      {own.length > 0 && <AddAllButton api={api} cards={picked} first={own} firstTotal={Number(variant.price || 0) * (qty || 1)} label={tNL("Maak er een pakket van")} root={root} go={go} />}
    </section>
  );
}

/** Het verhaal van de maker (sectie Makers in het thema), met een link naar alles van deze maker. */
function MakerStory({ maker, go, root }) {
  if (!maker?.text) return null;
  const img = safeImg(maker.image);
  const to = `/producten?merk=${enc(maker.name)}`;
  return (
    <section className="shop-food-story" aria-labelledby="shop-food-story-h" data-has-image={img ? '1' : '0'}>
      {img && <div className="shop-food-story-media"><img src={sizedSrc(img, 960)} srcSet={srcSetOf(img)} sizes="(max-width: 700px) 100vw, 40vw" alt={maker.image_alt || ''} width="800" height="1000" loading="lazy" decoding="async" /></div>}
      <div className="shop-food-story-text">
        <h2 id="shop-food-story-h" className="shop-food-display">{tNL("Het verhaal van de maker")}</h2>
        <p className="shop-food-story-name">{maker.name}{maker.place ? `, ${maker.place}` : ''}</p>
        <p>{maker.text}</p>
        <a className="shop-food-more" href={`${root}${to}`} onClick={nav(go, to)}>{tNLt`Alles van ${maker.name}`}</a>
      </div>
    </section>
  );
}

export function FoodProductView(props) {
  const { p, img, setImg, variant, setVariant, qty, setQty, msg, err, setErr, ins, setIns, extras, plus = {}, pers, setPers, missing, preorder, add, ready, lineFor,
    api, go, token, wish, compare, wcfg, root = '', eur, textOnly, Err } = props;
  const fmt = eur;
  const firstImg = useRef(img);
  const images = Array.isArray(props.images) ? props.images : (p.images || []);
  const cur = images[img] || images[0];
  const sizes = useMemo(() => bySize(Array.isArray(props.sizeVariants) ? props.sizeVariants : p.variants), [props.sizeVariants, p.variants]);
  const base = props.baseVariant !== undefined ? props.baseVariant : sizes[0];
  // Bij meer inhouden staat de kleinste bestelbare al gekozen, zodat In mandje meteen werkt en prijs en knop kloppen.
  const autoSize = sizes.length > 1 ? (sizes.find((v) => v.in_stock) || (preorder ? sizes[0] : null)) : null;
  useEffect(() => { if (!variant && autoSize) setVariant(autoSize); }, [variant, autoSize, setVariant]);
  const shown = variant || autoSize || base;
  const price = shown?.price;
  const list = shown?.list_price;
  const onSale = list != null && price != null && Number(list) > Number(price) + 0.004;
  const unit = shown ? unitPriceText(price, shown.size, fmt) : null;
  const desc = textOnly(p.description);
  const lead = desc ? shortText(desc, 180) : null;
  const parts = String(p.category || '').split('>').map((x) => x.trim()).filter(Boolean);
  const { facts } = foodFacts(p.attributes);
  const { theme } = useContext(ShopLook);
  const maker = makerFor(theme, p.brand);
  const rest = shownAttributes(p.attributes).filter(([k]) => !BELOW.has(factKey(k)));
  const estimate = sizes.some((v) => v.in_stock) ? estimateText(p.delivery) : null;
  const anyStock = sizes.some((v) => v.in_stock);
  const stockText = !variant ? (anyStock ? tNL("Op voorraad") : preorder ? tNL("Vooruitbestellen") : tNL("Uitverkocht"))
    : !variant.in_stock ? (preorder ? tNL("Vooruitbestellen") : tNL("Uitverkocht"))
      : variant.stock != null && variant.stock <= 5 ? tNLt`Nog ${variant.stock} op voorraad` : tNL("Op voorraad");
  const maxQty = Math.max(1, Math.min(20, variant && !variant.in_stock && preorder ? 20 : variant?.stock ?? 20));
  const pick = sizes.length > 1;
  const allergens = facts.allergenen || facts.kan_bevatten;
  const sideFacts = [
    shown?.size && !pick ? [tNL("Inhoud"), shown.size] : null,
    ...SIDE_FACTS.map((k) => (facts[k] ? [factLabel(k), facts[k]] : null)),
  ].filter(Boolean);
  const pack = facts.inhoud_pakket ? listOf(facts.inhoud_pakket) : [];
  const hasInfo = desc || facts.ingredienten || facts.voedingswaarde || pack.length || facts.gebruik || rest.length;
  return (
    <>
      <nav aria-label={tNL("Kruimelpad")} className="shop-food-crumbs">
        <a href={root || '/'} onClick={nav(go, '/')}>{tNL("Home")}</a>
        {parts.map((part, i) => {
          const path = parts.slice(0, i + 1).join(' > ');
          return <React.Fragment key={path}><span aria-hidden="true">/</span><a href={`${root}/?categorie=${enc(path)}`} onClick={nav(go, `/?categorie=${enc(path)}`)}>{tShop(part)}</a></React.Fragment>;
        })}
      </nav>
      <div className="shop-food-pdp">
        <div className="shop-food-gallery">
          <div className="shop-food-gallery-main">
            {cur && <img key={cur} className={img !== firstImg.current ? 'shop-food-fade' : undefined} src={sizedSrc(cur, 960)} srcSet={srcSetOf(cur)} sizes="(max-width: 900px) 100vw, 55vw" alt={p.image_alt?.[cur] || productAlt(p)} width="1000" height="1000" fetchpriority="high" />}
          </div>
          {images.length > 1 && (
            <div className="shop-food-thumbs">
              {images.slice(0, 8).map((u, i) => (
                <button key={u} type="button" aria-label={tNLt`Foto ${i + 1} van ${images.length}`} aria-current={u === cur ? 'true' : undefined} onClick={() => setImg(i)}>
                  <img src={sizedSrc(u, 320)} srcSet={srcSetOf(u, 320)} sizes="80px" alt="" width="160" height="160" loading="lazy" decoding="async" />
                </button>
              ))}
            </div>
          )}
        </div>
        <div className="shop-food-buy">
          <header className="shop-food-buy-head">
            {p.brand && <a className="shop-food-buy-brand" href={`${root}/?merk=${enc(p.brand)}`} onClick={nav(go, `/?merk=${enc(p.brand)}`)}>{p.brand}</a>}
            <h1 className="shop-food-display">{p.title}</h1>
          </header>
          {lead && <p className="shop-food-buy-lead">{lead}{lead.length < desc.length && <> <a href="#shop-food-info">{tNL("Lees meer")}</a></>}</p>}
          <div className="shop-food-buy-price">
            <span className={`shop-food-price-now${onSale ? ' shop-food-price--sale' : ''}`}>{price != null ? <MarketPrice text={fmt(price)} sale={onSale} /> : ''}</span>
            {onSale && <s><span className="shop-sr-only">{tNL("Oude prijs")} </span>{fmt(list)}</s>}
            <span className="shop-food-price-meta">{unit ? <>{unit}<span aria-hidden="true">, </span></> : null}{tNL("inclusief btw")}</span>
          </div>
          {pick && (
            <fieldset className="shop-food-sizes">
              <legend>{tNL("Inhoud")}</legend>
              <div>
                {sizes.map((v) => {
                  const orderable = v.in_stock || !!preorder;
                  const u = unitPriceText(v.price, v.size, fmt);
                  return (
                    <button key={v.sku_ref} type="button" className="shop-food-size" disabled={!orderable} aria-pressed={variant?.sku_ref === v.sku_ref}
                      onClick={() => { setVariant(v); setErr(null); }}>
                      <b>{v.size || tNL("Standaard")}</b>
                      <span>{fmt(v.price)}</span>
                      {u && <small>{u}</small>}
                      {!v.in_stock && <small>{preorder ? tNL("Vooruitbestellen") : tNL("Uitverkocht")}</small>}
                    </button>
                  );
                })}
              </div>
            </fieldset>
          )}
          <ProductExtras api={api} refId={p.ref} variant={variant} product={p} go={go} onData={setIns} hideDelivery={!!estimate}
            icon={(name) => <ProIcon name={name} size={15} style={{ display: 'inline-block', verticalAlign: '-2px' }} />} />
          <PreorderNotice preorder={preorder} variant={variant} />
          <StoreAvailability api={api} refId={p.ref} variant={variant} />
          <Personalisation fields={extras?.personalisation} values={pers} onChange={setPers} missing={missing} />
          {props.typeBox || null}
          <div className="shop-food-addrow">
            <div className="shop-food-qty" role="group" aria-label={tNL("Aantal")}>
              <button type="button" aria-label={tNL("Eén minder")} disabled={qty <= 1} onClick={() => setQty(Math.max(1, qty - 1))}>−</button>
              <output aria-live="polite">{qty}</output>
              <button type="button" aria-label={tNL("Eén meer")} disabled={qty >= maxQty} onClick={() => setQty(Math.min(maxQty, qty + 1))}>+</button>
            </div>
            <button type="button" className="shop-food-btn shop-food-add" onClick={add}>
              {winkelWoord("In mandje")}{price != null && <span className="shop-food-add-price">{fmt(Number(price) * qty)}</span>}
            </button>
          </div>
          <p className="shop-food-stock" data-state={variant && !variant.in_stock ? 'out' : 'in'}>{stockText}{estimate ? <><span aria-hidden="true">. </span>{estimate}</> : null}</p>
          <Err text={err} />
          {msg && <div role="status" className="shop-food-msg">{msg} <a href={`${root}/winkelwagen`} onClick={nav(go, '/winkelwagen')}>{tNL("Naar je mandje")}</a></div>}
          {(plus.express?.buy_now || wish || compare) && (
            <div className="shop-food-secondary">
              {plus.express?.buy_now && <BuyNowButton className="shop-food-linkbtn" api={api} go={go} line={lineFor} validate={ready} onError={setErr} />}
              {wish && <button type="button" className="shop-food-linkbtn" aria-pressed={wish.refs.includes(p.ref)} onClick={() => wish.toggle(p.ref)}>
                <ProIcon name="heart" size={16} />{wish.refs.includes(p.ref) ? tNL("Bewaard in favorieten") : tNL("Bewaar in favorieten")}</button>}
              {compare && <button type="button" className="shop-food-linkbtn" aria-pressed={compare.refs.includes(p.ref)} onClick={() => compare.toggle(p.ref)}>
                {compare.refs.includes(p.ref) ? tNL("Niet vergelijken") : tNL("Vergelijken")}</button>}
            </div>
          )}
          <OriginCard herkomst={facts.herkomst} oogst={facts.oogst} maker={maker} brand={p.brand} />
          {allergens && (
            <section className="shop-food-allergens" aria-labelledby="shop-food-allergens-h">
              <h2 id="shop-food-allergens-h">{tNL("Allergenen")}</h2>
              {facts.allergenen && <p>{noAllergens(facts.allergenen) ? tNL("Geen allergenen.") : <>{tNL("Bevat")}: <b>{facts.allergenen}</b></>}</p>}
              {facts.kan_bevatten && <p>{tNL("Kan sporen bevatten van")}: {facts.kan_bevatten}</p>}
            </section>
          )}
          {sideFacts.length > 0 && (
            <dl className="shop-food-facts">
              {sideFacts.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}
            </dl>
          )}
          <ProductQuestionLink api={api} go={go} refId={p.ref} />
          {p.merchant && !merchantHidden() && <p className="shop-food-merchant">{tNL("Verkocht en verzonden door")} <b>{p.merchant.name}</b>{wcfg?.reviews?.merchant_reviews !== false && <MerchantScore api={api} slug={p.merchant.slug} />}</p>}
          <ReportLink go={go} root={root} refId={p.ref} />
        </div>
      </div>
      {facts.lekker_met && <Pairings api={api} p={p} variant={variant} qty={qty} text={facts.lekker_met} root={root} go={go} />}
      <MakerStory maker={maker} go={go} root={root} />
      {hasInfo && (
        <section id="shop-food-info" className="shop-food-info" aria-label={tNL("Productinformatie")}>
          <div className="shop-food-info-col">
            {desc && <><h2 className="shop-food-display">{tNL("Over dit product")}</h2><div className="shop-food-prose">{desc}</div></>}
            {facts.gebruik && <><h3>{factLabel('gebruik')}</h3><p>{facts.gebruik}</p></>}
            {pack.length > 0 && <><h3>{factLabel('inhoud_pakket')}</h3><ul className="shop-food-pack">{pack.map((x) => <li key={x}>{x}</li>)}</ul></>}
            <CmsBlocks api={api} placement="product_info" brand={p.brand || null} category={p.category || null} root={root} go={go} />
          </div>
          <div className="shop-food-info-col">
            {facts.ingredienten && <><h3>{factLabel('ingredienten')}</h3><Ingredients text={facts.ingredienten} /></>}
            {facts.voedingswaarde && <><h3>{factLabel('voedingswaarde')}</h3><Nutrition text={facts.voedingswaarde} /></>}
            {rest.length > 0 && <dl className="shop-food-facts shop-food-facts--rest">{rest.map(([k, v]) => <div key={k}><dt>{attrLabel(k)}</dt><dd>{attrValue(v)}</dd></div>)}</dl>}
            <ProductSafety safety={p.safety} />
          </div>
        </section>
      )}
      {!hasInfo && <CmsBlocks api={api} placement="product_info" brand={p.brand || null} category={p.category || null} root={root} go={go} />}
      <div className="shop-food-rows">
        <Reviews api={api} refId={p.ref} token={token} cfg={wcfg} summary={ins?.review_summary || null} />
        {wcfg?.ugc?.enabled && wcfg?.ugc?.product?.enabled !== false && <UgcGallery api={api} go={go} root={root} placement="product" refId={p.ref} />}
        {wcfg?.reviews?.questions !== false && <Questions api={api} refId={p.ref} />}
        <WidgetRows api={api} page="product" refId={p.ref} go={go} token={token} />
      </div>
    </>
  );
}
