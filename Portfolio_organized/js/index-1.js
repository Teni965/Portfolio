const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const RM=matchMedia("(prefers-reduced-motion: reduce)").matches;
function grid(){const w=innerWidth,red=((1920-w)/1920)*100*.6666,s=16-16*red/100;
 if(s>16)document.documentElement.style.fontSize=s+"px";else document.documentElement.style.removeProperty("font-size")}
grid();addEventListener("resize",grid);
$("#yr").textContent=new Date().getFullYear();
let lenis=null;
try{const {default:Lenis}=await import("https://cdn.jsdelivr.net/npm/lenis@1.3.19/dist/lenis.mjs");
 lenis=new Lenis({smoothWheel:true});const raf=t=>{lenis.raf(t);requestAnimationFrame(raf)};requestAnimationFrame(raf)}catch(e){}
$$('a[href^="#"]').forEach(a=>a.addEventListener("click",e=>{const id=a.getAttribute("href"),t=id==="#top"?0:$(id);
 if(t===null)return;e.preventDefault();$("#menu").classList.remove("o");$("#bg").classList.remove("o");lenis&&lenis.start();
 lenis?lenis.scrollTo(t):(t===0?scrollTo({top:0,behavior:"smooth"}):t.scrollIntoView({behavior:"smooth"}))}));

/* data */
const P=[["HydroScout","https://www.hydroscout.energy/","images/hydroscout.png","Web GIS · LogosHack","Live site"],
["devhub","https://github.com/Nurtilek558/devhub","images/devhub.png","Developer network","GitHub"],
["lyceum43","https://github.com/Teni965/lyceum43","images/lyceum43.png","Website · KG","GitHub"],
["MyMenu","https://mymenu-hazel.vercel.app/","images/mymenu.png","Recipes · Umami","Live site"]];
const S=["Frontend","Backend & Tools","QA & Product"];
$("#tr").innerHTML=[0,1].map(()=>["Idea To MVP","Ship Fast","Test Everything","Linux Daily","Build Together"].map(w=>`<span class="d">${w}</span>`).join("")).join("");
$("#vl").innerHTML=P.map((p,i)=>`<li class="rv" style="--y:60px;--d:${i%2?.12:0}s"><a class="vc" href="${p[1]}" target="_blank" rel="noreferrer noopener" style="display:block"><figure class="lq" data-max="28" data-src="${p[2]}" data-pos="top" style="aspect-ratio:16/11;width:100%;border-radius:.125rem" role="img" aria-label="${p[0]}"></figure><div class="vr"><div><h3>${p[0]}</h3><p class="mut" data-t="p${i+1}"></p></div><div class="lab o" style="margin-top:0">${p[4]} ↗</div></div><span class="lab">${p[3]}</span></a></li>`).join("");
$("#vs").innerHTML=S.map((s,i)=>`<li><button class="vb" data-i="${i}"><em>0${i+1}</em><span><strong>${s}</strong></span><u></u></button></li>`).join("");
applyLang();

/* text split */
function split(h){const t=h.textContent;h.setAttribute("aria-label",t);h.textContent="";
 t.split(" ").forEach((w,i,a)=>{const m=document.createElement("span");m.className="m";const s=document.createElement("span");s.style.setProperty("--d",i*.09+"s");s.textContent=w;m.append(s);h.append(m);
  if(i<a.length-1){const g=document.createElement("span");g.className="sp";h.append(g)}})}
$$("[data-h]").forEach(h=>split(h));
$$(".roles div").forEach((d,i)=>{const t=d.textContent;d.innerHTML=`<span class="m"><span style="--d:${.2+i*.08}s">${t}</span></span>`});
$$("[data-letters]").forEach(l=>{const b=parseFloat(l.dataset.letters),t=l.textContent;l.textContent="";
 [...t].forEach((c,i)=>{const e=document.createElement("i");e.textContent=c;e.style.setProperty("--d",(b+i*.052)+"s");l.append(e)})});
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add("in");io.unobserve(e.target)}}));
$$(".rv,[data-h]").filter(e=>!["hd","cue"].includes(e.id)).forEach(e=>io.observe(e));

/* liquid */
let uid=0;
function filt(host){const id="f"+uid++;host.insertAdjacentHTML("afterbegin",`<svg aria-hidden="true" style="position:absolute;width:0;height:0"><filter id="${id}" x="-5%" y="-10%" width="110%" height="120%"><feTurbulence type="fractalNoise" baseFrequency="0.009" numOctaves="2" result="noise"/><feDisplacementMap in="SourceGraphic" in2="noise" scale="1"/></filter></svg>`);return [id,$("feTurbulence",host),$("feDisplacementMap",host)]}
function spring(cb){let v=0,vel=0,t=0,run=0,last=0;
 const st=n=>{const dt=Math.min((n-last)/1000,.032);last=n;vel+=(140*(t-v)-13*vel)*dt;v+=vel*dt;cb(v);
  if(Math.abs(t-v)>.002||Math.abs(vel)>.002)requestAnimationFrame(st);else{run=0;v=t;cb(v)}};
 return x=>{if(innerWidth<=768||!matchMedia("(hover:hover)").matches||RM)return;t=x;if(!run){run=1;last=performance.now();requestAnimationFrame(st)}}}
$$("figure.lq").forEach(f=>{const [id,tb,dm]=filt(f),max=+f.dataset.max,img=new Image();
 img.alt="";img.src=f.dataset.src;img.style.cssText=`position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:${f.dataset.pos||"center"};filter:url(#${id})`;
 img.onerror=()=>{img.remove();f.style.background="radial-gradient(130% 130% at 30% 15%,var(--surface-2),var(--background))"};
 f.append(img);f.insertAdjacentHTML("beforeend",'<div class="vg"></div><div class="vl"></div><div class="gl"></div>');
 const vl=$(".vl",f),gl=$(".gl",f);
 const go=spring(v=>{dm.setAttribute("scale",Math.max(1,1+(max-1)*v));tb.setAttribute("baseFrequency",(.009+.013*Math.max(0,v)).toFixed(4));
  const c=Math.min(1,Math.max(0,v));vl.style.opacity=.88*(1-c);gl.style.opacity=c});
 f.onmouseenter=()=>go(1);f.onmouseleave=()=>go(0)});
/* name liquid */
{const nm=$("h1.name"),[id,tb,dm]=filt(document.body),u=`url(#${id})`;let hov=0;
 const go=spring(v=>{dm.setAttribute("scale",Math.max(1,1+49*v));tb.setAttribute("baseFrequency",(.009+.013*Math.max(0,v)).toFixed(4))});
 nm.onmouseenter=()=>{hov=1;nm.style.filter=u;go(1)};
 nm.onmouseleave=()=>{hov=0;go(0);setTimeout(()=>{if(!hov)nm.style.filter=""},1400)}}
/* hero glow */
$("#top").addEventListener("mousemove",e=>{const r=e.currentTarget.getBoundingClientRect();e.currentTarget.style.setProperty("--mx",(e.clientX-r.left)+"px");e.currentTarget.style.setProperty("--my",(e.clientY-r.top)+"px")});

/* skills */
let cur=0;
function show(i){cur=i;$$(".vb").forEach((b,k)=>b.classList.toggle("a",k===i));$("#skt").textContent=S[i];
 const p=$("#q");p.innerHTML="";
 T("sk"+(i+1)+"_d").split(" ").forEach(w=>{const s=document.createElement("span");s.className="w";s.innerHTML=`<span style="--d:${p.children.length*.022}s">${w}</span>`;p.append(s," ")});
 requestAnimationFrame(()=>requestAnimationFrame(()=>$$(".w",p).forEach(x=>x.classList.add("on"))))}
$$(".vb").forEach(b=>{const i=+b.dataset.i;["mouseenter","focus","click"].forEach(ev=>b.addEventListener(ev,()=>{if(i!==cur)show(i)}))});
show(0);
window.afterLang=()=>{$$("[data-h]").forEach(h=>split(h));show(cur)};

/* menu */
$("#bg").addEventListener("click",()=>{const o=$("#menu").classList.toggle("o");$("#bg").classList.toggle("o",o);lenis&&(o?lenis.stop():lenis.start())});

/* preloader */
const pre=$("#pre"),hero=$("#top");
const reveal=()=>{hero.classList.add("go");$("#hd").classList.add("in");$("#cue").classList.add("in")};
if(RM)reveal();
else{document.documentElement.classList.add("lock");lenis&&lenis.stop();scrollTo(0,0);
 const t0=performance.now(),c=$("#cnt");
 (function tick(n){const p=Math.min((n-t0)/2000,1);c.textContent=Math.round(p*100);
  if(p<1)return requestAnimationFrame(tick);
  pre.classList.add("fade");
  setTimeout(()=>{pre.classList.add("wipe");
   setTimeout(()=>{pre.classList.add("done");pre.setAttribute("aria-hidden","true");document.documentElement.classList.remove("lock");lenis&&lenis.start()},650)},500)})(t0);
 setTimeout(reveal,2500)}
