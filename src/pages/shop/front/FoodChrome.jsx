// Kop en footer in de stijl Food (layout.header = 'food', layout.footer = 'food'). Kop als krant: een datumregel met de
// week en wat er in het seizoen is (uit de seizoenskalender van het thema, anders de standaard), de winkelnaam groot als
// woordmerk, en de afdelingen als tekstregel met rechts inloggen, favorieten en het mandje. Bij een vaste kop schuift de
// krantenkop weg en blijft alleen de afdelingsregel staan (top = min de hoogte van het bovenste deel). Op de telefoon
// blijft alleen de regel met menu, naam, zoeken en mandje staan; de afdelingen schuiven als regel opzij onder de kop.
// Het grote menu komt van ShopHeader als prop binnen: dit bestand importeert ShopChrome niet. Opmaak: front/foodCss.js.

import React, { useLayoutEffect, useRef, useState } from 'react';
import { tNL, tNLt } from '../../../i18n/tNL';
import { ProIcon } from './ProIcons';
import { returnCheckText } from '../levering';
import { isoWeek, seasonMonths, seasonShort, calendarOf } from './foodKit';

function go2(go, to, close) {
  return (e) => { if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return; e.preventDefault(); close?.(); go(to); };
}

/** Rechts in de afdelingsregel: inloggen en favorieten als tekstlink, het mandje met het aantal artikelen. */
export function FoodHeaderIcons({ root, go, wishCount = 0, cartCount = 0, accountLabel = null }) {
  return (
    <nav aria-label={tNL("Mijn winkel")} className="shop-food-icons">
      <a href={`${root}/account`} className="shop-food-iconlink shop-food-hide-sm" onClick={go2(go, '/account')}>{accountLabel || tNL("Inloggen")}</a>
      <a href={`${root}/verlanglijst`} className="shop-food-iconlink shop-food-hide-sm" onClick={go2(go, '/verlanglijst')}
        aria-label={wishCount > 0 ? tNLt`Favorieten, ${wishCount} producten` : tNL("Favorieten")}>{tNL("Favorieten")}</a>
      <a href={`${root}/winkelwagen`} className="shop-food-basket" onClick={go2(go, '/winkelwagen')} aria-label={tNLt`Mandje, ${cartCount} artikelen`}>
        <span className="shop-food-basket-label" aria-hidden="true">{tNL("Mandje")}</span>
        <span className="shop-food-count" data-empty={cartCount > 0 ? '0' : '1'} aria-hidden="true">{cartCount > 99 ? '99+' : cartCount}</span>
      </a>
    </nav>
  );
}

/** Week en seizoen voor de datumregel: "Week 52" en "spruitjes, mandarijn". */
export function dateline(theme, now = new Date()) {
  const months = seasonMonths(calendarOf(theme)?.months);
  return { week: isoWeek(now), season: seasonShort(months[now.getMonth()]) };
}

/**
 * Telefoonmenu: elke afdeling is een echte link, met ernaast een knop die de onderafdelingen uitklapt. Inloggen en
 * favorieten staan bovenaan, zodat ze ook op een liggend scherm meteen in beeld zijn.
 */
function FoodDrawer({ menu, root, go, close, accountLabel, Link }) {
  const [openId, setOpenId] = useState(null);
  return (
    <nav id="shop-drawer" aria-label={tNL("Menu")} className="shop-mobile-only shop-food-drawer">
      <div className="shop-food-drawer-links">
        <a href={`${root}/account`} onClick={go2(go, '/account', close)}><ProIcon name="user" size={18} />{accountLabel || tNL("Inloggen")}</a>
        <a href={`${root}/verlanglijst`} onClick={go2(go, '/verlanglijst', close)}><ProIcon name="heart" size={18} />{tNL("Favorieten")}</a>
      </div>
      <ul className="shop-food-drawer-menu">
        {menu.map((it, i) => {
          const key = it.id || it.label;
          const kids = (it.children || []).filter((c) => c.link || (c.children || []).length);
          const isOpen = openId === key;
          const subId = `shop-food-sub-${i}`;
          const toggle = () => setOpenId((x) => (x === key ? null : key));
          return (
            <li key={key}>
              <div className="shop-food-drawer-row">
                {it.link ? <Link link={it.link} root={root} go={go} onClick={close} className={it.highlight ? 'shop-food-nav-hl' : undefined}>{it.label}</Link>
                  : <button type="button" className="shop-food-drawer-label" aria-expanded={isOpen} aria-controls={subId} onClick={toggle}>{it.label}</button>}
                {kids.length > 0 && (
                  <button type="button" className="shop-food-drawer-toggle" aria-expanded={isOpen} aria-controls={subId} aria-label={tNLt`${it.label} openen`} onClick={toggle}>
                    <ProIcon name="chevron" size={18} />
                  </button>
                )}
              </div>
              {kids.length > 0 && isOpen && (
                <ul id={subId} className="shop-food-drawer-sub">
                  {kids.map((c) => (
                    <li key={c.id || c.label}>
                      {c.link ? <Link link={c.link} root={root} go={go} onClick={close}>{c.label}</Link> : <span>{c.label}</span>}
                      {(c.children || []).some((g) => g.link) && (
                        <ul>{c.children.filter((g) => g.link).map((g) => <li key={g.id || g.label}><Link link={g.link} root={root} go={go} onClick={close}>{g.label}</Link></li>)}</ul>
                      )}
                    </li>
                  ))}
                </ul>
              )}
            </li>
          );
        })}
      </ul>
    </nav>
  );
}

/**
 * Kop in de stijl Food. menu/search/icons/brand zoals ShopHeader ze maakt; m = de menustaat en -handelingen van
 * ShopHeader (open, drawer, close, hoverItem, leaveMenu, clickItem, stopTimer, setOpen, setDrawer, viaHover);
 * MegaPanel en Link (ThemeLink) uit ShopChrome. De datumregel staat boven de kop en schuift altijd mee. Breed blijft
 * bij een vaste kop alleen de afdelingsregel staan; op de telefoon blijft alleen de regel met menu, naam, zoeken en
 * mandje staan, en de afdelingen staan als schuifregel onder de kop.
 */
export function FoodHeader({ theme, shop = null, menu, search, icons, brand, root, go, accountLabel = null, m, MegaPanel, Link }) {
  const { open, drawer, close, hoverItem, leaveMenu, clickItem, stopTimer, setOpen, setDrawer, viaHover } = m;
  const top = useRef(null);
  const [lift, setLift] = useState(0);
  const [find, setFind] = useState(false);
  const sticky = !!theme.layout.sticky_header;
  useLayoutEffect(() => {
    const el = top.current;
    if (!el || !sticky) return undefined;
    const measure = () => setLift(el.offsetHeight || 0);
    measure();
    if (typeof ResizeObserver === 'undefined') return undefined;
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, [sticky]);
  const { week, season } = dateline(theme);
  const name = shop?.name || '';
  return (
    <>
      <div className="shop-food-datebar">
        <p className="shop-food-dateline">
          <span>{tNLt`Week ${week}`}</span>
          {season && <span className="shop-food-season">{tNLt`In het seizoen: ${season}`}</span>}
        </p>
      </div>
      <header className="shop-food-header" data-sticky={sticky ? '1' : '0'} style={{ '--food-lift': `${lift}px` }}>
        <div ref={top} className="shop-food-top">
          <div className="shop-food-mast">
            {menu.length > 0 && (
              <button type="button" className="shop-mobile-only shop-food-menubtn" aria-expanded={drawer} aria-controls="shop-drawer"
                aria-label={drawer ? tNL("Menu sluiten") : tNL("Menu openen")} onClick={() => setDrawer((x) => !x)}>
                <ProIcon name={drawer ? 'close' : 'menu'} size={22} />
              </button>
            )}
            {name ? <a href={`${root}/`} className="shop-food-masthead" onClick={go2(go, '/')}>{name}</a> : <div className="shop-food-brand">{brand}</div>}
            <button type="button" className="shop-mobile-only shop-food-findbtn" aria-expanded={find} aria-controls="shop-food-find"
              aria-label={find ? tNL("Zoeken sluiten") : tNL("Zoeken")} onClick={() => setFind((x) => !x)}>
              <ProIcon name={find ? 'close' : 'search'} size={21} />
            </button>
          </div>
          <div id="shop-food-find" className="shop-food-find" data-open={find ? '1' : '0'}>{search}</div>
        </div>
        <div className="shop-food-navrow">
          {menu.length > 0 && (
            <nav aria-label={tNL("Hoofdmenu")} className="shop-desktop-only shop-food-nav" onPointerLeave={leaveMenu}
              onBlur={(e) => { if (!e.currentTarget.contains(e.relatedTarget)) { stopTimer(); setOpen(null); } }}>
              <ul>
                {menu.map((it) => {
                  const kids = (it.children || []).length > 0;
                  const isOpen = open === it.id;
                  return (
                    <li key={it.id || it.label} className="shop-menu-item" style={{ position: it.mega ? 'static' : 'relative' }} onPointerEnter={(e) => hoverItem(e, kids ? it.id : null)}>
                      {kids ? (
                        <button type="button" aria-expanded={isOpen} aria-haspopup="true" data-highlight={it.highlight ? '1' : '0'} onClick={() => clickItem(it.id)}
                          onFocus={() => { if (open && open !== it.id) { stopTimer(); viaHover.current = false; setOpen(it.id); } }}>
                          {it.label}
                        </button>
                      ) : <Link link={it.link} root={root} go={go} onClick={close} className={it.highlight ? 'shop-food-nav-hl' : undefined}>{it.label}</Link>}
                      {kids && <MegaPanel item={{ ...it, __open: isOpen }} root={root} go={go} close={close} mega={!!it.mega} />}
                    </li>
                  );
                })}
              </ul>
            </nav>
          )}
          {icons}
        </div>
        {drawer && <FoodDrawer menu={menu} root={root} go={go} close={close} accountLabel={accountLabel} Link={Link} />}
      </header>
      {menu.some((it) => it.link) && (
        <nav aria-label={tNL("Afdelingen")} className="shop-mobile-only shop-food-aisles">
          <ul>
            {menu.filter((it) => it.link).map((it) => (
              <li key={it.id || it.label}><Link link={it.link} root={root} go={go} onClick={close} className={it.highlight ? 'shop-food-nav-hl' : undefined}>{it.label}</Link></li>
            ))}
          </ul>
        </nav>
      )}
    </>
  );
}

/**
 * Footer in de stijl Food. Zelfde gegevens als de gewone footer (ShopFooter rekent ze uit): cols, legal, ct,
 * socialCol, before, settings.
 */
export function FoodFooter({ f, shop, info, cols, legal, ct, socialCol, root, go, before = null, settings = null, Link, payLabel = {}, socialLabel = {} }) {
  return (
    <footer className="shop-food-footer">
      {before && <div className="shop-food-footer-before">{before}</div>}
      <div className="shop-food-footer-main">
        <div className="shop-food-footer-about">
          <p className="shop-food-footer-name">{shop.name}</p>
          {f.about && <p>{f.about}</p>}
          {(ct.address || ct.email || ct.phone || ct.hours) && (
            <address>
              {ct.address && <span style={{ whiteSpace: 'pre-line' }}>{ct.address}</span>}
              {ct.email && <a href={`mailto:${ct.email}`}>{ct.email}</a>}
              {ct.phone && <a href={`tel:${String(ct.phone).replace(/[^0-9+]/g, '')}`}>{ct.phone}</a>}
              {ct.hours && <span>{ct.hours}</span>}
            </address>
          )}
        </div>
        {cols.map((c, i) => (
          <nav key={`${c.title}-${i}`} aria-label={c.title || tNL("Links")} className="shop-food-footer-col">
            {c.title && <h2>{c.title}</h2>}
            <ul>
              {(c.links || []).map((l) => <li key={l.id || l.label}>{l.href ? <a href={l.href}>{l.label}</a> : <Link link={l.link} root={root} go={go}>{l.label}</Link>}</li>)}
            </ul>
          </nav>
        ))}
        {socialCol && (
          <nav aria-label={tNL("Volg ons")} className="shop-food-footer-col">
            <h2>{tNL("Volg ons")}</h2>
            <ul>{f.social.map((s) => <li key={s.network}><a href={s.url} target="_blank" rel="noopener noreferrer">{socialLabel[s.network] || s.network}</a></li>)}</ul>
          </nav>
        )}
      </div>
      <div className="shop-food-footer-bottom">
        <div className="shop-food-legal">
          <span>{f.copyright || `© ${new Date().getFullYear()} ${shop.name}`}</span>
          {ct.kvk && <span>{tNL("KvK")} {ct.kvk}</span>}
          {ct.vat && <span>{tNL("Btw")} {ct.vat}</span>}
          {legal.map((l) => <a key={l.href} href={l.href}>{l.label}</a>)}
          {(f.legal?.extra || []).map((l) => <Link key={l.id || l.label} link={l.link} root={root} go={go}>{l.label}</Link>)}
          {f.legal?.returns && returnCheckText(info) ? <span>{returnCheckText(info)}</span> : null}
          <button type="button" onClick={() => window.dispatchEvent(new Event('nimbi:cookie-settings'))}>{tNL("Cookie-instellingen")}</button>
          {f.social?.length > 0 && !socialCol && f.social.map((s) => <a key={s.network} href={s.url} target="_blank" rel="noopener noreferrer">{socialLabel[s.network] || s.network}</a>)}
        </div>
        {f.payment_icons?.length > 0 && <ul aria-label={tNL("Betaalmethoden")} className="shop-food-pay">{f.payment_icons.map((p) => <li key={p}>{payLabel[p] || p}</li>)}</ul>}
        {settings && <div role="group" aria-label={tNL("Land, taal en valuta")} className="shop-food-footer-settings">{settings}</div>}
      </div>
    </footer>
  );
}
