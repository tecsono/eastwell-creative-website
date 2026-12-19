// Edit these amounts once. The page and inquiry form both use these figures.
const prices = {
  setup: 200,
  website: 30,
  google: 20,
  minorUpdates: 3,
  get bundle() { return this.website + this.google; }
};
const dollars = amount => "$" + amount;

// Confirmed service terms. Both timings use business days.
const serviceTerms = {
  websiteOwner: "Once you’ve paid the setup fee, you own the design and code created specifically for your site. Eastwell keeps its reusable tools and templates. You can keep using them as part of your site, even if another provider manages it.",
  domainOwner: "Your domain is yours from day one. We register it in your name and manage renewals while you’re with us. If you leave, we hand over control and help you transfer it. Your registrar may limit when you can move it to another registrar.",
  contentOwner: "You keep the rights to the text and photos you provide. Once you’ve paid the setup fee, you own the original content we create specifically for your site. Third-party fonts, images and other licensed materials keep their original license terms.",
  notice: "Service is month-to-month. Email us before your next renewal to cancel. We won’t bill you for another month. Hosting and support continue through the month you’ve paid for.",
  handoff: "We send you a ZIP of your website files and hand over your domain. You or your new provider take over hosting, updates and domain renewals. Set up hosting before your paid month ends to avoid a gap. Forms and other connected services may need to be set up again.",
  launchDays: 2,
  get timeline() {
    return "We launch within " + this.launchDays + " business days of kickoff. Kickoff starts once we have all your business details, text, photos, links and account access. We need your approval before launch. Waiting for feedback or extra materials can push back the launch date.";
  },
};

(() => {
  for (const node of document.querySelectorAll("[data-money]")) {
    node.textContent = dollars(prices[node.dataset.money]);
  }
  for (const node of document.querySelectorAll("[data-limit]")) node.textContent = prices.minorUpdates;
  for (const node of document.querySelectorAll("[data-priced]")) node.hidden = false;

  const preview = new URLSearchParams(location.search).get("terms") === "preview";
  for (const node of document.querySelectorAll("[data-term]")) {
    node.textContent = serviceTerms[node.dataset.term];
  }
  if (preview) {
    for (const group of document.querySelectorAll(".faq-list details")) group.open = true;
  }
})();

// Optional public contact and analytics settings.
const localBusiness = {
  phone: "{{PHONE}}",
  // Leave this alone when Cloudflare automatically injects Web Analytics.
  // For manual installation only, use the public beacon token, never an API key.
  analyticsToken: "{{CLOUDFLARE_WEB_ANALYTICS_TOKEN}}",
};

(() => {
  const schema = document.getElementById("eastwell-schema");
  const data = JSON.parse(schema.textContent);
  const org = data["@graph"][0];
  const { phone, analyticsToken } = localBusiness;
  if (/^\+?[\d ()-]{7,}$/.test(phone)) org.telephone = phone;
  schema.textContent = JSON.stringify(data);
  if (location.hostname !== "eastwellcreative.com" || !/^[a-f0-9]{32}$/i.test(analyticsToken)
      || document.querySelector('script[src*="cloudflareinsights.com/beacon"]')) return;
  const beacon = document.createElement("script");
  beacon.src = "https://static.cloudflareinsights.com/beacon.min.js";
  beacon.defer = true;
  beacon.dataset.cfBeacon = JSON.stringify({ token: analyticsToken, spa: false });
  document.head.append(beacon);
})();

// Optional Zaraz event counts. Never pass form fields, tokens or contact details.
function countEvent(name) {
  try {
    if (typeof window.zaraz?.track === "function") {
      Promise.resolve(window.zaraz.track(name)).catch(() => {});
    }
  } catch { /* Analytics must never interrupt a form submission. */ }
}
document.addEventListener("click", event => {
  const link = event.target.closest("a[data-cta]");
  if (link) countEvent("cta_" + link.dataset.cta);
});

// Editable About and Work content. Replace the tokens inside the quotes.
// Put photos in images/ and use paths like images/portrait.webp.
// Only publish approved client quotes. Leave unused slots unchanged.
const eastwellStories = {
  founder: { name: "{{FOUNDER_NAME}}", photo: "{{FOUNDER_PHOTO}}" },
  // Add an alt field for a client photo that conveys information beyond its caption.
  clients: [
    {
      name: "{{CLIENT_1_BUSINESS}}",
      photo: "{{CLIENT_1_PHOTO}}",
      services: "{{CLIENT_1_SERVICES}}",
      quote: "{{CLIENT_1_QUOTE}}",
    },
    {
      name: "{{CLIENT_2_BUSINESS}}",
      photo: "{{CLIENT_2_PHOTO}}",
      services: "{{CLIENT_2_SERVICES}}",
      quote: "{{CLIENT_2_QUOTE}}",
    },
    {
      name: "{{CLIENT_3_BUSINESS}}",
      photo: "{{CLIENT_3_PHOTO}}",
      services: "{{CLIENT_3_SERVICES}}",
      quote: "{{CLIENT_3_QUOTE}}",
    },
  ],
  // Duplicate this entry to publish more standalone testimonials.
  testimonials: [
    { quote: "{{TESTIMONIAL_QUOTE}}", attribution: "{{TESTIMONIAL_ATTRIBUTION}}" },
  ],
};

(()=>{"use strict";const e=e=>document.querySelector(e);const t=e=>[...document.querySelectorAll(e)];const n=matchMedia("(prefers-reduced-motion: reduce)");const o=e("[data-mobile-nav]");e("[data-year]").textContent=String((new Date).getFullYear());const i=o.querySelector("summary");i.addEventListener("click",(e=>{e.preventDefault();o.open=!o.open}));o.addEventListener("toggle",(()=>{i.querySelector("span").textContent=o.open?"Close":"Menu"}));o.addEventListener("keydown",(e=>{if(e.key==="Escape"&&o.open){o.open=false;o.querySelector("summary").focus()}}));o.addEventListener("focusout",(e=>{if(e.relatedTarget&&!o.contains(e.relatedTarget))o.open=false}));document.addEventListener("click",(t=>{const i=t.target.closest('a[href^="#"]');if(o.open&&!o.contains(t.target))o.open=false;if(!i||t.defaultPrevented||t.button||t.ctrlKey||t.metaKey||t.shiftKey||t.altKey)return;const r=document.getElementById(i.hash.slice(1));if(!r)return;t.preventDefault();o.open=false;const a=r===document.documentElement?e(".site-header .wordmark"):r;if(a.tabIndex<0)a.tabIndex=-1;a.focus({preventScroll:true});if(location.hash!==i.hash)history.pushState(null,"",i.hash);r.scrollIntoView({behavior:n.matches?"instant":"smooth",block:"start"})}));const r=t('[data-section-nav] a[href^="#"]');if("IntersectionObserver"in window){let de;let le="";const ue=new Set;function fe(){de?.disconnect();ue.clear();const e=window.innerHeight;const n=Math.floor(e/3);de=new IntersectionObserver((e=>{for(const t of e){if(t.isIntersecting)ue.add(t.target.id);else ue.delete(t.target.id)}const t=[...ue].pop()||"";if(t===le)return;le=t;for(const e of r){if(e.hash.slice(1)===t)e.setAttribute("aria-current","location");else e.removeAttribute("aria-current")}}),{rootMargin:"-"+n+"px 0px -"+Math.max(0,e-n-1)+"px 0px"});for(const e of t("main section[id]"))de.observe(e)}fe();let me;window.addEventListener("resize",(()=>{clearTimeout(me);me=setTimeout(fe,150)}))}const a=t("[data-concept]");const s=e("[data-next-design]");let c=0;if(a.length>1){s.hidden=false;s.addEventListener("click",(()=>{a[c].hidden=true;c=(c+1)%a.length;a[c].hidden=false;e("[data-concept-name]").textContent=a[c].dataset.concept}))}const d=e("[data-inquiry]");const l=e("[data-contact-method]");const u=e("[data-contact-value]");const f=e("[data-inquiry-status]");const m=e("[data-manual-copy]");const p=e("[data-copy-draft]");const h=d.getAttribute("action").slice("mailto:".length);const g=d.elements.namedItem("google");const y=e("[data-total]");const b=d.querySelector("[type=submit]");const v=e("[data-submit-label]");const w=e("#draft-help");const x=e("[data-verification]");const k=new Map;const E=localBusiness.phone;const q=e("[data-help]");const C=/Instagram|FBAN|FBAV|FB_IAB|FBIOS|Messenger|TikTok|Bytedance|Snapchat|LinkedInApp|Line\/|Pinterest|Twitter|; wv\)/i.test(navigator.userAgent);function S(e){const t=/^(?:fallback: )?(?:availability [12]\/2 |submit: )?(?:HTTP [0-9]{3} (?:invalid|verification|delivery|origin|unavailable|format|missing|request rejected|non-JSON)|offline|network error|timeout|invalid JSON|unexpected response [0-9]{3}|endpoint disabled or missing configuration|missing site key|turnstile (?:script timeout|widget timeout|challenge timeout|unsupported browser|render failed|script blocked or unreachable|error (?:[0-9]{1,6}|unknown)))(?:; retrying)?$/;console.info("[Eastwell form]",t.test(e)?e:"request failed")}const L=e("[data-email]");L.textContent=h;L.href="mailto:"+h;if(/^\+?[\d ()-]{7,}$/.test(E)){const pe=e("[data-call] a");pe.textContent=E;pe.href="tel:"+E.replace(/[^\d+]/g,"");e("[data-call]").hidden=false}const T=e(".quick-contact");const I=e("[data-quick-phone]");const A=e("[data-quick-email]");A.href="mailto:"+h;if(!e("[data-call]").hidden){const he=E.replace(/[^\d+]/g,"");A.hidden=true;I.hidden=false;e("[data-quick-call]").href="tel:"+he;e("[data-quick-text]").href="sms:"+he;document.addEventListener("click",(e=>{if(!I.contains(e.target)||e.target.closest("a"))I.open=false}));document.addEventListener("keydown",(e=>{if(e.key==="Escape"&&I.open){I.open=false;I.querySelector("summary").focus()}}));I.addEventListener("focusout",(e=>{if(e.relatedTarget&&!I.contains(e.relatedTarget))I.open=false}))}const B=e("[data-copy-status]");const O=["name","business","replyTo","message"].map((e=>d.elements.namedItem(e)));const P=e("[data-price-announcement]");let j="email";let M=false;let R=false;let W=false;let H="";let K="";let z;let F=0;let N;let D;let $=false;function J(e,t=""){f.textContent=e;f.dataset.state=t}function Y(t,n,o=false){S(t);J(n,"error");q.hidden=false;e("[data-app-hint]").hidden=!C;if(o)f.focus()}function U(){const e=g.checked?"Website + Google":"Website only";const t=g.checked?prices.bundle:prices.website;const n=e+" · "+dollars(t)+"/month, plus setup starting at "+dollars(prices.setup)+".";if(y.textContent!==n)y.textContent=n}e("[data-both]").addEventListener("click",(e=>{if(e.metaKey||e.ctrlKey||e.shiftKey||e.altKey||M)return;g.checked=true;U()}));g.addEventListener("change",U);g.addEventListener("blur",(()=>{if(P.textContent!==y.textContent)P.textContent=y.textContent}));function V(){if(j===l.value)return;k.set(j,u.value);j=l.value;const t=j==="phone";e("[data-contact-label]").textContent=t?"Phone number":"Email address";u.type=t?"tel":"email";u.autocomplete=u.type;u.value=k.get(j)||"";G(u,"")}function _(e){const t=e.value.trim();if(e.name==="name"&&!t)return"Enter your name.";if(e.name==="business"&&!t)return"Enter your business name.";if(e.value.length>e.maxLength)return"Use up to "+e.maxLength+" characters.";if(e.name==="message")return/[\x00-\x08\x0b\x0c\x0e-\x1f]/.test(t)?"Remove special control characters.":"";if(/[\x00-\x1f\x7f\u2028\u2029]/.test(t))return"Enter one line of text.";if(e!==u)return"";if(j==="phone"){if(t.replace(/\D/g,"").length<7)return"Enter a phone number with at least seven digits.";if(!/^[0-9+(). #x-]{7,45}$/i.test(t))return"Use digits and standard phone punctuation, up to 45 characters."}else if(e.validity.typeMismatch||!/^[a-z0-9.!#$%&'*+/=?^_{}~|-]+@[a-z0-9.-]+\.[a-z]{2,63}$/i.test(t)){return"Enter a full email address, such as name@example.com."}return""}function G(e,t){const n=document.getElementById(e.name+"-error");n.hidden=!t;n.textContent=t;if(t)e.setAttribute("aria-invalid","true");else e.removeAttribute("aria-invalid")}function Q(){for(const e of O)G(e,_(e));const e=O.find((e=>e.hasAttribute("aria-invalid")));if(e)e.focus();return!e}for(const ge of O){ge.addEventListener("input",(()=>{if(ge.hasAttribute("aria-invalid")&&!_(ge))G(ge,"")}))}e("[data-method-label]").hidden=false;p.hidden=false;l.addEventListener("change",V);window.addEventListener("pageshow",(e=>{V();U();if(e.persisted&&!M&&!R){$=false;ne();H="";ce()}}));V();U();d.addEventListener("input",(e=>{if(e.target.type==="hidden")return;m.hidden=true;B.textContent="";if(f.dataset.state==="accepted")J("")}));function X(){const e=new FormData(d);return{name:e.get("name").trim(),business:e.get("business").trim(),method:j,replyTo:u.value.trim(),message:e.get("message").trim(),google:g.checked,website:e.get("website")||"",token:K}}function Z(){const e=X();const t=["Name: "+e.name,"Business: "+e.business,"Preferred reply: "+(j==="phone"?"Phone":"Email"),"Reply to: "+e.replyTo,"Services: "+(e.google?"Website and Google Business Profile management":"Website"),"",e.message].join("\r\n").trim().replace(/\r?\n/g,"\r\n");return{subject:"Website inquiry from "+e.business,body:t}}function ee(e){const t=m.querySelector("textarea");t.value=e;m.hidden=false;B.textContent="Select and copy the text below.";t.focus();t.select()}async function te(e,t){try{await navigator.clipboard.writeText(e);m.hidden=true;B.textContent=t}catch{ee(e)}}p.addEventListener("click",(()=>te(Z().body,"Message copied. Paste it into an email to "+h+".")));e("[data-copy-email]").addEventListener("click",(()=>te(h,"Email address copied.")));e("[data-draft]").addEventListener("click",(()=>{const{subject:e,body:t}=Z();const n=d.action+"?subject="+encodeURIComponent(e)+"&body="+encodeURIComponent(t);if(n.length>2e3)return ee(t);window.location.href=n}));function ne(){F++;clearTimeout(N);K="";if(z!==undefined){try{window.turnstile.remove(z)}catch{}}z=undefined;x.textContent="";if(D&&!window.turnstile)D.remove();D=undefined}function oe(e,t=false){ne();W=true;v.textContent="Retry connection";w.textContent="Retry to reconnect, then send your inquiry.";Y("fallback: "+e,"We couldn’t connect to the form. Your details are still here.",t)}function ie(){$=true;if(!H||R||W||M||D||z!==undefined)return;const e=++F;const t=()=>e===F&&!M;function n(e){if(t())oe("turnstile "+e)}function o(e){clearTimeout(N);N=setTimeout((()=>n(e)),2e4)}function i(){if(!t())return;o("widget timeout");try{const e=x.clientWidth<300;x.style.minHeight=e?"140px":"65px";z=window.turnstile.render(x,{sitekey:H,action:"inquiry",size:e?"compact":"flexible","before-interactive-callback":()=>{if(t())clearTimeout(N)},callback:e=>{if(!t())return;clearTimeout(N);K=e;if(f.dataset.state==="verify")J("")},"expired-callback":()=>{if(!t())return;ne();ie()},"error-callback":e=>{n("error "+(/^\d+$/.test(e)?e:"unknown"));return true},"timeout-callback":()=>n("challenge timeout"),"unsupported-callback":()=>n("unsupported browser")})}catch{n("render failed")}}if(window.turnstile?.render)return i();o("script timeout");D=document.createElement("script");D.src="https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit";D.async=true;D.onerror=()=>n("script blocked or unreachable");D.onload=i;document.head.append(D)}async function re(e,t){const n=new AbortController;const o=setTimeout((()=>n.abort()),t);try{const t=await fetch("/api/inquiry",{...e,cache:"no-store",signal:n.signal});const o="HTTP "+t.status;if(!t.headers.get("content-type")?.includes("application/json"))throw Error(o+" non-JSON");const i=await t.json();if(!t.ok){const e=["invalid","verification","delivery","origin","unavailable","format","missing"].includes(i?.reason)?i.reason:"request rejected";throw Error(o+" "+e)}return{code:t.status,body:i}}catch(e){if(n.signal.aborted)throw Error("timeout");if(e instanceof SyntaxError)throw Error("invalid JSON");if(/^HTTP \d+ /.test(e.message))throw e;throw Error(navigator.onLine===false?"offline":"network error")}finally{clearTimeout(o)}}async function ae(e=false){if(R||M)return;ne();H="";W=false;R=true;v.textContent="Checking form…";b.setAttribute("aria-disabled","true");w.textContent="";if(e)J("Reconnecting…");try{for(let t=1;t<=2;t++){try{const{body:e}=await re({headers:{Accept:"application/json"}},8e3);if(e?.enabled!==true)throw Error("endpoint disabled or missing configuration");if(!e.sitekey)throw Error("missing site key");H=e.sitekey;break}catch(n){const o="availability "+t+"/2 "+n.message;if(t===2)return oe(o,e);S(o+"; retrying");await new Promise((e=>setTimeout(e,700)))}}q.hidden=true;v.textContent="Send inquiry";w.textContent="Your inquiry goes directly to Eastwell.";if(e||f.dataset.state==="error")J("Connected. Complete the spam check and send your inquiry.")}finally{R=false;b.removeAttribute("aria-disabled");if($)ie()}}d.addEventListener("submit",(async e=>{e.preventDefault();if(M||R)return;if(W)return ae(true);if(!$)return se();if(!Q())return;if(!K){ie();if(!W){J("Please complete the spam check above, then send again.","verify");f.focus()}return}const t=X();const n=d.querySelector("fieldset");M=true;n.disabled=true;v.textContent="Sending…";d.setAttribute("aria-busy","true");J("");let o=false;try{const{code:e,body:n}=await re({method:"POST",headers:{"Content-Type":"application/json",Accept:"application/json"},body:JSON.stringify(t)},26e3);if(e!==202||n?.ok!==true)throw Error("unexpected response "+e);o=true;countEvent("inquiry_accepted")}catch(e){const t=e.message.endsWith(" verification")?"The spam check failed. Complete the new check and send again.":e.message.endsWith(" invalid")?"We couldn’t validate your details. Check your name, business and reply details.":"We couldn’t confirm delivery. Your details are still here. Try again or email us.";Y("submit: "+e.message,t)}finally{M=false;n.disabled=false;d.removeAttribute("aria-busy");v.textContent="Send inquiry"}ne();if(o){d.reset();k.clear();V();U();P.textContent="";q.hidden=true;m.hidden=true;m.querySelector("textarea").value="";B.textContent="";J("Thanks. Your inquiry has been submitted to Eastwell.","accepted")}f.focus();if(!o)ie()}));d.noValidate=true;v.textContent="Send inquiry";w.textContent="";function se(){if($)return;$=true;ae()}function ce(){const e=d.getBoundingClientRect();const t=e.bottom>=0&&e.top<=window.innerHeight;T.hidden=t||o.open;if(T.hidden)I.open=false;if(e.bottom>-500&&e.top<window.innerHeight+500)se()}d.addEventListener("focusin",(()=>{T.hidden=true;if($)ie();else se()}));d.addEventListener("focusout",(()=>requestAnimationFrame(ce)));o.addEventListener("toggle",ce);if("IntersectionObserver"in window){const ye=new IntersectionObserver((e=>{if(e.some((e=>e.isIntersecting))){ye.disconnect();se()}}),{rootMargin:"500px 0px"});ye.observe(d);const be=new IntersectionObserver(ce);be.observe(d)}else{window.addEventListener("scroll",ce,{passive:true});window.addEventListener("resize",ce)}ce();window.addEventListener("online",(()=>{if(W&&$&&d.getBoundingClientRect().top<innerHeight+500&&d.getBoundingClientRect().bottom>-500)ae()}));if(!n.matches&&"IntersectionObserver"in window){const ve=new IntersectionObserver((e=>{for(const t of e){if(t.isIntersecting){t.target.classList.add("reveal-on-entry");ve.unobserve(t.target)}}}),{rootMargin:"0px 0px 32px",threshold:.1});for(const we of t(".section-head,.service,.steps li,.package,.profile-addon,.about-copy,.faq-list details,.inquiry")){if(we.getBoundingClientRect().top>=document.documentElement.clientHeight)ve.observe(we)}}})();(()=>{const{founder:e,clients:t,testimonials:n}=eastwellStories;const o=e=>typeof e==="string"&&e.trim()&&!e.includes("{{");const i=(e,t,n)=>{const o=document.createElement(t);o.textContent=n;e.append(o);return o};function r(e,t,n){const o=new Image;o.loading="lazy";o.decoding="async";o.alt=n;o.onerror=()=>{o.remove();if(e.hasAttribute("data-founder-photo"))e.hidden=true};o.src=t;e.append(o)}if(o(e.name)){const t=document.querySelector("[data-founder-name]");t.textContent=e.name+", founder";t.hidden=false}if(o(e.photo)){const t=document.querySelector("[data-founder-photo]");t.hidden=false;r(t,e.photo,o(e.name)?e.name:"Eastwell founder")}const a=document.querySelector("[data-clients]");for(const e of t){if(![e.name,e.photo,e.services,e.quote].every(o))continue;const t=i(a.querySelector(".story-grid"),"article","");r(t,e.photo,o(e.alt)?e.alt:"");i(t,"h4",e.name);i(t,"p",e.services);i(t,"blockquote","“"+e.quote+"”");a.hidden=false}const s=document.querySelector("[data-testimonials]");for(const e of n){if(!o(e.quote)||!o(e.attribution))continue;const t=i(s.querySelector(".story-grid"),"figure","");i(t,"blockquote","“"+e.quote+"”");i(t,"figcaption",e.attribution);s.hidden=false}})();
