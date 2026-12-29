import React,{useEffect,useRef,useState} from 'react';
import {createRoot} from 'react-dom/client';
import {motion,useScroll,useTransform,useInView} from 'motion/react';
import './style.css';
import {IMAGES} from './images.js';

const DEF={whatsapp:'',areas:'Nagpur and nearby areas — confirm your locality on WhatsApp',heroTitle:'Ghar jaisa khana, har din.',heroSub:'Fresh, hygienic home-style tiffin — lunch + dinner, weekly menu, monthly plans.',
plans:[{name:'Half Veg Tiffin',sub:'2-time · Lunch + Dinner',price:2600,type:'Veg',items:'4 Chapati · Rice · Daal · Vegetable'},{name:'Full Veg Tiffin',sub:'2-time · Lunch + Dinner',price:3200,type:'Veg',badge:'Popular',items:'5 Chapati · Rice · Daal · Vegetable'},{name:'Full Non-Veg Tiffin',sub:'2-time · Lunch + Dinner',price:3500,type:'Non-Veg',badge:"Chef's Choice",items:'5 Chapati · Rice · Daal · Non-Veg Curry'}],
addons:[['Extra Chapati',8],['Extra Rice',10],['Extra Daal',12],['Raita',15],['Salad',20]],
menu:[['Monday','Aloo Gobi · Dal Tadka · Rice · Chapati'],['Tuesday','Bhindi Masala · Moong Dal · Rice · Chapati'],['Wednesday','Mix Veg · Dal Fry · Jeera Rice · Chapati'],['Thursday','Baingan Bharta · Masoor Dal · Rice · Chapati'],['Friday','Paneer / Non-Veg Curry · Dal · Rice · Chapati'],['Saturday','Chole · Dal · Rice · Chapati'],['Sunday','Special Thali — confirm on WhatsApp']]};
const load=(k,d)=>{try{return JSON.parse(localStorage.getItem(k))||d}catch{return d}};
const save=(k,v)=>localStorage.setItem(k,JSON.stringify(v));
function track(type,label){const a=load('pt_analytics',[]);a.push({type,label,time:new Date().toISOString(),device:/Mobi/.test(navigator.userAgent)?'Mobile':'Desktop',ref:document.referrer||'Direct',page:location.pathname});save('pt_analytics',a.slice(-500))}

function Btn({children,onClick,ghost,dark}){const[l,setL]=useState(false);const go=e=>{track('cta',typeof children==='string'?children:'CTA');setL(true);setTimeout(()=>{setL(false);onClick&&onClick(e)},900)};
return <button className={'btn '+(ghost?'ghost ':'')+(dark?'dark':'')} onClick={go} aria-busy={l}>{l?<><span className="spin"/>Opening…</>:<>{children}<span className="arr">→</span></>}</button>}

const Reveal=({children,delay=0,className})=>{const r=useRef();const v=useInView(r,{once:true,margin:'-60px'});
return <motion.div ref={r} className={className} initial={{opacity:0,y:36}} animate={v?{opacity:1,y:0}:{}} transition={{duration:.8,delay,ease:[.22,1,.36,1]}}>{children}</motion.div>};

const Label=({n,t})=><div className="label"><span>{n}</span><i/><span>{t}</span></div>;

function App(){const[path,setPath]=useState(location.pathname);const[c,setC]=useState(()=>load('pt_content',DEF));
const heroRef=useRef();const {scrollYProgress}=useScroll({target:heroRef,offset:['start start','end start']});
const yImg=useTransform(scrollYProgress,[0,1],[0,90]);const yTxt=useTransform(scrollYProgress,[0,1],[0,-50]);
useEffect(()=>{track('view',location.pathname);const f=()=>setPath(location.pathname);addEventListener('popstate',f);return()=>removeEventListener('popstate',f)},[]);
const nav=p=>{history.pushState({},'',p);setPath(p);track('view',p);scrollTo({top:0})};
const wa=msg=>c.whatsapp?`https://wa.me/${c.whatsapp}?text=${encodeURIComponent(msg)}`:null;
const enquiry=plan=>{const name=prompt('Your name');if(!name)return;const phone=prompt('Your WhatsApp number');const e=load('pt_enquiries',[]);e.push({name,phone,plan,time:new Date().toISOString()});save('pt_enquiries',e);track('enquiry',plan);const link=wa(`Hello Priti Tiffin Services, I am ${name}. I want ${plan}. Please share details.`);if(link)window.open(link,'_blank');else alert('Enquiry saved. WhatsApp number will be added by admin soon.')};
if(path==='/admin')return <Admin c={c} setC={setC} nav={nav}/>;
const today=(new Date().getDay()+6)%7;
return <div className="site">
<header><div className="logo" onClick={()=>nav('/')}>Priti<em>Tiffin</em><small>NAGPUR</small></div>
<nav>{[['/','Home'],['/menu','Menu'],['/plans','Plans'],['/about','About'],['/contact','Contact']].map(([p,l])=><a key={p} className={path===p?'on':''} onClick={()=>nav(p)}>{l}</a>)}</nav>
<Btn dark onClick={()=>enquiry('a trial meal')}>Trial Meal</Btn></header>

{(path==='/'||path==='/menu'||path==='/plans')&&<>
<section className="hero" ref={heroRef}>
<motion.div className="heroCopy" style={{y:yTxt}}>
<motion.p className="kicker" initial={{opacity:0}} animate={{opacity:1}} transition={{delay:.15}}>PRITI TIFFIN SERVICES — NAGPUR</motion.p>
<h1>{c.heroTitle.split(',').map((s,i)=><motion.span key={i} initial={{opacity:0,y:60}} animate={{opacity:1,y:0}} transition={{delay:.25+i*.18,duration:.9,ease:[.22,1,.36,1]}}>{s}{i===0?',':''}</motion.span>)}</h1>
<motion.p className="sub" initial={{opacity:0}} animate={{opacity:1}} transition={{delay:.7}}>{c.heroSub}</motion.p>
<motion.div className="row" initial={{opacity:0,y:20}} animate={{opacity:1,y:0}} transition={{delay:.85}}>
<Btn onClick={()=>enquiry('a trial meal')}>Book a Trial Meal</Btn><Btn ghost onClick={()=>nav('/menu')}>This Week's Menu</Btn></motion.div>
<div className="heroMeta"><span>Lunch + Dinner</span><span>Monthly from ₹2,600</span><span>Veg & Non-Veg</span></div>
</motion.div>
<motion.figure className="heroImg" style={{y:yImg}} initial={{opacity:0,scale:1.06}} animate={{opacity:1,scale:1}} transition={{duration:1.2,ease:[.22,1,.36,1]}}>
<img src={IMAGES.hero} alt="Home-style tiffin thali"/><figcaption>AI placeholder visual — real kitchen photos coming soon</figcaption>
<div className="stamp">FRESH<br/>DAILY</div></motion.figure>
</section>

<div className="marquee"><div>{Array(2).fill('GHAR JAISA KHANA ✦ FRESH DAILY ✦ LUNCH + DINNER ✦ NAGPUR ✦ ').join('')}</div></div>

<section className="sec"><Label n="01" t="HOW IT WORKS"/>
<div className="steps">{[['Choose your plan','Veg or non-veg, monthly plan that fits your routine.'],['We cook fresh','Clean kitchen, separate veg & non-veg preparation.'],['Delivered hot','Lunch + dinner at your door. Pause on WhatsApp a day before.']].map((x,i)=>
<Reveal key={x[0]} delay={i*.12} className="step"><span className="num">0{i+1}</span><h3>{x[0]}</h3><p>{x[1]}</p></Reveal>)}</div></section>

<section className="sec menuSec" id="menu"><Label n="02" t="WEEKLY MENU"/>
<div className="menuHead"><h2>The week,<br/><em>on a plate.</em></h2><p>Menu rotates weekly — confirm today's menu on WhatsApp. Sample rotation below, editable from admin.</p></div>
<div className="menuList">{c.menu.map(([d,m],i)=><Reveal key={d} delay={i*.05}><div className={'menuRow '+(i===today?'today':'')}>
<span className="day">{d}{i===today&&<b>Today</b>}</span><span className="dots"/><span className="dish">{m}</span></div></Reveal>)}</div></section>

<section className="sec" id="plans"><Label n="03" t="PLANS & PRICING"/>
<h2 className="big">Honest food.<br/><em>Honest price.</em></h2>
<div className="plans">{c.plans.map((p,i)=><Reveal key={p.name} delay={i*.12} className={'plan '+(i===1?'feat':'')}>
{p.badge&&<span className="badge">{p.badge}</span>}<span className={p.type==='Veg'?'veg':'nonveg'}>● {p.type}</span>
<h3>{p.name}</h3><p className="muted">{p.sub}</p>
<div className="price">₹{Number(p.price).toLocaleString('en-IN')}<small>/month</small></div>
<p className="items">{p.items}</p><Btn dark={i!==1} onClick={()=>enquiry(p.name)}>Order on WhatsApp</Btn></Reveal>)}</div>
<Reveal className="addons"><span>Add-ons</span>{c.addons.map(([n,p])=><span className="chip" key={n}>{n} · ₹{p}</span>)}</Reveal></section>

<section className="sec split"><Reveal className="splitImg"><img src={IMAGES.kitchen} alt="Hygienic tiffin packing"/><figcaption>AI placeholder visual</figcaption></Reveal>
<Reveal delay={.15}><Label n="04" t="HYGIENE FIRST"/><h2>Cooked clean.<br/><em>Packed sealed.</em></h2>
<ul className="ticks"><li>Sealed packaging for freshness</li><li>Quality, locally sourced ingredients</li><li>Veg & non-veg prepared separately</li><li>FSSAI details — to be added by owner</li></ul>
<Btn ghost onClick={()=>enquiry('a trial meal')}>Try Before You Subscribe</Btn></Reveal></section>

<section className="sec quotes"><Label n="05" t="KIND WORDS"/>
<div className="quoteGrid">{['Demo testimonial — real reviews will replace this.','Demo testimonial — share your review after first week.','Demo testimonial — placeholder only.'].map((t,i)=>
<Reveal key={i} delay={i*.12} className="quote"><span className="qmark">“</span><p>{t}</p><small>DEMO — NOT A REAL REVIEW</small></Reveal>)}</div></section>

<section className="sec faqSec"><div className="split2"><Reveal><Label n="06" t="DELIVERY & FAQ"/><h2>Near you,<br/><em>in Nagpur.</em></h2><p className="areas">{c.areas}</p></Reveal>
<Reveal delay={.15} className="faqs">{[['Do you deliver daily?','Yes, lunch + dinner. Confirm timings for your area on WhatsApp.'],['Is non-veg cooked separately?','Yes — separate prep and utensils.'],['How do I pause?','Message on WhatsApp a day before.'],['Trial meal?','Yes — book a trial before the monthly plan. Price confirmed on WhatsApp.']].map(([q,a])=>
<details key={q}><summary>{q}<span>+</span></summary><p>{a}</p></details>)}</Reveal></div></section>

<section className="cta"><Reveal><p className="kicker light">FIRST MEAL ON TRIAL</p><h2>Hungry?<br/><em>Let's fix that.</em></h2>
<Btn onClick={()=>enquiry('a trial meal')}>Book Trial on WhatsApp</Btn></Reveal></section>
</>}

{path==='/about'&&<section className="sec page"><Label n="—" t="ABOUT"/><h2 className="big">A small kitchen<br/><em>with a big heart.</em></h2>
<img className="wide" src={IMAGES.nonveg} alt="Tiffin meal"/><p className="lead">Home-style meals for students, working professionals and families in Nagpur. Fresh cooking, honest portions, monthly plans.</p><small>AI placeholder visual</small></section>}
{path==='/contact'&&<section className="sec page"><Label n="—" t="CONTACT"/><h2 className="big">Say hello.<br/><em>Eat well.</em></h2><p className="lead">{c.areas}</p><Btn onClick={()=>enquiry('a trial meal')}>Book Trial on WhatsApp</Btn></section>}

<footer><div className="footLogo">Priti<em>Tiffin</em></div><p>Top rated tiffin service near Nagpur · Lunch + Dinner · Veg & Non-Veg</p>
<p><a onClick={()=>nav('/admin')}>Admin</a></p><small>Demo testimonials & AI visuals are placeholders. Prices from existing site — confirm before ordering.</small></footer>
<button className="floatWa" aria-label="WhatsApp enquiry" onClick={()=>enquiry('tiffin service details')}>💬</button></div>}

function Admin({c,setC,nav}){const[ok,setOk]=useState(sessionStorage.getItem('pt_admin')==='1');const[u,setU]=useState('');const[p,setP]=useState('');const has=!!localStorage.getItem('pt_admin_hash');
const hash=s=>btoa(unescape(encodeURIComponent(s)));
const login=()=>{if(!has){if(u&&p){localStorage.setItem('pt_admin_hash',hash(u+':'+p));sessionStorage.setItem('pt_admin','1');setOk(true);alert('Admin account created on this browser. Save your password safely.')}return}if(hash(u+':'+p)===localStorage.getItem('pt_admin_hash')){sessionStorage.setItem('pt_admin','1');setOk(true)}else alert('Wrong username/password')};
if(!ok)return <div className="adminLogin"><h1>{has?'Admin Login':'Create Admin Account'}</h1><p>First time: choose username + password. Stored only in this browser until backend is connected.</p><input placeholder="Username" value={u} onChange={e=>setU(e.target.value)}/><input type="password" placeholder="Password" value={p} onChange={e=>setP(e.target.value)}/><Btn dark onClick={login}>{has?'Login':'Create & Login'}</Btn><a onClick={()=>nav('/')}>← Back to site</a></div>;
const analytics=load('pt_analytics',[]),enq=load('pt_enquiries',[]);
const upd=(k,v)=>{const n={...c,[k]:v};setC(n);save('pt_content',n)};
const follow=e=>{const msg=`Hello ${e.name}, Priti Tiffin Services se. Aapne ${e.plan} ke liye enquiry ki thi — kya aapko tiffin service chahiye? Trial meal book kar dein?`;window.open(`https://wa.me/${String(e.phone).replace(/\D/g,'')}?text=${encodeURIComponent(msg)}`,'_blank')};
return <div className="admin"><h1>Admin — Priti Tiffin</h1><p className="muted">Note: edits & analytics are saved in this browser only (localStorage) until a backend (Supabase/Firebase) is connected. Visitors on other devices won't sync yet.</p>
<div className="stats"><div className="stat"><b>{analytics.filter(a=>a.type==='view').length}</b><p>Page views (this browser)</p></div><div className="stat"><b>{analytics.filter(a=>a.type==='cta').length}</b><p>CTA clicks</p></div><div className="stat"><b>{enq.length}</b><p>Enquiries</p></div></div>
<h2>Edit content</h2><label>WhatsApp number (with country code, e.g. 91XXXXXXXXXX)<input value={c.whatsapp} onChange={e=>upd('whatsapp',e.target.value)}/></label>
<label>Hero title<input value={c.heroTitle} onChange={e=>upd('heroTitle',e.target.value)}/></label>
<label>Delivery areas<textarea value={c.areas} onChange={e=>upd('areas',e.target.value)}/></label>
<h3>Weekly menu</h3>{c.menu.map(([d,m],i)=><label key={d}>{d}<input value={m} onChange={e=>{const menu=[...c.menu];menu[i]=[d,e.target.value];upd('menu',menu)}}/></label>)}
<h3>Plan prices (₹/month)</h3>{c.plans.map((pl,i)=><label key={pl.name}>{pl.name}<input type="number" value={pl.price} onChange={e=>{const plans=[...c.plans];plans[i]={...pl,price:e.target.value};upd('plans',plans)}}/></label>)}
<h2>Enquiries — AI follow-up message</h2>{enq.length?enq.map((e,i)=><div className="card row" key={i}><span>{e.name} · {e.phone} · {e.plan} · {new Date(e.time).toLocaleString()}</span><Btn dark onClick={()=>follow(e)}>Send WhatsApp Follow-up</Btn></div>):<p>No enquiries yet on this browser.</p>}
<h2>Recent visits / clicks</h2>{analytics.slice(-20).reverse().map((a,i)=><div className="card" key={i}>{a.type} · {a.label} · {a.page} · {a.device} · {a.ref} · {new Date(a.time).toLocaleString()}</div>)}
<button className="btn ghost" onClick={()=>{sessionStorage.removeItem('pt_admin');location.href='/'}}>Logout</button></div>}
createRoot(document.getElementById('root')).render(<App/>);
