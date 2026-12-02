(()=>{
const D={
ru:{nav_about:"Обо мне",nav_projects:"Проекты",nav_numbers:"Цифры",nav_skills:"Навыки",nav_contact:"Контакты",
hero_desc:"Строю сайты с нуля — от идеи до MVP. Хакатоны, командные проекты и Linux каждый день.",scroll:"Листай вниз",
about_eb:"Обо мне",about_h:"Строю сайты от идеи до MVP.",about_p:"Студент Политехнического колледжа при КГТУ. Учился программированию в «Окурмен». Работаю один и в команде: беру задачу, собираю MVP и довожу до живого сайта.",
proj_eb:"Избранные проекты",proj_h:"Что я сделал.",proj_lab:"04 / Проекта",
p1:"GIS-платформа для оценки площадок под малые ГЭС в Кыргызстане. Проект хакатона LogosHack — я в роли QA и продакт-менеджера.",
p2:"Место, где разработчики находят команду, работу и код: профили, чаты, задачи, вакансии.",
p3:"Сайт профессионального лицея №43 на кыргызском: специальности, поступление, история.",
p4:"Сайт кулинарных рецептов Umami: поиск, избранное, кухни мира и еда из игр.",
num_eb:"В цифрах",num_h:"Коротко о главном.",n1:"Хакатонов за плечами",n2:"Место на международном хакатоне в КНУ",n3:"Года в программировании",n4:"Сайта для реальных людей",
sk_eb:"Навыки",sk_h:"Чем работаю.",
sk1_d:"Сайты с нуля: JavaScript, TypeScript, адаптив и анимации без конструкторов.",
sk2_d:"Node.js, Python, Git, Linux (EndeavourOS + GNOME), деплой на Vercel.",
sk3_d:"Тестирую, ловлю баги и веду продукт: в HydroScout — QA и продакт-менеджер.",
ct_eb:"Давай работать",ct_h:"Есть идея сайта или проекта?",ct_p:"Напиши — отвечу лично.",foot_tag:"Сделано руками, без конструкторов.",btn_proj:"Смотреть проекты",btn_msg:"Написать мне"},
ky:{nav_about:"Мен жөнүндө",nav_projects:"Долбоорлор",nav_numbers:"Сандар",nav_skills:"Көндүмдөр",nav_contact:"Байланыш",
hero_desc:"Сайттарды нөлдөн — идеядан MVPге чейин жасайм. Хакатондор, командалык долбоорлор жана күн сайын Linux.",scroll:"Ылдый жылдырыңыз",
about_eb:"Мен жөнүндө",about_h:"Сайттарды идеядан MVPге чейин жасайм.",about_p:"КМТУ алдындагы Политехникалык колледждин студентимин. Программалоону «Окурмен» борборунда үйрөндүм. Жалгыз да, командада да иштейм: милдетти алам, MVP чогултам жана иштеген сайтка чейин жеткирем.",
proj_eb:"Тандалган долбоорлор",proj_h:"Жасаган иштерим.",proj_lab:"04 / Долбоор",
p1:"Кыргызстандагы чакан ГЭСтер үчүн жайларды баалоочу GIS-платформа. LogosHack хакатонунун долбоору — мен QA жана продакт-менеджер.",
p2:"Иштеп чыгуучулар команданы, жумушту жана кодду табуучу жер: профилдер, чаттар, тапшырмалар, вакансиялар.",
p3:"№43 кесиптик лицейдин кыргыз тилиндеги сайты: адистиктер, тапшыруу, тарых.",
p4:"Umami рецепттер сайты: издөө, тандалмалар, дүйнө ашканалары жана оюндардагы тамактар.",
num_eb:"Сандар менен",num_h:"Кыскача негизгиси.",n1:"Катышкан хакатон",n2:"Орун: эл аралык хакатон, КУУ (КНУ)",n3:"Жыл программалоодо",n4:"Реалдуу адамдар үчүн сайт",
sk_eb:"Көндүмдөр",sk_h:"Эмне менен иштейм.",
sk1_d:"Сайттарды нөлдөн жасайм: JavaScript, TypeScript, адаптив жана конструкторсуз анимациялар.",
sk2_d:"Node.js, Python, Git, Linux (EndeavourOS + GNOME), Vercel'ге жайгаштыруу.",
sk3_d:"Тестирлейм, каталарды табам жана продуктуну жетектейм: HydroScout'та — QA жана продакт-менеджер.",
ct_eb:"Бирге иштейли",ct_h:"Сайт же долбоор идеяңыз барбы?",ct_p:"Жазыңыз — өзүм жооп берем.",foot_tag:"Конструкторсуз, колго жасалган.",btn_proj:"Долбоорлорду көрүү",btn_msg:"Мага жазуу"},
en:{nav_about:"About",nav_projects:"Projects",nav_numbers:"Numbers",nav_skills:"Skills",nav_contact:"Contact",
hero_desc:"I build websites from scratch — idea to MVP. Hackathons, team projects and Linux every day.",scroll:"Scroll down",
about_eb:"About",about_h:"I build sites from idea to MVP.",about_p:"Student at the Polytechnic College under KSTU. Learned programming at Okurmen. I work solo and in teams: take a task, assemble the MVP and ship it as a live site.",
proj_eb:"Selected Projects",proj_h:"Things I've built.",proj_lab:"04 / Projects",
p1:"GIS platform for assessing small-hydropower sites in Kyrgyzstan. LogosHack hackathon project — I'm QA and product manager.",
p2:"A place where developers find a team, work and code: profiles, chats, tasks, vacancies.",
p3:"Website of Vocational Lyceum No. 43 in Kyrgyz: programs, admission, history.",
p4:"Umami recipe site: search, favorites, world cuisines and food from games.",
num_eb:"By The Numbers",num_h:"At a glance.",n1:"Hackathons played",n2:"Place at the international hackathon at KNU",n3:"Years in programming",n4:"Sites for real people",
sk_eb:"Skills",sk_h:"What I work with.",
sk1_d:"Sites from scratch: JavaScript, TypeScript, responsive layouts and animation — no site builders.",
sk2_d:"Node.js, Python, Git, Linux (EndeavourOS + GNOME), deploys on Vercel.",
sk3_d:"Testing, bug hunting and product work: QA and product manager on HydroScout.",
ct_eb:"Let's work",ct_h:"Got a website or project idea?",ct_p:"Write to me — I'll reply personally.",foot_tag:"Handmade, no site builders.",btn_proj:"View projects",btn_msg:"Write to me"}};
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const RM=matchMedia("(prefers-reduced-motion: reduce)").matches;
const ld=k=>{try{return localStorage.getItem(k)}catch(e){return null}},sv=(k,v)=>{try{localStorage.setItem(k,v)}catch(e){}};
const pg=document.body.dataset.page||"x";
let lang=ld("lang");if(!D[lang])lang="ru";
window.T=k=>D[lang][k]||"";
window.applyLang=()=>{$$("[data-t]").forEach(e=>e.textContent=D[lang][e.dataset.t]||"");
 document.documentElement.lang=lang;$$("[data-lang]").forEach(b=>b.classList.toggle("on",b.dataset.lang===lang))};
$$("[data-lang]").forEach(b=>b.addEventListener("click",()=>{lang=b.dataset.lang;sv("lang",lang);applyLang();window.afterLang&&afterLang()}));
applyLang();
/* theme */
const th=ld("theme-"+pg);if(th)document.documentElement.dataset.theme=th;
const tb=$("#th");tb&&tb.addEventListener("click",()=>{const r=document.documentElement,n=r.dataset.theme==="light"?"dark":"light";r.dataset.theme=n;sv("theme-"+pg,n)});
/* sound */
let snd=ld("snd")==="1",ac,last;const sb=$("#sd");
const mark=()=>sb&&sb.classList.toggle("on",snd);mark();
function blip(f){if(!snd)return;ac=ac||new (window.AudioContext||window.webkitAudioContext)();const o=ac.createOscillator(),g=ac.createGain(),t=ac.currentTime;
 o.type="sine";o.frequency.value=f;g.gain.setValueAtTime(.04,t);g.gain.exponentialRampToValueAtTime(.0001,t+.09);o.connect(g);g.connect(ac.destination);o.start(t);o.stop(t+.1)}
sb&&sb.addEventListener("click",()=>{snd=!snd;sv("snd",snd?"1":"0");mark();blip(660)});
document.addEventListener("mouseover",e=>{const t=e.target.closest&&e.target.closest("a,button,figure.lq");if(t&&t!==last){last=t;blip(460+Math.random()*180)}});
document.addEventListener("mouseout",e=>{if(e.target===last)last=null});
/* cursor */
if(matchMedia("(hover:hover) and (pointer:fine)").matches&&!RM){document.body.classList.add("hc");
 const d=document.createElement("div"),r=document.createElement("div");d.className="cd";r.className="cr";document.body.append(d,r);
 let x=0,y=0,rx=0,ry=0;
 addEventListener("mousemove",e=>{x=e.clientX;y=e.clientY;d.style.opacity=r.style.opacity=1;d.style.transform=`translate(${x}px,${y}px)`;
  r.classList.toggle("h",!!(e.target.closest&&e.target.closest("a,button,figure.lq,h1.name")))});
 document.addEventListener("mouseleave",()=>{d.style.opacity=r.style.opacity=0});
 (function f(){rx+=(x-rx)*.16;ry+=(y-ry)*.16;r.style.transform=`translate(${rx}px,${ry}px)`;requestAnimationFrame(f)})()}
/* terminal */
const tp=$("#tp");
if(tp){const L=[["whoami","tenirberdi"],["uname -r","EndeavourOS · GNOME"],["cat stack.txt","JavaScript · TypeScript · Node.js · Python"],["ls projects/","hydroscout  devhub  lyceum43  mymenu"],["echo $STATUS","building. testing. shipping."]];
 const z=ms=>new Promise(r=>setTimeout(r,RM?0:ms));
 const io=new IntersectionObserver(async es=>{if(!es[0].isIntersecting)return;io.disconnect();
  for(const [c,o] of L){tp.insertAdjacentHTML("beforeend",'<span class="p">$ </span>');
   for(const ch of c){tp.append(ch);await z(45)}tp.append("\n");await z(250);
   tp.insertAdjacentHTML("beforeend",'<span class="o">'+o+"</span>\n");await z(350)}},{threshold:.3});
 io.observe($("#term"))}
/* shared css */
const st=document.createElement("style");st.textContent=`
.ctl{display:flex;align-items:center;gap:.375rem;pointer-events:auto}
.ctl button{min-width:2.25rem;height:2.25rem;padding:0 .5rem;border:1px solid var(--line-strong);border-radius:9999px;font-size:.75rem;font-weight:500;letter-spacing:.06em;color:var(--muted);background:transparent;transition:.25s}
.ctl button:hover,.ctl button.on{color:var(--foreground);border-color:var(--foreground)}
body.hc,body.hc a,body.hc button{cursor:none}
.cd,.cr{position:fixed;left:0;top:0;z-index:200;pointer-events:none;border-radius:9999px;opacity:0;transition:opacity .3s,width .25s,height .25s,margin .25s,background .25s}
.cd{width:.5rem;height:.5rem;margin:-.25rem 0 0 -.25rem;background:var(--accent)}
.cr{width:2.25rem;height:2.25rem;margin:-1.125rem 0 0 -1.125rem;border:1px solid var(--accent)}
.cr.h{width:4rem;height:4rem;margin:-2rem 0 0 -2rem;background:color-mix(in srgb,var(--accent) 18%,transparent)}
.term{border:1px solid var(--line-strong);border-radius:.5rem;background:var(--surface);overflow:hidden;font-family:ui-monospace,"JetBrains Mono",Menlo,Consolas,monospace}
.term .tb{display:flex;align-items:center;gap:.5rem;padding:.75rem 1rem;border-bottom:1px solid var(--line);font-size:.8125rem;color:var(--muted)}
.term .tb i{width:.625rem;height:.625rem;border-radius:9999px;background:var(--line-strong)}
.term .tb i:first-child{background:var(--accent)}
.term pre{padding:1.25rem 1.25rem 1.5rem;min-height:17rem;font:inherit;font-size:.9375rem;line-height:1.7;white-space:pre-wrap;color:var(--foreground)}
.term .p{color:var(--accent)}.term .o{color:var(--muted)}
.term pre:after{content:"▍";color:var(--accent);animation:bl 1s steps(1) infinite}
@keyframes bl{50%{opacity:0}}`;
document.head.append(st);
})();
