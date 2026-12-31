// Opmaak van de stijl Food (layout 'food', markt en magazine): krantenkop, marktetiketten, productpagina met
// herkomstkaartje, weekeditie op de home (recept, seizoenskalender, markt, makers, pakketten, herkomst), de categorie
// als gang met schappen en filterchips, en de footer. Alleen klassen met shop-food-, plus een paar aanpassingen van
// gedeelde secties (vragen, campagneblok, productrijen) die alleen meekomen als het thema iets van de stijl Food
// gebruikt (themeKit.themeCss). Kleuren en letters uit de themavariabelen (--shop-*), zodat de winkelier ze in
// Webshop > Huisstijl aanpast.

import { usesFood } from './foodKit';
import { vormWaarden } from './vormCss';

const PAD = 'clamp(16px,3vw,32px)';
const RULE = '3px double var(--shop-text)';

function chromeCss(s) {
  return `${s}{--shop-label:color-mix(in srgb,var(--shop-bg) 55%,#fff)}`
    + `${s} .shop-food-wrap{max-width:var(--shop-max);margin:0 auto;padding:0 ${PAD};box-sizing:border-box}`
    + `${s} .shop-food-display{font-family:var(--shop-font-heading);font-weight:400;letter-spacing:-.012em;line-height:1.05;margin:0;text-wrap:balance}`
    + `${s} .shop-food-num{font-variant-numeric:tabular-nums;color:var(--shop-muted);font-size:.8125rem;font-weight:400}`
    + `${s} .shop-food-btn{display:inline-flex;align-items:center;justify-content:center;gap:10px;background:var(--shop-primary);color:var(--shop-button-text);`
    + `border:1px solid var(--shop-primary);border-radius:var(--shop-radius);padding:13px 22px;font:600 .9375rem/1.2 var(--shop-font-body);text-decoration:none;cursor:pointer;`
    + 'transition:background-color .2s ease,transform .2s cubic-bezier(.2,.7,.2,1)}'
    + `${s} .shop-food-btn:hover{background:color-mix(in srgb,var(--shop-primary) 86%,#000)}${s} .shop-food-btn:active{transform:translateY(1px)}${s} .shop-food-btn:disabled{opacity:.6;cursor:progress}`
    + `${s} .shop-food-more{display:inline-flex;align-items:center;min-height:44px;font-size:.9375rem;font-weight:500;color:var(--shop-text);text-decoration:underline;text-underline-offset:5px;text-decoration-thickness:1px}`
    + `${s} ::selection{background:color-mix(in srgb,var(--shop-primary) 22%,transparent)}`
    // Krantenkop: datumregel, woordmerk, dubbele lijn, afdelingsregel. Bij een vaste kop blijft alleen de afdelingsregel.
    + `${s} .shop-food-header{z-index:40;background:var(--shop-bg)}`
    + `${s} .shop-food-top,${s} .shop-food-datebar{max-width:var(--shop-max);margin:0 auto;padding:0 ${PAD};box-sizing:border-box}`
    + `${s} .shop-food-dateline{display:flex;justify-content:space-between;flex-wrap:wrap;gap:4px 24px;margin:0;padding:10px 0 9px;border-bottom:1px solid var(--shop-text);font-size:.8125rem;font-variant-numeric:tabular-nums}`
    + `${s} .shop-food-season{color:var(--shop-muted)}`
    + `${s} .shop-food-mast{display:grid;grid-template-columns:minmax(44px,1fr) auto minmax(44px,1fr);align-items:center;padding:clamp(10px,1.8vw,22px) 0 clamp(10px,1.6vw,18px)}`
    + `${s} .shop-food-masthead{grid-column:2;font-family:var(--shop-font-heading);font-weight:400;font-size:clamp(2.75rem,8vw,7.25rem);line-height:.95;letter-spacing:-.025em;color:var(--shop-text);text-decoration:none;text-align:center;white-space:nowrap}`
    + `${s} .shop-food-brand{grid-column:2;justify-self:center}${s} .shop-food-brand img{max-width:100%;height:auto}`
    + `${s} .shop-food-menubtn,${s} .shop-food-findbtn{display:inline-flex;align-items:center;justify-content:center;width:44px;height:44px;border:0;background:none;color:var(--shop-text);cursor:pointer}`
    + `${s} .shop-food-menubtn{grid-column:1;justify-self:start;margin-left:-10px}${s} .shop-food-findbtn{grid-column:3;justify-self:end;margin-right:-10px}`
    + `${s} .shop-food-find{max-width:520px;margin:0 auto 14px}`
    + `${s} .shop-food-find form{display:flex;align-items:center}`
    + `${s} .shop-food-find input[type=search]{width:100%;border:0!important;border-bottom:1px solid color-mix(in srgb,var(--shop-text) 55%,transparent)!important;`
    + 'border-radius:0!important;background:transparent!important;padding:9px 2px!important;font:400 16px/1.3 var(--shop-font-body)!important;color:var(--shop-text);text-align:center;outline-offset:4px}'
    + `${s} .shop-food-find input[type=search]:focus{border-bottom-color:var(--shop-text)!important}${s} .shop-food-find input::placeholder{color:var(--shop-muted);opacity:1}`
    + `${s} .shop-food-navrow{position:relative;display:flex;align-items:center;gap:8px 24px;border-top:${RULE};border-bottom:1px solid var(--shop-text);background:var(--shop-bg);`
    + `padding:0 max(${PAD},calc((100% - var(--shop-max)) / 2 + ${PAD}))}`
    + `${s} .shop-food-nav{flex:1 1 auto;min-width:0}`
    + `${s} .shop-food-nav>ul{list-style:none;margin:0;padding:0;display:flex;flex-wrap:wrap;gap:0 clamp(16px,2.2vw,32px)}`
    + `${s} .shop-food-nav>ul>li>a,${s} .shop-food-nav>ul>li>button{display:inline-flex;align-items:center;min-height:46px;padding:0;border:0;background:none;`
    + 'color:var(--shop-text);font:500 .9375rem/1.2 var(--shop-font-body);text-decoration:none;cursor:pointer;border-bottom:2px solid transparent}'
    + `${s} .shop-food-nav>ul>li>a:hover,${s} .shop-food-nav>ul>li>button:hover,${s} .shop-food-nav>ul>li>button[aria-expanded="true"]{border-bottom-color:var(--shop-text)}`
    + `${s} .shop-food-nav-hl,${s} .shop-food-nav button[data-highlight="1"]{color:var(--shop-sale)!important}`
    + `${s} .shop-food-aisles{flex:1 1 auto;min-width:0}`
    + `${s} .shop-food-aisles ul{list-style:none;margin:0;padding:0 4px 0 0;display:flex;gap:18px;overflow-x:auto;scrollbar-width:none;white-space:nowrap}${s} .shop-food-aisles ul::-webkit-scrollbar{display:none}`
    + `${s} .shop-food-aisles a{display:inline-flex;align-items:center;min-height:46px;color:var(--shop-text);text-decoration:none;font-size:.9375rem;font-weight:500}`
    + `${s} .shop-food-icons{display:flex;align-items:center;gap:clamp(12px,1.8vw,22px);flex:none}`
    + `${s} .shop-food-iconlink,${s} .shop-food-basket{display:inline-flex;align-items:center;gap:7px;min-height:44px;color:var(--shop-text);text-decoration:none;font-size:.875rem;white-space:nowrap}`
    + `${s} .shop-food-iconlink:hover,${s} .shop-food-basket:hover .shop-food-basket-label{text-decoration:underline;text-underline-offset:4px}`
    + `${s} .shop-food-count{display:inline-flex;align-items:center;justify-content:center;min-width:24px;height:24px;padding:0 6px;box-sizing:border-box;border-radius:12px;`
    + 'background:var(--shop-primary);color:var(--shop-button-text);font-size:.75rem;font-weight:700;font-variant-numeric:tabular-nums}'
    + `${s} .shop-food-count[data-empty="1"]{background:transparent;color:var(--shop-text);border:1px solid var(--shop-border)}`
    + `${s} .shop-food-drawer{border-bottom:1px solid var(--shop-text);padding:8px ${PAD} 20px;background:var(--shop-bg);max-height:calc(100vh - 60px);overflow:auto}`
    + `${s} .shop-food-drawer-links{display:grid;gap:0;margin:0 0 6px;padding:0 0 6px;border-bottom:1px solid var(--shop-border)}`
    + `${s} .shop-food-drawer-links a{display:flex;align-items:center;gap:10px;min-height:44px;color:var(--shop-text);text-decoration:none}`
    // Telefoonmenu: afdeling als link, de uitklapknop ernaast.
    + `${s} .shop-food-drawer-menu,${s} .shop-food-drawer-sub,${s} .shop-food-drawer-sub ul{list-style:none;margin:0;padding:0}`
    + `${s} .shop-food-drawer-menu>li{border-bottom:1px solid var(--shop-border)}`
    + `${s} .shop-food-drawer-row{display:flex;align-items:center;gap:8px}`
    + `${s} .shop-food-drawer-row>a,${s} .shop-food-drawer-label{flex:1 1 auto;display:flex;align-items:center;min-height:48px;padding:0;border:0;background:none;`
    + 'color:var(--shop-text);text-decoration:none;text-align:left;font:500 1.0625rem/1.25 var(--shop-font-body);cursor:pointer}'
    + `${s} .shop-food-drawer-toggle{flex:none;display:inline-flex;align-items:center;justify-content:center;width:44px;height:44px;margin-right:-10px;border:0;background:none;color:var(--shop-text);cursor:pointer}`
    + `${s} .shop-food-drawer-toggle[aria-expanded="true"] svg{transform:rotate(180deg)}`
    + `${s} .shop-food-drawer-sub{padding:0 0 10px 14px}${s} .shop-food-drawer-sub ul{padding-left:14px}`
    + `${s} .shop-food-drawer-sub a{display:flex;align-items:center;min-height:44px;color:var(--shop-text);text-decoration:none;font-size:.9375rem}`
    + `${s} .shop-food-drawer-sub span{display:block;padding:12px 0 4px;font-weight:600;font-size:.9375rem}`
    + '@media (min-width:801px){'
    + `${s} .shop-food-header[data-sticky="1"]{position:sticky;top:calc(var(--food-lift,0px) * -1)}`
    + `${s} .shop-food-find{position:absolute;right:max(${PAD},calc((100% - var(--shop-max)) / 2 + ${PAD}));top:10px;width:min(300px,26vw);margin:0}`
    + `${s} .shop-food-find input[type=search]{text-align:left;font-size:16px!important;padding:6px 2px!important}`
    + `${s} .shop-food-top{position:relative}}`
    + '@media (max-width:800px){'
    + `${s} .shop-food-dateline{font-size:.75rem;padding:8px 0 7px}`
    + `${s} .shop-food-masthead{font-size:clamp(1.75rem,9.5vw,3rem)}`
    // Telefoon: alleen de regel met menu, naam, zoeken en mandje blijft staan. De datumregel en de afdelingen
    // staan buiten de kop en schuiven mee.
    + `${s} .shop-food-header{display:grid;grid-template-columns:minmax(0,1fr) auto;align-items:center;column-gap:6px;padding:0 ${PAD};border-bottom:1px solid var(--shop-text)}`
    + `${s} .shop-food-header[data-sticky="1"]{position:sticky;top:0}`
    + `${s} .shop-food-top,${s} .shop-food-navrow{display:contents}`
    + `${s} .shop-food-mast{grid-column:1;grid-row:1;padding:8px 0}`
    + `${s} .shop-food-icons{grid-column:2;grid-row:1}`
    + `${s} .shop-food-basket{min-width:44px;justify-content:center}`
    + `${s} .shop-food-find{grid-column:1/-1;grid-row:2;width:100%}`
    + `${s} .shop-food-drawer{grid-column:1/-1;grid-row:3;margin:0 calc(-1 * ${PAD})}`
    + `${s} .shop-food-aisles{padding:0 0 0 ${PAD};border-bottom:1px solid var(--shop-text)}`
    + `${s} .shop-food-find[data-open="0"]{display:none}`
    + `${s} .shop-food-hide-sm,${s} .shop-food-basket-label{display:none!important}`
    + '}'
    // Footer: vlak in de knopkleur, de winkelnaam groot, kolommen en een onderregel.
    + `${s} .shop-food-footer{margin-top:clamp(56px,8vw,112px);background:var(--shop-primary);color:var(--shop-button-text)}`
    + `${s} .shop-food-footer a,${s} .shop-food-footer button{color:inherit}`
    + `${s} .shop-food-footer-before{max-width:var(--shop-max);margin:0 auto;padding:0 ${PAD}}`
    + `${s} .shop-food-footer-main{max-width:var(--shop-max);margin:0 auto;padding:clamp(40px,6vw,72px) ${PAD} 40px;box-sizing:border-box;display:grid;`
    + 'grid-template-columns:minmax(0,1.6fr) repeat(auto-fit,minmax(150px,1fr));gap:36px clamp(24px,4vw,56px)}'
    + `${s} .shop-food-footer-name{font-family:var(--shop-font-heading);font-size:clamp(30px,3.4vw,44px);line-height:1;margin:0 0 16px;letter-spacing:-.015em}`
    + `${s} .shop-food-footer-about p{margin:0 0 14px;max-width:36ch;line-height:1.6;opacity:.86}`
    + `${s} .shop-food-footer-about address{font-style:normal;display:grid;gap:4px;font-size:.875rem;opacity:.86}`
    + `${s} .shop-food-footer-col h2{font:600 .8125rem/1.3 var(--shop-font-body);margin:4px 0 14px;opacity:.7}`
    + `${s} .shop-food-footer-col ul{list-style:none;margin:0;padding:0;display:grid;gap:9px}`
    + `${s} .shop-food-footer-col a{text-decoration:none;font-size:.9375rem}${s} .shop-food-footer-col a:hover{text-decoration:underline;text-underline-offset:4px}`
    + `${s} .shop-food-footer-bottom{max-width:var(--shop-max);margin:0 auto;padding:20px ${PAD} 28px;box-sizing:border-box;border-top:1px solid color-mix(in srgb,currentColor 22%,transparent);`
    + 'display:flex;flex-wrap:wrap;align-items:center;gap:14px 28px;font-size:.8125rem}'
    + `${s} .shop-food-legal{display:flex;flex-wrap:wrap;gap:6px 18px;opacity:.86;flex:1 1 420px}`
    + `${s} .shop-food-legal button{border:0;background:none;padding:0;font:inherit;cursor:pointer;text-decoration:underline;text-underline-offset:3px}`
    + `${s} .shop-food-pay{list-style:none;margin:0;padding:0;display:flex;flex-wrap:wrap;gap:6px}`
    + `${s} .shop-food-pay li{border:1px solid color-mix(in srgb,currentColor 35%,transparent);padding:3px 8px;font-size:.75rem;border-radius:2px}`
    + `${s} .shop-food-footer-settings{display:flex;gap:6px;align-items:center}`
    + `${s} .shop-food-footer-settings select,${s} .shop-food-footer-settings button{background:transparent!important;color:inherit!important;border-color:color-mix(in srgb,currentColor 40%,transparent)!important}`
    + `${s} .shop-food-footer-settings option{color:#111}`
    + `@media (max-width:700px){${s} .shop-food-footer-main{grid-template-columns:repeat(2,minmax(0,1fr))}${s} .shop-food-footer-about{grid-column:1/-1}}`;
}

function cardCss(s) {
  // Productkaart als marktetiket: foto, daaronder (een stukje over de foto) een papieren etiket met ponsgat, de herkomst
  // als vlag, naam, maker, de prijs zoals op een marktlabel en de inhoud met de prijs per kilo of liter.
  return `${s} .shop-food-grid{display:grid;grid-template-columns:var(--shop-grid,repeat(auto-fill,minmax(200px,1fr)));gap:clamp(28px,3vw,44px) clamp(14px,2vw,28px)}`
    + `${s} .shop-food-card{position:relative;display:flex;flex-direction:column;color:var(--shop-text);text-decoration:none;min-width:0}`
    + `${s} .shop-food-card-media{position:relative;aspect-ratio:1/1;background:var(--shop-surface);overflow:hidden}`
    + `${s} .shop-food-card-media img{width:100%;height:100%;object-fit:cover;display:block;transition:transform .6s cubic-bezier(.2,.7,.2,1)}`
    + `${s} .shop-food-card:hover .shop-food-card-media img{transform:scale(1.035)}`
    + `${s} .shop-food-card[data-out="1"] .shop-food-card-media img{opacity:.55;filter:grayscale(.4)}`
    + `${s} .shop-food-tag{position:absolute;right:10px;top:10px;padding:4px 8px;font-size:.75rem;font-weight:700;line-height:1.2;background:var(--shop-bg);color:var(--shop-text)}`
    + `${s} .shop-food-tag--sale{background:var(--shop-sale);color:#fff}`
    + `${s} .shop-food-label{position:relative;flex:1 1 auto;margin:-26px 10px 0;background:var(--shop-label);border:1px solid var(--shop-border);padding:18px 14px 12px;display:flex;flex-direction:column;gap:3px}`
    + `${s} .shop-food-label::before{content:"";position:absolute;top:7px;left:50%;width:7px;height:7px;margin-left:-4px;border-radius:50%;background:var(--shop-bg);border:1px solid color-mix(in srgb,var(--shop-text) 30%,transparent)}`
    + `${s} .shop-food-flag{align-self:flex-start;font-size:.75rem;font-weight:600;line-height:1.2;color:var(--shop-primary);border-left:3px solid var(--shop-primary);padding:1px 0 1px 6px;margin-bottom:4px}`
    + `${s} .shop-food-card-title{font-family:var(--shop-font-heading);font-size:1.1875rem;line-height:1.15;letter-spacing:-.005em;text-wrap:balance}`
    + `${s} .shop-food-card:hover .shop-food-card-title{text-decoration:underline;text-decoration-thickness:1px;text-underline-offset:4px}`
    + `${s} .shop-food-card-brand{font-size:.8125rem;color:var(--shop-muted)}`
    + `${s} .shop-food-card-price{display:flex;align-items:baseline;flex-wrap:wrap;gap:0 8px;margin-top:auto;padding-top:10px;border-top:1px dashed color-mix(in srgb,var(--shop-text) 28%,transparent)}`
    + `${s} .shop-food-card-price s{font-size:.8125rem;color:var(--shop-muted)}${s} .shop-food-from{font-size:.8125rem;color:var(--shop-muted)}`
    + `${s} .shop-food-mprice{font-family:var(--shop-font-body);font-weight:700;font-size:1.625rem;line-height:1.05;letter-spacing:-.02em;font-variant-numeric:tabular-nums;white-space:nowrap}`
    + `${s} .shop-food-mprice sup{font-size:max(12px,.52em);vertical-align:.78em;margin-left:1px;text-decoration:underline;text-decoration-thickness:2px;text-underline-offset:2px}`
    + `${s} .shop-food-mprice[data-sale="1"]{color:var(--shop-sale)}`
    + `${s} .shop-food-card-unit{font-size:.75rem;color:var(--shop-muted);font-variant-numeric:tabular-nums}`
    + `${s} .shop-food-card-low{font-size:.75rem;color:var(--shop-sale);margin-top:2px}`
    + `@media (max-width:640px){${s} .shop-food-grid{gap:26px 12px}${s} .shop-food-label{margin:-20px 6px 0;padding:16px 10px 10px}`
    + `${s} .shop-food-card-title{font-size:1.0625rem}${s} .shop-food-mprice{font-size:1.375rem}}`;
}

function productCss(s, nieuw) {
  return `${s} .shop-food-crumbs{display:flex;flex-wrap:wrap;align-items:center;gap:6px 8px;font-size:.8125rem;color:var(--shop-muted);margin:0 0 18px}`
    + `${s} .shop-food-crumbs a{color:inherit;text-decoration:none}${s} .shop-food-crumbs a:hover{color:var(--shop-text);text-decoration:underline;text-underline-offset:3px}`
    + `${s} .shop-food-pdp{display:grid;grid-template-columns:minmax(0,1.12fr) minmax(0,1fr);gap:clamp(28px,5vw,80px);align-items:start}`
    + `${s} .shop-food-gallery{position:sticky;top:72px}`
    + `${s} .shop-food-gallery-main{position:relative;aspect-ratio:4/5;background:var(--shop-surface);overflow:hidden}`
    + `${s} .shop-food-gallery-main img{width:100%;height:100%;object-fit:cover;display:block}`
    + `${s} .shop-food-fade{animation:shopFoodFade .45s ease-out}@keyframes shopFoodFade{from{opacity:.2}to{opacity:1}}`
    + `${s} .shop-food-thumbs{display:flex;gap:10px;margin-top:10px;overflow-x:auto}`
    + `${s} .shop-food-thumbs button{flex:0 0 72px;aspect-ratio:4/5;padding:0;border:1px solid transparent;background:var(--shop-surface);cursor:pointer}`
    + `${s} .shop-food-thumbs button[aria-current="true"]{border-color:var(--shop-text)}${s} .shop-food-thumbs img{width:100%;height:100%;object-fit:cover;display:block}`
    + `${s} .shop-food-buy{display:flex;flex-direction:column;gap:22px;min-width:0;padding-top:4px}`
    + `${s} .shop-food-buy-head{display:grid;gap:10px}`
    + `${s} .shop-food-buy-brand{font-size:.875rem;color:var(--shop-muted);text-decoration:none;justify-self:start}${s} .shop-food-buy-brand:hover{color:var(--shop-text);text-decoration:underline;text-underline-offset:3px}`
    + `${s} .shop-food-buy h1{font-size:clamp(2rem,3.6vw,3.25rem)}`
    + `${s} .shop-food-buy-lead{margin:0;line-height:1.65;color:var(--shop-muted);max-width:56ch}${s} .shop-food-buy-lead a{color:var(--shop-text);text-decoration:underline;text-underline-offset:2px}`
    + `${s} .shop-food-buy-price{display:flex;flex-wrap:wrap;align-items:baseline;gap:4px 12px;padding-top:20px;border-top:1px solid var(--shop-border);font-variant-numeric:tabular-nums}`
    + `${s} .shop-food-price-now .shop-food-mprice{font-size:2.5rem}${s} .shop-food-buy-price s{color:var(--shop-muted)}`
    + `${s} .shop-food-price-meta{flex-basis:100%;font-size:.8125rem;color:var(--shop-muted)}`
    + `${s} .shop-food-sizes{border:0;margin:0;padding:0;min-width:0}`
    + `${s} .shop-food-sizes legend{font-size:.875rem;font-weight:600;margin-bottom:10px;padding:0}`
    + `${s} .shop-food-sizes>div{display:grid;grid-template-columns:repeat(auto-fill,minmax(132px,1fr));gap:8px}`
    + `${s} .shop-food-size{display:grid;gap:2px;justify-items:start;text-align:left;padding:12px 14px;border:1px solid var(--shop-border);border-radius:var(--shop-radius);`
    + 'background:var(--shop-bg);color:var(--shop-text);cursor:pointer;font:inherit;font-variant-numeric:tabular-nums;transition:border-color .15s ease}'
    + `${s} .shop-food-size b{font-size:.9375rem}${s} .shop-food-size span{font-size:.9375rem}${s} .shop-food-size small{font-size:.75rem;color:var(--shop-muted)}`
    + `${s} .shop-food-size:hover{border-color:color-mix(in srgb,var(--shop-text) 45%,transparent)}`
    + `${s} .shop-food-size[aria-pressed="true"]{border-color:var(--shop-text);box-shadow:inset 0 0 0 1px var(--shop-text)}`
    + `${s} .shop-food-size:disabled{opacity:.5;cursor:not-allowed}`
    + `${s} .shop-food-addrow{display:flex;gap:10px;align-items:stretch}`
    + `${s} .shop-food-qty{display:inline-flex;align-items:center;border:1px solid var(--shop-border);border-radius:var(--shop-radius)}`
    + `${s} .shop-food-qty button{width:44px;height:100%;min-height:48px;border:0;background:none;font-size:1.125rem;color:var(--shop-text);cursor:pointer}`
    + `${s} .shop-food-qty button:disabled{color:var(--shop-border);cursor:default}`
    + `${s} .shop-food-qty output{min-width:28px;text-align:center;font-variant-numeric:tabular-nums;font-weight:600}`
    + `${s} .shop-food-add{flex:1 1 auto;justify-content:space-between;min-height:50px}`
    + (nieuw ? `${s} .shop-food-add-price{white-space:nowrap;font-variant-numeric:tabular-nums;font-weight:500;opacity:.9}` : `${s} .shop-food-add-price{font-variant-numeric:tabular-nums;font-weight:500;opacity:.9}`)
    + `${s} .shop-food-stock{margin:-8px 0 0;font-size:.875rem;color:var(--shop-text)}${s} .shop-food-stock[data-state="out"]{color:var(--shop-sale)}`
    + `${s} .shop-food-msg{font-size:.875rem}${s} .shop-food-msg a{color:var(--shop-text);font-weight:600}`
    + `${s} .shop-food-secondary{display:flex;flex-wrap:wrap;gap:6px 22px;margin-top:-6px}`
    + `${s} .shop-food-linkbtn{display:inline-flex;align-items:center;gap:7px;border:0;background:none;padding:4px 0;font:inherit;font-size:.875rem;color:var(--shop-text);cursor:pointer;text-decoration:underline;text-underline-offset:4px;text-decoration-color:var(--shop-border)}`
    + `${s} .shop-food-linkbtn:hover{text-decoration-color:currentColor}${s} .shop-food-linkbtn[aria-pressed="true"] svg{fill:currentColor}`
    + `${s} .shop-food-allergens{border:1px solid var(--shop-text);padding:16px 18px;display:grid;gap:6px}`
    + `${s} .shop-food-allergens h2{font:600 .875rem/1.3 var(--shop-font-body);margin:0}${s} .shop-food-allergens p{margin:0;font-size:.9375rem;line-height:1.5}`
    + `${s} .shop-food-facts{margin:0;display:grid}`
    + `${s} .shop-food-facts>div{display:grid;grid-template-columns:minmax(110px,32%) minmax(0,1fr);gap:16px;padding:11px 0;border-bottom:1px solid var(--shop-border);font-size:.9375rem}`
    + `${s} .shop-food-facts>div:first-child{border-top:1px solid var(--shop-border)}`
    + `${s} .shop-food-facts dt{color:var(--shop-muted)}${s} .shop-food-facts dd{margin:0;line-height:1.5}`
    + `${s} .shop-food-merchant{margin:0;font-size:.875rem;color:var(--shop-muted)}`
    + `${s} .shop-food-info{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:clamp(28px,5vw,80px);margin-top:clamp(56px,8vw,104px);padding-top:clamp(32px,4vw,48px);border-top:1px solid var(--shop-border)}`
    + `${s} .shop-food-info h2{font-size:clamp(1.75rem,2.6vw,2.25rem);margin-bottom:18px}`
    + `${s} .shop-food-info h3{font:600 .875rem/1.3 var(--shop-font-body);margin:28px 0 10px}${s} .shop-food-info-col>h3:first-child{margin-top:0}`
    + `${s} .shop-food-info p{margin:0;line-height:1.7}`
    + `${s} .shop-food-prose{line-height:1.75;white-space:pre-line;max-width:62ch}`
    + `${s} .shop-food-ingredients{max-width:62ch}${s} .shop-food-ingredients b{font-weight:700}`
    + `${s} .shop-food-pack{margin:0;padding:0;list-style:none;display:grid}${s} .shop-food-pack li{padding:9px 0;border-bottom:1px solid var(--shop-border)}`
    + `${s} .shop-food-nutrition{width:100%;max-width:520px;border-collapse:collapse;font-size:.9375rem;font-variant-numeric:tabular-nums}`
    + `${s} .shop-food-nutrition th,${s} .shop-food-nutrition td{text-align:left;padding:8px 0;border-bottom:1px solid var(--shop-border);font-weight:400}`
    + `${s} .shop-food-nutrition td{text-align:right}${s} .shop-food-nutrition thead th{font-weight:600;font-size:.8125rem;border-bottom-color:var(--shop-text)}`
    + `${s} .shop-food-nutrition thead th:last-child{text-align:right}${s} .shop-food-nutrition tr[data-sub="1"] th{padding-left:16px;color:var(--shop-muted)}`
    + `${s} .shop-food-facts--rest{margin-top:28px}`
    // Herkomst op een kaartje: licht papier, gestippelde rand, een ponsgat; streek groot in de koppenletter.
    + `${s} .shop-food-origincard{position:relative;background:var(--shop-label);border:1px solid var(--shop-border);padding:18px 20px 16px 44px;display:grid;gap:2px}`
    + `${s} .shop-food-origincard::before{content:"";position:absolute;left:16px;top:22px;width:10px;height:10px;border-radius:50%;border:1px solid var(--shop-muted);background:var(--shop-bg)}`
    + `${s} .shop-food-origincard h2{font:600 .8125rem/1.3 var(--shop-font-body);margin:0 0 6px;color:var(--shop-muted)}`
    + `${s} .shop-food-origincard-place{margin:0;font-family:var(--shop-font-heading);font-size:1.75rem;line-height:1.1}`
    + `${s} .shop-food-origincard-land{margin:0;font-size:1rem}`
    + `${s} .shop-food-origincard dl{margin:12px 0 0;padding-top:10px;border-top:1px dashed var(--shop-border);display:grid;gap:4px;font-size:.875rem}`
    + `${s} .shop-food-origincard dl>div{display:flex;gap:10px}${s} .shop-food-origincard dt{color:var(--shop-muted);min-width:56px}${s} .shop-food-origincard dd{margin:0}`
    // Lekker met: regels met vinkje, foto, naam en marktprijs; de knop legt alles samen in het mandje.
    + `${s} .shop-food-pairings{margin-top:clamp(48px,7vw,88px);padding-top:clamp(28px,4vw,40px);border-top:2px solid var(--shop-text);max-width:760px}`
    + `${s} .shop-food-pairings h2{font-size:clamp(1.75rem,3vw,2.5rem);margin-bottom:14px}`
    + `${s} .shop-food-pairings ul{list-style:none;margin:0 0 18px;padding:0}`
    + `${s} .shop-food-pair{display:grid;grid-template-columns:auto 64px minmax(0,1fr) auto;align-items:center;gap:14px;padding:12px 0;border-bottom:1px solid var(--shop-border)}`
    + `${s} .shop-food-pair input{width:22px;height:22px;accent-color:var(--shop-primary);margin:0}`
    + `${s} .shop-food-pair-media{display:block;aspect-ratio:1/1;background:var(--shop-surface);overflow:hidden}${s} .shop-food-pair-media img{width:100%;height:100%;object-fit:cover;display:block}`
    + `${s} .shop-food-pair-text{display:grid;gap:2px;cursor:pointer;min-height:44px;align-content:center}${s} .shop-food-pair-title{font-family:var(--shop-font-heading);font-size:1.125rem;line-height:1.2}`
    + `${s} .shop-food-pair-brand{font-size:.8125rem;color:var(--shop-muted)}${s} .shop-food-pair .shop-food-mprice{font-size:1.25rem}`
    // Het verhaal van de maker: foto en tekst naast elkaar, als een interview in een tijdschrift.
    + `${s} .shop-food-story{display:grid;grid-template-columns:minmax(0,5fr) minmax(0,7fr);gap:clamp(24px,5vw,72px);align-items:center;margin-top:clamp(48px,7vw,96px);background:var(--shop-surface);padding:clamp(20px,4vw,48px)}`
    + `${s} .shop-food-story[data-has-image="0"]{grid-template-columns:minmax(0,1fr)}`
    + `${s} .shop-food-story-media{aspect-ratio:4/5;overflow:hidden;background:var(--shop-border)}${s} .shop-food-story-media img{width:100%;height:100%;object-fit:cover;display:block}`
    + `${s} .shop-food-story-text h2{font-size:clamp(1.75rem,3vw,2.5rem)}`
    + `${s} .shop-food-story-name{margin:10px 0 14px;font-weight:600}${s} .shop-food-story-text>p:not(.shop-food-story-name){margin:0 0 18px;line-height:1.75;max-width:58ch;font-size:1.0625rem}`
    + `@media (max-width:700px){${s} .shop-food-story{grid-template-columns:minmax(0,1fr);margin-left:calc(-1 * ${PAD});margin-right:calc(-1 * ${PAD})}${s} .shop-food-story-media{aspect-ratio:3/2}`
    + `${s} .shop-food-pair{grid-template-columns:auto 56px minmax(0,1fr);row-gap:4px}${s} .shop-food-pair .shop-food-mprice{grid-column:3}}`
    // Telefoon: de koopregel blijft onderin het scherm (binnen duimbereik) zolang je door de koopkolom scrolt.
    + (nieuw ? `@media (max-width:700px){${s} .shop-food-addrow{position:sticky;bottom:0;z-index:5;background:var(--shop-bg);margin:0 calc(-1 * ${PAD});`
      + `padding:10px ${PAD} calc(10px + env(safe-area-inset-bottom));border-top:1px solid var(--shop-border)}${s} .shop-food-add{min-height:52px;padding-inline:14px}}` : `@media (max-width:700px){${s} .shop-food-addrow{position:sticky;bottom:0;z-index:5;background:var(--shop-bg);margin:0 calc(-1 * ${PAD});`
      + `padding:10px ${PAD} calc(10px + env(safe-area-inset-bottom));border-top:1px solid var(--shop-border)}${s} .shop-food-add{min-height:52px}}`)
    + '@media (max-width:860px){'
    + (nieuw ? `${s} .shop-food-pdp,${s} .shop-food-info{grid-template-columns:minmax(0,1fr)}${s} .shop-food-gallery{position:relative;top:0}` : `${s} .shop-food-pdp,${s} .shop-food-info{grid-template-columns:minmax(0,1fr)}${s} .shop-food-gallery{position:relative}`)
    + `${s} .shop-food-gallery{margin:0 calc(-1 * ${PAD})}${s} .shop-food-thumbs{padding:0 ${PAD}}${s} .shop-food-gallery-main{aspect-ratio:1/1}}`;
}

function sectionCss(s, nieuw) {
  const sec = `padding:clamp(36px,6vw,72px) 0;border-top:${RULE}`;
  return `${s} .shop-food-sechead{margin-bottom:clamp(18px,3vw,30px)}${s} .shop-food-sechead h2{font-size:clamp(2rem,4.4vw,3.5rem)}`
    + `${s} .shop-food-sechead p,${s} .shop-food-sectext{margin:10px 0 0;color:var(--shop-muted);line-height:1.6;max-width:56ch}`
    + `${s} .shop-food-sechead--row{display:flex;justify-content:space-between;align-items:baseline;flex-wrap:wrap;gap:6px 18px}`
    // Recept van de week: kop als rubriek, grote foto, gerecht, boodschappenlijst met vinkjes en één knop, bereiding.
    + `${s} .shop-food-recipe{padding:clamp(20px,3vw,36px) 0 clamp(40px,6vw,72px)}`
    + `${s} .shop-food-kicker{font-family:var(--shop-font-heading);font-weight:400;font-size:clamp(1.25rem,2vw,1.625rem);margin:0 0 clamp(14px,2vw,22px);padding-bottom:10px;border-bottom:1px solid var(--shop-text)}`
    + `${s} .shop-food-recipe-in{display:grid;grid-template-columns:minmax(0,7fr) minmax(0,5fr);gap:clamp(22px,4vw,56px);align-items:start}`
    + `${s} .shop-food-recipe[data-has-image="0"] .shop-food-recipe-in{grid-template-columns:minmax(0,760px)}`
    + `${s} .shop-food-recipe-media{aspect-ratio:4/3;overflow:hidden;background:var(--shop-surface)}${s} .shop-food-recipe-media img{width:100%;height:100%;object-fit:cover;display:block}`
    + `${s} .shop-food-recipe-dish{font-size:clamp(2.25rem,4.4vw,3.75rem);margin-bottom:10px}`
    + `${s} .shop-food-recipe-meta{margin:0 0 14px;font-size:.875rem;color:var(--shop-muted)}`
    + `${s} .shop-food-recipe-lead{margin:0 0 22px;font-size:1.0625rem;line-height:1.65}`
    + `${s} .shop-food-shopping h4,${s} .shop-food-steps h4{font:600 .875rem/1.3 var(--shop-font-body);margin:0 0 8px}`
    + `${s} .shop-food-shopping ul{list-style:none;margin:0 0 16px;padding:0;border-top:1px solid var(--shop-text)}`
    + `${s} .shop-food-shopping li{display:grid;grid-template-columns:24px minmax(0,1fr) auto;gap:12px;align-items:center;padding:6px 0;border-bottom:1px solid var(--shop-border)}`
    + `${s} .shop-food-shopping input{width:22px;height:22px;margin:0;accent-color:var(--shop-primary)}`
    + `${s} .shop-food-shopping label{display:grid;gap:1px;min-height:44px;align-content:center;cursor:pointer}`
    + `${s} .shop-food-shopping label span{font-size:1rem}${s} .shop-food-shopping label a{font-size:.8125rem;color:var(--shop-muted);text-underline-offset:3px}`
    + `${s} .shop-food-shopping li[data-in-shop="0"] label{cursor:default}${s} .shop-food-shopping li[data-in-shop="0"] label span{color:var(--shop-muted)}`
    + `${s} .shop-food-shopping-dot{width:7px;height:7px;border-radius:50%;background:var(--shop-border);justify-self:center}`
    + `${s} .shop-food-shopping-price{font-variant-numeric:tabular-nums;font-weight:600;font-size:.9375rem}`
    + `${s} .shop-food-addall-btn{width:100%;justify-content:space-between;min-height:52px}${s} .shop-food-package .shop-food-addall-btn{justify-content:center}`
    + `${s} .shop-food-addall-msg{margin:8px 0 0;font-size:.875rem;min-height:1.3em}${s} .shop-food-addall-msg a{color:var(--shop-text);font-weight:600}${s} .shop-food-err{color:var(--shop-sale)}`
    + `${s} .shop-food-steps{margin-top:clamp(26px,4vw,44px);padding-top:16px;border-top:1px solid var(--shop-border)}`
    + `${s} .shop-food-steps ol{list-style:none;margin:0;padding:0;counter-reset:stap;display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:18px clamp(20px,3vw,40px)}`
    + `${s} .shop-food-steps li{line-height:1.65}${s} .shop-food-steps li::before{counter-increment:stap;content:counter(stap);display:block;font-family:var(--shop-font-heading);font-size:2rem;line-height:1;margin-bottom:6px;color:var(--shop-primary)}`
    + `@media (min-width:861px){${s} .shop-food-recipe-media{aspect-ratio:4/5;position:sticky;top:72px}}`
    + `@media (max-width:860px){${s} .shop-food-recipe-in{grid-template-columns:minmax(0,1fr)}${s} .shop-food-recipe-media{margin:0 calc(-1 * ${PAD})}}`
    // Seizoenskalender: twaalf vakken, deze maand in de knopkleur; telefoon: een rij die bij deze maand begint.
    + `${s} .shop-food-calendar{${sec}}`
    + `${s} .shop-food-months{list-style:none;margin:0;padding:0;display:grid;grid-template-columns:repeat(6,minmax(0,1fr));border-top:1px solid var(--shop-text);border-left:1px solid var(--shop-border)}`
    + `${s} .shop-food-months li{display:grid;gap:6px;align-content:start;padding:14px 14px 18px;border-right:1px solid var(--shop-border);border-bottom:1px solid var(--shop-border)}`
    + `${s} .shop-food-month{font-family:var(--shop-font-heading);font-size:1.375rem;line-height:1.1}`
    + `${s} .shop-food-month-list{font-size:.875rem;line-height:1.5;color:var(--shop-muted)}`
    + `${s} .shop-food-months li[aria-current]{background:var(--shop-primary);color:var(--shop-button-text)}${s} .shop-food-months li[aria-current] .shop-food-month-list{color:inherit}`
    + `@media (max-width:1000px){${s} .shop-food-months{grid-template-columns:repeat(4,minmax(0,1fr))}}`
    + `@media (max-width:700px){${s} .shop-food-months{display:flex;overflow-x:auto;scroll-snap-type:x mandatory;scrollbar-width:none;margin:0 calc(-1 * ${PAD});padding:0 ${PAD};scroll-padding-inline:${PAD};border-left:0}`
    + `${s} .shop-food-months::-webkit-scrollbar{display:none}${s} .shop-food-months li{flex:0 0 44%;scroll-snap-align:start;border-left:1px solid var(--shop-border);border-right:0}}`
    // Deze week op de markt: etiketten in een rooster.
    + `${s} .shop-food-market{${sec}}${s} .shop-food-market .shop-food-grid{grid-template-columns:repeat(4,minmax(0,1fr))}`
    + `@media (max-width:900px){${s} .shop-food-market .shop-food-grid{grid-template-columns:repeat(2,minmax(0,1fr))}${s} .shop-food-market .shop-food-card:nth-child(n+7){display:none}}`
    // Makers: portretten als in een tijdschrift, de middelste iets lager.
    + `${s} .shop-food-makers{${sec}}`
    + `${s} .shop-food-makers-list{list-style:none;margin:0;padding:0;display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:clamp(20px,3vw,44px);align-items:start}`
    + `${s} .shop-food-maker:nth-child(3n+2){margin-top:clamp(0px,5vw,72px)}`
    + `${s} .shop-food-maker-media{aspect-ratio:4/5;overflow:hidden;background:var(--shop-surface);margin-bottom:14px}${s} .shop-food-maker-media img{width:100%;height:100%;object-fit:cover;display:block}`
    + `${s} .shop-food-maker-name{font-family:var(--shop-font-heading);font-weight:400;font-size:clamp(1.5rem,2.2vw,1.875rem);line-height:1.1;margin:0}`
    + `${s} .shop-food-maker-place{margin:4px 0 10px;font-size:.875rem;color:var(--shop-muted)}${s} .shop-food-maker-text{margin:0 0 4px;line-height:1.65;max-width:44ch}`
    + `${s} .shop-food-makers-more{display:flex;flex-wrap:wrap;align-items:baseline;gap:0 22px;margin:clamp(24px,4vw,40px) 0 0;padding-top:14px;border-top:1px solid var(--shop-border);font-size:.9375rem}`
    + `${s} .shop-food-makers-more span{font-weight:600;margin-right:4px}${s} .shop-food-makers-more a{display:inline-flex;align-items:center;min-height:44px;color:var(--shop-text);text-underline-offset:4px}`
    + `@media (max-width:760px){${s} .shop-food-makers-list{grid-template-columns:minmax(0,1fr);gap:22px}${s} .shop-food-maker:nth-child(3n+2){margin-top:0}`
    + `${s} .shop-food-maker{display:grid;grid-template-columns:120px minmax(0,1fr);column-gap:16px;align-items:start}${s} .shop-food-maker-media{grid-row:1 / span 5;margin:0}${s} .shop-food-maker-text{font-size:.9375rem}}`
    // Pakketten: brede etiketten met foto, inhoud als lijst, prijs en knop.
    + `${s} .shop-food-packages{${sec}}`
    + `${s} .shop-food-packages-list{list-style:none;margin:0;padding:0;display:grid;gap:20px}`
    + `${s} .shop-food-package{display:grid;grid-template-columns:minmax(0,4fr) minmax(0,8fr);background:var(--shop-label);border:1px solid var(--shop-border)}`
    + `${s} .shop-food-package-media{display:block;aspect-ratio:4/3;overflow:hidden;background:var(--shop-surface)}${s} .shop-food-package-media img{width:100%;height:100%;object-fit:cover;display:block}`
    + `${s} .shop-food-package-text{padding:clamp(16px,3vw,30px);display:flex;flex-direction:column;gap:12px;min-width:0}`
    + `${s} .shop-food-package h3{margin:0;font-family:var(--shop-font-heading);font-weight:400;font-size:clamp(1.5rem,2.4vw,2rem);line-height:1.1}${s} .shop-food-package h3 a{color:inherit;text-decoration:none}`
    + `${s} .shop-food-package-list{list-style:none;margin:0;padding:0;columns:2;column-gap:28px;font-size:.9375rem}${s} .shop-food-package-list li{break-inside:avoid;padding:5px 0;border-bottom:1px dashed var(--shop-border)}`
    + `${s} .shop-food-package-buy{display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:12px 20px;margin-top:auto}${s} .shop-food-package-buy .shop-food-addall{flex:1 1 220px;max-width:340px}`
    + `${s} .shop-food-package-buy .shop-food-mprice{font-size:2rem}`
    + `@media (max-width:760px){${s} .shop-food-package{grid-template-columns:minmax(0,1fr)}${s} .shop-food-package-media{aspect-ratio:3/2}${s} .shop-food-package-list{columns:1}}`
    // Opening (oudere opbouw) en herkomst.
    + `${s} .shop-food-opening{position:relative;margin-bottom:clamp(48px,7vw,96px)}`
    + `${s} .shop-food-opening-media{height:clamp(360px,62vh,640px);background:var(--shop-surface);overflow:hidden}`
    + `${s} .shop-food-opening-media img{width:100%;height:100%;object-fit:cover;display:block;animation:shopFoodReveal 1.4s cubic-bezier(.2,.7,.2,1) both}`
    + '@keyframes shopFoodReveal{from{transform:scale(1.06);filter:saturate(.7)}to{transform:none;filter:none}}'
    + `${s} .shop-food-opening[data-has-image="0"] .shop-food-opening-media{height:clamp(120px,16vh,180px)}`
    + `${s} .shop-food-opening-card{position:relative;margin-top:calc(-1 * clamp(120px,18vh,200px));max-width:620px;background:var(--shop-bg);`
    + 'padding:clamp(24px,3.4vw,48px) clamp(24px,3.4vw,52px) clamp(26px,3.4vw,44px);display:grid;gap:16px;justify-items:start;'
    + 'animation:shopFoodRise .9s .15s cubic-bezier(.2,.7,.2,1) both}'
    + '@keyframes shopFoodRise{from{opacity:0;transform:translateY(18px)}to{opacity:1;transform:none}}'
    + `${s} .shop-food-opening-card .shop-food-display{font-size:clamp(2.25rem,5vw,4.25rem)}`
    + `${s} .shop-food-opening-card p{margin:0;font-size:1.0625rem;line-height:1.6;color:var(--shop-muted);max-width:44ch}`
    + `${s} .shop-food-opening-card .shop-food-btn{margin-top:6px}`
    + `${s} .shop-food-shelves{list-style:none;margin:clamp(36px,5vw,64px) 0 0;padding:0;display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:clamp(12px,1.8vw,24px)}`
    + `${s} .shop-food-shelf{display:grid;gap:4px;color:var(--shop-text);text-decoration:none}`
    + `${s} .shop-food-shelf-img{display:block;aspect-ratio:1/1;background:var(--shop-surface);overflow:hidden;margin-bottom:8px}`
    + `${s} .shop-food-shelf-img img{width:100%;height:100%;object-fit:cover;display:block;transition:transform .6s cubic-bezier(.2,.7,.2,1)}`
    + `${s} .shop-food-shelf:hover .shop-food-shelf-img img{transform:scale(1.04)}`
    + `${s} .shop-food-shelf-name{font-family:var(--shop-font-heading);font-size:1.25rem;line-height:1.15}`
    + `${s} .shop-food-shelf:hover .shop-food-shelf-name{text-decoration:underline;text-decoration-thickness:1px;text-underline-offset:4px}`
    + `${s} .shop-food-shelf-count{font-size:.8125rem;color:var(--shop-muted);font-variant-numeric:tabular-nums}`
    + '@media (max-width:700px){'
    + `${s} .shop-food-opening-media{height:clamp(300px,52vh,440px)}`
    + `${s} .shop-food-opening-card{margin:-72px 28px 0 0;padding:22px 20px 4px;max-width:none}`
    + `${s} .shop-food-shelves{display:flex;overflow-x:auto;scroll-snap-type:x mandatory;gap:12px;margin-left:calc(-1 * ${PAD});margin-right:calc(-1 * ${PAD});padding:0 ${PAD} 4px;scroll-padding-inline:${PAD};scrollbar-width:none}`
    + `${s} .shop-food-shelves::-webkit-scrollbar{display:none}${s} .shop-food-shelves>li{flex:0 0 42%;scroll-snap-align:start}}`
    // Herkomst: foto en een register van landen met het aantal producten.
    + `${s} .shop-food-origins{margin:clamp(56px,8vw,112px) 0;background:var(--shop-surface);padding:clamp(40px,6vw,88px) 0}`
    + `${s} .shop-food-origins-in{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.1fr);gap:clamp(28px,5vw,88px);align-items:center}`
    + `${s} .shop-food-origins[data-has-image="0"] .shop-food-origins-in{grid-template-columns:minmax(0,1fr)}`
    + `${s} .shop-food-origins-media{aspect-ratio:4/5;overflow:hidden;background:var(--shop-border)}${s} .shop-food-origins-media img{width:100%;height:100%;object-fit:cover;display:block}`
    + `${s} .shop-food-origins-text .shop-food-display{font-size:clamp(2.25rem,4.4vw,3.75rem)}`
    + `${s} .shop-food-origins-text>p{margin:16px 0 0;line-height:1.65;color:var(--shop-muted);max-width:46ch}`
    + `${s} .shop-food-register{list-style:none;margin:clamp(24px,3vw,40px) 0 0;padding:0;columns:2;column-gap:clamp(24px,4vw,56px)}`
    + `${s} .shop-food-register li{break-inside:avoid}`
    + `${s} .shop-food-register a{display:flex;align-items:baseline;justify-content:space-between;gap:12px;padding:13px 0;border-bottom:1px solid color-mix(in srgb,var(--shop-text) 18%,transparent);color:var(--shop-text);text-decoration:none}`
    + `${s} .shop-food-register-name{font-family:var(--shop-font-heading);font-size:1.5rem;line-height:1.1;transition:transform .25s cubic-bezier(.2,.7,.2,1)}`
    + `${s} .shop-food-register a:hover .shop-food-register-name{transform:translateX(4px)}`
    + `@media (max-width:760px){${s} .shop-food-origins-in{grid-template-columns:minmax(0,1fr)}${s} .shop-food-origins-media{aspect-ratio:3/2}${s} .shop-food-register{columns:1}}`
    + `${s} .shop-food-origins[data-has-image="0"] .shop-food-register{columns:3}`
    + `@media (max-width:760px){${s} .shop-food-origins[data-has-image="0"] .shop-food-register{columns:1}}`
    // Categorie als gang: bord met het nummer, de naam groot, schappen als knoppen en filterchips.
    + `${s} .shop-food-cathead{margin:4px 0 clamp(18px,3vw,30px)}`
    + `${s} .shop-food-crumbs{display:flex;flex-wrap:wrap;align-items:center;gap:6px 8px;font-size:.8125rem;color:var(--shop-muted);margin:0 0 14px}`
    + `@media (max-width:700px){${s} .shop-food-cathead{margin:0 0 12px}${s} .shop-food-cathead .shop-food-crumbs{margin-bottom:0}}`
    + `${s} .shop-food-aisle{display:flex;align-items:center;flex-wrap:wrap;gap:8px 16px;margin:0 0 16px;padding:14px 0 12px;border-top:${RULE};border-bottom:1px solid var(--shop-text)}`
    + `${s} .shop-food-aisle h1{font-size:clamp(2.25rem,5vw,4rem)}`
    // Telefoon: nummer en aantal op de eerste regel, de naam eronder. Zo wisselt de regelval niet als het lettertype binnenkomt.
    + `@media (max-width:700px){${s} .shop-food-aisle h1{order:3;flex:0 0 100%}}`
    + `${s} .shop-food-aisle-no{display:inline-flex;align-items:center;min-height:32px;padding:0 12px;background:var(--shop-text);color:var(--shop-bg);font-weight:700;font-size:.9375rem;font-variant-numeric:tabular-nums}`
    + `${s} .shop-food-shelfnav{display:flex;gap:8px;overflow-x:auto;scrollbar-width:none;margin:0 0 12px;padding-bottom:2px}${s} .shop-food-shelfnav::-webkit-scrollbar{display:none}`
    + `${s} .shop-food-shelfnav a{flex:0 0 auto;display:inline-flex;align-items:center;gap:8px;min-height:44px;padding:0 14px;border:1px solid var(--shop-border);background:var(--shop-label);color:var(--shop-text);text-decoration:none;font-size:.9375rem}`
    + `${s} .shop-food-shelfnav a:hover{border-color:var(--shop-text)}${s} .shop-food-shelfnav a[aria-current="page"]{background:var(--shop-text);color:var(--shop-bg);border-color:var(--shop-text)}`
    + `${s} .shop-food-shelfnav a[aria-current="page"] .shop-food-num{color:inherit}${s} .shop-food-shelfnav-no{font-weight:700;font-variant-numeric:tabular-nums}`
    + `${s} .shop-food-chips{display:grid;gap:8px;padding:12px 0;border-top:1px solid var(--shop-border);border-bottom:1px solid var(--shop-border)}`
    + `${s} .shop-food-chipgroup{display:grid;grid-template-columns:84px minmax(0,1fr);align-items:center;gap:10px}`
    + `${s} .shop-food-chiplabel{font-size:.8125rem;font-weight:600;color:var(--shop-muted)}`
    + `${s} .shop-food-chips ul{list-style:none;margin:0;padding:0;display:flex;gap:6px;flex-wrap:wrap}`
    + `${s} .shop-food-chips button{min-height:38px;padding:0 13px;border:1px solid var(--shop-border);border-radius:999px;background:var(--shop-bg);font:inherit;font-size:.875rem;color:var(--shop-text);cursor:pointer}`
    + `${s} .shop-food-chips button:hover{border-color:var(--shop-text)}${s} .shop-food-chips button[aria-pressed="true"]{background:var(--shop-primary);border-color:var(--shop-primary);color:var(--shop-button-text)}`
    // Telefoon: alle groepen op een regel die schuift, zodat de producten hoger beginnen.
    + `@media (max-width:700px){${s} .shop-food-chips{display:flex;align-items:center;gap:18px;overflow-x:auto;contain:inline-size;scrollbar-width:none;margin:0 calc(-1 * ${PAD});padding:8px ${PAD}}${s} .shop-food-chips::-webkit-scrollbar{display:none}`
    + `${s} .shop-food-chipgroup{flex:none;display:flex;gap:8px}${s} .shop-food-chips ul{flex-wrap:nowrap}`
    + `${s} .shop-food-chips button{min-height:44px;white-space:nowrap}}`
    // De filterkolom van het overzicht wijkt voor de chips (alleen waar de gang met chips staat).
    // Op een breed scherm staan alle filters al in de rij erboven; op een telefoon en tablet opent de knop ze onder elkaar.
    + (nieuw ? `@media (min-width:801px){${s}:has(.shop-food-chips) aside:has(> button[aria-expanded]){display:none}}` : `${s}:has(.shop-food-chips) :is(aside:has(> button[aria-expanded]),.shop-lijst-balk>.shop-filter-knop){display:none}`);
}

// Gedeelde secties (productrij, campagneblok, vragen, nieuwsbrief) in de toon van de stijl Food: koppen in de
// koppenletter zonder vet, rustiger lijnen. Alleen als de winkel de stijl Food gebruikt.
function sharedCss(s, nieuw) {
  return `${s} .shop-title{font-weight:400!important;letter-spacing:-.012em}`
    + `${s} h2.shop-title{font-size:clamp(1.75rem,3vw,2.5rem)!important}`
    // Vragen: een plus die een min wordt in plaats van de woorden Lees en Sluit; de link eronder als gewone tekstlink.
    + `${s} .shop-pro-faq-tag{position:relative;width:14px;height:14px;overflow:hidden;white-space:nowrap;text-indent:28px;font-size:12px;align-self:center}${s} .shop-pro-faq-tag-text{display:none}`
    + `${s} .shop-pro-faq-tag::before,${s} .shop-pro-faq-tag::after{content:"";position:absolute;left:0;top:6px;width:14px;height:2px;background:var(--shop-text);transition:transform .25s cubic-bezier(.2,.7,.2,1)}`
    + `${s} .shop-pro-faq-tag::after{transform:rotate(90deg)}${s} .shop-pro-faq-q[aria-expanded="true"] .shop-pro-faq-tag::after{transform:rotate(0)}`
    + `${s} .shop-pro-faq-q span:first-child{font-weight:400}`
    + `${s} .shop-pro-more{font-size:.9375rem!important;letter-spacing:0!important;text-transform:none!important;font-weight:500!important;color:var(--shop-text)!important;text-decoration:underline!important;text-underline-offset:4px}`
    + `${s} .shop-pro-more svg{display:none!important}`
    // Campagneblok met foto: een egale donkere laag over de hele foto, zodat witte tekst ook op lichte foto's leesbaar is.
    + `${s} .shop-promo-full>div[aria-hidden="true"]{background:color-mix(in srgb,#1c1815 46%,transparent)!important}`
    // Productrijen op de productpagina (Vergelijkbare producten, Nieuw binnen) in de vorm van de productkaart.
    + `${s} .shop-food-rows h2{font-family:var(--shop-font-heading);font-weight:400;font-size:clamp(1.5rem,2.4vw,2rem)!important;margin-bottom:14px!important}`
    + `${s} .shop-food-rows section>div{gap:clamp(14px,1.8vw,24px)!important}`
    + (nieuw ? '' : `${s} .shop-wcard{flex:0 0 clamp(150px,17vw,210px)!important;color:var(--shop-text)!important}`
      + `${s} .shop-wcard-media{border-radius:0!important}`
      + `${s} .shop-wcard-media img{padding:0!important;object-fit:cover!important;mix-blend-mode:normal!important}`
      + `${s} .shop-wcard>div[style*="flex-wrap"]{margin-top:10px!important}`
      + `${s} .shop-wcard>div[style*="flex-wrap"] span{background:none!important;color:var(--shop-muted)!important;padding:0!important;font-weight:500!important;font-size:.75rem!important}`
      + `${s} .shop-wcard>div[style*="uppercase"]{text-transform:none!important;letter-spacing:0!important;font-size:.8125rem!important;color:var(--shop-muted)!important;margin-top:8px!important}`
      + `${s} .shop-wcard>div[style*="line-height"]{font-family:var(--shop-font-heading);font-size:1.0625rem!important;line-height:1.2!important}`
      + `${s} .shop-wcard>div[style*="font-weight: 700"]{font-weight:600!important;font-variant-numeric:tabular-nums}`);
}

function layoutCss(s) {
  // De footer begint onder de vouw zolang de inhoud nog laadt: anders schuift hij weg als producten binnenkomen (CLS).
  // Niets mag de pagina breder maken dan het scherm. position:relative op de winkel en de schuifrijen: anders
  // ontsnapt een absoluut geplaatst element (zoals shop-sr-only) aan de clip. Clip maakt geen scrollvlak, dus de
  // vaste kop blijft werken.
  return `${s}{position:relative;overflow-x:clip}`
    + `${s} .shop-food-aisles ul,${s} .shop-food-thumbs,${s} .shop-food-months,${s} .shop-food-shelves,${s} .shop-food-shelfnav,${s} .shop-food-chips ul{position:relative}`
    + `${s} main{min-height:100vh}`
    + `${s} .shop-food-chips ul[data-wacht="1"]{min-height:38px}`
    + `@media (max-width:700px){${s} .shop-food-chips ul[data-wacht="1"],${s} .shop-food-chips li>button{min-height:44px}}`;
}

function touchCss(s, nieuw) {
  // Telefoon: tikdoelen minstens 24 px (liefst 44) en invoer op 16 px, ook voor gedeelde onderdelen zonder eigen klasse
  // (meldlink, sorteeruitleg, prijsalarm, taal- en valutakeuze). Verticale padding op een inline link vergroot het
  // tikvlak zonder dat de regel verschuift.
  return `${s} .shop-food-crumbs a,${s} .shop-food-buy-brand{display:inline-flex;align-items:center;min-height:32px}`
    + `${s} .shop-food-shopping label a{display:inline-block;padding:4px 0}`
    + `${s} .shop-food-footer-col a,${s} .shop-food-footer-about a,${s} .shop-food-footer-bottom a{display:inline-flex;align-items:center;min-height:32px}`
    + '@media (max-width:800px){'
    + `${s} .shop-food-footer-col a,${s} .shop-food-footer-about a,${s} .shop-food-footer-bottom a{min-height:44px}`
    + (nieuw ? `${s} .shop-food-crumbs a,${s} .shop-food-linkbtn{min-height:44px}` : `${s} .shop-food-crumbs a{min-height:44px}`)
    + `${s} div[role="region"] > a,${s} a[href]:not([class]){padding-top:5px!important;padding-bottom:5px!important}`
    + `${s} div[role="region"] > button{min-width:40px;min-height:40px}`
    + (nieuw ? `${s} button:not([class]){min-height:44px}` : `${s} button:not([class]){min-height:32px}`)
    + `${s} input:not([type=checkbox]):not([type=radio]):not([type=range]),${s} select,${s} textarea{font-size:16px!important}}`;
}

/** Alle CSS van de stijl Food, of niets als het thema er niets van gebruikt. */
export function foodThemeCss(scope, layout, nieuw = false) {
  if (!usesFood(layout)) return '';
  return chromeCss(scope) + cardCss(scope) + productCss(scope, nieuw) + sectionCss(scope, nieuw) + sharedCss(scope, nieuw) + touchCss(scope, nieuw) + layoutCss(scope);
}

// Binnenpagina's en rijen in de stijl Food (waarden voor front/vormCss.js): krantenkop met dubbele lijn, en het
// overzicht als kassabon met een gekartelde onderrand en puntjes tussen naam en bedrag.
export const foodVorm = (s) => vormWaarden(s, {
  rand: PAD,
  'kop-letter': 0.5, kop: 'clamp(40px,6vw,86px)', 'kop-dik': 400, 'kop-spatie': '-.025em', 'kop-regel': 0.98, kop2: 'clamp(24px,2.3vw,32px)', 'kop2-dik': 400, 'kop2-spatie': '-.012em',
  'vlak-rand': 0, 'vlak-boven': RULE, 'vlak-pad': '22px 0 8px', bon: 'color-mix(in srgb,var(--shop-bg) 30%,#fff)', 'bon-hoek': 0, 'bon-pad': 'clamp(22px,2.4vw,32px)', veld: 'color-mix(in srgb,var(--shop-bg) 30%,#fff)', 'veld-hoog': '50px', 'knop-hoog': '52px',
  'foto-hoek': 0, 'foto-lucht': 0, 'foto-pas': 'cover', 'foto-meng': 'normal', 'merk-bg': 'transparent', 'merk-tekst': 'var(--shop-primary)', 'merk-rand': 0, mand: '100px',
})
  + `${s} .shop-kop{border-bottom:${RULE};padding-bottom:.22em}${s} .shop-bon{padding-bottom:calc(var(--v-bon-pad) + 12px);-webkit-mask:conic-gradient(from -45deg at bottom,#0000,#000 1deg 89deg,#0000 90deg) 50%/18px 100%;mask:conic-gradient(from -45deg at bottom,#0000,#000 1deg 89deg,#0000 90deg) 50%/18px 100%}`
  + `${s} .shop-bonregel:not(.shop-bontotaal)>span:first-child{flex:1;display:flex;align-items:baseline;gap:8px}${s} .shop-bonregel:not(.shop-bontotaal)>span:first-child::after{content:"";flex:1;min-width:12px;border-bottom:2px dotted color-mix(in srgb,var(--shop-text) 40%,transparent)}`
  + `${s} .shop-bonregel.shop-bontotaal,${s} .shop-wcard-naam{font-family:var(--shop-font-heading);font-weight:400}${s} .shop-bonregel.shop-bontotaal{font-size:25px}${s} .shop-wcard-naam{font-size:17px;line-height:1.2}${s} .shop-badge{padding:0}`;
