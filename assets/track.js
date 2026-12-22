// Lead tracking, used on every page.
const GA_ID=""; // paste your Google Analytics ID here, e.g. "G-XXXXXXXXXX"
if(GA_ID){const s=document.createElement("script");s.async=true;s.src="https://www.googletagmanager.com/gtag/js?id="+GA_ID;document.head.appendChild(s);
window.dataLayer=window.dataLayer||[];window.gtag=function(){dataLayer.push(arguments)};gtag("js",new Date());gtag("config",GA_ID)}
// Remember where the visitor came from, even if they read a blog page first.
window.leadSource=(()=>{const p=new URLSearchParams(location.search);let saved=null;
try{saved=JSON.parse(sessionStorage.getItem("lead"))}catch(e){}
if(saved&&!p.get("utm_source"))return saved;
let ref="";try{const h=new URL(document.referrer).hostname;if(h!==location.hostname)ref=h}catch(e){}
const d={source:p.get("utm_source")||ref||"direct",campaign:p.get("utm_campaign")||"",landing_page:location.pathname};
try{sessionStorage.setItem("lead",JSON.stringify(d))}catch(e){}
return d})();
document.addEventListener("click",e=>{const a=e.target.closest('a[href^="https://wa.me/"]');
if(a&&window.gtag)gtag("event","whatsapp_click",{lead_source:leadSource.source})});
