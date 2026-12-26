// Productkaarten in de stijl Food (layout.card_style = 'food'): de foto met daaronder een marktetiket. Op het etiket de
// herkomst als vlag (land van de maker uit de sectie Makers in het thema), de naam, de maker, de prijs zoals op een
// marktlabel (euro groot, centen hoog) en de inhoud met de prijs per kilo of liter. Label op de foto alleen bij een
// aanbieding of als het op is. Zelfde rooster als de gewone kaarten (--shop-grid). Opmaak: front/foodCss.js.

import React, { useContext } from 'react';
import { tNL } from '../../../i18n/tNL';
import { ShopLook, productImg, stockState } from './proKit';
import { cardMeasure, makerFor, countryOf, priceParts, sizedSrc, srcSetOf } from './foodKit';
import { productPath } from '../productPath';
import { productAlt } from '../legal/a11y';

/** Prijs als op een marktlabel; text = de geformatteerde prijs ("€ 16,95"). */
export function MarketPrice({ text, sale = false }) {
  const pp = priceParts(text);
  return (
    <span className="shop-food-mprice" data-sale={sale ? '1' : '0'}>
      <span className="shop-sr-only">{text}</span>
      <span aria-hidden="true">{pp.main}{pp.cents && <sup>{pp.cents}</sup>}{pp.tail ? ` ${pp.tail}` : ''}</span>
    </span>
  );
}

function FoodCard({ p, i, go, onPick, root, money, theme }) {
  const img = productImg(p.image);
  const st = stockState(p);
  const to = productPath(p);
  const sale = !!(p.list_price && Number(p.list_price) > Number(p.price || 0));
  const pct = sale ? (p.sale_pct || Math.round((1 - Number(p.price) / Number(p.list_price)) * 100)) : 0;
  const m = cardMeasure(p, money);
  const from = Number(p.price_max) > Number(p.price) + 0.004;
  const maker = makerFor(theme, p.brand);
  const land = maker ? countryOf(maker.place) : null;
  return (
    <a href={`${root}${to}`} className="shop-food-card" data-food-card="1" data-out={st === 'out' ? '1' : '0'}
      onClick={(e) => { if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return; e.preventDefault(); if (onPick) onPick(p, i); go(to); }}>
      <div className="shop-food-card-media">
        {img && <img src={sizedSrc(img, 640)} srcSet={srcSetOf(img, 1280)} sizes="(max-width: 640px) 50vw, (max-width: 1100px) 33vw, 320px" alt={productAlt(p)} width="600" height="600" loading="lazy" decoding="async" />}
        {st === 'out' ? <span className="shop-food-tag shop-food-tag--out">{tNL("Uitverkocht")}</span>
          : sale || p.has_sale ? <span className="shop-food-tag shop-food-tag--sale">{pct > 0 ? `-${pct}%` : tNL("Aanbieding")}</span> : null}
      </div>
      <div className="shop-food-label">
        {land && <span className="shop-food-flag">{land}</span>}
        <span className="shop-food-card-title">{p.title}</span>
        {p.brand && <span className="shop-food-card-brand">{p.brand}</span>}
        <span className="shop-food-card-price">
          {from && <span className="shop-food-from">{tNL("vanaf")}</span>}
          <MarketPrice text={money(p.price)} sale={sale} />
          {sale && <s><span className="shop-sr-only">{tNL("Oude prijs")} </span>{money(p.list_price)}</s>}
        </span>
        {(m.sizes || m.unit) && <span className="shop-food-card-unit">{[m.sizes, m.unit].filter(Boolean).join(', ')}</span>}
        {st === 'low' && <span className="shop-food-card-low">{tNL("Bijna uitverkocht")}</span>}
      </div>
    </a>
  );
}

/** Rooster met food-kaarten (zelfde props als ProductGrid in ShopPage). */
export function FoodProductGrid({ items, go, onPick = null }) {
  const { root = '', money, theme } = useContext(ShopLook);
  return (
    <div className="shop-food-grid">
      {(items || []).map((p, i) => <FoodCard key={p.ref} p={p} i={i} go={go} onPick={onPick} root={root} money={money} theme={theme} />)}
    </div>
  );
}
