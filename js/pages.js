/* Pembantu bersama untuk halaman Karir dan Cerita Kita */
var CFG={wa:"62895331010707",sbUrl:"https://orpdamvocuhseokmpagt.supabase.co",sbKey:"sb_publishable_TJlAUrVTxdcHtjHZBH6KiA_mtAJIqb4"};
function waUrl(m){return "https://wa.me/"+CFG.wa+"?text="+encodeURIComponent(m)}
function sbGet(t){return fetch(CFG.sbUrl+"/rest/v1/"+t,{headers:{apikey:CFG.sbKey,Authorization:"Bearer "+CFG.sbKey}}).then(function(r){if(!r.ok)throw 0;return r.json()})}
function esc(t){return String(t==null?"":t).replace(/[&<>"']/g,function(c){return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]})}
function tgl(d){var x=new Date(d+"T00:00:00");return isNaN(x)?"":x.toLocaleDateString("id-ID",{day:"numeric",month:"long",year:"numeric"})}
function safeImg(u){return /^https:\/\/[^\s"'<>]+$/.test(u||"")?u:""}
document.querySelectorAll("[data-wa]").forEach(function(a){a.href=waUrl(a.getAttribute("data-msg")||"Halo");a.target="_blank";a.rel="noopener"});
var yr=document.getElementById("yr");if(yr)yr.textContent=new Date().getFullYear();
sbGet("site_settings?select=*").then(function(r){var st={};(r||[]).forEach(function(x){st[x.key]=x.value});var a=document.querySelector("footer a[data-wa]");if(a&&st.wa_display)a.textContent="WhatsApp "+st.wa_display}).catch(function(){});
