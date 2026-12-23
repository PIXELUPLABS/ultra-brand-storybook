(function(){
"use strict";
/* Ultra.sh brand guidelines. Content comes from the Ultra.sh Figma file (Brand direction page) and the
   Ultra.sh website build; everything the Figma file does not cover (clearspace, colourways, contrast,
   the type ladder, voice, emails, tokens, AI files) is written here for V1. Every guideline page is drawn
   natively below; renders and mockups are files under assets/. */
const LOGO=window.ULTRA_LOGO, GLYPH=window.ULTRA_GLYPHS;
const FIGMA_FILE="https://www.figma.com/design/kJl0PIyLjbS1OLZd6T8baq/-For-Work--Ultra.sh";
const WEBSITE_URL="https://pixeluplabs.github.io/ultra-sh-website/";

/* ---------- brand data ---------- */
const COLOURS=[
  {g:"Core",items:[["Lime","#D0EF0E","Signal: highlights, CTAs, the pattern"],["Black","#000000","Primary surface"],["Cream","#ECEDE1","Light surface"],["Light","#F2F2F2","Logo tiles, paper"]]},
  {g:"Supporting",items:[["White","#FFFFFF","Type on Black"],["Ink","#010101","Type on light surfaces"],["Steel","#676767","Second half of a headline"],["Olive","#A5BA21","Lime’s stand-in on light surfaces"]]},
  {g:"Greys",items:[["Graphite","#111111","Cards on Black"],["Panel","#2B2B2B","Tags and fields on Black"],["Silver","#CFCFCF","Hardware, disabled states"],["Fog","#D9D9D9","Ghosted parts in diagrams"]]}
];
const HAIRLINES=[["Hairline on Black","rgba(255, 255, 255, 0.2)","#000000"],["Hairline on light","rgba(0, 0, 0, 0.14)","#ECEDE1"]];
const LADDER=[
  ["display","Display","Bounded Medium",120,"95%","-5%",1],
  ["headline","Headline","Bounded Medium",56,"110%","-4%",1],
  ["title","Card title","Bounded Medium",24,"110%","-2%",1],
  ["lead","Lead","Geist Regular",22,"150%","-1%",0],
  ["body","Body","Geist Regular",16,"150%","0%",0],
  ["small","Small","Geist Regular",14,"145%","0%",0],
  ["eyebrow","Eyebrow","Geist Regular",12,"100%","+2%",1],
  ["label","Data label","Geist Mono Regular",12,"133%","0%",1],
  ["micro","Micro tag","Geist Mono Regular",10,"130%","+4%",1]
];
const SAMPLE={display:"Ultra.sh",headline:"Sandboxes built for agents.",title:"Every agent gets its own machine",
  lead:"Sandboxes for AI agents and GitHub Actions runners for CI. Full Linux machines that fork, stop and resume in seconds, billed by the second.",
  body:"Each sandbox is a full Linux machine with SSH: run Docker, databases and cron inside. Snapshot it, fork it into identical copies, or stop it and pay only for the disk.",
  small:"Add runs-on: ultra to a GitHub Actions job and pay only for the minutes it runs.",eyebrow:"Why Ultra",label:"4 vCPU · 8 GB · Billed per second",micro:"1°17′N 103°50′E"};
const FONT_FILES=[["Bounded-Variable.ttf","assets/fonts/Bounded-Variable.ttf"],["Bounded-OFL.txt","assets/fonts/Bounded-OFL.txt"],["Geist-Variable.ttf","assets/fonts/Geist-Variable.ttf"],["GeistMono-Variable.ttf","assets/fonts/GeistMono-Variable.ttf"],["Geist-OFL.txt","assets/fonts/Geist-OFL.txt"]];
/* motion on six gallery mockups, drawn over the still image. Regions are % of the image: [x, y, w, h].
   float: the illustration is cut out and drifts (its spot underneath is filled with the background colour);
   glow: a Lime pulse inside the floating cut; card: a Problem card's illustration redrawn live in SVG
   (js/problem-cards.js) over its own area; flicker: the light box dims and recovers;
   tubes: only the tubes stutter, each a band given as four % corners [x,y, x,y, x,y, x,y];
   glitch: slices of the sign's screen jump sideways in short bursts, clipped to the screen. */
const MOCK_FX={
  "inference-carousel":{card:["gpu",[28.25,20,41.75,69],"#000"]},
  "problem-unwatched":{card:["unwatched",[0,7.21,99.8,64.41]]},
  "problem-oversold":{card:["oversold",[0,7.21,99.81,64.41]]},
  "neon-box":{tubes:[[21.09,54.23,83.59,28.99,83.59,34.15,21.09,59.39],[21.09,64.32,83.59,34.74,83.59,39.91,21.09,69.48]]},
  "floor-lightbox":{flicker:2},
  "desk-sign":{glitch:[12.66,35.97,74.53,10.2]}
};
const cropBg=(id,[x,y,w,h])=>`background-image:url(assets/mockups/thumb/${id}.webp);background-size:${(1e4/w).toFixed(3)}% ${(1e4/h).toFixed(3)}%;background-position:${(x/(100-w)*100).toFixed(3)}% ${(y/(100-h)*100).toFixed(3)}%`;
const fxBox=([x,y,w,h])=>`left:${x}%;top:${y}%;width:${w}%;height:${h}%`;
function mockFx(id){const f=MOCK_FX[id];if(!f)return"";let o="";
  if(f.float){const [x,y,w,h,bg]=f.float,r=[x,y,w,h];let g="";
    if(f.glow){const [gx,gy,gw,gh]=f.glow;g=`<i class="fx-glow" style="left:${((gx-x)/w*100).toFixed(2)}%;top:${((gy-y)/h*100).toFixed(2)}%;width:${(gw/w*100).toFixed(2)}%;height:${(gh/h*100).toFixed(2)}%"></i>`}
    o+=`<i class="fx-hole" style="${fxBox(r)};background:${bg}"></i><i class="fx-float" style="${fxBox(r)};${cropBg(id,r)}">${g}</i>`}
  if(f.glitch){const r=f.glitch;o+=`<i class="fx-glbox" style="${fxBox(r)}">${[1,2,3].map(n=>`<i class="fx-gl fx-gl${n}" style="${cropBg(id,r)}"></i>`).join("")}</i>`}
  if(f.tubes)o+=`<i class="fx-tubes">${f.tubes.map((p,n)=>`<i class="fx-tube fx-tube${n+1}" style="clip-path:polygon(${[0,2,4,6].map(k=>p[k]+"% "+p[k+1]+"%").join(",")})"></i>`).join("")}</i>`;
  if(f.card){const [k,r,bg]=f.card;o+=`<i class="fx-card" data-card="${k}" style="${fxBox(r)}${bg?";background:"+bg:""}"></i>`}
  if(f.flicker)o+=`<i class="fx-dim fx-dim${f.flicker}"></i>`;
  return o?`<span class="fx" aria-hidden="true">${o}</span>`:""}
/* social headers (7.2): [id, name], each exported at both platform sizes */
const BANNERS=[["rack","Rack field"],["spec","Spec grid"],["lime","Lime field"]];
const BANNER_SIZES=[["X header",1500,500],["LinkedIn banner",1584,396]];
const bannerFile=(id,w,h)=>`ultra-banner-${id}-${w}x${h}.png`;
async function zipBanners(z){for(const [id] of BANNERS)for(const [,w,h] of BANNER_SIZES)z.file(bannerFile(id,w,h),await fetchBlob(`assets/banners/${bannerFile(id,w,h)}`))}
const MOCKUPS=[
  ["office-glazing","Office glazing",1955,1303],["t-shirt","T-shirt",1024,1280],["street-poster","Street poster",992,1300],
  ["wall-sign","Wall sign",1043,1303],["keycap","Keycap",1045,1303],["frosted-glass-sign","Frosted glass sign",731,1300],
  ["mobile","Mobile site",1300,1300],["tote-bag","Tote bag",1054,1317],["business-cards","Business cards",1045,1308],
  ["cap","Cap",1053,1316],["light-cube","Light cube",1526,1316],
  ["lightbox-sign","Lightbox sign",1681,1300],["desk-sign","Desk sign",733,1302],["neon-box","Neon light box",989,1316],
  ["floor-lightbox","Floor lightbox",1001,1301],["water-bottle","Water bottle",960,1279],["event-wall","Event wall",978,1303],["inference-carousel","Social carousel",2160,1350],
  ["suspend-fork","Product slide",2377,1337],["problem-oversold","Problem card · Oversold",516,680],["problem-unwatched","Problem card · Unwatched",511,680]
];
const LINE_ART=[["a1","Mainboard"],["a2","CPU"],["a3","Fan"],["a4","GPU"],["a5","Rack unit"],["b1","Power supply"],["b2","NVMe drive"],["b3","Network card"],["b4","Drive bay"],["b5","Switch"]];
const RAMP=["dot","slash","plus","cross-thin","cross-bold","square","ring-dot","target","blob","fill"];
const UI_GLYPHS=["hexagon","play","ring-cross","corner-dots","brackets","diamond","split-square","bars","chevrons","dot-grid"];

/* chapters and pages */
const CH=[
  {id:"home",n:"1.0",t:"Home",pg:"",pages:[["1.1","Overview",""],["1.2","Contents",""]]},
  {id:"logo",n:"2.0",t:"Logo",pg:"01",pages:[["2.1","Logo","02"],["2.2","Mark","03"],["2.3","Mark story","04"],["2.4","Construction & clearspace","05"],["2.5","Scalability","06"],["2.6","Colourways","07"],["2.7","Incorrect usage","08"]]},
  {id:"colour",n:"3.0",t:"Colour",pg:"09",pages:[["3.1","Brand palette","10"],["3.2","Neutrals & surfaces","11"],["3.3","Colour in use","12"],["3.4","Proportion & principles","13"],["3.5","Contrast","14"]]},
  {id:"typography",n:"4.0",t:"Typography",pg:"15",pages:[["4.1","Primary: Bounded","16"],["4.2","Secondary: Geist","17"],["4.3","Tertiary: Geist Mono","18"],["4.4","Type-setting","19"],["4.5","Headline treatments","20"],["4.6","Fallback fonts","21"]]},
  {id:"graphic-system",n:"5.0",t:"Graphic system",pg:"22",pages:[["5.1","Rack pattern","23"],["5.2","Glyph set","24"],["5.3","Line art","25"],["5.4","Data visualisation","26"],["5.5","Imagery","27"],["5.6","Layout & grid","28"]]},
  {id:"voice",n:"6.0",t:"Voice",pg:"29",pages:[["6.1","How Ultra sounds","30"],["6.2","Words we use","31"]]},
  {id:"in-action",n:"7.0",t:"Ultra in action",pg:"32",pages:[["7.1","Mockups","33–36"],["7.2","Social banners","37"],["7.3","Website","38"]]},
  {id:"resources",n:"8.0",t:"Resources",pg:"39",pages:[["8.1","Design files","40"],["8.2","Downloads","41"],["8.3","Email templates","42"],["8.4","Email signature","43"],["8.5","Patterns & glyphs","44"],["8.6","Design tokens","45"],["8.7","For AI tools","46"],["8.8","Prompt starters","47"]]}
];

/* ---------- copy ---------- */
const COPY={
  "1.1":["This book sets out how Ultra.sh looks, sounds and builds: the logo, colour, typography, the rack pattern and its glyphs, line art, data, voice, and the files to work with them.",
    "Ultra.sh runs sandboxes for AI agents and GitHub Actions runners for CI: full Linux machines that start, fork and stop in seconds, billed by the second. The identity follows the product: machines you can trust, drawn with precision and lit in one colour. Black does most of the work, Lime marks what matters, and every detail is there because a machine needs it.",
    "Version 1.0. Figures marked as sample data are illustrative; confirm them before anything ships."],
  "2.1":["The Ultra.sh logo pairs the mark in its tile with the wordmark. Use it wherever there is room: the site header, documents, signage, packaging and merch.",
    "The wordmark is drawn from Neue Haas Grotesk Display Medium and is artwork, not type. Never retype it; always start from the master files.",
    "ULTRA.SH set in capitals is a headline, not a logo. It can open a poster or a cover, but it never replaces the logo."],
  "2.2":["The mark is a U built from two servers and the link between them. It has two forms.",
    "In its tile, the U is knocked out of a solid square. This is the form inside the logo and the one for avatars, favicons and app icons.",
    "On its own, the U sits straight on a surface: embroidered on a cap, debossed on hardware, or Black on a Lime tile."],
  "2.3":["The mark tells the product story in three steps.",
    "Two servers stand side by side. One connection links them. Together they form one U, for Ultra.",
    "Every edge is either vertical or cut at 45°, the chamfer on the front of rack hardware. Keep that angle wherever the mark’s geometry is reused."],
  "2.4":["X is the side of the tile. The gap between tile and wordmark is X/4, and the wordmark’s cap height is 0.84X, centred on the tile.",
    "Keep at least X/4 clear on every side of the logo, and of the mark used alone. Nothing else enters that zone: no type, no edges, no other logos.",
    "Inside the tile, the U sits on an eight-unit grid, with 45° guides through every chamfer."],
  "2.5":["The logo holds its detail down to 24 px tall on screen and 8 mm in print. Below that, use the mark in its tile on its own.",
    "The mark in its tile works down to 16 px, which covers favicons and browser tabs."],
  "2.6":["The logo is one colour wherever possible: Black on Light or Cream, White on Black, Black on Lime.",
    "On dark apparel and signage, the tile may go Lime with a White wordmark. It is the only two-colour version.",
    "Never set the logo in Lime on Light, Cream or White. The contrast is too low to hold."],
  "2.7":["Keep the logo exactly as it is drawn. These are the mistakes to avoid; each one weakens recognition."],
  "3.1":["Ultra.sh is a black brand with one signal colour. Lime marks the thing that matters in a composition: the Ultra row in a benchmark, the call to action, the active part in a diagram.",
    "Black carries the dark surfaces; Cream and Light carry the light ones. Steel completes two-tone headlines, and Olive stands in for Lime on light surfaces, where Lime would disappear."],
  "3.2":["Surfaces step from Black through Graphite and Panel. On the light side, Cream is the page and Light is for tiles and paper.",
    "Hairlines separate everything: 20% White on dark surfaces, 14% Black on light ones. Lines are 1 px and solid; dashed lines are for guides in diagrams only."],
  "3.3":["Four surfaces cover almost every layout. Each has its own type colours and its own way of using Lime."],
  "3.4":["Across a body of work, aim for roughly 60% Black, 25% Cream and Light, 10% Lime and 5% greys. A single piece can be all Lime, like a poster or a tote bag, but then nothing else in it is Lime.",
    "Lime is for one moment per view. When everything glows, nothing does."],
  "3.5":["Check text against these pairs. Body text needs 4.5:1 and large headlines need 3:1.",
    "Lime on Cream, Light or White fails for every use, including icons."],
  "4.1":["Bounded is the primary typeface. Bounded Medium, set in capitals, carries every headline. It is wide and square-shouldered, like the front of a rack unit.",
    "Use it for headlines, card titles and big numbers. Never for body text, buttons or anything under 14 px.",
    "Bounded is free under the SIL Open Font License, so it ships in the font pack."],
  "4.2":["Geist is the secondary typeface. It does the explaining: body copy, descriptions, navigation and forms.",
    "Set it in sentence case at Regular. Use Medium for emphasis inside a paragraph, never Bold."],
  "4.3":["Geist Mono is the tertiary typeface, for everything a machine would print: labels, specs, prices, coordinates, indexes and button labels.",
    "Set it in capitals at 10 to 14 px. Numbers in tables use tabular figures."],
  "4.4":["The type ladder for web and print. Headlines tighten as they grow; labels open up as they shrink."],
  "4.5":["Ultra headlines have three signature moves.",
    "Two-tone: the claim in full colour, the twist in Steel.",
    "Bracket wordplay: a phrase written like code, with the key letters picked out. Use it on merch and social, never in the product.",
    "Coordinates and indexes: Geist Mono labels such as P/001, UN.01 and 1°17′N that make a layout read like a spec sheet."],
  "4.6":["When Bounded can’t load, fall back to Unbounded from Google Fonts, then Arial Black. Keep the capitals and the tight tracking.",
    "Geist falls back to Helvetica, then Arial. Geist Mono falls back to the system monospace: Menlo, then Consolas."],
  "5.1":["The pattern comes from servers stacked in a rack. Stripes echo the vents and perforated panels on the hardware, and the lines between blocks are the links that connect them.",
    "Glyphs get heavier as the field gets denser, and Lime blocks mark the busy nodes. Mono tags label each block like a rack position.",
    "Use the generator to make a field for any format, then download it as SVG or PNG."],
  "5.2":["Twenty glyphs on a 60-unit grid. The top row is the density ramp that builds the pattern, from a single dot to a solid block.",
    "The bottom row is for interface details: brackets open an eyebrow, chevrons close a link, the hexagon marks a list. Click any glyph to copy its SVG."],
  "5.3":["Hardware is drawn as exploded line art: each part lifted off the next, in hairlines, with Lime on the part doing the work.",
    "Callouts are Geist Mono capitals on thin leader lines. Draw on Black for the site and decks, on White for documents and print."],
  "5.4":["Charts follow the landing page. The benchmark rolls a fan out to each score, and Ultra’s fan keeps spinning in Lime. The calculator uses timeline sliders with a playhead, and the chosen size lights up in Lime.",
    "Ultra is the only highlighted element in a chart; every other provider stays grey. Values are set with tabular figures, labels in capitals.",
    "Both charts below are live: replay the benchmark, drag the sliders or pick a size. The figures are the landing page’s placeholders until Ultra confirms its own."],
  "5.5":["Just machines, lit well, with enough detail that you can see the craft.",
    "Photography and 3D renders show hardware and merch in a dark studio with one hard light. Lime is the only colour in the frame."],
  "5.6":["Strong grids, hairline rules and generous space keep each section in its own bay. Product and proof get room to breathe.",
    "Desktop layouts sit on a 12-column grid with 24 px margins. Each section opens with a 200 px label column under a hairline, and a headline set to the right.",
    "Sections change surface with a 45° notch: the chamfer from the mark."],
  "6.1":["Ultra sounds like the engineer who picks up when a host fails: direct, technical and calm.",
    "Say what the product does and what it doesn’t. Short sentences, real numbers, no hype."],
  "6.2":["Use the product’s own words, every time. They carry the positioning: sandboxes for agents, runners for CI, billed by the second."],
  "7.2":["Profile headers in three treatments: the rack field on Black, the spec grid on Black, and the glyph field on Lime. Each comes in two sizes, 1500 × 500 for X and 1584 × 396 for LinkedIn.",
    "Keep the headline clear of the profile photo, which covers the lower left on X and the left of the banner on LinkedIn. Upload the PNG at the size given; don't crop or rescale it."],
  "7.3":["The Ultra.sh homepage: the hero with its install box and glyph field, the CPU ranking, the feature tour, the price comparison, billing and plans, and the closing call to action. Scroll inside the frame, or open the live site to see it in motion."]
};

/* ---------- helpers ---------- */
const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)];
const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const slug=s=>s.toLowerCase().replace(/&/g,"and").replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"");
const hexToRgb=h=>{const n=parseInt(h.slice(1),16);return[n>>16&255,n>>8&255,n&255]};
function rgbToHsl([r,g,b]){r/=255;g/=255;b/=255;const mx=Math.max(r,g,b),mn=Math.min(r,g,b);let h=0,s=0;const l=(mx+mn)/2;
  if(mx!==mn){const d=mx-mn;s=l>.5?d/(2-mx-mn):d/(mx+mn);h=mx===r?(g-b)/d+(g<b?6:0):mx===g?(b-r)/d+2:(r-g)/d+4;h*=60}
  return[Math.round(h),Math.round(s*100),Math.round(l*100)]}
const fmtColor=(hex,f)=>{const rgb=hexToRgb(hex);if(f==="rgb")return`rgb(${rgb.join(", ")})`;if(f==="hsl"){const[h,s,l]=rgbToHsl(rgb);return`hsl(${h}, ${s}%, ${l}%)`}return hex};
const lum=hex=>{const c=hexToRgb(hex).map(v=>{v/=255;return v<=.03928?v/12.92:Math.pow((v+.055)/1.055,2.4)});return .2126*c[0]+.7152*c[1]+.0722*c[2]};
const contrast=(a,b)=>{const x=lum(a),y=lum(b);return(Math.max(x,y)+.05)/(Math.min(x,y)+.05)};
const isLight=hex=>lum(hex)>.3;
const svgOf=(key,fill,attrs="")=>LOGO[key].replace("<svg ",`<svg ${attrs} `).replace(/currentColor/g,fill||"currentColor");
const vbox=svg=>{const p=svg.match(/viewBox="([^"]+)"/)[1].trim().split(/\s+/).map(Number);return{w:p[2],h:p[3]}};
const glyphSvg=(name,fill,attrs="")=>GLYPH[name].replace("<svg ",`<svg ${attrs} `).replace(/currentColor/g,fill||"currentColor");
const ICON={dl:'<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M8 2v8M4.5 6.8 8 10.3l3.5-3.5M2.5 13.5h11"/></svg>',
  copy:'<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><rect x="5" y="5" width="8.5" height="8.5"/><path d="M11 5V2.5H2.5V11H5"/></svg>',
  arr:'<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M3 8h10M9 4l4 4-4 4"/></svg>',
  back:'<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M13 8H3M7 4 3 8l4 4"/></svg>',
  x:'<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="m3.5 3.5 9 9m0-9-9 9"/></svg>',
  ext:'<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M4.5 11.5 11.5 4.5M6 4.5h5.5V10"/></svg>',
  dice:'<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M13.5 8a5.5 5.5 0 1 1-1.6-3.9M13.5 2.5v3h-3"/></svg>'};
const dlBtn=(key,label,cls="")=>`<button class="btn ${cls}" data-dl="${key}">${ICON.dl}${esc(label)}</button>`;
const BTN_FILL='<i class="bf" aria-hidden="true"></i>', BTN_ICON='<i class="bi" aria-hidden="true"><i></i><i></i></i>';
const cta=label=>`<span class="cta">${BTN_FILL}${esc(label)}${BTN_ICON}</span>`;
const playHint=()=>`<span class="play-hint"><span class="h">Hover to play</span><span class="t">Tap to play</span></span>`;
function decorate(root=document){$$(".btn.solid",root).forEach(b=>{if(!b.querySelector(".bf")){b.insertAdjacentHTML("afterbegin",BTN_FILL);b.insertAdjacentHTML("beforeend",BTN_ICON)}})}

let toastT;
function toast(msg,sw){const t=$("#toast");t.innerHTML=(sw?`<i style="background:${sw}"></i>`:"")+esc(msg);t.classList.add("on");clearTimeout(toastT);toastT=setTimeout(()=>t.classList.remove("on"),1800)}
async function copyText(text,label,sw){let ok=false;try{await navigator.clipboard.writeText(text);ok=true}catch(e){const ta=document.createElement("textarea");ta.value=text;ta.setAttribute("readonly","");ta.style.cssText="position:fixed;opacity:0;top:0;left:0";document.body.appendChild(ta);ta.select();try{ok=document.execCommand("copy")}catch(_){}ta.remove()}
  toast(ok?`Copied ${label}`:"Copy failed. Select the value and copy it manually.",sw)}
/* On claude.ai the page runs sandboxed, so files are saved through the artifact's downloads capability;
   anywhere else (local preview, Vercel) a plain link download is used. */
const dlNS=(typeof window.claude==="object"&&window.claude&&typeof window.claude.use==="function")?window.claude.use("downloads").catch(()=>null):Promise.resolve(null);
async function saveFile(name,data){
  const ns=await dlNS;
  if(ns){try{await ns.save({filename:name,data});toast(`Downloaded ${name}`)}catch(e){const c=e&&e.code;if(c==="declined")return;toast(c==="rate_limited"?"A download prompt is already open":`Couldn't download ${name}`)}return}
  const blob=data instanceof Blob?data:new Blob([data]);const url=URL.createObjectURL(blob);const a=document.createElement("a");a.href=url;a.download=name;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),5000);toast(`Downloaded ${name}`);
}
async function fetchBlob(u){const r=await fetch(u);if(!r.ok)throw new Error(u);return r.blob()}
function rasterize(svg,width,bg){
  const vb=vbox(svg),pad=bg?Math.round(width*.14):0,W=width-2*pad,H=Math.round(W*vb.h/vb.w);
  const src=svg.replace(/<svg ([^>]*)>/,(m,a)=>`<svg ${a.replace(/\s(width|height)="[^"]*"/g,"")} width="${W}" height="${H}">`);
  return new Promise((res,rej)=>{const img=new Image();img.onload=()=>{const c=document.createElement("canvas");c.width=width;c.height=H+2*pad;const x=c.getContext("2d");if(bg){x.fillStyle=bg;x.fillRect(0,0,c.width,c.height)}x.drawImage(img,pad,pad,W,H);c.toBlob(b=>b?res(b):rej(new Error("Render failed")),"image/png")};img.onerror=()=>rej(new Error("SVG render failed"));img.src="data:image/svg+xml;charset=utf-8,"+encodeURIComponent(src)});
}

/* ---------- logo geometry, in logo units (viewBox 0 0 626.2 128) ----------
   X = 128 (the tile), the gap is X/4, the wordmark runs from 160 to 626.2 with its cap height centred on the tile */
const LK=LOGO.lockup.match(/<path[^>]*\/>/g), TILE_P=LK[0], WORD_P=LK[1];
const MARK_D=LOGO.mark.match(/ d="([^"]+)"/)[1];
const X=128, Q=32, WR=626.2, CT=10.375, BL=117.625;
const svgTag=(vb,label,inner,cls="dia")=>`<svg class="${cls}" viewBox="${vb}" xmlns="http://www.w3.org/2000/svg" ${label?`role="img" aria-label="${esc(label)}"`:'aria-hidden="true"'}>${inner}</svg>`;
const hatchDef=id=>`<defs><pattern id="${id}" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><line class="hatch-l" x1="0" y1="0" x2="0" y2="7"/></pattern></defs>`;
const vline=(x,y0,y1)=>`<line x1="${x}" y1="${y0}" x2="${x}" y2="${y1}"/>`, hline=(y,x0,x1)=>`<line x1="${x0}" y1="${y}" x2="${x1}" y2="${y}"/>`;
function span(x0,x1,y,label){const m=(x0+x1)/2,w=label.length*4+8;
  return`<g class="g-tick"><path d="M${x0} ${y-5}V${y+5}M${x1} ${y-5}V${y+5}M${x0} ${y}H${Math.max(x0,m-w)}M${Math.min(x1,m+w)} ${y}H${x1}"/></g><text class="g-lab" x="${m}" y="${y}" text-anchor="middle" dominant-baseline="central">${label}</text>`}
const twoTone=(tile,word)=>`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${WR} 128"><g fill="${tile}">${TILE_P}</g><g fill="${word}">${WORD_P}</g></svg>`;

function consLogo(){
  const vx=-80,vy=-70,W=WR+200,H=268,id="hz-logo";
  const sq=[[-Q,-Q],[WR,-Q],[-Q,X],[WR,X]];
  return svgTag(`${vx} ${vy} ${W} ${H}`,"Logo construction: X is the side of the tile; the gap is X/4; the wordmark cap height is 0.84X; clear space is X/4 on every side",
    hatchDef(id)+`<g class="g-lines">${[-Q,0,X,X+Q,WR,WR+Q].map(x=>vline(x,vy,vy+H)).join("")}${[-Q,0,CT,BL,X,X+Q].map(y=>hline(y,vx,vx+W)).join("")}</g>
     ${sq.map(([x,y])=>`<rect x="${x}" y="${y}" width="${Q}" height="${Q}" fill="url(#${id})"/>`).join("")}
     <rect class="g-zone" x="${-Q}" y="${-Q}" width="${WR+2*Q}" height="${X+2*Q}"/>
     <g fill="currentColor">${TILE_P}${WORD_P}</g>
     <g class="g-dim"><path d="M-48 0V${X}M-54 0H-42M-54 ${X}H-42"/><text x="-56" y="${X/2}" text-anchor="end" dominant-baseline="central">X</text>
       <path d="M${X} ${X+48}H${X+Q}M${X} ${X+42}V${X+54}M${X+Q} ${X+42}V${X+54}"/><text x="${X+Q/2}" y="${X+64}" text-anchor="middle" dominant-baseline="hanging">X/4</text>
       <path d="M${WR+48} ${CT}V${BL}M${WR+42} ${CT}H${WR+54}M${WR+42} ${BL}H${WR+54}"/><text x="${WR+58}" y="${(CT+BL)/2}" dominant-baseline="central">0.84X</text></g>
     ${span(-Q,0,-Q-14,"X/4")}${span(WR,WR+Q,-Q-14,"X/4")}`);
}
function consTile(){
  const S=128,k=[0,1,2,3,4,5,6,7,8],vx=-280,vy=-64,W=688,H=264;
  const diag=[-14.77,-60.96,62.62,16.54].map(c=>`<line x1="${vx}" y1="${vx+c}" x2="${vx+W}" y2="${vx+W+c}"/>`).join("");
  return svgTag(`${vx} ${vy} ${W} ${H}`,"Mark construction: the U on an eight-unit grid inside its tile, with 45 degree guides through every chamfer",
    `<g class="g-lines">${k.map(i=>vline(i*16,vy,vy+H)).join("")}${k.map(i=>hline(i*16,vx,vx+W)).join("")}</g>
     <g fill="currentColor">${TILE_P}</g>
     <g class="g-diag">${diag}</g>
     <g class="g-dim"><path d="M0 ${S+18}H${S}M0 ${S+13}V${S+23}M${S} ${S+13}V${S+23}"/><text x="${S/2}" y="${S+30}" text-anchor="middle" dominant-baseline="hanging">X = 8 units</text></g>`);
}
function clearMark(){
  const vx=-280,vy=-64,W=688,H=264,S=128,q=32,id="hz-mark";
  const sq=[[-q,-q],[S,-q],[-q,S],[S,S]];
  return svgTag(`${vx} ${vy} ${W} ${H}`,"Clear space around the mark used alone: X/4 on every side",
    hatchDef(id)+`<g class="g-lines">${[-q,0,S,S+q].map(x=>vline(x,vy,vy+H)).join("")}${[-q,0,S,S+q].map(y=>hline(y,vx,vx+W)).join("")}</g>
     ${sq.map(([x,y])=>`<rect x="${x}" y="${y}" width="${q}" height="${q}" fill="url(#${id})"/>`).join("")}
     <rect class="g-zone" x="${-q}" y="${-q}" width="${S+2*q}" height="${S+2*q}"/>
     <g fill="currentColor">${TILE_P}</g>${span(-q,0,S+q+14,"X/4")}${span(S,S+q,S+q+14,"X/4")}`);
}

/* 2.3 the mark story: two servers, one connection, one U (mark units, 124 x 124.2) */
const BLADE_L="M0 0H21.045L41.055 20.1825V124.2L0 82.9728Z";
const LINK="M41.055 82.9728H62.1V124.2H41.055Z";
const BLADE_R="M61.9274 0H83.1447L124.027 41.055V124.2H102.983L62.1 83.1459L61.9274 82.9728Z";
function storyBoard(){
  const fig=(inner,a,b)=>`<figure><svg viewBox="-12 -20 148 156" aria-hidden="true">${inner}</svg><figcaption>${a}<span>${b}</span></figcaption></figure>`;
  return`<div class="board story" data-play role="img" aria-label="The mark story: two servers stand side by side, one connection links them, together they form one U">
    ${fig(`<path class="s-blade s-a" d="${BLADE_L}"/><path class="s-blade s-b" d="${BLADE_R}"/><path class="s-ghost" d="${LINK}"/><rect class="s-lime" x="6" y="7" width="5" height="5"/><rect class="s-lime" x="68" y="7" width="5" height="5"/>`,"01 · Two servers","Standing side by side")}
    ${fig(`<path class="s-ghost" d="${BLADE_L}"/><path class="s-ghost" d="${BLADE_R}"/><path class="s-lime s-c" d="${LINK}"/>`,"02 · One connection","Linking them together")}
    ${fig(`<path class="s-blade" d="${MARK_D}"/><path class="s-trace" d="M20.5 -14V103.6H93V-14"/>`,"03 · One U","Together they form Ultra")}
    ${playHint()}</div>`;
}

/* 2.7 incorrect usage (logo units) */
const STRIKE=`<line x1="-40" y1="168" x2="666" y2="-40" stroke="#FF4D3A" stroke-width="5"/>`;
const gT=(fill,tr="",extra="")=>`<g fill="${fill}"${tr?` transform="${tr}"`:""}${extra}>${TILE_P}</g>`;
const gW=(fill,tr="",extra="")=>`<g fill="${fill}"${tr?` transform="${tr}"`:""}${extra}>${WORD_P}</g>`;
const MISUSE=[
  ["Wordmark retyped",gT("currentColor")+`<text x="160" y="96" font-family="Bounded, 'Arial Black', sans-serif" font-weight="500" font-size="74" letter-spacing="-4" fill="currentColor">ULTRA.SH</text>`],
  ["Mark without its tile",`<path fill="currentColor" transform="translate(2 2) scale(.998)" d="${MARK_D}"/>`+gW("currentColor")],
  ["Distorted proportions",`<g transform="translate(-30 30) scale(1.1 .55)">${gT("currentColor")}${gW("currentColor")}</g>`],
  ["Rotated",`<g transform="rotate(-9 313 64)">${gT("currentColor")}${gW("currentColor")}</g>`],
  ["Lime on a light surface",`<rect x="-60" y="-50" width="746" height="228" fill="#ECEDE1"/>`+gT("#D0EF0E")+gW("#D0EF0E")],
  ["Glow or shadow added",`<defs><filter id="mu-gl" x="-20%" y="-60%" width="140%" height="220%"><feGaussianBlur stdDeviation="9" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter></defs><g fill="#D0EF0E" filter="url(#mu-gl)">${TILE_P}${WORD_P}</g>`],
  ["Reordered elements",gW("currentColor","translate(-160 0)")+gT("currentColor","translate(498.2 0)")],
  ["Gradient fill",`<defs><linearGradient id="mu-gr" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="626" y2="0"><stop offset="0" stop-color="#D0EF0E"/><stop offset="1" stop-color="#1FB6FF"/></linearGradient></defs><g fill="url(#mu-gr)">${TILE_P}${WORD_P}</g>`],
  ["Outlined",`<g fill="none" stroke="currentColor" stroke-width="3">${TILE_P}${WORD_P}</g>`]
];
const WAYS=[
  ["Black on Light","Primary","#F2F2F2",svgOf("lockup","#010101")],
  ["White on Black","Reversed","#000000",svgOf("lockup","#FFFFFF")],
  ["Black on Lime","Signal","#D0EF0E",svgOf("lockup","#000000")],
  ["Black on Cream","Light pages","#ECEDE1",svgOf("lockup","#010101")],
  ["Lime tile, White wordmark","Apparel, signage","#000000",twoTone("#D0EF0E","#FFFFFF")],
  ["White on Panel","Product UI","#2B2B2B",svgOf("lockup","#FFFFFF")]
];

/* ---------- colour helpers ---------- */
const swatch=([n,h,r],cls="")=>`<button class="swb edge ${isLight(h)?"lt":""} ${cls}" style="--c:${h}" data-color="${h}" data-name="${esc(n)}" aria-label="Copy ${esc(n)} ${h}"><span class="sw-n">${esc(n)}</span><span class="sw-h">${h.toLowerCase()}</span><span class="sw-r">${esc(r)}</span></button>`;
const chipSw=([n,h,r],cls="")=>`<button class="acc ${cls}" style="--c:${h}" data-color="${h}" data-name="${esc(n)}" aria-label="Copy ${esc(n)} ${h}"><i></i><span class="sw-n">${esc(n)}</span><span class="sw-h">${h.toLowerCase()}</span><span class="sw-r">${esc(r)}</span></button>`;
const C=n=>COLOURS.flatMap(g=>g.items).find(i=>i[0]===n);
const G=n=>COLOURS.find(g=>g.g===n).items;
const eyebrow=t=>`<span class="eb">${esc(t)}</span>`;
const dd=(kind,html)=>`<div class="dd"><p class="dd-l ${kind}"><i></i>${kind==="do"?"Do":"Don’t"}</p>${html}</div>`;
const PAIRS=[["Lime","Black","Highlights, CTAs, big numbers"],["Black","Lime","Type on Lime surfaces"],["White","Black","Body and headlines on Black"],["Steel","Black","Second half of a headline, large only"],["Ink","Cream","Body and headlines on Cream"],["Steel","Cream","Captions, second half of a headline"],["Olive","Cream","Decorative only: brackets, rules"],["Lime","Cream","Never"],["Lime","White","Never"]];

/* ---------- 5.1 the rack pattern generator ---------- */
function mulberry(seed){return()=>{seed=(seed+0x6d2b79f5)|0;let t=Math.imul(seed^(seed>>>15),1|seed);t=(t+Math.imul(t^(t>>>7),61|t))^t;return((t^(t>>>14))>>>0)/4294967296}}
function vnoise(rnd,cols,rows,scale){
  const gw=Math.ceil(cols/scale)+2,gh=Math.ceil(rows/scale)+2,g=Array.from({length:gw*gh},()=>rnd()),sm=t=>t*t*(3-2*t);
  return(c,r)=>{const x=c/scale,y=r/scale,x0=Math.floor(x),y0=Math.floor(y),fx=sm(x-x0),fy=sm(y-y0),v=(i,j)=>g[j*gw+i];
    const a=v(x0,y0)+(v(x0+1,y0)-v(x0,y0))*fx,b=v(x0,y0+1)+(v(x0+1,y0+1)-v(x0,y0+1))*fx;return a+(b-a)*fy}}
const GEN_MODES={dark:["Lime on Black","#000000","#D0EF0E","#D0EF0E","#000000"],lime:["Black on Lime","#D0EF0E","#000000","#000000","#D0EF0E"],cream:["Black on Cream","#ECEDE1","#010101","#D0EF0E","#010101"]};
const GEN_DENSITY=[["Light",-.14],["Medium",0],["Dense",.14]];
let gen={seed:0x1CF6,mode:"dark",density:1};
/* symbol ids carry the colourway, so several fields on one page never borrow each other's colours */
const symDefs=(fg,p)=>RAMP.slice(0,9).map(n=>{const m=GLYPH[n].match(/viewBox="([^"]+)"[^>]*>([\s\S]*)<\/svg>/);return`<symbol id="${p}${n}" viewBox="${m[1]}">${m[2].replace(/currentColor/g,fg)}</symbol>`}).join("");
function patternSVG(o,W=1920,H=1080){
  const CS=32,cols=Math.floor(W/CS),rows=Math.floor(H/CS),rnd=mulberry(o.seed),[,bg,fg,blk,tagInk]=GEN_MODES[o.mode],bias=GEN_DENSITY[o.density][1];
  const n1=vnoise(rnd,cols,rows,10),n2=vnoise(rnd,cols,rows,3.5),pfx=`pg-${o.scope||"g"}-${o.mode}-`;
  const blocks=[];let tries=0;const nb=3+Math.floor(rnd()*3);
  while(blocks.length<nb&&tries++<300){const w=2+Math.floor(rnd()*6),h=2+Math.floor(rnd()*5),x=1+Math.floor(rnd()*(cols-w-2)),y=3+Math.floor(rnd()*(rows-h-5));
    if(blocks.some(b=>x<b.x+b.w+3&&x+w+3>b.x&&y<b.y+b.h+3&&y+h+3>b.y))continue;blocks.push({x,y,w,h})}
  const inB=(c,r)=>blocks.some(b=>c>=b.x&&c<b.x+b.w&&r>=b.y-1&&r<b.y+b.h);
  const heat=(c,r)=>{let h=0;for(const b of blocks){const dx=Math.max(b.x-c,0,c-(b.x+b.w-1)),dy=Math.max(b.y-r,0,r-(b.y+b.h-1)),d=Math.hypot(dx,dy);if(d<7)h=Math.max(h,1-d/7)}return h};
  let uses="",count=0;
  for(let r=1;r<rows-1;r++)for(let c=0;c<cols;c++){
    if(inB(c,r))continue;
    /* dense along the left edge and the top band, the way the rack fills from one side */
    const edge=Math.max(0,1-c/7)*.55+Math.max(0,1-r/4)*.18*(1-c/cols);
    let d=(.62*n1(c,r)+.38*n2(c,r)-.5)*1.7+.5+.55*heat(c,r)+edge-.34+bias;
    if(rnd()<.08||d<.1)continue;
    d=Math.max(0,Math.min(.999,(d-.1)/.8));
    const g=RAMP[Math.min(8,Math.floor(d*9))];count++;
    uses+=`<use xlink:href="#${pfx}${g}" x="${c*CS}" y="${r*CS}" width="${CS}" height="${CS}"/>`}
  const mono=`font-family="Geist Mono, ui-monospace, Menlo, monospace"`;
  const blks=blocks.map((b,i)=>{const lab=`B${String(i+1).padStart(2,"0")} ${b.w}×${b.h}`,tw=lab.length*7.6+12;
    return`<rect x="${b.x*CS+3}" y="${b.y*CS+3}" width="${b.w*CS-6}" height="${b.h*CS-6}" fill="${blk}"/><rect x="${b.x*CS+3}" y="${(b.y-1)*CS+9}" width="${tw}" height="18" fill="${fg}"/><text x="${b.x*CS+9}" y="${(b.y-1)*CS+22}" ${mono} font-size="12" fill="${tagInk}">${lab}</text>`}).join("");
  let hud="";for(let c=5;c<cols;c+=5)hud+=`<text x="${c*CS+CS/2}" y="20" ${mono} font-size="12" fill="${fg}" fill-opacity=".75" text-anchor="middle">${c}</text>`;
  const L=22,corner=`M8 ${8+L}V8H${8+L}M${W-8-L} 8H${W-8}V${8+L}M${W-8} ${H-8-L}V${H-8}H${W-8-L}M${8+L} ${H-8}H8V${H-8-L}`;
  const seedTxt=`SEED 0x${o.seed.toString(16).toUpperCase().padStart(4,"0")}`,act=`ACTIVE ${count}/${cols*(rows-1)}`;
  const tag=(x,y,t,anchor)=>{const tw=t.length*7.6+12,x0=anchor==="end"?x-tw:x;return`<rect x="${x0}" y="${y-14}" width="${tw}" height="20" fill="${fg}"/><text x="${x0+6}" y="${y}" ${mono} font-size="12" fill="${tagInk===fg?bg:(o.mode==="cream"?"#ECEDE1":tagInk)}">${t}</text>`};
  return`<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" role="img" aria-label="Rack pattern, ${GEN_MODES[o.mode][0]}"><defs>${symDefs(fg,pfx)}</defs><rect width="${W}" height="${H}" fill="${bg}"/>${uses}${blks}${hud}<path d="${corner}" fill="none" stroke="${fg}" stroke-width="2"/>${tag(W-40,52,seedTxt,"end")}${tag(W-40,H-30,act,"end")}<text x="40" y="${H-24}" ${mono} font-size="12" fill="${fg}" fill-opacity=".75">ULTRA.SH / RACK FIELD ${cols}×${rows-1}</text></svg>`;
}
function renderGen(){const s=$("#gen-stage");if(s)s.innerHTML=patternSVG(gen)}

/* ---------- artboards, one per guideline page ---------- */
const sampleCards={
  black:`<div class="uc black"><div class="uc-in">${eyebrow("Sandboxes")}<h4>A real machine. <span class="g">Not a container.</span></h4><p>Full Linux, billed by the second.</p>${cta("Start a sandbox")}</div><span class="vt"></span></div>`,
  cream:`<div class="uc cream"><div class="uc-in">${eyebrow("Calculator")}<h4>See what Ultra <span class="g">saves you.</span></h4><p>Per-second billing, flat minimum.</p>${cta("Run the numbers")}</div></div>`,
  lime:`<div class="uc lime"><div class="uc-in">${eyebrow("Annual saving")}<h4 class="big">$27,648</h4><p>Per year, vs the next provider. Sample data.</p></div></div>`,
  light:`<div class="uc light"><div class="uc-in">${eyebrow("CI")}<h4>Push. <span class="g">It runs.</span></h4><p>runs-on: ultra in any GitHub Actions job.</p>${cta("Read the docs")}</div></div>`
};
const BOARD={
  "2.1":()=>`<div class="board grid r169"><div class="b-center">${svgOf("lockup","currentColor",'class="b-logo" role="img" aria-label="The Ultra.sh logo: the mark in its tile beside the wordmark"')}</div></div>`,
  "2.2":()=>`<div class="board forms"><figure>${svgOf("badge","currentColor",'role="img" aria-label="The mark in its tile"')}<figcaption class="mlab">In its tile</figcaption></figure><figure>${svgOf("mark","currentColor",'role="img" aria-label="The mark on its own"')}<figcaption class="mlab">On its own</figcaption></figure></div>`,
  "2.3":()=>storyBoard(),
  "2.4":()=>`<div class="board">${consLogo()}</div><div class="board">${consTile()}</div><div class="board">${clearMark()}</div>`,
  "2.5":()=>{const S=[[64,"Size"],[48,"Size"],[32,"Size"],[24,"Minimum size"]];return`<div class="board scale">${S.map(([h,l])=>`<div class="sc-row"><span class="sc-logo" style="--h:${h}px">${svgOf("lockup","currentColor",`role="img" aria-label="Logo at ${h} px tall"`)}${svgOf("badge","currentColor",`role="img" aria-label="Mark in its tile at ${h} px"`)}</span><span class="mlab">${l} — ${h} px</span></div>`).join("")}<div class="sc-row"><span class="sc-logo" style="--h:16px">${svgOf("badge","currentColor",'role="img" aria-label="Mark in its tile at 16 px"')}</span><span class="mlab">Mark only, minimum — 16 px</span></div></div>`},
  "2.6":()=>`<div class="board ways">${WAYS.map(([n,r,bg,svg])=>`<figure><div class="way" style="background:${bg}">${svg.replace("<svg ",`<svg role="img" aria-label="${esc(n)}" `)}</div><figcaption><b>${esc(n)}</b><span>${esc(r)}</span></figcaption></figure>`).join("")}</div>`,
  "2.7":()=>`<div class="board misuse">${MISUSE.map(([c,inner])=>`<figure>${svgTag("-60 -50 746 228","Incorrect: "+c,inner+STRIKE,"")}<figcaption>${esc(c)}</figcaption></figure>`).join("")}</div>`,
  "3.1":()=>`<div class="board">
      <div class="pal-top"><div><div class="pal-row" style="--n:1">${swatch(C("Lime"))}</div><p class="pal-lab">Signal</p></div>
        <div><div class="pal-row" style="--n:3">${["Black","Cream","Light"].map(n=>swatch(C(n))).join("")}</div><p class="pal-lab">Surfaces</p></div></div>
      <div class="pal-acc"><p class="mlab">Supporting</p><div class="acc-row">${G("Supporting").map(c=>chipSw(c)).join("")}</div></div></div>`,
  "3.2":()=>`<div class="board">
      <div class="pal-row n4" style="--n:4">${["Black","Graphite","Panel","Steel"].map(n=>swatch(C(n))).join("")}</div><p class="pal-lab">Dark surfaces</p>
      <div class="pal-row n4" style="--n:4">${["Cream","Light","Silver","Fog"].map(n=>swatch(C(n))).join("")}</div><p class="pal-lab">Light surfaces</p>
      <div class="pal-acc"><p class="mlab">Hairlines · 1 px, solid</p><div class="acc-row">${HAIRLINES.map(([n,v,bg])=>`<button class="acc wide" style="--c:${bg}" data-copy="${esc(v)}" data-label="${esc(n)}"><i style="background:linear-gradient(${v},${v}) 0 50%/100% 1px no-repeat,${bg}"></i><span class="sw-n">${esc(n)}</span><span class="sw-h">${esc(v)}</span></button>`).join("")}</div></div></div>`,
  "3.3":()=>`<div class="board uses">
      <figure>${sampleCards.black}<figcaption><b>Black</b> · White, Steel, a Lime moment</figcaption></figure>
      <figure>${sampleCards.cream}<figcaption><b>Cream</b> · Ink, Steel, Olive</figcaption></figure>
      <figure>${sampleCards.lime}<figcaption><b>Lime</b> · Black only</figcaption></figure>
      <figure>${sampleCards.light}<figcaption><b>Light</b> · Ink, Steel, Olive</figcaption></figure></div>`,
  "3.4":()=>`<div class="board">
      <div class="ratio" role="img" aria-label="Colour proportion: 60% Black, 25% Cream and Light, 10% Lime, 5% greys"><span style="flex:60;background:#000;color:#fff">Black 60%</span><span style="flex:25;background:#ECEDE1;color:#010101">Cream + Light 25%</span><span style="flex:10;background:#D0EF0E;color:#000">Lime 10%</span><span style="flex:5;background:#676767;color:#fff">5%</span></div>
      <div class="ratio-l"><p><b>Black</b>Pages, cards, decks, hardware.</p><p><b>Cream and Light</b>Proof, pricing, documents.</p><p><b>Lime</b>One moment per view.</p><p><b>Greys</b>Panels, ghosted parts, captions.</p></div>
      <div class="princ">
      <section><h3>One Lime moment per view</h3><div class="pr-pair">
        ${dd("dont",`<div class="pc wide black"><h4 class="lt-lime">Push. It runs.</h4><span class="blk"></span><span class="vt"></span></div>`)}
        ${dd("do",`<div class="pc wide black"><h4>Push. <span class="g">It runs.</span></h4><span class="blk"></span></div>`)}</div></section>
      <div class="pr-two">
        <section><h3>No Lime type on light surfaces</h3><div class="pr-pair">
          ${dd("dont",`<div class="pc tall cream"><h4 class="lt-lime">Production ready.</h4><p>Sandboxes for agents, runners for CI.</p></div>`)}
          ${dd("do",`<div class="pc tall cream"><h4>Production ready.</h4><p>Sandboxes for agents, runners for CI.</p></div>`)}</div></section>
        <section><h3>Steel finishes the headline</h3><div class="pr-pair">
          ${dd("dont",`<div class="pc tall black"><h4><span class="g">Every agent gets a real machine.</span> Not a container.</h4></div>`)}
          ${dd("do",`<div class="pc tall black"><h4>Every agent gets a real machine. <span class="g">Not a container.</span></h4></div>`)}</div></section>
      </div></div></div>`,
  "3.5":()=>`<div class="board"><table class="ctab"><thead><tr><th>Pair</th><th>Ratio</th><th>WCAG</th><th class="use">Use</th></tr></thead><tbody>${PAIRS.map(([f,b,u])=>{const fh=C(f)[1],bh=C(b)[1],r=contrast(fh,bh),lvl=r>=7?"AAA":r>=4.5?"AA":r>=3?"AA large":"Fail";
      return`<tr><td><span class="smp" style="background:${bh};color:${fh}">Ultra</span> <span class="mlab" style="display:inline-block;margin-left:10px">${esc(f)} on ${esc(b)}</span></td><td class="num">${r.toFixed(2)}:1</td><td><span class="pass ${lvl==="Fail"?"no":"ok"}">${lvl}</span></td><td class="use">${esc(u)}</td></tr>`}).join("")}</tbody></table></div>`,
  "4.1":()=>`<div class="board grid spec"><p class="spec-big hd">Bounded</p><hr><p class="mlab">Primary · Bounded — variable, 200 to 900 · Medium (500) for headlines</p>
      <div class="wts" style="--n:8">${[200,300,400,500,600,700,800,900].map(w=>`<span class="hd" style="font-weight:${w}">Aa<small>${w}</small></span>`).join("")}</div>
      <p class="spec-set hd">ABCDEFGHIJKLMNOPQRSTUVWXYZ<br>0123456789 $%&amp;.,:;!?/[]()×</p></div>`,
  "4.2":()=>`<div class="board grid spec"><p class="spec-big sans">Geist</p><hr><p class="mlab">Secondary · Geist — variable, 100 to 900 · Regular (400) and Medium (500)</p>
      <div class="wts" style="--n:9">${[100,200,300,400,500,600,700,800,900].map(w=>`<span style="font-weight:${w}">Aa<small>${w}</small></span>`).join("")}</div>
      <p class="spec-set sans">ABCDEFGHIJKLMNOPQRSTUVWXYZ<br>abcdefghijklmnopqrstuvwxyz<br>1234567890!@#$%^&amp;*,;/{}[]()?!</p></div>`,
  "4.3":()=>`<div class="board grid spec"><p class="spec-big mono">Geist Mono</p><hr><p class="mlab">Tertiary · Geist Mono — variable · Regular (400) and Medium (500), capitals</p>
      <p class="spec-set mono">ABCDEFGHIJKLMNOPQRSTUVWXYZ<br>0123456789 [ ] / : _ · × ° ′ $</p>
      <p class="spec-mono">1°17′N 103°50′E · P/001 · UN.01 · 28.06/S · $1,920/MO · B04 4×5 · T+00:01:16:24</p></div>`,
  "4.4":()=>`<div class="board ts">${LADDER.map(r=>`<div class="ts-row"><div class="ts-spec"><p class="mlab">${esc(r[1])} — ${esc(r[2])}${r[6]?", capitals":""} | Size: ${r[3]} px | Leading: ${r[4]} | Tracking: ${r[5]}</p><button class="btn mini" data-copy="${esc(ruleCSS(r))}" data-label="${esc(r[1])} CSS">${ICON.copy}CSS</button></div><p class="ts-sample" style="${sampleStyle(r)}">${esc(SAMPLE[r[0]])}</p></div>`).join("")}</div>`,
  "4.5":()=>`<div class="board treat">
      <div class="tr black"><p class="mlab">01 · Two-tone</p><h4>Every agent gets a real machine. <span class="g">Not a container.</span></h4></div>
      <div class="tr black"><p class="mlab">02 · Bracket wordplay</p><p class="brk">dedicated_<em>[cores]</em>.<br>0_gb_<em>[sha]</em>red.<br>no_<em>[ex]</em>cuses.</p></div>
      <div class="tr cream"><p class="mlab">03 · Coordinates and indexes</p><div class="idx"><span>P/001<small>Problem cards</small></span><span>UN.01<small>Product pillars</small></span><span>1°17′N 103°50′E<small>Hero coordinates</small></span><span>[ 02 ]<small>Section index</small></span></div></div></div>`,
  "4.6":()=>`<div class="board grid fb"><p class="mlab">Display fallback | Arial Black, capitals</p><p class="fb-s" style="font-family:'Arial Black',Arial,sans-serif;text-transform:uppercase;letter-spacing:-.04em">Ultra CI/CD</p><hr>
      <p class="mlab">Text fallback | Helvetica, then Arial</p><p class="fb-s" style="font-family:Helvetica,Arial,sans-serif">AaBbCc12</p><hr>
      <p class="mlab">Data fallback | Menlo, then Consolas</p><p class="fb-s" style="font-family:Menlo,Consolas,monospace;font-size:9cqi">P/001 10G</p></div>`,
  "5.1":()=>`<div class="board gen"><div class="gen-stage" id="gen-stage"></div>
      <div class="gen-bar"><div class="row"><span class="lbl">Colour</span><span class="seg" role="group" aria-label="Pattern colour">${Object.entries(GEN_MODES).map(([k,v])=>`<button data-gen-mode="${k}" aria-pressed="${k===gen.mode}">${v[0]}</button>`).join("")}</span>
        <span class="lbl">Density</span><span class="seg" role="group" aria-label="Pattern density">${GEN_DENSITY.map(([l],i)=>`<button data-gen-density="${i}" aria-pressed="${i===gen.density}">${l}</button>`).join("")}</span></div>
        <div class="row"><button class="btn mini" data-gen="new">${ICON.dice}Regenerate</button><button class="btn mini" data-gen="svg">${ICON.dl}SVG</button><button class="btn mini" data-gen="png">${ICON.dl}PNG</button></div></div>
      <div class="ramp" aria-label="The density ramp, light to heavy">${RAMP.map(n=>`<span title="${n}">${glyphSvg(n,"currentColor",'aria-hidden="true"')}</span>`).join("")}</div></div>
      <figure class="ref"><img src="assets/art/rack-pattern.webp" alt="The rack pattern as drawn in Figma: Lime glyphs on Black with labelled Lime blocks" width="1440" height="800" loading="lazy" decoding="async"><figcaption class="mlab">Reference · the pattern as drawn in Figma</figcaption></figure>`,
  "5.2":()=>{const cell=(n,i)=>`<button class="glyph" data-glyph="${n}" aria-label="Copy the ${n} glyph SVG">${glyphSvg(n,"currentColor",'aria-hidden="true"')}<span>${String(i+1).padStart(2,"0")} ${n}</span></button>`;
    return`<div class="board"><div class="glyph-h"><p class="mlab">Density ramp · 01–10</p><p class="mlab">Light to heavy</p></div><div class="glyphs">${RAMP.map((n,i)=>cell(n,i)).join("")}</div>
      <div class="glyph-h" style="border-top:1px solid var(--line)"><p class="mlab">Interface · 11–20</p><p class="mlab">Eyebrows, lists, links</p></div><div class="glyphs">${UI_GLYPHS.map((n,i)=>cell(n,i+10)).join("")}</div></div>`},
  "5.3":()=>`<div class="la-bar"><span class="seg" role="group" aria-label="Line art background"><button data-la="dark" aria-pressed="${laTone==="dark"}">On Black</button><button data-la="light" aria-pressed="${laTone==="light"}">On White</button></span><span class="mlab">10 parts · 803 × 556</span></div>
      <div class="la ${laTone}" id="la-grid">${laGrid()}</div>`,
  "5.4":()=>`<div class="board lp">${lpPerf()}${lpCalc()}</div>
      <div class="dv-rules"><p><b>One highlight</b>Ultra is the only element in Lime or Olive.</p><p><b>Grey for the rest</b>Other providers sit in greys on Cream.</p><p><b>Tabular numbers</b>Values line up; units in capitals.</p><p><b>Hardware parts</b>Fans, ribbed tracks and playheads. No pies or 3D.</p></div>`,
  "5.5":()=>`<div class="board"><div class="img-grid">${[["light-cube","Light cube"],["keycap","Keycap"],["wall-sign","Wall sign"],["cap","Cap"]].map(([id,n])=>`<figure><img src="assets/mockups/thumb/${id}.webp" alt="${esc(n)}: an Ultra.sh product shot" loading="lazy" decoding="async"><figcaption>${esc(n)}</figcaption></figure>`).join("")}</div>
      <div class="img-rules"><div style="--c:var(--do)"><p class="mlab">Do</p><ul><li>A dark studio and one hard light</li><li>Close-ups where the machining shows</li><li>Real materials: anodised metal, perforated steel, matte black fabric</li><li>Lime as the only colour in frame</li></ul></div>
      <div style="--c:var(--dont)"><p class="mlab">Don’t</p><ul><li>Blue data-centre stock and server-room corridors</li><li>Glowing circuits, brains or abstract AI art</li><li>Smiling people looking at the camera</li><li>Lens flares, colour washes, a second accent colour</li></ul></div></div></div>`,
  "5.6":()=>layoutBoard(),
  "6.1":()=>`<div class="board voice">${[
      ["01","Plain and technical","Name the machine and the number: 4 vCPU, 8 GB, billed by the second. Specifics are the proof.","Billed by the second. <span class=\"g\">Not by the hour.</span>"],
      ["02","Honest about the cost","Say what people get and what they pay for: a full machine while it runs, only the disk while it is stopped.","Stop it. <span class=\"g\">Pay for the disk, not the CPU.</span>"],
      ["03","Short and sure","Headlines are claims, not questions. A full stop ends them; an exclamation mark never does.","Production ready. <span class=\"g\">Fairly priced.</span>"],
      ["04","Written for agents too","Agents are the main users. Write so an engineer can hand the page to a coding agent and it gets it right.","Your agent. <span class=\"g\">Its own machine.</span>"]
    ].map(([n,h,p,q])=>`<div class="vc"><span class="n">${n}</span><h3>${h}</h3><p>${p}</p><blockquote>${q}</blockquote></div>`).join("")}</div>`,
  "6.2":()=>`<div class="board"><table class="words"><thead><tr><th>We say</th><th>We don’t say</th><th>Why</th></tr></thead><tbody>${[
      ["Sandboxes","Containers, serverless functions, cloud VMs","Each sandbox is a full Linux machine; say so."],
      ["GitHub Actions runners, runs-on: ultra","Build minutes, CI credits","Name the line people paste into a workflow."],
      ["Fork from a snapshot","Clone, copy, duplicate","Use the product’s own verbs."],
      ["Stop and resume","Suspend, sleep, hibernate","One verb pair, every time."],
      ["4 vCPU · 8 GB, billed by the second","Unlimited, burstable, infinite scale","Say exactly what is reserved and how it is billed."],
      ["Built for agents","AI-powered, magical, next-gen","Say who uses it, not how exciting it is."],
      ["Per-second billing, flat plan minimum","Cheap, discount, deal","Fairly priced, not cheap."],
      ["Ultra.sh in running text","Ultra SH, UltraSH, ULTRA.SH in a sentence","Capitals belong to headlines."],
      ["A full stop on every headline","Exclamation marks, emoji","Confident, not loud."]
    ].map(r=>`<tr>${r.map(c=>`<td>${esc(c)}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`
};

/* 5.4 data visualisation: the landing page's CPU performance and calculator sections (Ultra.sh site,
   sections 04 and 05), ported with their markup and maths. Figures are the site's placeholders. */
const LP_PERF=[["Brezel",30.06,"grey"],["Ultra.sh",28.06,"lime",1],["Namespace",24.90,"grey-b"],["Daytona",21.52,"grey"],["microsandbox",21.34,"grey"],["Novita",20.16,"grey"],["Blaxel",18.03,"grey"],["Modal",15.48,"grey"]];
const LP_SIZES=[["Small",2,4,51,13,.018],["Default",4,8,51,26,.036],["Large",8,16,111,53,.072],["XLarge",16,32,251,146,.2]];
const LP_SESSIONS=[1,10,100,1000,10000,100000,1000000];
const LP_LENGTHS=[[.5,"30 min"],[1,"1 h"],[4,"4 h"],[8,"8 h"],[24,"24 h"],[240,"10 d"],[720,"30 d"]];
const LP_PEAKS=[10,50,100,250,500,1000,2000];
const LP_SLIDERS=[["sessions","Sessions / month",["1","10","100","1k","10k","100k","1M"]],["length","Session",["30m","1h","4h","8h","24h","10d","30d"]],["peak","Peak sandboxes at once",["10","50","100","250","500","1k","2k"]],["size","Per sandbox",["2","4","8","16"]]];
const LP_COMPARE=[["Ultra",1],["Cloudflare",3.35],["Modal",4],["Daytona",5.2],["Vercel",5.3]];
const LP_MIN=20, LP_MONTH=730, LP_VS=3.35;
let calcState={sessions:3,length:0,peak:1,size:0};
const lpEyebrow=(t,tone)=>`<p class="lp-eb"><img src="assets/ui/brackets-${tone}.svg" alt="" width="20" height="20"><span>${esc(t)}</span></p>`;
function lpPerf(){
  return`<section class="lsec perf" data-perf aria-label="CPU performance chart, as on the landing page">
    <div class="lsec__head"><div class="lsec__label">${lpEyebrow("CPU Performance","olive")}</div>
      <div class="lsec__heading lsec__heading--right"><h3 class="lp-display">Competitive<br><span class="dim">CPU speed.</span></h3></div></div>
    <div class="lsec__band"><div class="lsec__side lsec__side--split"><p class="lsec__cap">StarSling results<br>V8 Web Tooling Benchmark<br>4 vCPU · 8 GB at each provider</p>
      <div class="perf__foot"><p class="perf__note">V8 Web Tooling Benchmark on a 4 vCPU / 8 GB sandbox at each provider. Ultra: 28.06 runs per second, second fastest.</p><button class="lp-btn" type="button" data-perf-replay><i class="bf" aria-hidden="true"></i><span>Replay</span><i class="bi" aria-hidden="true"><i></i><i></i></i></button></div></div>
      <ol class="perf__chart" aria-label="V8 Web Tooling Benchmark, runs per second by provider">${LP_PERF.map(([n,v,fan,me],i)=>`<li class="prow${me?" prow--ultra":""}" style="--to:${(v/30.06*.85).toFixed(4)};--i:${i}"><p class="prow__name">${esc(n)}</p><div class="prow__bar"><span class="prow__track"></span><span class="prow__fill"></span><span class="prow__fan"><img src="assets/ui/fan-${fan}.svg" alt=""></span></div><p class="prow__val">${v.toFixed(2)}/s</p></li>`).join("")}</ol></div></section>`;
}
function lpCalc(){
  const s=calcState;
  return`<section class="lsec calc" data-calc aria-label="Savings calculator, as on the landing page">
    <div class="lsec__head"><div class="lsec__label">${lpEyebrow("Calculator","dark")}</div>
      <div class="lsec__heading"><h3 class="lp-display"><span class="ind"></span>See what Ultra<br>saves on your fleet<br><span class="dim">every year</span></h3></div></div>
    <div class="lsec__band"><div class="lsec__side"><p class="lsec__cap">Plan limits and included</p>
      <ul class="incl"><li>$20 plan = $20 of sandbox time for that month. It does not carry over.</li><li>100 to 2,000 sandboxes at once, by plan.</li><li>200 to 2,400 starts a day included, by plan.</li><li>Sandbox time billed per second, only while running.</li></ul></div>
      <div class="calc__content"><div class="calc__inputs">${LP_SLIDERS.map(([k,label,lbls])=>{const max=lbls.length-1;
        return`<div class="slider" data-slider="${k}"><p class="slider__label"><span>${esc(label)}</span><i class="info" aria-hidden="true">i</i></p><div class="slider__row"><div class="slider__ctl" style="--p:${(s[k]/max).toFixed(4)}">
          <span class="slider__lbls" aria-hidden="true">${lbls.map((l,i)=>`<i style="--x:${(i/max).toFixed(4)}"${i===s[k]?' class="is-on"':""}>${l}</i>`).join("")}</span><span class="slider__ruler" aria-hidden="true"></span><span class="slider__track" aria-hidden="true"><span class="slider__fill"></span></span>
          <img class="slider__head" src="assets/ui/playhead.svg" alt="" width="30" height="56"><input type="range" min="0" max="${max}" step="1" value="${s[k]}" data-calc-slider="${k}" aria-label="${esc(label)}"></div><p class="slider__out" data-out="${k}"></p></div></div>`}).join("")}</div>
        <div class="cmp" aria-live="polite">${LP_COMPARE.map(([n,k],i)=>`<div class="cmp__item${i?"":" cmp__item--ultra"}"><p class="cmp__name">${n}</p><div class="cmp__line"><span class="cmp__track">${i?"":`<i class="cmp__bar" style="--b:${(1/LP_COMPARE[LP_COMPARE.length-1][1]).toFixed(4)}"></i>`}</span><span class="cmp__cost" data-cost="${k}"></span><span class="cmp__x">${i?k.toFixed(1)+"x":""}</span></div></div>`).join("")}</div></div></div>
    <div class="lsec__band"><div class="lsec__side"><p class="lsec__cap">Sandbox sizes</p><p class="lsec__note">Billed per second.<br>XLarge on $100+ plans.</p></div>
      <div class="plans"><div class="plans__card"><table class="plans__table"><thead><tr><th scope="col">Size</th><th scope="col">vCPU</th><th scope="col">RAM</th><th scope="col">Disk</th><th scope="col">$/month</th></tr></thead><tbody>${LP_SIZES.map(([n,c,r,d,p],i)=>`<tr data-plan="${i}"${i===s.size?' class="is-on"':""}><th scope="row">${n}</th><td>${c}</td><td>${r} GB</td><td>${d} GB</td><td>$${p}</td></tr>`).join("")}</tbody></table></div>
        <div class="saving"><div class="saving__top"><p class="saving__label"><span>Annual saving</span><span class="saving__vs">vs Cloudflare</span></p><p class="saving__value"><b data-out="saving"></b><span>/ year</span></p><p class="saving__calc" data-out="formula"></p></div><p class="saving__fleet"><span data-out="fleet"></span><span class="saving__mo" data-out="ultraMo"></span></p></div></div></div></section>`;
}
const lpShort=n=>n>=1e6?n/1e6+"M":n>=1000?n/1000+"k":String(n);
const lpMoney=n=>"$"+Math.round(n).toLocaleString("en-US");
const lpCents=n=>"$"+(n<10?n.toFixed(2):Math.round(n).toLocaleString("en-US"));
function updateCalc(){
  const root=$("[data-calc]");if(!root)return;const s=calcState;
  const [name,vcpu,ram,,,rate]=LP_SIZES[s.size],n=LP_SESSIONS[s.sessions],[len,lenLabel]=LP_LENGTHS[s.length],peak=LP_PEAKS[s.peak];
  const capped=n*len>peak*LP_MONTH,cost=(capped?peak*LP_MONTH:n*len)*rate,ultra=Math.max(LP_MIN,cost),r=`$${rate.toFixed(3)}/h`;
  const outs={sessions:`${lpShort(n)} session${n===1?"":"s"}`,length:lenLabel,peak:`${lpShort(peak)} sandboxes`,size:`${vcpu} vCPU · ${ram} GB`,
    formula:(capped?`${peak.toLocaleString("en-US")} sandboxes × ${LP_MONTH} h × ${r} = ${lpCents(cost)}`:`${n.toLocaleString("en-US")} × ${lenLabel} × ${r} = ${lpCents(cost)}`)+(cost<LP_MIN?` · $${LP_MIN} plan minimum`:""),
    fleet:capped?`${lpShort(peak)} sandboxes all month on ${name}`:`${lpShort(n)} × ${lenLabel} on ${name}`,ultraMo:`${lpMoney(ultra)}/mo`,saving:lpMoney(ultra*(LP_VS-1)*12)};
  $$("[data-out]",root).forEach(el=>{if(outs[el.dataset.out]!=null)el.textContent=outs[el.dataset.out]});
  $$("[data-cost]",root).forEach(el=>el.textContent=`${lpMoney(ultra*parseFloat(el.dataset.cost))}/mo`);
  $$("[data-plan]",root).forEach(tr=>tr.classList.toggle("is-on",+tr.dataset.plan===s.size));
  $$("[data-slider]",root).forEach(w=>{const k=w.dataset.slider,inp=$("input",w),max=+inp.max;inp.value=s[k];$(".slider__ctl",w).style.setProperty("--p",(s[k]/max).toFixed(4));$$(".slider__lbls i",w).forEach((i,j)=>i.classList.toggle("is-on",j===s[k]))});
}

/* 5.3 line art */
let laTone="dark";
const laGrid=()=>LINE_ART.map(([k,n])=>`<figure><img src="assets/art/${laTone}-${k}.webp" alt="Exploded line art: ${esc(n)}" width="803" height="556" loading="lazy" decoding="async"><figcaption>${esc(n)}</figcaption></figure>`).join("");

/* 5.6 layout and grid: a section of the site on the 12-column grid */
function layoutBoard(){
  const W=1440,H=560,m=24,g=24,cw=(W-2*m-11*g)/12;
  const cols=Array.from({length:12},(_,i)=>`<rect class="col" x="${m+i*(cw+g)}" y="0" width="${cw}" height="420"/>`).join("");
  return`<div class="board lay"><svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Layout: a 12-column grid with 24 px margins; a 200 px label column under a hairline; the headline set right; a 45 degree notch into the next section">
    <rect width="${W}" height="${H}" fill="#000"/>${cols}
    <line x1="${m}" y1="70" x2="${W-m}" y2="70" stroke="rgba(255,255,255,.2)"/><line x1="${m+200}" y1="70" x2="${m+200}" y2="420" stroke="rgba(255,255,255,.2)"/>
    <text x="${m+10}" y="100" fill="#8c8c8c" font-family="Geist, sans-serif" font-size="13" letter-spacing=".5">[ ] PERFORMANCE</text>
    <text text-anchor="end" font-family="Bounded, 'Arial Black', sans-serif" font-weight="500" font-size="46" letter-spacing="-1.8" fill="#fff"><tspan x="${W-m-12}" y="150">SANDBOXES FOR AGENTS.</tspan><tspan x="${W-m-12}" y="202" fill="#676767">RUNNERS FOR CI.</tspan></text>
    ${[0,1,2].map(i=>{const x=m+200+24+i*((W-2*m-200-24)/3);return`<rect x="${x}" y="262" width="${(W-2*m-200-24)/3-24}" height="130" fill="none" stroke="rgba(255,255,255,.2)"/><rect x="${x+18}" y="282" width="40" height="40" fill="${i===1?"#D0EF0E":"#2B2B2B"}"/><text x="${x+18}" y="372" fill="#8c8c8c" font-family="Geist Mono, monospace" font-size="12">P/00${i+1}</text>`}).join("")}
    <path d="M0 ${H}V470H190L240 420H${W}V${H}Z" fill="#ECEDE1"/>
    <text x="${W-m-12}" y="520" text-anchor="end" font-family="Bounded, 'Arial Black', sans-serif" font-weight="500" font-size="30" letter-spacing="-1.2" fill="#010101">TRUSTED BY VISIONARY BRANDS <tspan fill="#676767">WORLDWIDE.</tspan></text>
    <g stroke="#D0EF0E" fill="none"><path d="M0 40H${m}M0 34V46M${m} 34V46"/><path d="M${m} 440H${m+200}M${m} 434V446M${m+200} 434V446"/><path d="M190 500L240 450" stroke-dasharray="4 4"/></g>
    <g fill="#D0EF0E" font-family="Geist Mono, monospace" font-size="12"><text x="${m+4}" y="30">24</text><text x="${m+100}" y="${H-104}" text-anchor="middle">200</text><text x="250" y="462">45°</text><text x="${W-m}" y="${H-14}" text-anchor="end" fill="#676767">12 COLUMNS · 24 PX GUTTER · 24 PX MARGIN</text></g>
  </svg></div>`;
}

/* ---------- type helpers ---------- */
const pct=v=>parseFloat(v)/100, lsEm=v=>(parseFloat(v)/100)+"em";
const isHead=r=>r[2].startsWith("Bounded");
const famCSS=r=>isHead(r)?'"Bounded", "Unbounded", "Arial Black", Arial, sans-serif':r[2].startsWith("Geist Mono")?'"Geist Mono", Menlo, Consolas, monospace':'"Geist", Helvetica, Arial, sans-serif';
const ruleCSS=r=>`font-family: ${famCSS(r)};\nfont-weight: ${isHead(r)?500:400};\nfont-size: ${r[3]}px;\nline-height: ${pct(r[4])};\nletter-spacing: ${lsEm(r[5])};${r[6]?"\ntext-transform: uppercase;":""}`;
const sampleStyle=r=>`font-family:${famCSS(r).replace(/"/g,"'")};font-weight:${isHead(r)?500:400};font-size:${r[3]>=40?`min(${r[3]}px,${(r[3]/8.6).toFixed(1)}cqi)`:r[3]+"px"};line-height:${pct(r[4])};letter-spacing:${lsEm(r[5])};${r[6]?"text-transform:uppercase;":""}${r[0]==="eyebrow"||r[0]==="label"||r[0]==="micro"?"color:var(--read);":""}`;

/* ---------- tools under the artwork ---------- */
let colorFmt="hex";
const fmtSeg=()=>`<span class="seg" role="group" aria-label="Copy format">${["hex","rgb","hsl"].map(f=>`<button data-fmt="${f}" aria-pressed="${f===colorFmt}">${f.toUpperCase()}</button>`).join("")}</span>`;
const logoTools=key=>`<div class="tools"><span class="tag">Master artwork</span><div class="btnrow">
  ${["black","white","lime"].map(cw=>`<button class="btn" data-logo="${key}|${cw}|svg">${ICON.dl}SVG, ${cw[0].toUpperCase()+cw.slice(1)}</button>`).join("")}
  <button class="btn" data-logo="${key}|black|png">${ICON.dl}PNG, Black</button><button class="btn" data-logo="${key}|white|png">${ICON.dl}PNG, White</button>
  <button class="btn" data-logo="${key}|black|copy">${ICON.copy}Copy SVG</button></div></div>`;
const fontTools=(name,desc)=>`<div class="tools"><span class="tag">Font files</span><div class="fontcard"><p><b>${esc(name)}</b>${esc(desc)}</p>${dlBtn("fonts","Download fonts","solid")}</div></div>`;

/* ---------- copy and page frames ---------- */
function paras(num){return(COPY[num]||[]).map(b=>`<p>${esc(b)}</p>`).join("")}
const metaRow=(num,chapter,pg)=>`<div class="meta"><span>${esc(num)}</span><span>${esc(chapter||"")}</span><span>Ultra.sh / Brand Guidelines<b>${pg?"P/"+esc(pg):""}</b></span></div>`;
/* full: the copy runs as a row above the artwork, and the artwork takes the whole width */
function guidePage(ch,[num,title,pg],extra="",copyExtra="",full=false){
  return`<section class="gp" id="p-${num}" data-sub="${num}">${metaRow(num,ch.t,pg)}
    <div class="gp-grid${full?" full":""}"><div class="gp-copy${full?" split":""}"><h2>${esc(title)}</h2>${full?`<div>${paras(num)}${copyExtra}</div>`:paras(num)+copyExtra}</div>
    <div class="gp-art">${BOARD[num]?BOARD[num]():""}${extra}</div></div></section>`;
}
function divider(ch,lead="",actions=""){
  const words=ch.t.split(" "),title=words.length>1?`${esc(words.slice(0,-1).join(" "))} <span class="g">${esc(words[words.length-1])}</span>`:esc(ch.t);
  return`<section class="divider">${metaRow(ch.n,"",ch.pg)}<div class="divider-in"><span class="tag">Chapter ${ch.n.replace(".0","")} · ${ch.pages.length} ${ch.pages.length===1?"page":"pages"}</span><h1>${title}</h1>${lead?`<p>${lead}</p>`:""}${actions?`<div class="btnrow">${actions}</div>`:""}</div><div class="vent" aria-hidden="true"></div></section>`;
}

/* ---------- pages ---------- */
function renderHome(){
  const groups=CH.filter(c=>c.id!=="home");
  /* the cover (Figma 2194:2116, 01 Hero), rebuilt full screen: the rack pattern behind, two Black bays
     (title top left, the geodesic node map bottom right), the title set live in Bounded */
  return`<section class="hero" aria-label="Ultra.sh brand guidelines cover">
    <div class="hero-frame"><div class="hero-stage"><div class="hero-bay hero-tl"><h1 class="hero-title">Ultra.sh</h1><p class="hero-lead">Sandboxes for AI agents and GitHub Actions runners for CI. Full Linux machines that fork, stop and resume in seconds, billed by the second.</p></div>
      <div class="hero-bay hero-br"><img class="hero-sphere" src="assets/hero-sphere.svg" alt="" width="920" height="780"></div></div>
    <div class="hero-cap" id="hero-cap"><span><b>Brand Guidelines</b> · Version 1.0 · 2026</span><span>US-2026-001</span></div></div>
  </section>
  <section class="gp" id="p-1.1" data-sub="1.1" style="margin-top:28px">${metaRow("1.1","Home","")}<div class="ov"><div><span class="tag">Introduction</span><h2 style="margin-top:18px">Machines <span class="g">for agents.</span></h2></div><div>${paras("1.1")}<div class="btnrow" style="margin-top:22px"><a class="btn solid" href="#/logo">Start with the logo</a>${dlBtn("kit","Download all assets")}</div>
    <div class="stats">${[["1s","Billing by the second, only while a sandbox runs"],["16","vCPU on the largest sandbox, with 32 GB of RAM"],["1 line","runs-on: ultra moves a GitHub Actions job"]].map(([b,s])=>`<div><b>${b}</b><span>${s}</span></div>`).join("")}</div></div></div></section>
  <section class="gp" id="p-1.2" data-sub="1.2">${metaRow("1.2","Home","")}<div class="toc"><div><span class="tag">Index</span><h2 style="margin-top:18px">Contents</h2></div><div class="toc-cols">${[groups.slice(0,4),groups.slice(4)].map(col=>`<div>${col.map(c=>`<div class="toc-group" style="margin-bottom:26px"><h3><span>${c.n.replace(".0","")}</span>${esc(c.t)}</h3>${c.pages.map(p=>`<a href="#/${c.id}/${p[0]}"><span>${esc(p[1])}</span><span>${esc(p[2])}</span></a>`).join("")}</div>`).join("")}</div>`).join("")}</div></div></section>`;
}
function renderChapter(ch){
  const P=ch.pages, p=n=>P.find(x=>x[0]===n);
  if(ch.id==="home")return renderHome();
  if(ch.id==="logo")return divider(ch,"The mark in its tile and the wordmark, how they are built, how much room they need, and the colours they come in.",dlBtn("logos","Download logo pack","solid"))+
    guidePage(ch,p("2.1"),logoTools("lockup"))+guidePage(ch,p("2.2"),logoTools("badge")+`<div class="tools" style="margin-top:8px"><div class="btnrow"><button class="btn" data-logo="mark|black|svg">${ICON.dl}The U on its own, SVG</button><button class="btn" data-logo="mark|lime|svg">${ICON.dl}The U in Lime, SVG</button></div></div>`)+
    guidePage(ch,p("2.3"))+guidePage(ch,p("2.4"))+guidePage(ch,p("2.5"))+guidePage(ch,p("2.6"))+guidePage(ch,p("2.7"));
  if(ch.id==="colour")return divider(ch,"A black brand with one signal colour.",`<button class="btn solid" data-copy-css>${ICON.copy}Copy palette as CSS</button>${dlBtn("tokens","Download tokens")}`)+
    guidePage(ch,p("3.1"),`<div class="tools"><div class="row"><span class="tag">Click a swatch to copy</span>${fmtSeg()}</div></div>`)+
    guidePage(ch,p("3.2"),`<div class="tools"><div class="row"><span class="tag">Click a swatch to copy</span>${fmtSeg()}</div></div>`)+
    guidePage(ch,p("3.3"))+guidePage(ch,p("3.4"))+guidePage(ch,p("3.5"));
  if(ch.id==="typography")return divider(ch,"Three typefaces and no others. Bounded, the primary, for what is claimed; Geist, the secondary, for what is explained; Geist Mono, the tertiary, for what a machine would print. All three are open source.",`${dlBtn("fonts","Download fonts","solid")}<a class="btn" href="https://fonts.google.com/specimen/Geist" target="_blank" rel="noopener">${ICON.ext}Geist on Google Fonts</a>`)+
    guidePage(ch,p("4.1"),fontTools("Bounded","Variable TTF, weights 200 to 900, with the SIL Open Font License."))+guidePage(ch,p("4.2"),fontTools("Geist","Variable TTF, weights 100 to 900, with the SIL Open Font License."))+
    guidePage(ch,p("4.3"))+guidePage(ch,p("4.4"))+guidePage(ch,p("4.5"))+guidePage(ch,p("4.6"));
  if(ch.id==="graphic-system")return divider(ch,"The rack pattern and its glyphs, exploded line art, charts, imagery and the grid.",dlBtn("glyphs","Download patterns & glyphs","solid"))+
    guidePage(ch,p("5.1"))+guidePage(ch,p("5.2"),`<div class="tools"><div class="btnrow">${dlBtn("glyphs","Download all glyphs")}</div></div>`)+guidePage(ch,p("5.3"))+guidePage(ch,p("5.4"),"","",true)+guidePage(ch,p("5.5"))+guidePage(ch,p("5.6"));
  if(ch.id==="voice")return divider(ch,"Direct, technical and calm. Real numbers, real people, no hype.")+guidePage(ch,p("6.1"))+guidePage(ch,p("6.2"));
  if(ch.id==="in-action")return divider(ch,"Twenty-one applications of the identity, from merch and signage to social and the website. Open any mockup to view it large, or download the PNG.",dlBtn("mockups","Download all mockups","solid"))+
    `<section class="gp" id="p-7.1" data-sub="7.1">${metaRow("7.1",ch.t,"33–37")}<div class="gal">${MOCKUPS.map(([id,name,w,h],i)=>`<figure><button class="tile" data-lb="${i}" aria-label="Open the ${esc(name)} mockup"><img src="assets/mockups/thumb/${id}.webp" alt="${esc(name)} mockup" width="${w}" height="${h}" loading="lazy" decoding="async">${mockFx(id)}</button><figcaption><span><b>${esc(name)}</b>${w} × ${h}</span><button class="btn icon" data-mock="${i}" aria-label="Download the ${esc(name)} PNG" title="Download PNG">${ICON.dl}</button></figcaption></figure>`).join("")}</div></section>`+
    `<section class="gp" id="p-7.2" data-sub="7.2">${metaRow("7.2",ch.t,"37")}<div class="gp-grid"><div class="gp-copy"><h2>Social banners</h2>${paras("7.2")}<div class="btnrow">${dlBtn("banners","Download all banners")}<a class="btn" href="${FIGMA_FILE}?node-id=2836-4533" target="_blank" rel="noopener">${ICON.ext}Open in Figma</a></div></div>
      <div class="bnr">${BANNERS.map(([id,name],n)=>`<div class="bnr-set"><p class="bnr-h"><span>${String(n+1).padStart(2,"0")}</span>${esc(name)}</p><div class="bnr-row">${BANNER_SIZES.map(([lab,w,h])=>`<figure><img src="assets/banners/${bannerFile(id,w,h)}" alt="${esc(name)} banner, ${lab}, ${w} by ${h}" width="${w}" height="${h}" loading="lazy" decoding="async"><figcaption><span><b>${lab}</b>${w} × ${h}</span><button class="btn icon" data-banner="${bannerFile(id,w,h)}" aria-label="Download the ${esc(name)} ${lab} PNG" title="Download PNG">${ICON.dl}</button></figcaption></figure>`).join("")}</div></div>`).join("")}</div></div></section>`+
    `<section class="gp" id="p-7.3" data-sub="7.3">${metaRow("7.3",ch.t,"38")}<div class="gp-grid"><div class="gp-copy"><h2>Website</h2>${paras("7.3")}<a class="btn" href="${WEBSITE_URL}" target="_blank" rel="noopener">${ICON.ext}Open the live site</a></div>
      <div><div class="webframe" tabindex="0" aria-label="The Ultra.sh homepage, scrollable"><img src="assets/web/home.webp" alt="The Ultra.sh homepage, from the hero to the footer" width="1920" height="8432" loading="lazy" decoding="async"></div><div class="web-meta"><span>Homepage · 1440 × 6324</span><span>Desktop</span></div></div></div></section>`;
  return renderResources(ch);
}

/* ---------- resources: tokens and AI files ---------- */
const ALL=COLOURS.flatMap(g=>g.items);
const tokensCSS=()=>":root {\n"+ALL.map(([n,h])=>`  --color-${slug(n)}: ${h};`).join("\n")+`\n  --color-hairline-dark: rgba(255, 255, 255, 0.2);\n  --color-hairline-light: rgba(0, 0, 0, 0.14);\n\n  --font-display: "Bounded", "Unbounded", "Arial Black", Arial, sans-serif;\n  --font-body: "Geist", Helvetica, Arial, sans-serif;\n  --font-mono: "Geist Mono", Menlo, Consolas, monospace;\n\n`+
  LADDER.map(r=>`  --type-${r[0]}-size: ${r[3]}px;\n  --type-${r[0]}-leading: ${pct(r[4])};\n  --type-${r[0]}-tracking: ${lsEm(r[5])};`).join("\n")+
  `\n\n  --grid-columns: 12;\n  --grid-gutter: 24px;\n  --grid-margin: 24px;\n  --label-column: 200px;\n  --hairline: 1px;\n  --chamfer: 14px;\n  --radius: 0;\n\n  --ease-out: cubic-bezier(0.215, 0.61, 0.355, 1);\n  --ease-in-out: cubic-bezier(0.77, 0, 0.175, 1);\n  --duration-fast: 150ms;\n  --duration-base: 450ms;\n  --duration-wipe: 600ms;\n}\n`;
const tokensJSON=()=>JSON.stringify({color:Object.fromEntries(ALL.map(([n,h,r])=>[slug(n),{value:h,role:r}])),hairline:{dark:"rgba(255, 255, 255, 0.2)",light:"rgba(0, 0, 0, 0.14)"},
  font:{display:"Bounded Medium",body:"Geist",mono:"Geist Mono"},
  type:Object.fromEntries(LADDER.map(r=>[r[0],{family:r[2],size:r[3],lineHeight:pct(r[4]),letterSpacing:lsEm(r[5]),uppercase:!!r[6]}])),
  grid:{columns:12,gutter:24,margin:24,labelColumn:200},shape:{radius:0,hairline:1,chamfer:14},
  motion:{easeOut:"cubic-bezier(0.215, 0.61, 0.355, 1)",easeInOut:"cubic-bezier(0.77, 0, 0.175, 1)",durationFast:"150ms",durationBase:"450ms",durationWipe:"600ms",pressScale:.985}},null,2);
const aiBrief=()=>`# Ultra.sh brand brief

Ultra.sh runs sandboxes for AI agents and GitHub Actions runners for CI. A sandbox is a full Linux machine with SSH: Docker, databases and cron run inside it, it can be snapshotted, forked into copies, stopped and resumed, and it is billed by the second. A GitHub Actions job moves over with one line, runs-on: ultra, and pays only for the minutes it runs. The identity reads as industrial hardware: black, one lime signal, hairlines, square corners, 45° chamfers.

Personality: direct, technical, calm, confident. Engineered, never flashy.

## Voice
- Plain and technical. Name the machine and the number.
- Honest about cost: a full machine while it runs, only the disk while it is stopped.
- Headlines are short claims in capitals with a full stop: "EVERY AGENT GETS A REAL MACHINE. NOT A CONTAINER."
- Two-tone headlines: the claim in full colour, the twist in Steel (#676767).
- Say: sandboxes, GitHub Actions runners, runs-on: ultra, fork from a snapshot, stop and resume, billed by the second, built for agents.
- Never say: containers, serverless, cloud VMs, unlimited, infinite scale, zero downtime, cheap (about Ultra), AI-powered, magical. No exclamation marks or emoji.
- Write Ultra.sh in running text. ULTRA.SH in capitals is for headlines only.
- Put any unconfirmed figure in brackets: [$27,648].

## Logo
- The logo is the mark in its tile (a U knocked out of a square) beside the Ultra.sh wordmark (Neue Haas Grotesk Display Medium, outlined). Never retype it.
- X is the side of the tile. The gap to the wordmark is X/4; clear space is X/4 on every side. Minimum 24 px tall on screen; below that use the mark in its tile, down to 16 px.
- Colourways: Black on Light or Cream, White on Black, Black on Lime, White on Panel; Lime tile with a White wordmark on dark apparel and signage only. Never Lime on a light surface.
- Never distort, rotate, reorder, outline, add glows, shadows or gradients, or remove the tile.

## Colour
${COLOURS.map(g=>`- ${g.g}: `+g.items.map(([n,h,r])=>`${n} ${h} (${r.toLowerCase()})`).join(", ")).join("\n")}
- Hairlines: rgba(255,255,255,0.2) on dark, rgba(0,0,0,0.14) on light. 1 px, solid.
- Roughly 60% Black, 25% Cream and Light, 10% Lime, 5% greys. One Lime moment per view.
- Lime never sets text on Cream, Light or White.

## Typography
- Three typefaces and no others: Bounded (primary), Geist (secondary), Geist Mono (tertiary).
- Primary: Bounded Medium (500), uppercase, tight tracking, for headlines, card titles and big numbers.
- Secondary: Geist Regular for body, navigation and forms; Medium for emphasis, never Bold.
- Tertiary: Geist Mono uppercase for labels, specs, prices, coordinates, indexes and button labels.
${LADDER.map(r=>`- ${r[1]}: ${r[2]}${r[6]?" uppercase":""}, ${r[3]}px, leading ${r[4]}, tracking ${r[5]}`).join("\n")}
- Fallbacks: Unbounded then Arial Black for Bounded; Helvetica then Arial for Geist; Menlo then Consolas for Geist Mono.

## Layout and shape
- 12-column grid, 24 px gutters and margins. Sections open with a 200 px label column under a hairline and a right-set headline.
- Radius 0 everywhere. 45° chamfers (14 px) on cards and section notches.
- Eyebrows are the brackets glyph [ ] plus an uppercase Geist label.
- Primary button: an outlined box with a Geist Mono uppercase label and a small square marker; on hover Lime wipes in from the left over 600 ms and the label turns black.

## Graphic system
- The rack pattern: a grid of glyphs that get heavier as density rises (dot, slash, plus, thin cross, bold cross, square, ring-dot, target, blob, solid block), with Lime blocks labelled like rack positions (B04 4×5) and mono HUD details.
- Exploded hardware line art: hairlines, parts lifted apart, Lime on the active part, Geist Mono callouts.
- Charts: Ultra is the only Lime element, competitors grey, perforated tracks, tabular mono numbers. No gradients, 3D or pie charts.
- Imagery: hardware and merch in a dark studio with one hard light; Lime is the only colour. No blue data-centre stock, glowing AI art or smiling stock people.
`;
const yaml=o=>Object.entries(o).map(([k,v])=>`  ${k}: "${v}"`).join("\n");
const designMD=()=>`---
version: alpha
name: Ultra.sh
description: >-
  Sandboxes for AI agents and GitHub Actions runners for CI: full Linux
  machines, billed by the second. The identity reads as industrial hardware: black, one lime signal,
  hairlines, square corners and 45-degree chamfers.
colors:
${yaml({primary:"#D0EF0E","on-primary":"#000000",surface:"#000000","surface-card":"#111111","surface-panel":"#2B2B2B","surface-light":"#ECEDE1","surface-paper":"#F2F2F2","on-surface":"#FFFFFF","on-surface-muted":"#8C8C8C","on-surface-light":"#010101","on-surface-light-muted":"#676767",steel:"#676767",olive:"#A5BA21",silver:"#CFCFCF",fog:"#D9D9D9","hairline-dark":"rgba(255,255,255,0.2)","hairline-light":"rgba(0,0,0,0.14)"})}
typography:
${LADDER.map(r=>`  ${r[0]}:\n    fontFamily: ${r[2].replace(/ (Medium|Regular)$/,"")}\n    fontSize: ${r[3]}px\n    fontWeight: ${isHead(r)?500:400}\n    lineHeight: ${pct(r[4])}\n    letterSpacing: ${lsEm(r[5])}${r[6]?"\n    textTransform: uppercase":""}`).join("\n")}
rounded:
  none: 0px
spacing:
  gutter: 24px
  margin: 24px
  label-column: 200px
  section: 104px
components:
  button-primary:
    backgroundColor: transparent
    textColor: "{colors.on-surface}"
    borderColor: "{colors.on-surface}"
    typography: "{typography.label}"
    rounded: "{rounded.none}"
    padding: 10px 14px
  button-primary-hover:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
  eyebrow:
    typography: "{typography.eyebrow}"
    textColor: "{colors.on-surface-muted}"
---

# Ultra.sh design system

## Overview
Black does most of the work, Lime marks the one thing that matters in each view, and hairlines hold everything in a strong grid. The product is hardware you can trust, so the interface looks engineered: square corners, 45° chamfers, mono labels, real numbers.

## Colors
- Lime (#D0EF0E) is the signal: the primary action, the Ultra row in a chart, the active part in a diagram. Use it once per view.
- Black (#000000) is the default surface. Cream (#ECEDE1) and Light (#F2F2F2) are the light surfaces for proof, pricing and documents.
- Steel (#676767) finishes two-tone headlines. Olive (#A5BA21) replaces Lime on light surfaces for decorative marks only.
- Never set Lime text on Cream, Light or White.

## Typography
- Three typefaces only: Bounded (primary), Geist (secondary), Geist Mono (tertiary).
- Headlines: Bounded Medium, uppercase, letter-spacing -0.04em, full stop at the end.
- Body: Geist Regular, sentence case. Labels, prices and buttons: Geist Mono uppercase.
- Hierarchy comes from size and family. Never bold.

## Layout
- 12 columns, 24px gutters and margins, content max 1440px.
- Each section: a 200px label column with an eyebrow ([ ] plus an uppercase label) under a 1px hairline, a right-set headline, then the content.
- Change surface between sections with a 45° notch.

## Elevation and depth
- Flat. No shadows or blur. Depth comes from surface steps (Black, Graphite, Panel) and hairlines. Glow is allowed only on Lime elements inside data (the Ultra marker in a chart) and in the rack pattern.

## Shapes
- Radius 0 on everything. Cards may take a 14px 45° chamfer on one corner.

## Components
- Primary button: outlined, Geist Mono uppercase label, small square marker on the right. Hover: Lime wipes in from the left (600ms, cubic-bezier(0.77,0,0.175,1)), label turns black, the marker slides out and a new one slides in. Press scales to 0.985.
- Eyebrow: the brackets glyph and an uppercase Geist label, 12px.
- Data tag: Geist Mono 10 to 12px uppercase in a Lime or Panel box.

## Do's and Don'ts
- Do keep one Lime moment per view. Don't use Lime for body text or large backgrounds behind text.
- Do write real specs and numbers. Don't use stock data-centre imagery, gradients or glowing AI art.
- Do use the logo master files. Don't retype the wordmark in Bounded or any other font.
`;
const REPO_SETUP=`# Wire DESIGN.md into a repository

1. Copy DESIGN.md to the repository root.
2. Add this to AGENTS.md (or CLAUDE.md):

   # Design system (mandatory)
   Before creating or changing any UI, read \`DESIGN.md\` at the repo root and follow it.
   Use its tokens; never hard-code a hex value, radius, duration or easing that has a token.

3. Add a CI step that lints the contract:
   npx @google/design.md lint DESIGN.md

4. Paste the design tokens from this hub (8.6) into your global stylesheet.
`;
const AI_TABS=[["brief","Brand brief","For chat assistants: paste it before asking for copy, slides or layouts.","ultra-brand-brief.md",()=>aiBrief()],
  ["design","DESIGN.md","For coding agents: tokens in YAML front matter, rules in prose.","DESIGN.md",()=>designMD()],
  ["setup","Repo setup","For engineers: wire the contract into a codebase.","ultra-repo-setup.md",()=>REPO_SETUP]];
let aiTab=0;
const aiPanel=()=>{const[k,label,desc,file,get]=AI_TABS[aiTab];return`<p class="note" style="margin:0 0 10px">${esc(desc)}</p><pre class="code" id="ai-pre">${esc(get())}</pre><div class="btnrow"><button class="btn solid" data-ai-copy>${ICON.copy}Copy ${esc(label)}</button><button class="btn" data-ai-dl>${ICON.dl}Download ${esc(file)}</button></div>`};
const PROMPTS=[
  ["Social posts","Using the Ultra.sh brand brief, write three posts announcing [news] for [LinkedIn or X]. Plain and technical, real numbers, headlines in capitals with a full stop, no exclamation marks or emoji. Say sandboxes and runners, never containers or cloud VMs."],
  ["A slide deck","Using the Ultra.sh brand brief, outline a [10]-slide deck for [audience]. One claim per slide as a two-tone Bounded headline, Black slides with at most one Cream slide, one Lime moment per slide. Mark unconfirmed figures in brackets."],
  ["A UI section","Follow DESIGN.md. Build a [pricing section] in [React and Tailwind]: Black surface, a 200px label column with a [ ] eyebrow under a hairline, a right-set two-tone Bounded headline, Geist Mono prices, the outlined primary button with the Lime wipe, radius 0, no shadows."],
  ["A design review","Review this [page, screenshot or component] against DESIGN.md. List every violation with the rule it breaks: rounded corners, bold weights, more than one Lime moment, Lime text on a light surface, a retyped logo, gradients or drop shadows."],
  ["A line-art brief","Describe an exploded line-art illustration of [hardware part] in Ultra.sh style: parts lifted apart in hairlines, the active part in Lime (#D0EF0E), Geist Mono capital callouts on thin leader lines, on Black. No shading, gradients or perspective tricks."],
  ["A rack pattern","Generate an SVG grid of [64 × 36] cells on Black. Each cell holds one glyph from this ramp, getting heavier where density is high: dot, slash, plus, thin cross, bold cross, rounded square, ring with dot, target, four-dot blob. Add [4] solid Lime blocks with mono tags like ‘B04 4×5’."]
];

/* ---------- design files, email templates and signature ---------- */
const FIGMA_FILES=[  /* add a URL to switch a card from "Coming soon" to a link */
  ["Brand direction","The source for these guidelines: moodboard, logo, pattern and glyphs, line art, posters, merch and the website design.",FIGMA_FILE+"?node-id=2134-53"],
  ["Website handoff","Developer handoff for the Ultra.sh site, with specs, states and animation timings.",""],
  ["Product UI","Console screens and flows.",""],
  ["Component library","Shared components, variables and styles.",""]];
/* Copied emails and signatures load their images from ultra.sh: upload the images from the Email templates ZIP
   to that path first. The preview here uses the copies next to this page. */
const IMG_HOST="https://www.ultra.sh/images/email/";
const EMAIL_FILES=["ultra-logo-white.png","ultra-logo-black.png","vent-bar.png","signature-tile.png"];
const EF={head:"Bounded,Unbounded,'Arial Black',Arial,sans-serif",body:"Geist,Helvetica,Arial,sans-serif",mono:"'Geist Mono',Menlo,Consolas,'Courier New',monospace"};
const EMAIL_CSS="body{margin:0!important;padding:0!important;-webkit-text-size-adjust:100%}table{border-collapse:collapse}img{border:0;outline:none;text-decoration:none}.ux-btn,.ux-btn a{transition:background-color .3s,color .3s}.ux-btn:hover{background-color:#D0EF0E!important}.ux-btn:hover a{color:#000000!important}@media (max-width:640px){.ux-px{padding-left:20px!important;padding-right:20px!important}.ux-h1{font-size:24px!important;line-height:27px!important}}";
const EMAIL_VARS={sample:{first:"Alex",vm:"agent-eval-07",region:"Frankfurt",size:"Default · 4 vCPU · 8 GB",ip:"ssh agent-eval-07@ultra.sh",snap:"eval-base-0412",window:"09:12–09:31 UTC",url:"https://app.ultra.sh/sandboxes/agent-eval-07"},
  tags:{first:"{{first_name}}",vm:"{{sandbox_name}}",region:"{{region}}",size:"{{sandbox_size}}",ip:"{{ssh_command}}",snap:"{{snapshot_name}}",window:"{{window}}",url:"{{dashboard_url}}"}};
const EMAILS=[
  {id:"sandbox-ready",label:"Sandbox ready",tag:"SANDBOX / RUNNING",subject:"Your sandbox is running",preheader:"Your sandbox is up. Here is how to connect."},
  {id:"sandbox-stopped",label:"Stopped",tag:"SANDBOX / STOPPED",subject:"Your sandbox is stopped",preheader:"Billing for compute has paused. Your disk is kept."},
  {id:"incident-resolved",label:"Resolved",tag:"INCIDENT / RESOLVED",subject:"Resolved: network issue in your region",preheader:"What happened, what we did, and what changes now."}];
let emTab=0, emMode="sample";
function emailCard(t,o){
  const v=Object.fromEntries(Object.entries(o.vars).map(([k,x])=>[k,esc(x)])), a=o.base;
  const body=`font-family:${EF.body};font-size:16px;line-height:24px;color:#3b3b38`;
  const h1=text=>`<h1 class="ux-h1" style="margin:0 0 20px;font-family:${EF.head};font-weight:500;font-size:30px;line-height:33px;letter-spacing:-1.2px;text-transform:uppercase;color:#010101">${text}</h1>`;
  const p=(text,m="0 0 14px")=>`<p style="margin:${m};${body}">${text}</p>`;
  const spec=rows=>`<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="margin:8px 0 28px;border-top:1px solid #dcddd0">${rows.map(([k,x])=>`<tr><td style="padding:9px 0;border-bottom:1px solid #dcddd0;font-family:${EF.mono};font-size:11px;line-height:16px;letter-spacing:.4px;text-transform:uppercase;color:#676767;width:38%">${k}</td><td style="padding:9px 0;border-bottom:1px solid #dcddd0;font-family:${EF.mono};font-size:13px;line-height:18px;color:#010101">${x}</td></tr>`).join("")}</table>`;
  const button=label=>`<table role="presentation" cellpadding="0" cellspacing="0" border="0"><tr><td class="ux-btn" bgcolor="#000000" style="background:#000000;mso-padding-alt:14px 20px"><a href="${v.url}" target="_blank" style="display:inline-block;padding:14px 20px;font-family:${EF.mono};font-weight:500;font-size:13px;line-height:16px;letter-spacing:.3px;text-transform:uppercase;color:#D0EF0E;text-decoration:none">${label}&nbsp;&nbsp;&#9632;</a></td></tr></table>`;
  const link=`<p style="margin:14px 0 0;font-family:${EF.body};font-size:13px;line-height:19px;color:#676767">or paste this link into your browser:<br><a href="${v.url}" target="_blank" style="color:#010101;text-decoration:underline;word-break:break-all">${v.url}</a></p>`;
  let inner="";
  if(t.id==="sandbox-ready")inner=h1("Your sandbox is running.")+p(`Hi ${v.first},`,"0 0 10px")+p(`<b style="color:#010101;font-weight:500">${v.vm}</b> is up in ${v.region}. It is a full Linux machine: connect over SSH, run Docker inside, or point your agent at it. It is billed by the second while it runs.`)+
    spec([["Sandbox",v.vm],["Region",v.region],["Size",v.size],["Connect",v.ip]])+button("Open the dashboard")+link;
  if(t.id==="sandbox-stopped")inner=h1("Your sandbox is stopped.")+p(`Hi ${v.first},`,"0 0 10px")+p(`<b style="color:#010101;font-weight:500">${v.vm}</b> has stopped and billing for compute has paused. We took a snapshot first, so its disk is kept and it resumes where it left off.`)+
    spec([["Sandbox",v.vm],["Snapshot",v.snap],["Compute billing","Paused"],["Action needed","None"]])+p("Resume it from the dashboard or the CLI, or fork the snapshot into fresh copies for your agents.","0 0 24px")+button("Resume sandbox");
  if(t.id==="incident-resolved")inner=h1(`Resolved: network issue in ${v.region}.`)+p(`Hi ${v.first},`,"0 0 10px")+p(`Between 09:12 and 09:31 UTC, some sandboxes and GitHub Actions jobs in ${v.region}, including <b style="color:#010101;font-weight:500">${v.vm}</b>, started slowly while a network switch was misconfigured.`)+
    spec([["09:12","Alert raised"],["09:14","Engineer investigating"],["09:22","Switch config rolled back"],["09:31","Starts back to normal"]])+p("We’ve added a check that blocks that config change. No data was lost, and minutes lost to slow starts are credited to your plan.","0 0 24px")+button("Read the incident report");
  return`<!--[if mso]><table role="presentation" width="600" align="center" cellpadding="0" cellspacing="0" border="0"><tr><td><![endif]-->
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="width:100%;max-width:600px;margin:0 auto;background:#ffffff;border:1px solid #d6d7ca;border-collapse:separate">
<tr><td bgcolor="#000000" class="ux-px" style="background:#000000;padding:22px 32px"><table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0"><tr><td><img src="${a}ultra-logo-white.png" width="120" height="25" alt="Ultra.sh" style="display:block;width:120px;height:25px;border:0"></td><td align="right" style="font-family:${EF.mono};font-size:10px;line-height:14px;letter-spacing:.8px;color:#D0EF0E">${esc(t.tag)}</td></tr></table></td></tr>
<tr><td bgcolor="#000000" style="background:#000000;padding:0;font-size:0;line-height:0"><img src="${a}vent-bar.png" width="598" height="6" alt="" style="display:block;width:100%;height:6px;border:0"></td></tr>
<tr><td class="ux-px" style="padding:40px 32px 0">${inner}</td></tr>
<tr><td class="ux-px" style="padding:40px 32px 28px"><table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0"><tr><td style="border-top:1px solid #d6d7ca;padding-top:10px;font-family:${EF.mono};font-size:10px;line-height:15px;letter-spacing:.4px;color:#676767">SANDBOXES FOR AGENTS. RUNNERS FOR CI.<br>REPLY TO THIS EMAIL TO REACH THE TEAM.<br>© 2026 ULTRA.SH</td></tr></table></td></tr>
</table>
<!--[if mso]></td></tr></table><![endif]-->`;
}
function emailDoc(t,o){return`<!doctype html>
<html lang="en" xmlns="http://www.w3.org/1999/xhtml" xmlns:o="urn:schemas-microsoft-com:office:office">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="x-apple-disable-message-reformatting">
<meta name="format-detection" content="telephone=no,address=no,email=no,date=no,url=no">
<meta name="color-scheme" content="light only">
<meta name="supported-color-schemes" content="light only">
<title>${esc(t.subject)}</title>
<!-- Images load from ${o.base}. Upload the images from the Email templates ZIP there first. -->
<!--[if mso]><noscript><xml><o:OfficeDocumentSettings><o:PixelsPerInch>96</o:PixelsPerInch></o:OfficeDocumentSettings></xml></noscript><![endif]-->
<link href="https://fonts.googleapis.com/css2?family=Geist:wght@400;500&family=Geist+Mono:wght@400;500&family=Unbounded:wght@500&display=swap" rel="stylesheet">
<style>${EMAIL_CSS}</style>
</head>
<body style="margin:0;padding:0;background:#ecede1">
<div style="display:none;max-height:0;overflow:hidden;opacity:0;mso-hide:all">${esc(t.preheader)}</div>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background:#ecede1"><tr><td align="center" style="padding:32px 12px">
${emailCard(t,o)}
</td></tr></table>
</body>
</html>
`}
const plainOf=html=>{const d=new DOMParser().parseFromString(html.replace(/<br\s*\/?>/gi,"\n").replace(/<\/(p|h1|tr)>/gi,"\n"),"text/html");return d.body.textContent.replace(/ /g," ").replace(/[ \t]+\n/g,"\n").replace(/\n{3,}/g,"\n\n").trim()};
async function copyRich(html,plain,done){
  let ok=false;
  try{if(window.ClipboardItem&&navigator.clipboard&&navigator.clipboard.write){await navigator.clipboard.write([new ClipboardItem({"text/html":new Blob([html],{type:"text/html"}),"text/plain":new Blob([plain],{type:"text/plain"})})]);ok=true}}catch(e){}
  if(!ok){const box=document.createElement("div");box.setAttribute("contenteditable","true");box.style.cssText="position:fixed;left:-10000px;top:0;opacity:0";box.innerHTML=html;document.body.appendChild(box);
    const r=document.createRange();r.selectNodeContents(box);const sel=getSelection();sel.removeAllRanges();sel.addRange(r);try{ok=document.execCommand("copy")}catch(e){}sel.removeAllRanges();box.remove()}
  toast(ok?done:"Copy failed. Download the .html file instead.")}
function shadowOf(id){const host=document.getElementById(id);return host?(host.shadowRoot||host.attachShadow({mode:"open"})):null}
function renderEmailPreview(){const r=shadowOf("em-host");if(!r)return;
  r.innerHTML=`<style>:host{display:block}${EMAIL_CSS}</style>`+emailCard(EMAILS[emTab],{base:"email/",vars:EMAIL_VARS[emMode]})}
function setEmTab(i,focus){emTab=i;const t=$("#em-tabs");if(!t)return;t.style.setProperty("--k",i);
  $$("[data-em-tab]",t).forEach((b,k)=>{b.setAttribute("aria-selected",k===i);b.tabIndex=k===i?0:-1});renderEmailPreview();if(focus)$$("[data-em-tab]",t)[i].focus()}
const emailOut=()=>({t:EMAILS[emTab],o:{base:IMG_HOST,vars:EMAIL_VARS[emMode]}});

/* signature: what people type stays in this browser only */
const SIG_DEF={name:"Alex Morgan",role:"Infrastructure Engineer",email:"alex@ultra.sh",phone:"+1 (555) 010-0199",image:"tile",photoUrl:""};
let sig={...SIG_DEF};
try{const saved=JSON.parse(localStorage.getItem("ultra-signature")||"null");if(saved)sig={...SIG_DEF,...saved}}catch(e){}
function saveSig(){try{localStorage.setItem("ultra-signature",JSON.stringify(sig))}catch(e){}}
const safeUrl=u=>{u=(u||"").trim();return /^https?:\/\/[^\s"'<>]+$/i.test(u)?u:""};
const sigImage=base=>sig.image==="photo"&&safeUrl(sig.photoUrl)?safeUrl(sig.photoUrl):base+"signature-tile.png";
function sigHTML(base){
  const b=`font-family:${EF.body};font-size:13px;line-height:18px;color:#676767`;
  const em=(sig.email||"").trim(), ph=(sig.phone||"").trim();
  const contact=[em?`<a href="mailto:${esc(em)}" style="color:#010101;text-decoration:none">${esc(em)}</a>`:"",esc(ph)].filter(Boolean).join("<br>");
  return`<table role="presentation" cellpadding="0" cellspacing="0" border="0" style="border-collapse:separate;border:1px solid #dcddd0;background:#ffffff">
<tr>
<td width="80" valign="top" style="width:80px;padding:8px"><img src="${esc(sigImage(base))}" width="80" height="80" alt="${esc(sig.name||"Ultra.sh")}" style="display:block;width:80px;height:80px;border:0;object-fit:cover"></td>
<td valign="top" style="padding:8px 18px 8px 10px">
<table role="presentation" cellpadding="0" cellspacing="0" border="0">
<tr><td style="font-family:${EF.body};font-size:16px;line-height:20px;font-weight:500;color:#010101">${esc(sig.name)}</td></tr>
<tr><td style="padding-top:2px;${b}">${esc(sig.role)}</td></tr>
<tr><td style="padding-top:10px;font-family:${EF.mono};font-size:11px;line-height:16px;color:#3b3b38">${contact||"&nbsp;"}</td></tr>
<tr><td style="padding-top:10px;font-family:${EF.mono};font-size:9px;line-height:13px;letter-spacing:.4px;color:#676767"><a href="https://ultra.sh" target="_blank" style="color:#010101;text-decoration:none;font-weight:500">ULTRA.SH</a>&nbsp;| SANDBOXES FOR AGENTS. RUNNERS FOR CI.</td></tr>
</table>
</td>
<td width="6" bgcolor="#D0EF0E" style="width:6px;padding:0;background:#D0EF0E;font-size:0;line-height:0">&nbsp;</td>
</tr>
</table>`}
const sigPlain=()=>[sig.name,sig.role,sig.email,sig.phone,"ultra.sh | Sandboxes for agents. Runners for CI."].map(x=>(x||"").trim()).filter(Boolean).join("\n");
const sigDoc=()=>`<!doctype html>\n<html lang="en">\n<head>\n<meta charset="utf-8">\n<title>Ultra.sh email signature</title>\n<!-- Images load from ${IMG_HOST} -->\n</head>\n<body style="margin:0;padding:16px;background:#ffffff">\n${sigHTML(IMG_HOST)}\n</body>\n</html>\n`;
function renderSigPreview(){const r=shadowOf("sig-host");if(r)r.innerHTML=`<style>:host{display:block}table{border-collapse:collapse}</style>`+sigHTML("email/")}
function syncSigUI(){$$("[data-sig-img]").forEach(b=>b.setAttribute("aria-pressed",b.dataset.sigImg===sig.image));$$(".photo-only").forEach(el=>el.hidden=sig.image!=="photo")}
const sigField=(key,label,o={})=>`<div class="field${o.full?" full":""}${o.cls?" "+o.cls:""}"${o.hidden?" hidden":""}><label for="sig-${key}">${label}</label><input type="text" id="sig-${key}" data-sig="${key}" value="${esc(sig[key])}"${o.ac?` autocomplete="${o.ac}"`:""}${o.ph?` placeholder="${esc(o.ph)}"`:""}${o.im?` inputmode="${o.im}"`:""} spellcheck="false"></div>`;
async function zipEmails(z){
  for(const t of EMAILS)z.file(`ultra-email-${t.id}.html`,emailDoc(t,{base:IMG_HOST,vars:EMAIL_VARS.tags}));
  const img=z.folder("public").folder("images").folder("email");for(const f of EMAIL_FILES)img.file(f,await fetchBlob("email/"+f));
  z.file("README.txt",`Ultra.sh email templates\n\nMerge tags: {{first_name}}, {{sandbox_name}}, {{region}}, {{sandbox_size}}, {{ssh_command}}, {{snapshot_name}}, {{dashboard_url}}.\n\nImages load from ${IMG_HOST}\nCopy public/images/email/ from this ZIP into the site repo and deploy before sending.\n\nHeadlines use Bounded where installed, then Unbounded (Google Fonts), then Arial Black.\n`)}

function renderResources(ch){
  const pg=i=>ch.pages[i][2];
  return divider(ch,"Everything needed to build with the Ultra.sh identity: the Figma file, master logo files, fonts, patterns and glyphs, design tokens, mockups, email templates, the email signature and the files to give AI tools.",dlBtn("kit","Download all assets","solid"))+
  `<section class="gp" id="p-8.1" data-sub="8.1">${metaRow("8.1",ch.t,pg(0))}<div class="gp-grid"><div class="gp-copy"><h2>Design files</h2><p>The Figma file behind these guidelines. The handoff file, product designs and component library will be linked here as they are ready.</p></div>
    <div class="dl">${FIGMA_FILES.map(([name,desc,url])=>url?`<div class="card"><small>Figma</small><h3>${esc(name)}</h3><p>${esc(desc)}</p><a class="btn solid" href="${esc(url)}" target="_blank" rel="noopener">Open in Figma</a></div>`:`<div class="card soon"><small>Figma</small><h3>${esc(name)}</h3><p>${esc(desc)}</p><span class="soon-tag">Coming soon</span></div>`).join("")}</div></div></section>
  <section class="gp" id="p-8.2" data-sub="8.2">${metaRow("8.2",ch.t,pg(1))}<div class="gp-grid"><div class="gp-copy"><h2>Downloads</h2><p>Logo files are generated from the master artwork in this hub. Fonts, renders and mockups are the production files.</p></div>
    <div class="dl">
      <div class="card"><small>ZIP</small><h3>Logo pack</h3><p>The logo, the mark in its tile and the U in Black, White and Lime, as SVG plus transparent PNG at 500, 1000 and 2000 px.</p>${dlBtn("logos","Download")}</div>
      <div class="card"><small>ZIP</small><h3>Favicons</h3><p>The Lime app tile as SVG, PNG icons from 16 to 512 px, and an Apple touch icon.</p>${dlBtn("favicons","Download")}</div>
      <div class="card"><small>ZIP</small><h3>Fonts</h3><p>Bounded, Geist and Geist Mono as variable TTF, with their Open Font Licenses.</p>${dlBtn("fonts","Download")}</div>
      <div class="card"><small>ZIP</small><h3>Patterns &amp; glyphs</h3><p>The 20 glyphs as SVG, plus rack patterns in all three colourways as SVG and PNG.</p>${dlBtn("glyphs","Download")}</div>
      <div class="card"><small>ZIP</small><h3>Line art</h3><p>The ten exploded hardware drawings, on Black and on White.</p>${dlBtn("lineart","Download")}</div>
      <div class="card"><small>ZIP</small><h3>Email templates</h3><p>Three product emails as HTML with merge tags, plus their images.</p>${dlBtn("emails","Download")}</div>
      <div class="card"><small>ZIP</small><h3>Design tokens</h3><p>Colours, hairlines, fonts, the type ladder, grid and motion as CSS variables and JSON.</p>${dlBtn("tokens","Download")}</div>
      <div class="card"><small>ZIP</small><h3>Social banners</h3><p>Three profile headers, each for X (1500 × 500) and LinkedIn (1584 × 396), as PNG.</p>${dlBtn("banners","Download")}</div>
      <div class="card"><small>ZIP · 26 MB</small><h3>Mockups</h3><p>All twenty-one applications as PNG.</p>${dlBtn("mockups","Download")}</div>
      <div class="card"><small>MD</small><h3>Files for AI tools</h3><p>The brand brief, DESIGN.md and the repo setup, for assistants and coding agents.</p>${dlBtn("ai","Download")}</div>
    </div></div></section>
  <section class="gp" id="p-8.3" data-sub="8.3">${metaRow("8.3",ch.t,pg(2))}<div class="gp-grid"><div class="gp-copy"><h2>Email templates</h2><p>Product emails in the Ultra.sh style: a Black header with the vent strip, a two-tone-ready Bounded headline, a mono spec table and the Lime-on-Black button.</p><p>Copy the HTML into your email platform, or copy the rendered email to paste into a message. Switch to merge tags to see where your platform fills in each recipient’s details.</p></div>
    <div><div class="tabs" id="em-tabs" role="tablist" aria-label="Email templates" style="--n:${EMAILS.length};--k:${emTab}"><span class="tab-ind" aria-hidden="true"></span>${EMAILS.map((t,i)=>`<button role="tab" id="em-tab-${t.id}" aria-selected="${i===emTab}" tabindex="${i===emTab?0:-1}" data-em-tab="${i}">${esc(t.label)}</button>`).join("")}</div>
    <div class="mailbar"><div class="row"><span class="lbl">Fill with</span><span class="seg" role="group" aria-label="Fill with">${[["sample","Sample text"],["tags","Merge tags"]].map(([k,l])=>`<button data-em-mode="${k}" aria-pressed="${k===emMode}">${l}</button>`).join("")}</span></div></div>
    <div class="mailstage"><div class="mail-host" id="em-host"></div></div>
    <div class="btnrow" style="margin-top:14px"><button class="btn solid" data-em-copy="html">${ICON.copy}Copy HTML</button><button class="btn" data-em-copy="rich">${ICON.copy}Copy for email</button><button class="btn" data-em-dl>${ICON.dl}Download .html</button></div>
    <p class="mailnote">Copied emails load their images from <code>${IMG_HOST}</code>. Upload the images from the Email templates ZIP there before sending. Headlines show Bounded where installed, then Unbounded, then Arial Black.</p></div></div></section>
  <section class="gp" id="p-8.4" data-sub="8.4">${metaRow("8.4",ch.t,pg(3))}<div class="gp-grid"><div class="gp-copy"><h2>Email signature</h2><p>Fill in your details and choose the Lime tile or your photo. Copy the signature, then paste it into your email settings.</p><p>Gmail: Settings, See all settings, Signature. Apple Mail: Settings, Signatures. Outlook: Settings, Accounts, Signatures.</p></div>
    <div><div class="mailstage"><div class="mail-host sig" id="sig-host"></div></div>
    <div class="sig-form">
      ${sigField("name","Name",{ac:"name"})}${sigField("role","Role",{ac:"organization-title"})}
      ${sigField("email","Email",{ac:"email",im:"email"})}${sigField("phone","Phone",{ac:"tel",im:"tel"})}
      <div class="field full"><span class="flabel" id="sig-img-label">Image</span><span class="seg" role="group" aria-labelledby="sig-img-label"><button data-sig-img="tile" aria-pressed="${sig.image==="tile"}">Lime tile</button><button data-sig-img="photo" aria-pressed="${sig.image==="photo"}">Photo</button></span></div>
      ${sigField("photoUrl","Photo URL",{full:1,cls:"photo-only",hidden:sig.image!=="photo",ph:"https://… a square photo, 160 px or larger",im:"url"})}
    </div>
    <div class="btnrow"><button class="btn solid" data-sig-copy="rich">${ICON.copy}Copy signature</button><button class="btn" data-sig-copy="html">${ICON.copy}Copy HTML</button><button class="btn" data-sig-dl>${ICON.dl}Download .html</button><button class="btn" data-sig-reset>Reset</button></div><p class="mailnote">What you type stays in this browser. The copied signature loads its tile from <code>${IMG_HOST}</code>.</p></div></div></section>
  <section class="gp" id="p-8.5" data-sub="8.5">${metaRow("8.5",ch.t,pg(4))}<div class="gp-grid"><div class="gp-copy"><h2>Patterns &amp; glyphs</h2><p>The glyph set and ready-made rack patterns. For a custom field, use the generator in 5.1.</p></div>
    <div><div class="texgrid" style="display:grid;grid-template-columns:repeat(auto-fill,minmax(220px,1fr));gap:14px">${Object.entries(GEN_MODES).map(([k,v])=>`<figure style="margin:0"><div class="board" style="aspect-ratio:16/9" data-pat-thumb="${k}"></div><figcaption class="mlab" style="margin-top:8px;display:flex;justify-content:space-between;align-items:center">${esc(v[0])}<button class="btn mini" data-pat="${k}">${ICON.dl}PNG</button></figcaption></figure>`).join("")}</div>
    <div class="btnrow" style="margin-top:14px">${dlBtn("glyphs","Download patterns & glyphs","solid")}<a class="btn" href="#/graphic-system/5.1">Open the generator</a></div></div></div></section>
  <section class="gp" id="p-8.6" data-sub="8.6">${metaRow("8.6",ch.t,pg(5))}<div class="gp-grid"><div class="gp-copy"><h2>Design tokens</h2><p>The palette, hairlines, type ladder, grid and motion as code. Paste the variables into any project to start on-brand.</p></div>
    <div><pre class="code">${esc(tokensCSS())}</pre><div class="btnrow"><button class="btn" data-copy-css>${ICON.copy}Copy CSS</button><button class="btn" data-copy-json>${ICON.copy}Copy JSON</button>${dlBtn("tokens","Download")}</div></div></div></section>
  <section class="gp" id="p-8.7" data-sub="8.7">${metaRow("8.7",ch.t,pg(6))}<div class="gp-grid"><div class="gp-copy"><h2>For AI tools</h2><p>Give assistants the same rules your team follows. Paste the brand brief into a chat assistant before asking for copy, slides or layouts.</p><p>Give DESIGN.md to coding agents that build UI.</p></div>
    <div><div class="tabs" id="ai-tabs" role="tablist" aria-label="AI files" style="--n:${AI_TABS.length};--k:${aiTab}"><span class="tab-ind" aria-hidden="true"></span>${AI_TABS.map(([k,label],i)=>`<button role="tab" id="ai-tab-${k}" aria-selected="${i===aiTab}" tabindex="${i===aiTab?0:-1}" data-ai-tab="${i}">${esc(label)}</button>`).join("")}</div>
    <div id="ai-panel" role="tabpanel">${aiPanel()}</div></div></div></section>
  <section class="gp" id="p-8.8" data-sub="8.8">${metaRow("8.8",ch.t,pg(7))}<div class="gp-grid"><div class="gp-copy"><h2>Prompt starters</h2><p>Starting points that put the brief and DESIGN.md to work. Replace the bracketed parts before you send them.</p></div>
    <ol class="prompts">${PROMPTS.map(([t,body],i)=>`<li><span class="n">${String(i+1).padStart(2,"0")}</span><div><h3>${esc(t)}</h3><p>${esc(body)}</p></div><button class="btn mini" data-copy="${esc(body)}" data-label="prompt">${ICON.copy}Copy</button></li>`).join("")}</ol></div></section>`;
}

/* ---------- downloads ---------- */
const COLOURWAY={black:"#010101",white:"#FFFFFF",lime:"#D0EF0E"};
const tileIcon=(bg,fg)=>`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 128 128"><rect width="128" height="128" fill="${bg}"/><path fill="${fg}" transform="translate(17.29 18.18) scale(.7439)" d="${MARK_D}"/></svg>`;
async function zipLogos(z){for(const key of ["lockup","badge","mark"])for(const cw of ["black","white","lime"]){const svg=svgOf(key,COLOURWAY[cw]);const name=`ultra-${key==="lockup"?"logo":key==="badge"?"mark-tile":"mark"}-${cw}`;z.file(name+".svg",svg);for(const w of [500,1000,2000])z.file(`${name}-${w}.png`,await rasterize(svg,w))}
  const tt=twoTone("#D0EF0E","#FFFFFF");z.file("ultra-logo-lime-tile-white-wordmark.svg",tt);z.file("ultra-logo-lime-tile-white-wordmark-2000.png",await rasterize(tt,2000))}
async function zipFavicons(z){const svg=tileIcon("#D0EF0E","#000000");z.file("favicon.svg",svg);
  for(const px of [16,32,48,192,512])z.file(`icon-${px}.png`,await rasterize(svg,px));z.file("apple-touch-icon.png",await rasterize(svg,180))}
async function zipFonts(z){for(const [file,url] of FONT_FILES)z.file(file,await fetchBlob(url))}
async function zipGlyphs(z){const g=z.folder("glyphs");[...RAMP,...UI_GLYPHS].forEach((n,i)=>g.file(`ultra-glyph-${String(i+1).padStart(2,"0")}-${n}.svg`,glyphSvg(n,"#D0EF0E")));
  const p=z.folder("patterns");for(const k of Object.keys(GEN_MODES)){const svg=patternSVG({seed:0x1CF6,mode:k,density:1});p.file(`ultra-rack-pattern-${k}.svg`,svg);p.file(`ultra-rack-pattern-${k}-1920.png`,await rasterize(svg,1920))}}
async function zipLineArt(z){for(const tone of ["dark","light"])for(const [k,n] of LINE_ART)z.file(`ultra-line-art-${slug(n)}-${tone==="dark"?"on-black":"on-white"}.webp`,await fetchBlob(`assets/art/${tone}-${k}.webp`))}
async function zipAI(z){z.file("ultra-brand-brief.md",aiBrief());z.file("DESIGN.md",designMD());z.file("ultra-repo-setup.md",REPO_SETUP)}
async function zipMockups(z){for(const [id] of MOCKUPS)z.file(`ultra-${id}.png`,await fetchBlob(`assets/mockups/ultra-${id}.png`))}
async function download(kind,btn){
  if(typeof JSZip==="undefined"){toast("The zip library didn't load. Check your connection and reload.");return}
  const old=btn?btn.innerHTML:"";if(btn){btn.disabled=true;btn.textContent="Preparing…"}
  try{const z=new JSZip(),k=kind==="kit";
    if(kind==="logos"||k)await zipLogos(k?z.folder("logos"):z);
    if(kind==="favicons"||k)await zipFavicons(k?z.folder("favicons"):z);
    if(kind==="fonts"||k)await zipFonts(k?z.folder("fonts"):z);
    if(kind==="glyphs"||k)await zipGlyphs(k?z.folder("patterns-and-glyphs"):z);
    if(kind==="lineart"||k)await zipLineArt(k?z.folder("line-art"):z);
    if(kind==="tokens"||k){const t=k?z.folder("tokens"):z;t.file("ultra-tokens.css",tokensCSS());t.file("ultra-tokens.json",tokensJSON())}
    if(kind==="ai"||k)await zipAI(k?z.folder("ai"):z);
    if(kind==="emails"||k)await zipEmails(k?z.folder("emails"):z);
    if(kind==="banners"||k)await zipBanners(k?z.folder("social-banners"):z);
    if(kind==="mockups")await zipMockups(z);
    const names={kit:"ultra-brand-assets.zip",ai:"ultra-ai-files.zip",emails:"ultra-email-templates.zip",glyphs:"ultra-patterns-and-glyphs.zip",lineart:"ultra-line-art.zip",banners:"ultra-social-banners.zip"};
    saveFile(names[kind]||`ultra-${kind}.zip`,await z.generateAsync({type:"blob"}));
  }catch(e){console.error(e);toast("Couldn't build the download. Try again.")}
  finally{if(btn){btn.disabled=false;btn.innerHTML=old}}
}

/* ---------- lightbox ---------- */
let lbIdx=-1,lbReturn=null;
function lbRender(){const lb=$("#lb");if(!lb)return;const[id,name,w,h]=MOCKUPS[lbIdx];
  $(".lb-top",lb).innerHTML=`<span><b>${esc(name)}</b>&nbsp;&nbsp;${w} × ${h} px</span><span>${String(lbIdx+1).padStart(2,"0")} / ${MOCKUPS.length}</span>`;
  const img=$(".lb-stage img",lb);img.src=`assets/mockups/preview/${id}.webp`;img.alt=`${name} mockup`;}
function lbOpen(i){lbIdx=i;lbReturn=document.activeElement;
  document.body.insertAdjacentHTML("beforeend",`<div class="lb" id="lb" role="dialog" aria-modal="true" aria-label="Mockup viewer"><div class="lb-top"></div><div class="lb-stage"><img alt=""></div><div class="lb-bot"><div class="btnrow"><button class="btn" data-lb-step="-1">${ICON.back}Previous</button><button class="btn" data-lb-step="1">Next${ICON.arr}</button></div><div class="btnrow"><button class="btn" data-lb-dl>${ICON.dl}Download PNG</button><button class="btn" data-lb-close>${ICON.x}Close</button></div></div></div>`);
  lbRender();const lbEl=$("#lb");void lbEl.offsetWidth;lbEl.classList.add("on");$("[data-lb-close]").focus();document.body.style.overflow="hidden";}
function lbClose(){const lb=$("#lb");if(!lb)return;lb.classList.remove("on");setTimeout(()=>lb.remove(),150);document.body.style.overflow="";lbIdx=-1;if(lbReturn)lbReturn.focus()}
async function saveMock(i){const[id,name]=MOCKUPS[i];try{saveFile(`ultra-${id}.png`,await fetchBlob(`assets/mockups/ultra-${id}.png`))}catch(e){toast(`Couldn't load the ${name} PNG. Try again.`)}}
document.addEventListener("keydown",e=>{
  if(lbIdx>=0){if(e.key==="Escape")lbClose();else if(e.key==="ArrowRight"){lbIdx=(lbIdx+1)%MOCKUPS.length;lbRender()}else if(e.key==="ArrowLeft"){lbIdx=(lbIdx-1+MOCKUPS.length)%MOCKUPS.length;lbRender()}return}
  const etab=e.target.closest&&e.target.closest("[data-em-tab]");
  if(etab&&(e.key==="ArrowRight"||e.key==="ArrowLeft")){setEmTab((emTab+(e.key==="ArrowRight"?1:-1)+EMAILS.length)%EMAILS.length,true);return}
  const tab=e.target.closest&&e.target.closest("[data-ai-tab]");
  if(tab&&(e.key==="ArrowRight"||e.key==="ArrowLeft")){setAiTab((aiTab+(e.key==="ArrowRight"?1:-1)+AI_TABS.length)%AI_TABS.length,true)}
});

/* ---------- motion: replay on hover (pointer) or tap (touch) ---------- */
const reduce=matchMedia("(prefers-reduced-motion: reduce)"), fine=matchMedia("(hover: hover) and (pointer: fine)");
function replay(host){if(reduce.matches)return;host.classList.remove("playing");void host.offsetWidth;host.classList.add("playing")}
function bindMotion(root){$$("[data-play]",root).forEach(h=>{h.addEventListener("mouseenter",()=>{if(fine.matches)replay(h)});h.addEventListener("click",()=>{if(!fine.matches)replay(h)})})}

/* ---------- router and events ---------- */
function setAiTab(i,focus){aiTab=i;const t=$("#ai-tabs");if(!t)return;t.style.setProperty("--k",i);
  $$("[data-ai-tab]",t).forEach((b,k)=>{b.setAttribute("aria-selected",k===i);b.tabIndex=k===i?0:-1});
  $("#ai-panel").innerHTML=aiPanel();decorate($("#ai-panel"));if(focus)$$("[data-ai-tab]",t)[i].focus()}
function renderPatThumbs(){$$("[data-pat-thumb]").forEach(el=>{el.innerHTML=patternSVG({seed:0x1CF6,mode:el.dataset.patThumb,density:1,scope:"th"}).replace("<svg ",'<svg style="display:block;width:100%;height:100%" ')})}

function buildNav(cur){
  $("#nav").innerHTML=CH.map(c=>`<li class="${c.id===cur?"on":""}"><a class="top" href="#/${c.id==="home"?"":c.id}"${c.id===cur?' aria-current="page"':""}><span>${c.n.replace(".0","")}</span>${esc(c.t)}</a><ul>${c.pages.map(([n,t])=>`<li><a href="#/${c.id}/${n}" data-sub-link="${n}"><i>${n}</i>${esc(t)}</a></li>`).join("")}</ul></li>`).join("");
}
let spy,perfIO,capShow;
/* the cover sits centred on the first screen with its top level with the Home tab in the rail:
   --rail-top is that tab's distance from the top of the window */
function railTop(){const s=$("#side"),h=$("#nav > li");if(!s||!h)return;const t=Math.round(h.getBoundingClientRect().top-s.getBoundingClientRect().top);if(t>0)document.documentElement.style.setProperty("--rail-top",t+"px")}
window.addEventListener("resize",railTop);
function route(){
  const [,cid="",sub=""]=(location.hash||"#/").split("/");
  const ch=CH.find(c=>c.id===(cid||"home"))||CH[0];
  $("#page").innerHTML=renderChapter(ch);
  buildNav(ch.id);railTop();decorate($("#page"));bindMotion($("#page"));renderEmailPreview();renderSigPreview();renderGen();renderPatThumbs();updateCalc();if(window.UltraCards)$$(".fx-card").forEach(el=>UltraCards.mount(el));
  document.title=(ch.id!=="home"?ch.t+" — ":"")+"Ultra.sh Brand Guidelines";
  document.body.classList.remove("nav-open");$("#menu-btn").setAttribute("aria-expanded","false");
  if(sub){const t=document.getElementById("p-"+sub);if(t)t.scrollIntoView()}else window.scrollTo(0,0);
  if(spy)spy.disconnect();
  spy=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)$$("[data-sub-link]").forEach(a=>a.classList.toggle("cur",a.dataset.subLink===e.target.dataset.sub))}),{rootMargin:"-30% 0px -60% 0px"});
  $$("[data-sub]").forEach(s=>spy.observe(s));
  /* the benchmark (5.4) rolls out the first time it comes into view */
  if(perfIO)perfIO.disconnect();
  const perf=$("[data-perf]");if(perf){perfIO=new IntersectionObserver(es=>{if(es[0].isIntersecting){replay(perf);perfIO.disconnect()}},{threshold:.35});perfIO.observe(perf)}
  /* the caption under the cover stays hidden until you scroll */
  if(capShow)window.removeEventListener("scroll",capShow);
  const cap=$("#hero-cap");if(cap){capShow=()=>{if(window.scrollY>4){cap.classList.add("in");window.removeEventListener("scroll",capShow)}};window.addEventListener("scroll",capShow,{passive:true});capShow()}
}
window.addEventListener("hashchange",route);
document.addEventListener("input",e=>{const el=e.target;if(el.dataset&&el.dataset.calcSlider){calcState[el.dataset.calcSlider]=+el.value;updateCalc()}});
document.addEventListener("click",e=>{
  const row=e.target.closest("[data-plan]");if(row){calcState.size=+row.dataset.plan;updateCalc();return}
  const t=e.target.closest("button,a");if(!t)return;
  if(t.hasAttribute("data-perf-replay")){const p=$("[data-perf]");if(p)replay(p);return}
  if(t.dataset.emTab!==undefined){setEmTab(+t.dataset.emTab);return}
  if(t.dataset.emMode){emMode=t.dataset.emMode;$$("[data-em-mode]").forEach(b=>b.setAttribute("aria-pressed",b.dataset.emMode===emMode));renderEmailPreview();return}
  if(t.dataset.emCopy){const{t:tp,o}=emailOut();if(t.dataset.emCopy==="html")copyText(emailDoc(tp,o),`${tp.label} HTML`);else{const card=emailCard(tp,o);copyRich(card,plainOf(card),"Copied the email. Paste it into a message.")}return}
  if(t.hasAttribute("data-em-dl")){const{t:tp,o}=emailOut();saveFile(`ultra-email-${tp.id}${emMode==="tags"?"":"-sample"}.html`,emailDoc(tp,o));return}
  if(t.dataset.sigImg){sig.image=t.dataset.sigImg;saveSig();syncSigUI();renderSigPreview();return}
  if(t.dataset.sigCopy){if(t.dataset.sigCopy==="html"){copyText(sigHTML(IMG_HOST),"signature HTML");return}copyRich(sigHTML(IMG_HOST),sigPlain(),"Copied the signature. Paste it into your email settings.");return}
  if(t.hasAttribute("data-sig-dl")){saveFile("ultra-email-signature.html",sigDoc());return}
  if(t.hasAttribute("data-sig-reset")){sig={...SIG_DEF};saveSig();$$("[data-sig]").forEach(i=>i.value=sig[i.dataset.sig]||"");syncSigUI();renderSigPreview();toast("Signature reset");return}
  if(t.dataset.copy){copyText(t.dataset.copy,t.dataset.label||"value");return}
  if(t.dataset.color){const v=fmtColor(t.dataset.color,colorFmt);copyText(v,`${t.dataset.name} ${v}`,t.dataset.color);return}
  if(t.dataset.fmt){colorFmt=t.dataset.fmt;$$("[data-fmt]").forEach(b=>b.setAttribute("aria-pressed",b.dataset.fmt===colorFmt));return}
  if(t.hasAttribute("data-copy-css")){copyText(tokensCSS(),"palette CSS");return}
  if(t.hasAttribute("data-copy-json")){copyText(tokensJSON(),"tokens JSON");return}
  if(t.dataset.aiTab!==undefined){setAiTab(+t.dataset.aiTab);return}
  if(t.hasAttribute("data-ai-copy")){const[,label,,,get]=AI_TABS[aiTab];copyText(get(),label);return}
  if(t.hasAttribute("data-ai-dl")){const[,,,file,get]=AI_TABS[aiTab];saveFile(file,get());return}
  if(t.dataset.dl){download(t.dataset.dl,t);return}
  if(t.dataset.lb!==undefined){lbOpen(+t.dataset.lb);return}
  if(t.dataset.mock!==undefined){saveMock(+t.dataset.mock);return}
  if(t.dataset.banner){const n=t.dataset.banner;fetchBlob(`assets/banners/${n}`).then(b=>saveFile(n,b)).catch(()=>toast("Couldn't load that banner. Try again."));return}
  if(t.dataset.lbStep){lbIdx=(lbIdx+ +t.dataset.lbStep+MOCKUPS.length)%MOCKUPS.length;lbRender();return}
  if(t.hasAttribute("data-lb-dl")){saveMock(lbIdx);return}
  if(t.hasAttribute("data-lb-close")){lbClose();return}
  if(t.dataset.genMode){gen.mode=t.dataset.genMode;$$("[data-gen-mode]").forEach(b=>b.setAttribute("aria-pressed",b.dataset.genMode===gen.mode));renderGen();return}
  if(t.dataset.genDensity!==undefined){gen.density=+t.dataset.genDensity;$$("[data-gen-density]").forEach(b=>b.setAttribute("aria-pressed",+b.dataset.genDensity===gen.density));renderGen();return}
  if(t.dataset.gen){const a=t.dataset.gen;
    if(a==="new"){gen.seed=Math.floor(Math.random()*0xFFFF);renderGen();return}
    const svg=patternSVG(gen),base=`ultra-rack-pattern-${gen.mode}-${gen.seed.toString(16)}`;
    if(a==="svg")saveFile(base+".svg",svg);else rasterize(svg,3840).then(b=>saveFile(base+"-3840.png",b)).catch(()=>toast("Couldn't render the PNG"));return}
  if(t.dataset.pat){rasterize(patternSVG({seed:0x1CF6,mode:t.dataset.pat,density:1}),3840).then(b=>saveFile(`ultra-rack-pattern-${t.dataset.pat}-3840.png`,b)).catch(()=>toast("Couldn't render the PNG"));return}
  if(t.dataset.glyph){copyText(glyphSvg(t.dataset.glyph,"#D0EF0E"),`${t.dataset.glyph} glyph SVG`,"#D0EF0E");return}
  if(t.dataset.la){laTone=t.dataset.la;$$("[data-la]").forEach(b=>b.setAttribute("aria-pressed",b.dataset.la===laTone));const g=$("#la-grid");if(g){g.className="la "+laTone;g.innerHTML=laGrid()}return}
  if(t.dataset.logo){const [key,cw,act]=t.dataset.logo.split("|"),svg=svgOf(key,COLOURWAY[cw]),name=`ultra-${key==="lockup"?"logo":key==="badge"?"mark-tile":"mark"}-${cw}`;
    if(act==="copy")copyText(svg,"SVG");else if(act==="svg")saveFile(name+".svg",svg);
    else rasterize(svg,2000).then(b=>saveFile(name+"-2000.png",b)).catch(()=>toast("Couldn't render the PNG"));return}
  if(t.dataset.themeSet){const v=t.dataset.themeSet;if(v==="auto")document.documentElement.removeAttribute("data-theme");else document.documentElement.setAttribute("data-theme",v);
    try{localStorage.setItem("ultra-theme",v)}catch(err){}
    $$("[data-theme-set]").forEach(b=>b.setAttribute("aria-pressed",b.dataset.themeSet===v));return}
});
document.addEventListener("click",e=>{if(e.target.id==="lb"||e.target.classList.contains("lb-stage"))lbClose()});
document.addEventListener("input",e=>{const el=e.target;if(el.dataset&&el.dataset.sig){sig[el.dataset.sig]=el.value;saveSig();renderSigPreview()}});
$("#menu-btn").addEventListener("click",()=>{const o=document.body.classList.toggle("nav-open");$("#menu-btn").setAttribute("aria-expanded",o)});
$("#scrim").addEventListener("click",()=>{document.body.classList.remove("nav-open");$("#menu-btn").setAttribute("aria-expanded","false")});
$("#side-mark").innerHTML=svgOf("lockup","currentColor");
$("#tb-mark").innerHTML=svgOf("lockup","currentColor");
$("#foot-mark").innerHTML=svgOf("lockup","#FFFFFF",'role="img" aria-label="Ultra.sh"');
{const cur=document.documentElement.getAttribute("data-theme")||"auto";$$("[data-theme-set]").forEach(b=>b.setAttribute("aria-pressed",b.dataset.themeSet===cur))}
decorate(document);
route();
})();
