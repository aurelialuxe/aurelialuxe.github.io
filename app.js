/* Aurelia Luxe — app.js */
(function(){
"use strict";
var ARTICLES = window.ARTICLES || [];
var $ = function(s){ return document.querySelector(s); };
var FALLBACK_IMG = "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=1200&q=80";

var CATEGORIES = {
  "Fashion":        {theme:{accent:"#C5A059",accent2:"#8C6D2F",soft:"#F5EEDD",bg:"#FAF8F5",navy:"#0F172A"},
    desc:"Editorial black, ivory and champagne gold — runway trends, capsule wardrobes and styling that actually works in real American life.",
    img:"https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=900&q=80",
    banner:"Fashion, but make it timeless"},
  "Active Wear":    {theme:{accent:"#C08497",accent2:"#9D5C73",soft:"#FBEFF2",bg:"#FDF8F6",navy:"#0F172A"},
    desc:"Soft blush, cream and sage — pilates matching sets, flared leggings and studio looks that make you look younger and expensive.",
    img:"/images/pilates-outfits-01.jpg",
    banner:"Studio looks that make you glow"},
  "Gym Wear":       {theme:{accent:"#059669",accent2:"#065F46",soft:"#E6F7F0",bg:"#F7FBF9",navy:"#0F172A"},
    desc:"Fresh emerald, black and bright confidence colors — cute gym matching sets you will actually want to wear every day.",
    img:"/images/gym-outfits-01.jpg",
    banner:"Cute sets, stronger workouts"},
  "Plus 40":        {theme:{accent:"#9D2C4A",accent2:"#7A1F38",soft:"#FBEFF0",bg:"#FDF9F7",navy:"#0F172A"},
    desc:"Burgundy, emerald, camel and gold — chic plus size outfits for women over 40 that make you look younger instantly.",
    img:"/images/plus40-outfits-01.jpg",
    banner:"Chic at every size and age"},
  "Swim":           {theme:{accent:"#0284C7",accent2:"#075985",soft:"#E0F2FE",bg:"#F7FBFD",navy:"#0F172A"},
    desc:"Resort blue, burgundy and gold — tummy control swimsuits and beach looks that make you look slimmer instantly.",
    img:"/images/tummy-control-swimsuits-01.jpg",
    banner:"Beach confidence, instantly"},
  "Reddit Story":   {theme:{accent:"#B91C1C",accent2:"#7F1D1D",soft:"#FDECEC",bg:"#F7F3EF",navy:"#1E293B"},
    desc:"Moody midnight slate, deep crimson and soft cream — dramatic, gripping confession and relationship stories America can't stop reading.",
    img:"https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&w=900&q=80",
    banner:"Stories that keep you up at night"},
  "Games":          {theme:{accent:"#7C3AED",accent2:"#5B21B6",soft:"#EFE7FD",bg:"#F5F3FA",navy:"#0F172A"},
    desc:"Sleek obsidian, electric royal violet and neon gold — the biggest games, honest reviews and pro tips for US players.",
    img:"https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&w=900&q=80",
    banner:"Play bigger, play smarter"},
  "Home Decor":     {theme:{accent:"#C2703D",accent2:"#8A5A2B",soft:"#F7E9DC",bg:"#FBF6F0",navy:"#1A1A1A"},
    desc:"Warm terracotta, sage green and cream — viral makeover hacks, cozy corners and homes that feel expensive without the price tag.",
    img:"https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=900&q=80",
    banner:"A home that feels like you"},
  "Wedding Dress":  {theme:{accent:"#D4A373",accent2:"#B07D5A",soft:"#FBEFF0",bg:"#FDF9F7",navy:"#0F172A"},
    desc:"Bridal pearl white, soft blush rose and gold — the wedding dress trends US brides are falling in love with right now.",
    img:"https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=900&q=80",
    banner:"The dress of your dreams"},
  "Viral Nails Ideas":{theme:{accent:"#C08497",accent2:"#9D5C73",soft:"#FBEFF2",bg:"#FDF7F8",navy:"#0F172A"},
    desc:"Chic rose quartz, glossy mauve and nude pink — nail art designs going viral across the USA, from salon to DIY.",
    img:"https://images.unsplash.com/photo-1604654894610-df63bc536371?auto=format&fit=crop&w=900&q=80",
    banner:"Nails that steal the spotlight"},
  "Hair Tips":      {theme:{accent:"#D97706",accent2:"#92400E",soft:"#FDF0D5",bg:"#FBF7F0",navy:"#1A1A1A"},
    desc:"Warm amber, espresso brown and honey gold — hair care, cuts and color that keep your hair healthy, shiny and full of life.",
    img:"https://images.unsplash.com/photo-1522337660859-02fbefca4702?auto=format&fit=crop&w=900&q=80",
    banner:"Healthy hair, every single day"},
  "Skin Glow":      {theme:{accent:"#FB7185",accent2:"#BE123C",soft:"#FDEDEF",bg:"#FDF9F6",navy:"#0F172A"},
    desc:"Dewy peach, soft coral and pearl white — glass-skin routines, glow tips and skincare that actually delivers.",
    img:"https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&w=900&q=80",
    banner:"Glow from within"},
  "Lose Weight":    {theme:{accent:"#059669",accent2:"#065F46",soft:"#E6F7F0",bg:"#F7FBF9",navy:"#0F172A"},
    desc:"Fresh emerald mint, crisp white and slate — sustainable, healthy weight-loss habits that fit real American life.",
    img:"https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?auto=format&fit=crop&w=900&q=80",
    banner:"Strong, healthy, sustainable"}
};
function byCatOrder(a,b){var d=CAT_ORDER.indexOf(a.category)-CAT_ORDER.indexOf(b.category);return d!==0?d:b.id-a.id;}
var CAT_ORDER = ["Fashion", "Viral Nails Ideas", "Hair Tips", "Skin Glow", "Active Wear", "Gym Wear", "Plus 40", "Swim", "Wedding Dress", "Home Decor", "Lose Weight", "Reddit Story", "Games"];

function esc(s){ return String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;"); }
function escAttr(s){ return esc(s).replace(/"/g,"&quot;"); }
/* Right-size Unsplash images per slot (cards were loading 1200px files),
   lazy-load below the fold, eager + high priority only for the hero. */
function imgTag(src, alt, cls, opts){
  opts = opts || {};
  if(opts.w && /images\.unsplash\.com/.test(src)) src = src.replace(/([?&])w=\d+/, "$1w=" + opts.w);
  return '<img src="'+escAttr(src)+'" alt="'+escAttr(alt||"")+'" decoding="async" '
    + (opts.eager ? 'loading="eager" fetchpriority="high"' : 'loading="lazy"')
    + (opts.w ? ' width="'+opts.w+'"' : "") + (opts.h ? ' height="'+opts.h+'"' : "")
    + (cls?' class="'+cls+'"':"")+' onerror="this.onerror=null;this.src=\''+FALLBACK_IMG+'\'">';
}
var ARTICLE_SLUGS = {"1": "top-10-pubg-mobile-tips-to-win-more-chicken-dinners-in-2026", "2": "resident-evil-5-things-every-player-should-know", "3": "top-10-free-fire-tips-that-will-instantly-improve-your-rank", "4": "top-10-gta-6-details-every-fan-is-talking-about-right-now", "5": "top-7-most-played-games-in-the-usa-in-2026-and-why-everyone", "6": "top-10-wedding-dress-trends-us-brides-are-loving-in-2026", "7": "how-to-find-your-dream-wedding-dress-a-5-step-guide-for-us", "8": "top-10-bridesmaid-dress-ideas-your-whole-party-will-love", "9": "wedding-dress-shopping-mistakes-5-things-brides-always", "10": "top-7-affordable-wedding-dresses-that-look-designer", "11": "top-10-nail-art-designs-going-viral-in-the-usa-right-now", "12": "top-10-latest-style-and-color-combinations-taking-over", "13": "top-10-kitchen-decor-ideas-that-make-your-kitchen-look", "14": "aita-for-refusing-to-give-my-sister-my-kidney-the-viral", "15": "gel-vs-regular-polish-5-things-your-nail-tech-wants", "16": "top-10-fashion-mistakes-to-avoid-stylist-tips-that-save", "17": "simple-room-looks-10-best-color-combinations-for-every-room", "18": "aita-for-uninviting-my-sister-from-my-wedding-after-she", "19": "top-10-winter-nail-colors-you-will-see-everywhere", "20": "how-to-look-royal-on-a-low-budget-5-secrets-of-effortless", "21": "top-10-vintage-style-room-ideas-for-a-timeless-romantic-home", "22": "top-10-most-viral-aita-stories-on-reddit-right-now", "23": "diy-nails-at-home-5-salon-secrets-for-a-perfect-manicure", "24": "top-10-best-casual-dressing-ideas-for-effortless-everyday", "25": "top-10-modern-farmhouse-living-room-ideas-americans-love", "26": "my-husband-demanded-an-open-marriage-reddit-told-me-to-run", "27": "top-7-nail-shapes-and-which-one-suits-your-hands-best", "28": "top-7-quiet-luxury-outfits-that-are-quietly-taking-over", "29": "aita-for-refusing-to-let-my-mother-in-law-move-into-our-home", "30": "top-10-hair-care-tips-for-healthy-shiny-hair-in-2026", "31": "how-to-grow-long-hair-fast-5-science-backed-tips-that-work", "32": "top-10-hairstyles-trending-in-the-usa-right-now", "33": "hair-color-trends-2026-5-shades-everyone-is-asking-for", "34": "top-7-curly-hair-tips-that-change-everything", "35": "top-10-glass-skin-routine-steps-for-dewy-glowing-skin", "36": "the-5-step-morning-skincare-routine-that-actually-works", "37": "top-10-best-serums-for-glowing-skin-in-2026", "38": "acne-prone-skin-5-gentle-habits-that-clear-skin", "39": "top-7-natural-face-masks-for-instant-glow-at-home", "40": "top-10-sustainable-weight-loss-habits-that-actually-work", "41": "how-to-lose-belly-fat-5-proven-steps-backed-by-science", "42": "top-10-healthy-breakfast-ideas-for-weight-loss", "43": "intermittent-fasting-for-beginners-5-rules-to-start-safely", "44": "top-7-low-calorie-dinners-that-still-feel-like-a-treat", "45": "top-20-living-room-ideas-for-a-home-that-feels-brand-new", "46": "im-pregnant-married-and-having-an-affair-with-my-neighbor", "47": "tifu-by-getting-in-the-shower-with-my-future-mother-in-law", "48": "20-fall-color-combinations-that-will-instantly-make", "49": "10-stunning-red-christmas-party-dresses-for-women", "50": "10-stunning-new-years-eve-outfits-for-women-2026-that-turn", "51": "sequin-tops-and-trousers-7-chic-new-year-party-outfit-ideas", "52": "velvet-and-satin-new-years-eve-dresses-in-burgundy-gold", "53": "what-to-wear-on-new-years-eve-10-elegant-outfits", "54": "top-8-winter-wedding-guest-dresses-this-year-elegant-velvet", "55": "top-8-holiday-party-hairstyles-this-year-easy-velvet-bow", "56": "top-8-burgundy-winter-outfits-for-women-this-year-chic", "57": "top-8-winter-coats-for-women-this-year-brown-faux-fur-long", "58": "15-christmas-makeup-looks-this-year-frosted-eyes-berry-lips", "59": "easy-christmas-makeup-at-home-10-simple-looks-in-15-minutes", "60": "burgundy-lip-makeup-for-christmas-parties-12-classy-wine", "61": "holiday-party-makeup-for-women-over-40-12-elegant-looks", "62": "valentines-day-dresses-this-year-12-romantic-red-pink", "63": "casual-valentines-day-outfits-for-women-12-cute-cold", "64": "valentines-day-makeup-looks-this-year-12-easy-red-lip-pink", "65": "galentines-day-outfits-for-women-this-year-12-pink-brunch", "66": "christmas-day-outfits-for-women-this-year-12-cozy-elegant", "67": "apres-ski-outfits-for-women-this-year-12-chic-lodge-chalet", "68": "winter-work-outfits-for-women-this-year-12-warm-polished", "69": "chocolate-brown-winter-outfits-for-women-this-year-12-chic", "70": "faux-fur-coat-outfits-for-women-this-year-12-cropped-long", "71": "ballet-flats-winter-outfits-for-women-this-year-12-chic", "72": "long-layered-bob-haircut-this-year-12-chic-cuts-for-fine", "73": "january-outfits-for-women-this-year-12-warm-chic-looks", "74": "pilates-outfit-ideas-this-year-12-matching-sets-that-make", "75": "gym-outfits-for-women-this-year-12-cute-sets", "76": "plus-size-outfits-for-women-over-40-this-year-15-chic-looks", "77": "tummy-control-swimsuits-this-year-12-flattering-one-pieces", "78": "leopard-print-outfits-for-women-this-year-12-chic-ways", "79": "knee-high-boots-outfits-for-women-this-year-12-chic-winter", "80": "leather-pants-outfits-for-women-this-year-12-warm-chic", "81": "new-years-eve-makeup-looks-this-year-12-glitter-glam-ideas", "82": "sweater-dress-outfits-for-women-this-year-12-cozy-chic", "83": "sherpa-jacket-outfits-for-women-this-year-12-cozy-cute", "84": "plaid-outfits-for-women-this-year-12-chic-tartan-coat-skirt", "85": "purple-sweater-outfits-for-women-this-year-12-royal-chic", "86": "casual-outfit-ideas-for-women-this-year-15-everyday-looks", "87": "business-casual-outfits-for-women-this-year-15-office-looks", "88": "winter-gym-outfits-for-women-this-year-12-cute-sets", "89": "first-date-outfit-ideas-for-women-this-year-15-looks", "90": "zendaya-winter-dress-outfits-for-women-this-year-15-chic", "91": "wide-leg-trousers-outfits-for-women-this-year-15-office", "92": "workout-sets-for-women-this-year-12-cute-gym-sets-to-copy", "93": "taylor-swift-winter-date-night-outfits-for-women-this-year", "94": "silk-skirt-outfits-for-women-this-year-15-chic-looks", "95": "brown-jeans-outfits-for-women-this-year-15-everyday-looks", "96": "mock-neck-sweater-outfits-for-women-this-year-15-office", "97": "kendall-jenner-cobalt-blue-outfits-for-women-this-year-15", "98": "valentines-nails-for-women-this-year-15-almond-pink-and-red", "99": "valentines-gifts-for-boyfriend-this-year-15-ideas-he", "100": "mary-jane-shoes-outfits-for-women-this-year-15-chic-looks", "101": "quarter-zip-sweater-outfits-for-women-this-year-15-cozy", "102": "cherry-red-outfits-for-women-this-year-15-bold-looks", "103": "downtown-girl-outfits-for-women-this-year-15-effortless", "104": "wide-leg-jeans-outfits-for-women-this-year-15-chic-looks", "105": "lace-skirt-outfits-for-women-this-year-15-romantic-looks", "106": "poetcore-outfits-for-women-this-year-15-cozy-literary-looks", "107": "glamoratti-outfits-for-women-this-year-15-bold-luxury-looks", "108": "ballet-flats-outfits-for-women-this-year-15-chic-looks", "109": "burgundy-dress-outfits-for-women-this-year-15-elegant-looks", "110": "wedge-sneakers-outfits-for-women-this-year-15-sporty-looks", "111": "track-pants-outfits-for-women-this-year-15-polished-gym", "112": "taylor-swift-showgirl-aesthetic-outfits-for-women-this-year", "113": "moto-boho-outfits-for-women-this-year-15-edgy-looks", "114": "retro-sneakers-outfits-for-women-this-year-15-chic-looks", "115": "mesh-flats-outfits-for-women-this-year-15-elegant-looks", "116": "old-money-outfits-for-women-this-year-15-elegant-looks", "117": "capsule-wardrobe-outfits-for-women-this-year-15-easy-looks", "118": "barrel-jeans-outfits-for-women-this-year-15-chic-looks", "119": "kitten-heels-outfits-for-women-this-year-15-elegant-looks", "120": "rugby-shirt-outfits-for-women-this-year-15-preppy-looks", "121": "2010s-fashion-outfits-for-women-this-year-15-extra-looks", "122": "purple-and-red-outfits-for-women-this-year-15-royalberry", "123": "trench-coat-outfits-for-women-this-year-15-chic-looks", "124": "satin-pants-outfits-for-women-this-year-15-chic-looks", "125": "plaid-skirt-outfits-for-women-this-year-15-chic-looks", "126": "capri-pants-outfits-for-women-this-year-15-classy-looks", "127": "henley-top-outfits-for-women-this-year-15-easy-looks-to-copy", "128": "brooch-outfits-for-women-this-year-15-elegant-looks-to-copy", "129": "mixed-print-outfits-for-women-this-year-15-bold-looks", "130": "maxi-slip-skirt-outfits-for-women-this-year-15-chic-looks", "131": "bootcut-jeans-outfits-for-women-this-year-15-chic-looks", "132": "sweat-set-outfits-for-women-this-year-15-cozy-matching-sets", "133": "loafers-outfits-for-women-this-year-15-chic-looks-to-copy", "134": "blazer-outfits-for-women-this-year-15-office-looks-to-copy", "135": "tiger-print-outfits-for-women-this-year-15-bold-looks", "136": "muffin-top-in-every-outfit-its-not-your-body-its-this-fix", "137": "outfits-looking-shapeless-this-statement-belt-fix-changes", "138": "track-jacket-outfits-for-women-this-year-15-gym-to-street", "139": "sequin-skirt-outfits-for-women-this-year-15-daytime-looks", "140": "hate-your-arms-in-sleeveless-dresses-wear-this-instead", "141": "wide-leg-pants-making-you-look-shorter-style-them-like-this", "142": "puddle-jeans-outfits-for-women-this-year-15-chic-looks", "143": "fair-isle-sweater-outfits-for-women-this-year-15-cozy-looks"};
function articlePath(a){ var s = ARTICLE_SLUGS[a.id]; return s ? ("/" + s + "/") : ("/?article=" + a.id); }
function catURL(c){ return "/?category=" + encodeURIComponent(c); }
/* One H1 per view: banner is the H1 on home/category, a plain styled
   line on article pages where the article title is the H1. */
function setBannerTag(tag){
  var el = $("#bannerTitle"); if(!el || el.tagName.toLowerCase() === tag) return;
  var n = document.createElement(tag); n.id = el.id; n.className = el.className; n.textContent = el.textContent;
  el.parentNode.replaceChild(n, el);
}

function applyTheme(cat){
  var t = cat ? CATEGORIES[cat].theme : {accent:"#C5A059",accent2:"#8C6D2F",soft:"#F5EEDD",bg:"#FAF8F5",navy:"#0F172A"};
  var r = document.documentElement.style;
  r.setProperty("--accent", t.accent); r.setProperty("--accent-2", t.accent2);
  r.setProperty("--accent-soft", t.soft); r.setProperty("--bg", t.bg); r.setProperty("--navy", t.navy);
  document.body.setAttribute("data-theme", cat || "default");
}
function setBanner(eyebrow, title, sub){
  $("#bannerEyebrow").textContent = eyebrow; $("#bannerTitle").textContent = title; $("#bannerSub").textContent = sub;
}
function showView(id){
  ["homeView","categoryView","searchView","articleView"].forEach(function(v){ $("#"+v).hidden = (v!==id); });
  window.scrollTo({top:0, behavior:"smooth"});
}
function cardHTML(a){
  return '<a class="card" href="'+articlePath(a)+'" data-article="'+a.id+'" aria-label="'+escAttr(a.title)+'">'
    + '<div class="card-img-wrap">'+imgTag(a.image, a.title, null, {w:700,h:438})+'</div>'
    + '<div class="card-body"><span class="pill">'+esc(a.category)+'</span><h3>'+esc(a.title)+'</h3>'
    + '<p>'+esc(a.excerpt)+'</p>'
    + '<div class="card-meta"><span>'+esc(a.date)+' · '+a.sections.length+' sections</span><span class="read-time">'+esc(a.readTime)+'</span></div>'
    + '<span class="read-more">Read More →</span></div></a>';
}
function bindCards(container){
  container.querySelectorAll("[data-article]").forEach(function(el){
    el.addEventListener("click", function(e){
      if(e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button) return; /* let real link open new tab */
      e.preventDefault(); openArticle(+el.getAttribute("data-article"));
    });
  });
}
function renderGrid(el, list){ el.innerHTML = list.map(cardHTML).join(""); bindCards(el); }

/* Per-article SEO: every ?article=N gets its own title, description,
   canonical, Open Graph and Article JSON-LD; other views restore the
   homepage defaults from index.html. */
var SITE_URL = "https://aurelialuxe.github.io/";
var HOME_SEO = null;
function metaEl(sel, create){
  var el = document.querySelector(sel);
  if(!el && create){ el = document.createElement(create.tag); Object.keys(create.attrs).forEach(function(k){ el.setAttribute(k, create.attrs[k]); }); document.head.appendChild(el); }
  return el;
}
function setMeta(sel, create, val){ var el = metaEl(sel, create); if(el) el.setAttribute(create && create.tag==="link" ? "href" : "content", val); }
function metaDesc(s){ s = String(s||""); if(s.length <= 160) return s; s = s.slice(0,157); return s.slice(0, s.lastIndexOf(" ")) + "…"; }
function setSEO(a, cat){
  if(!HOME_SEO){
    HOME_SEO = { title: document.title,
      desc: (document.querySelector('meta[name="description"]')||{}).content || "",
      ogTitle: (document.querySelector('meta[property="og:title"]')||{}).content || document.title,
      ogDesc: (document.querySelector('meta[property="og:description"]')||{}).content || "",
      ogImg: (document.querySelector('meta[property="og:image"]')||{}).content || "" };
  }
  var old = document.getElementById("article-jsonld"); if(old) old.remove();
  if(!a && cat && CATEGORIES[cat]){
    var curl = SITE_URL + "?category=" + encodeURIComponent(cat);
    var cdesc = metaDesc(cat + " articles on Aurelia Luxe — " + CATEGORIES[cat].desc);
    document.title = cat + " Articles, Tips & Trends | Aurelia Luxe";
    setMeta('meta[name="description"]', null, cdesc);
    setMeta('meta[property="og:type"]', null, "website");
    setMeta('meta[property="og:title"]', null, document.title);
    setMeta('meta[property="og:description"]', null, cdesc);
    setMeta('meta[property="og:image"]', null, CATEGORIES[cat].img);
    setMeta('meta[property="og:url"]', {tag:"meta",attrs:{property:"og:url"}}, curl);
    setMeta('meta[name="twitter:title"]', null, document.title);
    setMeta('meta[name="twitter:description"]', null, cdesc);
    setMeta('meta[name="twitter:image"]', null, CATEGORIES[cat].img);
    setMeta('link[rel="canonical"]', {tag:"link",attrs:{rel:"canonical"}}, curl);
    return;
  }
  if(!a){
    document.title = HOME_SEO.title;
    setMeta('meta[name="description"]', null, HOME_SEO.desc);
    setMeta('meta[property="og:type"]', null, "website");
    setMeta('meta[property="og:title"]', null, HOME_SEO.ogTitle);
    setMeta('meta[property="og:description"]', null, HOME_SEO.ogDesc);
    setMeta('meta[property="og:image"]', null, HOME_SEO.ogImg);
    setMeta('meta[property="og:url"]', {tag:"meta",attrs:{property:"og:url"}}, SITE_URL);
    setMeta('meta[name="twitter:title"]', null, HOME_SEO.ogTitle);
    setMeta('meta[name="twitter:description"]', null, HOME_SEO.ogDesc);
    setMeta('meta[name="twitter:image"]', null, HOME_SEO.ogImg);
    setMeta('link[rel="canonical"]', {tag:"link",attrs:{rel:"canonical"}}, SITE_URL);
    return;
  }
  var url = SITE_URL.replace(/\/$/, "") + articlePath(a);
  var img = /^https?:/.test(a.image) ? a.image : SITE_URL + a.image;
  document.title = a.title + " | Aurelia Luxe";
  setMeta('meta[name="description"]', null, metaDesc(a.excerpt));
  setMeta('meta[property="og:type"]', null, "article");
  setMeta('meta[property="og:title"]', null, a.title);
  setMeta('meta[property="og:description"]', null, a.excerpt);
  setMeta('meta[property="og:image"]', null, img);
  setMeta('meta[property="og:url"]', {tag:"meta",attrs:{property:"og:url"}}, url);
  setMeta('meta[name="twitter:title"]', null, a.title);
  setMeta('meta[name="twitter:description"]', null, metaDesc(a.excerpt));
  setMeta('meta[name="twitter:image"]', null, img);
  setMeta('link[rel="canonical"]', {tag:"link",attrs:{rel:"canonical"}}, url);
  var d = new Date(a.date);
  var ld = document.createElement("script"); ld.type = "application/ld+json"; ld.id = "article-jsonld";
  ld.textContent = JSON.stringify({"@context":"https://schema.org","@graph":[{"@type":"Article",
    headline:a.title, description:a.excerpt, image:img, url:url, mainEntityOfPage:url,
    articleSection:a.category, inLanguage:"en-US",
    datePublished:isNaN(d) ? a.date : d.toISOString().slice(0,10),
    author:{"@type":"Person",name:"Victoria Sterling"},
    dateModified:isNaN(d) ? a.date : d.toISOString().slice(0,10),
    publisher:{"@type":"Organization",name:"Aurelia Luxe",url:SITE_URL}},
    {"@type":"BreadcrumbList",itemListElement:[
      {"@type":"ListItem",position:1,name:"Home",item:SITE_URL},
      {"@type":"ListItem",position:2,name:a.category,item:SITE_URL+"?category="+encodeURIComponent(a.category)},
      {"@type":"ListItem",position:3,name:a.title,item:url}]}]});
  document.head.appendChild(ld);
}


/* Shareable per-article URLs: ?article=N opens that article, and opening
   an article updates the URL (replaceState, no reload). Category and home
   views keep the plain homepage URL. */
function syncArticleURL(id){
  try{
    var u = id ? articlePath({id: id}) : location.pathname;
    history.replaceState(null, "", u);
  }catch(e){ /* file:// or restricted contexts: URL sync is best-effort */ }
}
function syncCategoryURL(cat){
  try{ history.replaceState(null, "", location.pathname + "?category=" + encodeURIComponent(cat)); }catch(e){}
}
function openArticleFromURL(){
  try{
    var m = /[?&]article=(\d+)/.exec(location.search || "");
    if(m){
      var id = +m[1];
      if(ARTICLES.some(function(x){ return x.id === id; })){ openArticle(id); return true; }
    }
  }catch(e){}
  return false;
}

/* Adsterra sidebar ad (300x250) — ONE element, ONE container id, moved
   between two homes, never cloned or re-injected:
   - Home / category / search views: docked after the main content
     (its original position in index.html), below the fold.
   - Article view: moved into the middle of #artBody, before the middle
     section heading, so the reader meets it while scrolling.
   The invoke.js script stays where it is in index.html and runs only once;
   moving the aside node does not re-run it. */
var sidebarAdHome = null; /* {parent, next} captured on first DOMContentLoaded */
function captureSidebarAdHome(){
  var aside = document.querySelector(".ad-sidebar");
  if(aside && !sidebarAdHome){
    sidebarAdHome = {parent: aside.parentNode, next: aside.nextSibling};
  }
}
function dockSidebarAd(){
  var aside = document.querySelector(".ad-sidebar");
  if(!aside || !sidebarAdHome) return;
  aside.classList.remove("ad-in-article");
  sidebarAdHome.parent.insertBefore(aside, sidebarAdHome.next);
}
function moveSidebarAdIntoArticle(){
  var aside = document.querySelector(".ad-sidebar");
  var body = $("#artBody");
  if(!aside || !body) return;
  aside.classList.add("ad-in-article");
  var heads = body.querySelectorAll("h2");
  if(heads.length){
    /* Insert before the middle section heading: reader has scrolled
       through roughly half the article when the ad appears. */
    body.insertBefore(aside, heads[Math.floor(heads.length / 2)]);
  }else{
    body.appendChild(aside);
  }
}
function renderHome(){
  setBannerTag("h1");
  setSEO(null);
  dockSidebarAd();
  syncArticleURL(null);
  applyTheme(null);
  setBanner("The Royal Editorial","Luxury, Stories & Trends — Curated for You","Fashion, beauty, home, games and the stories America is talking about — all in one elegant place.");
  var featured = ARTICLES.slice().sort(byCatOrder).slice(0,3);
  var f = featured[0];
  $("#heroSection").innerHTML =
    '<a class="hero-feature" href="'+articlePath(f)+'" data-article="'+f.id+'">'+imgTag(f.image, f.title, null, {w:1200,h:750,eager:true})
    + '<div class="hero-text"><span class="pill">'+esc(f.category)+' · Featured</span><h2>'+esc(f.title)+'</h2><p>'+esc(f.excerpt)+'</p><span class="read-more">Read the story →</span></div></a>'
    + '<div class="hero-side">' + featured.slice(1).map(function(a){
        return '<a class="hero-mini" href="'+articlePath(a)+'" data-article="'+a.id+'">'+imgTag(a.image, a.title, null, {w:400,h:367})+'<div><span class="pill">'+esc(a.category)+'</span><h3>'+esc(a.title)+'</h3><p>'+esc(a.date)+' · '+esc(a.readTime)+'</p></div></a>';
      }).join("") + '</div>';
  bindCards($("#heroSection"));
  $("#categoryGrid").innerHTML = CAT_ORDER.map(function(c){
    var n = ARTICLES.filter(function(a){ return a.category===c; }).length;
    return '<a class="cat-card" href="'+catURL(c)+'" data-cat="'+escAttr(c)+'">'+imgTag(CATEGORIES[c].img, c+" articles on Aurelia Luxe", null, {w:700,h:438})
      + '<span class="cat-info"><span class="cat-count">'+n+' stories</span><h3>'+esc(c)+'</h3><p>'+esc(CATEGORIES[c].desc)+'</p></span></a>';
  }).join("");
  $("#categoryGrid").querySelectorAll("[data-cat]").forEach(function(el){
    el.addEventListener("click", function(e){ if(e.metaKey||e.ctrlKey||e.shiftKey||e.altKey||e.button) return; e.preventDefault(); openCategory(el.getAttribute("data-cat")); });
  });
  var trending = ARTICLES.slice().sort(byCatOrder);
  renderGrid($("#trendingGrid"), trending);
  $("#feedCount").textContent = ARTICLES.length + " editor-picked stories, fresh guides every day.";
  var mr = $("#mostReadGrid");
  if(mr){
    var picks = ARTICLES.slice().sort(byCatOrder).slice(0,6);
    mr.innerHTML = picks.map(function(a){
      return '<a href="'+articlePath(a)+'" data-article="'+a.id+'"><div><span>'+esc(a.category)+'</span><h3>'+esc(a.title)+'</h3></div></a>';
    }).join("");
    bindCards(mr);
  }
  var cs = $("#categorySections");
  if(cs){
    cs.innerHTML = CAT_ORDER.map(function(c){
      var list = ARTICLES.filter(function(a){ return a.category===c; }).sort(function(a,b){ return b.id-a.id; }).slice(0,3);
      if(!list.length) return "";
      return '<section class="section"><div class="cat-section-head"><h2>'+esc(c)+'</h2>'
        + '<a href="'+catURL(c)+'" data-cat="'+escAttr(c)+'">View All →</a></div>'
        + '<div class="article-grid">' + list.map(cardHTML).join("") + '</div></section>';
    }).join("");
    bindCards(cs);
    cs.querySelectorAll("[data-cat]").forEach(function(el){
      el.addEventListener("click", function(e){ if(e.metaKey||e.ctrlKey||e.shiftKey||e.altKey||e.button) return; e.preventDefault(); openCategory(el.getAttribute("data-cat")); });
    });
  }
  var foot = $("#footerCats"); foot.innerHTML = CAT_ORDER.map(function(c){ return '<li><a href="'+catURL(c)+'" data-cat="'+escAttr(c)+'">'+esc(c)+'</a></li>'; }).join("");
  foot.querySelectorAll("[data-cat]").forEach(function(el){ el.addEventListener("click", function(e){ if(e.metaKey||e.ctrlKey||e.shiftKey||e.altKey||e.button) return; e.preventDefault(); openCategory(el.getAttribute("data-cat")); }); });
}

function openCategory(cat){
  if(!CATEGORIES[cat]) return;
  setBannerTag("h1");
  setSEO(null, cat);
  dockSidebarAd();
  syncCategoryURL(cat);
  applyTheme(cat);
  setBanner(cat, CATEGORIES[cat].banner, CATEGORIES[cat].desc);
  $("#catEyebrow").textContent = cat + " · " + CATEGORIES[cat].banner;
  $("#catTitle").textContent = cat;
  $("#catDesc").textContent = CATEGORIES[cat].desc;
  renderGrid($("#categoryGridArticles"), ARTICLES.filter(function(a){ return a.category===cat; }).sort(function(a,b){ return b.id - a.id; }));
  showView("categoryView");
  document.querySelectorAll(".main-nav a").forEach(function(a){ a.classList.toggle("active", a.getAttribute("data-cat")===cat); });
}

function openArticle(id){
  var a = ARTICLES.find(function(x){ return x.id===id; }); if(!a) return;
  setBannerTag("p");
  setSEO(a);
  applyTheme(a.category);
  setBanner(a.category, CATEGORIES[a.category].banner, CATEGORIES[a.category].desc);
  $("#artCat").textContent = a.category;
  $("#artTitle").textContent = a.title;
  $("#artDate").textContent = a.date; $("#artRead").textContent = a.readTime;
  var im = $("#artImage"); im.src = a.image; im.alt = a.title;
  im.onerror = function(){ this.onerror=null; this.src=FALLBACK_IMG; };
  var html = '<p class="lead"><strong>'+esc(a.excerpt)+'</strong></p><p>'+esc(a.intro||"")+'</p>';
  a.sections.forEach(function(s, i){
    html += '<h2>'+esc(s.h)+'</h2>';
    if(s.image){ html += '<figure>'+imgTag(s.image, s.caption||s.h, null, {w:900,h:506})+'<figcaption>'+esc(s.caption||s.h)+'</figcaption></figure>'; }
    html += '<p>'+esc(s.text)+'</p>';
    if(s.bullets && s.bullets.length){ html += '<ul>' + s.bullets.map(function(b){ return '<li>'+esc(b)+'</li>'; }).join("") + '</ul>'; }
  });
  html += '<p class="art-more">More to read: <a href="'+catURL(a.category)+'">'+esc(a.category)+' articles</a> · <a href="articles.html">All Aurelia Luxe articles</a></p>';
  /* Dock the ad out of the article first: setting innerHTML below would
     destroy it if it is still inside #artBody from a previous article. */
  dockSidebarAd();
  $("#artBody").innerHTML = html;
  /* Then move the same single ad node into the middle of this article. */
  moveSidebarAdIntoArticle();
  var related = ARTICLES.filter(function(x){ return x.category===a.category && x.id!==a.id; }).slice(0,6);
  if(related.length < 6){ related = related.concat(ARTICLES.filter(function(x){ return x.category!==a.category && x.id!==a.id; }).slice(0, 6-related.length)); }
  renderGrid($("#relatedGrid"), related);
  showView("articleView");
  syncArticleURL(id);
}

function doSearch(q){
  setBannerTag("h1");
  setSEO(null);
  dockSidebarAd();
  q = q.trim().toLowerCase();
  if(!q){ renderHome(); showView("homeView"); return; }
  var hits = ARTICLES.filter(function(a){
    return (a.title+" "+a.excerpt+" "+a.category+" "+a.intro).toLowerCase().indexOf(q) !== -1;
  });
  $("#searchTitle").textContent = 'Results for "' + q + '"';
  $("#searchMeta").textContent = hits.length + (hits.length===1 ? " story found" : " stories found");
  renderGrid($("#searchGrid"), hits);
  showView("searchView");
}

/* Modal pages */
var PAGES = {
  contact: '<h2>Contact Us</h2><p>We love hearing from our readers. Send us a story tip, a collaboration idea or a correction — the Editorial Team replies within a few business days.</p><p><strong>Editorial email:</strong> <a href="mailto:hello@aurelialuxe.com">hello@aurelialuxe.com</a></p><form class="contact-form" onsubmit="event.preventDefault(); this.innerHTML=\'<p><strong>Thank you!</strong> Your message has been noted. The Editorial Team will get back to you soon.</p>\';"><input type="text" placeholder="Your name" required><input type="email" placeholder="Your email" required><input type="text" placeholder="Subject"><textarea rows="5" placeholder="Your message…" required></textarea><button class="btn" type="submit">Send Message</button></form><p class="form-note">This form is a demo layout for GitHub Pages (static hosting). Connect it to a form service such as Formspree to receive real messages.</p>',
  privacy: '<h2>Privacy Policy</h2><p><em>Last updated: December 2026</em></p><p>Aurelia Luxe ("we", "us") respects your privacy. This policy explains what information we collect and how we use it.</p><h3>Information We Collect</h3><ul><li>Information you provide directly, such as your name and email when you contact us.</li><li>Automatically collected data, such as pages visited, browser type and approximate location, collected through analytics and cookies.</li></ul><h3>Cookies &amp; Advertising</h3><p>We may use cookies to remember your preferences and to measure traffic. Third-party vendors, including Google, may use cookies to serve ads based on your prior visits to this or other websites. Google\'s use of advertising cookies enables it and its partners to serve ads to you based on your visit. You may opt out of personalized advertising by visiting Google Ads Settings (adssettings.google.com) or www.aboutads.info/choices. We do not sell your personal information.</p><h3>Third-Party Services</h3><p>We may embed content or links from third parties (for example, image providers). Those services have their own privacy policies.</p><h3>Children\'s Privacy</h3><p>Our content is intended for readers aged 16 and older. We do not knowingly collect personal information from children under 13.</p><h3>Your Rights</h3><p>You may request access to, correction of, or deletion of your personal information by emailing hello@aurelialuxe.com.</p><h3>Changes</h3><p>We may update this policy from time to time; the updated date above will change accordingly.</p>',
  disclaimer: '<h2>Disclaimer</h2><p><em>Last updated: December 2026</em></p><h3>Editorial Content</h3><p>Articles on Aurelia Luxe are written for general information and entertainment. Reddit story articles are paraphrased from popular community discussions, with names and identifying details changed to protect privacy.</p><h3>Affiliate Disclosure</h3><p>Some links on this site may be affiliate links. If you buy through them, we may earn a small commission at no extra cost to you. This does not affect our editorial opinions.</p><h3>Health, Beauty &amp; Wellness</h3><p>Beauty, skincare, hair and weight-loss content is general information only and is not medical advice. Always consult a qualified professional before starting a new skincare routine, diet, supplement or exercise program, especially if you have a medical condition, are pregnant, or take medication. Results vary from person to person.</p><h3>Entertainment &amp; Games</h3><p>Game reviews and rankings reflect the Editorial Team\'s opinions at the time of writing and may change with updates and patches.</p><h3>No Guarantees</h3><p>We make no guarantees about results, earnings or outcomes from following any advice on this site. Use the information at your own discretion.</p>'
};
function openPage(name){
  $("#modalContent").innerHTML = PAGES[name] || "";
  $("#pageModal").hidden = false; document.body.style.overflow = "hidden";
}
function closeModal(){ $("#pageModal").hidden = true; document.body.style.overflow = ""; }

document.addEventListener("DOMContentLoaded", function(){
    var deepLink = /[?&]article=(\d+)/.exec(location.search || "");
  var catLink = /[?&]category=([^&]+)/.exec(location.search || "");
  captureSidebarAdHome();
  renderHome();
  if(deepLink && ARTICLES.some(function(x){ return x.id === +deepLink[1]; })){ openArticle(+deepLink[1]); }
  else if(catLink){ try{ openCategory(decodeURIComponent(catLink[1].replace(/\+/g," "))); }catch(e){} }
  document.querySelectorAll("[data-nav='home']").forEach(function(el){
    el.addEventListener("click", function(e){ if(e.metaKey||e.ctrlKey||e.shiftKey||e.altKey||e.button) return; e.preventDefault(); renderHome(); showView("homeView"); });
  });
  document.querySelectorAll(".main-nav [data-cat]").forEach(function(el){
    el.addEventListener("click", function(e){ if(e.metaKey||e.ctrlKey||e.shiftKey||e.altKey||e.button) return; e.preventDefault(); openCategory(el.getAttribute("data-cat")); });
  });
  $("#backHomeBtn").addEventListener("click", function(){ renderHome(); showView("homeView"); });
  $("#backFromArticleBtn").addEventListener("click", function(){ renderHome(); showView("homeView"); });
  $("#clearSearchBtn").addEventListener("click", function(){ $("#searchInput").value=""; renderHome(); showView("homeView"); });
  $("#searchInput").addEventListener("input", function(e){ doSearch(e.target.value); });
  document.querySelectorAll("[data-page]").forEach(function(el){
    el.addEventListener("click", function(e){ e.preventDefault(); openPage(el.getAttribute("data-page")); });
  });
  $("#modalClose").addEventListener("click", closeModal);
  $("#pageModal").addEventListener("click", function(e){ if(e.target.id==="pageModal") closeModal(); });
  document.addEventListener("keydown", function(e){ if(e.key==="Escape") closeModal(); });
  $("#menuToggle").addEventListener("click", function(){
    var nav = $("#mainNav"); nav.classList.toggle("open");
    this.setAttribute("aria-expanded", nav.classList.contains("open"));
  });
  // Close the mobile menu whenever a nav link is tapped, so the menu does not stay open over the content
  document.querySelectorAll(".main-nav a").forEach(function(el){
    el.addEventListener("click", function(){
      $("#mainNav").classList.remove("open");
      $("#menuToggle").setAttribute("aria-expanded", "false");
    });
  });
});
})();
