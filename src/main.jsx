import React,{useEffect,useRef,useState} from 'react';
import {createRoot} from 'react-dom/client';
import {motion,AnimatePresence,useScroll,useTransform,useSpring,MotionConfig} from 'motion/react';
import './style.css';
import {heroThali,menuDishes,delivery,plansTiffin,hero,kitchen,nonveg,faqMascot} from './visuals.js';
import MetallicPaint from './MetallicPaint.jsx';

const DEF={whatsapp:'',areas:'Nagpur and nearby areas — confirm your locality on WhatsApp',heroTitle:'Ghar jaisa khana, har din.',heroSub:'Fresh, hygienic home-style tiffin delivered across Nagpur — lunch and dinner, a weekly menu that never gets boring, and simple monthly plans.',
plans:[{name:'Half Veg Tiffin',price:2600,items:'Lunch + Dinner · 4 Chapati · Rice, Dal & Vegetable'},{name:'Full Veg Tiffin',price:3200,items:'Lunch + Dinner · 5 Chapati · Rice, Dal & Vegetable'},{name:'Full Non-Veg Tiffin',price:3500,items:'Lunch + Dinner · 5 Chapati · Rice, Dal & Non-Veg Curry'}],
reviews:[{"name": "chintan", "area": "Ram Nagar, Nagpur", "stars": 5, "text": "Very homely taste as per customised taste of my choice....I really appreciate the care & warmth along with quality food...the portion size is too good..."}, {"name": "Prajwal Patil", "area": "Ram Nagar, Nagpur", "stars": 5, "text": "Very nice taste and best quality i have been eating here since last 20 years and still the same taste and quality...I will suggest everyone to come and eat here...you will love it.."}, {"name": "Ved Wandile", "area": "Ram Nagar, Nagpur", "stars": 4, "text": "Nice and tasty food is delivered and the thing I liked was that they sent hot food which is tasty and fresh"}, {"name": "dipesh adlak", "area": "Ram Nagar, Nagpur", "stars": 5, "text": "This is amazing tiffen center and delicious food.....so order now and give amazing tiffen box"}, {"name": "Shubhangi patil", "area": "Ram Nagar, Nagpur", "stars": 5, "text": "Tasty, delicious, hygiene, fabulous, amazing"}, {"name": "trupti patil", "area": "Ram Nagar, Nagpur", "stars": 5, "text": "Provide Awsome Food"}],menu:[['Monday','Aloo Gobi · Dal Tadka · Rice · Chapati'],['Tuesday','Bhindi Masala · Moong Dal · Rice · Chapati'],['Wednesday','Mix Veg · Dal Fry · Jeera Rice · Chapati'],['Thursday','Baingan Bharta · Masoor Dal · Rice · Chapati'],['Friday','Paneer / Non-Veg Curry · Dal · Rice · Chapati'],['Saturday','Chole · Dal · Rice · Chapati'],['Sunday','Special Thali — confirm on WhatsApp']]};
const load=(k,d)=>{try{return JSON.parse(localStorage.getItem(k))||d}catch{return d}};
const save=(k,v)=>localStorage.setItem(k,JSON.stringify(v));
const track=(type,label)=>{const a=load('pt_analytics',[]);a.push({type,label,time:new Date().toISOString(),device:/Mobi/.test(navigator.userAgent)?'mobile':'desktop',ref:document.referrer||'direct',path:location.pathname});save('pt_analytics',a.slice(-500))};
const hash=s=>{let h=0;for(let i=0;i<s.length;i++)h=(h<<5)-h+s.charCodeAt(i);return String(h)};


const MP_PROPS={color:'#ffffff',density:4.5,softness:0.26,dispersion:0.3,distortion:0.1,edgeBend:0.41,angle:100,scale:0.68,speed:1.85,rotation:0,mouseTilt:0.6,intro:true};
function useWebGL(){const[ok,setOk]=useState(false);useEffect(()=>{try{const c=document.createElement('canvas');setOk(!!(window.WebGL2RenderingContext&&c.getContext('webgl2')))}catch{setOk(false)}},[]);return ok}
function MetallicLogo({size=180}){const ok=useWebGL();if(!ok)return <img src="/logo.svg" alt="Priti Tiffin Services logo" style={{width:size,height:size}} className="rounded-3xl shadow-2xl flex-none"/>;
 return <div style={{width:size,height:size}} className="flex-none" role="img" aria-label="Priti Tiffin Services logo"><MetallicPaint imageSrc="/logo-mark.svg" {...MP_PROPS} scale={1.05} /></div>}
function MetallicText({text='Priti',height=90,width}){const ok=useWebGL();if(!ok)return <span className="metallic-fallback font-display font-bold block" style={{fontSize:height*0.72,lineHeight:1.05}}>{text}</span>;
 return <div style={{width:width||'min(420px,80vw)',height}} className="flex-none" role="img" aria-label={text}><MetallicPaint text={text} {...MP_PROPS} scale={0.92} /></div>}

function Btn({children,onClick,variant='mustard',className=''}){const[busy,setBusy]=useState(false);
 const click=()=>{if(busy)return;setBusy(true);setTimeout(()=>{setBusy(false);onClick&&onClick()},700)};
 const styles={mustard:'bg-mustard text-navy hover:bg-white',navy:'bg-navy text-white hover:bg-mustard hover:text-navy',ghost:'bg-white text-navy border border-navy/15 hover:border-mustard'};
 return <motion.button whileHover={{scale:1.03,y:-1}} whileTap={{scale:.95}} aria-busy={busy} onClick={click} className={`inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full text-sm font-bold shadow-sm transition-colors ${styles[variant]} ${className}`}>{busy?<><span className="spinner"/>Opening…</>:children}</motion.button>}
function Reveal({children,delay=0,className=''}){return <motion.div className={className} initial={{opacity:0,y:28}} whileInView={{opacity:1,y:0}} viewport={{once:true,margin:'-60px'}} transition={{duration:.65,delay,ease:[.22,1,.36,1]}}>{children}</motion.div>}
function Loader(){return <motion.div exit={{opacity:0,y:-40}} transition={{duration:.5}} className="fixed inset-0 z-[100] bg-navy text-white flex flex-col items-center justify-center gap-4">
 <div className="steam"><span/><span/><span/></div>
 <motion.div initial={{scale:.7,opacity:0}} animate={{scale:1,opacity:1}} transition={{type:'spring',stiffness:160,damping:14}}><MetallicLogo size={170}/></motion.div>
 <motion.div initial={{opacity:0,y:14}} animate={{opacity:1,y:0}} transition={{delay:.25}}><MetallicText text="Priti" height={76}/></motion.div>
 <motion.p initial={{opacity:0}} animate={{opacity:1}} transition={{delay:.45}} className="text-white/70 text-sm tracking-widest uppercase">Nagpur Daily Tiffin</motion.p>
 <div className="w-44 h-1.5 bg-white/15 rounded-full overflow-hidden mt-2"><motion.div initial={{width:0}} animate={{width:'100%'}} transition={{duration:1.7,ease:'easeInOut'}} className="h-full bg-mustard rounded-full"/></div>
</motion.div>}

function ReviewCard({r}){const initials=(r.name||'C').split(' ').map(w=>w[0]).slice(0,2).join('').toUpperCase();
 return <figure className="bg-white rounded-3xl border border-navy/10 p-6 shadow-sm">
  <div className="text-mustard tracking-[.2em]" aria-label={`${r.stars||5} star Google review`}>{"★".repeat(r.stars||5)}<span className="text-navy/20">{"★".repeat(5-(r.stars||5))}</span></div>
  <blockquote className="text-navy/85 text-[15px] leading-relaxed mt-3">“{r.text}”</blockquote>
  <figcaption className="flex items-center gap-3 mt-5">
   <span className="w-10 h-10 rounded-full bg-navy text-mustard font-display font-bold flex items-center justify-center flex-none">{initials}</span>
   <span><b className="font-display block leading-tight">{r.name}</b><small className="text-navy-muted">{r.area} · Google review</small></span>
  </figcaption></figure>}
function Testimonials({reviews}){const cols=[0,1,2].map(i=>reviews.filter((_,j)=>j%3===i));
 return <div className="relative mt-8">
  <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 [mask-image:linear-gradient(to_bottom,transparent,black_12%,black_88%,transparent)] max-h-[560px] overflow-hidden">
   {cols.map((col,i)=><div key={i} className={`overflow-hidden ${i===2?'hidden lg:block':i===1?'hidden sm:block':''}`}>
    <div className="tslider-track flex flex-col gap-4" style={{animationDuration:`${38+i*9}s`,animationDirection:i===1?'reverse':'normal'}}>
     {[...col,...col].map((r,j)=><ReviewCard key={j} r={r}/>)}
    </div></div>)}
  </div></div>}

const FAQS=[
 ['Can I try a meal before subscribing?','Yes — a trial meal can be booked before you take a monthly plan. Message us on WhatsApp to confirm trial pricing and delivery for your locality.'],
 ['What are the monthly plans?','Half Veg ₹2,600/month, Full Veg ₹3,200/month and Full Non-Veg ₹3,500/month. Every plan includes lunch + dinner with rice, dal and chapati.'],
 ['How do I pause my tiffin?','Just message us on WhatsApp a day before and we will pause your tiffin for that day.'],
 ['Do you deliver in my area?','We deliver across Nagpur. Share your locality on WhatsApp and we will confirm availability and timings for your area.'],
 ['Is veg and non-veg prepared separately?','Yes. Veg and non-veg meals are prepared separately, with separate utensils, and packed in sealed, hygienic packing.'],
 ['What are the delivery timings?','Tiffins are delivered daily for lunch and dinner. Exact timings depend on your locality — confirm yours on WhatsApp when you book.'],
 ['How do I pay?','Plans are monthly. Message us on WhatsApp to confirm the payment method and start date for your plan.']];
function FaqSection({enquiry}){
 const[open,setOpen]=useState(0);
 return <section id="faq" className="mt-16 sm:mt-20 scroll-mt-24"><Reveal>
  <div className="faq-frame rounded-[2rem] p-2.5 sm:p-4 shadow-xl">
   <div className="bg-[#FFFDF8] rounded-[1.6rem] px-6 py-10 sm:px-10 sm:py-12 lg:px-14 grid lg:grid-cols-[.92fr_1.08fr] gap-10 lg:gap-14 items-center">
    <div>
     <p className="text-mustard font-bold tracking-[.28em] text-[11px] sm:text-xs flex items-center gap-3"><span className="inline-block w-8 h-px bg-mustard"/>FAQ</p>
     <h2 className="font-display text-4xl sm:text-5xl font-semibold leading-[1.08] tracking-tight mt-4">Good questions,<br/><span className="text-mustard">honest answers</span></h2>
     <p className="text-navy-muted mt-4 leading-relaxed max-w-sm">Everything about trial meals, plans, pauses and delivery — seedha, bina ghumaye. Still unsure? Ask us on WhatsApp.</p>
     <motion.img initial={{opacity:0,y:24}} whileInView={{opacity:1,y:0}} viewport={{once:true}} transition={{duration:.7,ease:[.22,1,.36,1]}} src={faqMascot} alt="Priti Tiffin mascot holding a steaming tiffin box" className="w-full max-w-[380px] mx-auto lg:mx-0 mt-6 rounded-[1.6rem]"/>
    </div>
    <div className="flex flex-col gap-3">
     {FAQS.map(([q,a],i)=>{const is=open===i;return <div key={q} className={`rounded-2xl border transition-colors ${is?'border-mustard/60 bg-[#FBF3E2]':'border-navy/10 bg-white hover:border-mustard/50 hover:bg-[#FBF3E2]/60'}`}>
      <button aria-expanded={is} onClick={()=>setOpen(is?-1:i)} className="w-full flex items-center gap-4 text-left px-5 py-4 sm:px-6 sm:py-[1.15rem]">
       <motion.span animate={{rotate:is?45:0}} transition={{duration:.3}} className={`text-2xl leading-none font-light flex-none ${is?'text-mustard':'text-navy'}`}>+</motion.span>
       <span className="font-display font-semibold text-[15px] sm:text-base">{q}</span></button>
      <AnimatePresence initial={false}>{is&&<motion.div initial={{height:0,opacity:0}} animate={{height:'auto',opacity:1}} exit={{height:0,opacity:0}} transition={{duration:.38,ease:[.22,1,.36,1]}} className="overflow-hidden">
       <p className="px-5 sm:px-6 pb-5 pl-[3.4rem] sm:pl-[3.65rem] text-navy-muted text-sm leading-relaxed">{a}</p></motion.div>}</AnimatePresence>
     </div>})}
     <div className="mt-3 flex flex-wrap items-center gap-3"><Btn onClick={()=>enquiry('a trial meal')}>Book a Trial Meal</Btn>
     <span className="text-sm text-navy-muted">Plans from ₹2,600/month · Lunch + Dinner</span></div>
    </div>
   </div>
  </div></Reveal></section>}

function ScrollProgress(){const{scrollYProgress}=useScroll();const scaleX=useSpring(scrollYProgress,{stiffness:120,damping:26,mass:.4});
 return <motion.div style={{scaleX}} className="fixed top-0 left-0 right-0 h-[3px] bg-mustard origin-left z-[90]"/>}
function Footer({areas,nav,onEnquiry}){
 const[phone,setPhone]=useState('');const[sent,setSent]=useState(false);
 const cols=[
  ['Plans',[['Half Veg — ₹2,600/mo','#plans'],['Full Veg — ₹3,200/mo','#plans'],['Full Non-Veg — ₹3,500/mo','#plans'],['Trial Meal','#contact'],['Weekly Menu','#menu']]],
  ['Company',[['Why Priti','#why-us'],['Our Kitchen','#our-kitchen'],['Google Reviews','#reviews'],['Delivery Areas','#delivery-areas'],['FAQ','#faq']]],
  ['Help',[['Check Delivery','#delivery-areas'],['Pause My Tiffin','#faq'],['Book a Trial','#contact'],['Contact','#contact']]],
 ];
 const submit=e=>{e.preventDefault();if(phone.replace(/\D/g,'').length<10)return;onEnquiry(phone);setSent(true)};
 return <footer className="relative bg-[#111A2C] text-white overflow-hidden pb-20 md:pb-0">
  <div aria-hidden className="pointer-events-none absolute -top-40 right-0 w-[480px] h-[320px] bg-mustard/10 blur-[120px] rounded-full"/>
  <div className="relative max-w-6xl mx-auto px-5 sm:px-8 pt-14 sm:pt-16">
   <div className="grid lg:grid-cols-[1.35fr_2fr] gap-12 lg:gap-16">
    <Reveal>
     <a href="#top" className="inline-flex items-center gap-3 group">
      <motion.img whileHover={{rotate:-6,scale:1.06}} transition={{type:'spring',stiffness:300,damping:16}} src="/logo.svg" alt="Priti Tiffin Services logo" className="w-11 h-11 rounded-2xl shadow-lg"/>
      <span className="font-display font-semibold text-xl tracking-tight">Priti Tiffin</span></a>
     <p className="text-white/60 leading-relaxed mt-6 max-w-sm">Ghar jaisa khana, har din. Fresh lunch + dinner tiffin across Nagpur — veg &amp; non-veg, prepared separately, sealed with care.</p>
     <p className="text-white/85 font-medium mt-6 text-sm">Get trial meal details on WhatsApp. No spam.</p>
     <form onSubmit={submit} className="flex gap-2.5 mt-3 max-w-md">
      <input value={phone} onChange={e=>{setPhone(e.target.value);setSent(false)}} inputMode="tel" placeholder="Your WhatsApp number" aria-label="Your WhatsApp number"
       className="flex-1 min-w-0 bg-white/[.06] border border-white/15 rounded-xl px-4 py-3 text-[15px] placeholder:text-white/35 text-white"/>
      <motion.button whileHover={{scale:1.05}} whileTap={{scale:.94}} aria-label="Send enquiry" className="flex-none w-12 rounded-xl bg-mustard text-navy font-bold text-lg shadow-[0_10px_24px_rgba(212,154,42,.3)]">→</motion.button>
     </form>
     <AnimatePresence>{sent&&<motion.p initial={{opacity:0,y:6}} animate={{opacity:1,y:0}} exit={{opacity:0}} className="text-emerald-300 text-sm mt-3">✓ Enquiry saved — we will WhatsApp you the trial details.</motion.p>}</AnimatePresence>
     <p className="text-white/40 text-xs mt-3">{areas}</p>
    </Reveal>
    <div className="grid grid-cols-2 sm:grid-cols-3 gap-9">
     {cols.map(([title,items],ci)=><Reveal key={title} delay={ci*.09}>
      <h3 className="font-display font-semibold text-[15px]">{title}</h3>
      <ul className="mt-4 space-y-3">{items.map(([t,h])=><li key={t}><a href={h} className="footer-link text-white/55 hover:text-white text-[15px]">{t}</a></li>)}</ul>
     </Reveal>)}
    </div>
   </div>
   <div className="border-t border-white/10 mt-14 py-6 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-white/50">
    <span>© 2026 Priti Tiffin Services</span>
    <span className="inline-flex items-center gap-2"><motion.span animate={{scale:[1,1.45,1],opacity:[1,.55,1]}} transition={{duration:1.8,repeat:Infinity}} className="w-2 h-2 rounded-full bg-emerald-400"/>Now serving Nagpur · Lunch + Dinner</span>
    <span className="text-white/35 text-xs">Food images are illustrative · Reviews as posted on Google</span>
    <span className="ml-auto flex items-center gap-2">
     <a href="https://www.google.com/search?q=Priti%27s+Kitchenette+Ram+Nagar+Nagpur" target="_blank" rel="noreferrer" aria-label="Google reviews" className="footer-social">G</a>
     <a href="#contact" aria-label="WhatsApp enquiry" className="footer-social">✆</a>
     <a href="#top" aria-label="Back to top" className="footer-social">↑</a>
     <a onClick={()=>nav('/admin')} className="text-white/35 hover:text-mustard cursor-pointer text-xs ml-2">Admin</a>
    </span>
   </div>
  </div>
  <motion.div aria-hidden initial={{y:70,opacity:0}} whileInView={{y:26,opacity:1}} viewport={{once:true,margin:'-40px'}} transition={{duration:.9,ease:[.22,1,.36,1]}}
   className="relative select-none pointer-events-none text-center font-display font-bold leading-[.78] tracking-tight text-[26vw] lg:text-[19rem] bg-gradient-to-b from-white/[.13] to-white/[.015] bg-clip-text text-transparent -mb-[.18em]">Priti</motion.div>
 </footer>}

function App(){
 const[path,setPath]=useState(location.pathname);
 const[c,setC]=useState(()=>{const s={...DEF,...load('pt_content',{})};if(s.heroTitle==='Your daily lunch & dinner, sorted.')s.heroTitle=DEF.heroTitle;return s});
 const[loading,setLoading]=useState(true);
 const[menuOpen,setMenuOpen]=useState(false);
 const[sel,setSel]=useState(1);
 const[locality,setLocality]=useState('');
 useEffect(()=>{const t=setTimeout(()=>setLoading(false),2000);const f=setTimeout(()=>setLoading(false),3500);track('view',location.pathname);return()=>{clearTimeout(t);clearTimeout(f)}},[]);
 const nav=p=>{history.pushState({},'',p);setPath(p);window.scrollTo(0,0);track('view',p)};
 const wa=msg=>c.whatsapp?`https://wa.me/${c.whatsapp.replace(/\D/g,'')}?text=${encodeURIComponent(msg)}`:null;
 const enquiry=plan=>{const name=prompt('Your name');if(!name)return;const phone=prompt('Your WhatsApp number');const e=load('pt_enquiries',[]);e.push({name,phone,plan,time:new Date().toISOString()});save('pt_enquiries',e);track('enquiry',plan);const link=wa(`Hello Priti Tiffin Services, I am ${name}. I want ${plan}. Please share details.`);if(link)window.open(link,'_blank');else alert('Enquiry saved. WhatsApp number will be added by admin soon.')};
 const footerEnquiry=phone=>{const e=load('pt_enquiries',[]);e.push({name:'Footer enquiry',phone,plan:'a trial meal',time:new Date().toISOString()});save('pt_enquiries',e);track('enquiry','footer trial');const link=wa(`Hello Priti Tiffin Services, I want a trial meal. My number is ${phone}. Please share details.`);if(link)window.open(link,'_blank')};
 const heroRef=useRef(null);const{scrollYProgress}=useScroll({target:heroRef,offset:['start start','end start']});const yImg=useTransform(scrollYProgress,[0,1],[0,60]);
 if(path==='/admin')return <><AnimatePresence>{loading&&<Loader/>}</AnimatePresence><Admin c={c} setC={setC} nav={nav}/></>;
 const links=[['Home','#top'],['Why Us','#why-us'],['Weekly Menu','#menu'],['Meal Plans','#plans'],['Our Kitchen','#our-kitchen'],['Delivery Areas','#delivery-areas'],['FAQ','#faq'],['Contact','#contact']];
 const today=['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'][new Date().getDay()];
 return <MotionConfig reducedMotion="user"><div className="bg-slatebg text-navy font-sans antialiased selection:bg-mustard selection:text-navy pb-20 md:pb-0">
 <AnimatePresence>{loading&&<Loader/>}</AnimatePresence>
 <ScrollProgress/>
 <header className="sticky top-0 z-50 bg-slatebg/90 backdrop-blur border-b border-navy/10">
  <div className="max-w-6xl mx-auto px-5 sm:px-8 py-2.5 flex items-center justify-between gap-2 sm:gap-3">
   <a href="#top" className="flex items-center gap-2.5 min-w-0"><img src="/logo.svg" alt="Priti Tiffin Services logo" className="w-10 h-10 sm:w-11 sm:h-11 rounded-xl sm:rounded-2xl shadow flex-none"/><span className="min-w-0"><b className="font-display block leading-none text-base sm:text-lg whitespace-nowrap">Priti Tiffin</b><small className="text-navy-muted text-[11px] sm:text-xs whitespace-nowrap block mt-0.5">Nagpur Daily Tiffin</small></span></a>
   <nav className="hidden lg:flex gap-5 text-sm font-medium">{links.map(([t,h])=><a key={h} href={h} className="nav-link hover:text-navy transition-colors">{t}</a>)}</nav>
   <div className="flex items-center gap-2 flex-none"><Btn className="!px-3.5 sm:!px-4 !py-2 !text-xs sm:!text-sm whitespace-nowrap" onClick={()=>enquiry('tiffin service details')}>Order<span className="hidden sm:inline">&nbsp;on WhatsApp</span></Btn>
   <button aria-label="Menu" onClick={()=>setMenuOpen(!menuOpen)} className="lg:hidden w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-white border border-navy/15 font-bold flex-none">☰</button></div>
  </div>
  <AnimatePresence>{menuOpen&&<motion.nav initial={{height:0,opacity:0}} animate={{height:'auto',opacity:1}} exit={{height:0,opacity:0}} className="lg:hidden overflow-hidden bg-white border-t border-navy/10 px-5 py-3 flex flex-col gap-2">{links.map(([t,h])=><a key={h} href={h} onClick={()=>setMenuOpen(false)} className="py-1.5 font-medium">{t}</a>)}</motion.nav>}</AnimatePresence>
 </header>

 <main id="top" className="max-w-6xl mx-auto px-5 sm:px-8">
  <section ref={heroRef} className="relative mt-6 rounded-[2rem] overflow-hidden bg-navy text-white grid lg:grid-cols-[1.05fr_.95fr]">
   <div className="relative px-6 py-10 sm:px-10 sm:py-14 lg:px-14 lg:py-16 flex flex-col justify-center">
    <div aria-hidden className="pointer-events-none absolute -top-24 -left-24 w-72 h-72 rounded-full bg-mustard/15 blur-3xl"/>
    <motion.p initial={{opacity:0,y:16}} animate={{opacity:1,y:0}} transition={{delay:2.1}} className="relative flex items-center gap-3 text-mustard font-bold tracking-[.28em] text-[11px] sm:text-xs"><span className="inline-block w-8 h-px bg-mustard"/>NAGPUR DAILY TIFFIN SERVICE</motion.p>
    <motion.h1 initial={{opacity:0,y:24}} animate={{opacity:1,y:0}} transition={{delay:2.2,duration:.7,ease:[.22,1,.36,1]}} className="relative font-display text-[2.6rem] leading-[1.04] sm:text-6xl lg:text-[4.2rem] font-semibold tracking-tight mt-5">{c.heroTitle}</motion.h1>
    <motion.p initial={{opacity:0,y:20}} animate={{opacity:1,y:0}} transition={{delay:2.35}} className="relative text-white/75 mt-5 text-base sm:text-lg leading-relaxed max-w-md">{c.heroSub}</motion.p>
    <motion.div initial={{opacity:0,y:20}} animate={{opacity:1,y:0}} transition={{delay:2.5}} className="relative flex flex-wrap gap-3 mt-8">
     <Btn className="!px-7 !py-3.5 !text-base" onClick={()=>document.getElementById('plans').scrollIntoView({behavior:'smooth'})}>Explore Plans (₹2,600+)</Btn>
     <Btn variant="ghost" className="!px-7 !py-3.5 !text-base" onClick={()=>document.getElementById('menu').scrollIntoView({behavior:'smooth'})}>View Weekly Menu</Btn>
    </motion.div>
    <motion.div initial={{opacity:0}} animate={{opacity:1}} transition={{delay:2.65}} className="relative mt-10 pt-6 border-t border-white/10">
     <ul className="flex flex-wrap gap-x-5 gap-y-2 text-sm text-white/85">
      {['Cooked fresh daily','Veg & non-veg, prepared separately','Sealed, hygienic packing'].map(t=><li key={t} className="flex items-center gap-2"><span className="text-mustard font-bold">✓</span>{t}</li>)}
     </ul>
     <p className="text-white/50 text-xs mt-4">Lunch + dinner · Monthly plans from ₹2,600 · Trial meal available</p>
    </motion.div>
   </div>
   <div className="relative min-h-[300px] sm:min-h-[380px] lg:min-h-full overflow-hidden">
    <motion.img style={{y:yImg}} src={heroThali} alt="Steaming homemade thali" className="absolute inset-0 w-full h-[112%] object-cover"/>
    <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-navy/70 via-transparent to-transparent lg:bg-gradient-to-r lg:from-navy lg:via-navy/20 lg:to-transparent"/>
    
   </div>
  </section>

  <div className="mt-6 bg-mustard text-navy rounded-full overflow-hidden py-2.5 font-display font-semibold text-sm"><div className="marquee-track flex whitespace-nowrap gap-8 w-max">{Array(2).fill(['Fresh Daily','Veg & Non-Veg','Sealed Packing','Nagpur Delivery','Trial Meal Available','Monthly Plans ₹2,600+']).flat().map((t,i)=><span key={i}>✦ {t}</span>)}</div></div>

  <section className="grid grid-cols-2 lg:grid-cols-4 gap-4 mt-6">
   {[['01 · FRESH','Cooked Daily','Prepared fresh every day for lunch and dinner.'],['02 · SEPARATE','Veg & Non-Veg','Separate preparation zones for veg and non-veg meals.'],['03 · SEALED','Hygienic Packing','Clean, sealed containers built for daily commutes.'],['04 · LOCAL','Nagpur Service','Delivered across serviceable Nagpur neighbourhoods.']].map(([k,t,d],i)=>
   <Reveal key={k} delay={i*.08}><motion.div whileHover={{y:-5}} className="bg-white rounded-2xl p-5 border border-navy/10 h-full"><p className="text-mustard text-xs font-bold tracking-wider">{k}</p><h3 className="font-display font-semibold text-lg mt-2">{t}</h3><p className="text-navy-muted text-sm mt-1">{d}</p></motion.div></Reveal>)}
  </section>

  <section id="why-us" className="mt-16 sm:mt-20 grid lg:grid-cols-12 gap-6 items-center">
   <Reveal className="lg:col-span-7"><p className="text-mustard font-bold tracking-[.28em] text-xs">WHY CHOOSE PRITI</p>
   <h2 className="font-display text-3xl sm:text-4xl font-semibold mt-3">Not just a tiffin. A little comfort in your day.</h2>
   <p className="text-navy-muted mt-4 max-w-xl">Everyday food. The comfort of home. Busy schedules shouldn't mean compromising on everyday meals — familiar flavours, freshly prepared, made for everyday.</p>
   <div className="grid sm:grid-cols-2 gap-4 mt-7">{[['01','Freshly Prepared','Meals prepared fresh for everyday enjoyment.'],['02','Familiar Flavours','Simple, comforting Indian homemade-style food.'],['03','Everyday Convenience','Lunch and dinner plans that fit your routine.'],['04','Thoughtful Preparation','Separate vegetarian and non-vegetarian preparation.']].map(([n,t,d])=><motion.div key={n} whileHover={{y:-4}} className="bg-white rounded-2xl p-5 border border-navy/10"><span className="text-mustard font-display font-bold">{n}</span><h3 className="font-display font-semibold mt-1">{t}</h3><p className="text-navy-muted text-sm">{d}</p></motion.div>)}</div></Reveal>
   <Reveal delay={.15} className="lg:col-span-5"><div className="relative rounded-3xl overflow-hidden"><motion.img whileHover={{scale:1.05}} transition={{duration:.6}} src={kitchen} alt="Kitchen packing" className="w-full h-80 object-cover"/></div></Reveal>
  </section>

  <section className="mt-16 sm:mt-20"><Reveal><p className="text-mustard font-bold tracking-[.28em] text-xs">HOW IT WORKS</p><h2 className="font-display text-3xl sm:text-4xl font-semibold mt-2">Homemade goodness, made simple.</h2></Reveal>
   <div className="grid md:grid-cols-3 gap-4 mt-6">{[['01','Choose Your Plan','Select a vegetarian or non-vegetarian monthly tiffin plan.'],['02','We Prepare Fresh','Meals are prepared with attention to cleanliness and quality.'],['03','Enjoy Your Meal','Get your lunch and dinner delivered, subject to service availability.']].map(([n,t,d],i)=><Reveal key={n} delay={i*.1}><motion.div whileHover={{y:-5}} className="bg-navy text-white rounded-2xl p-6 h-full"><span className="text-mustard font-display font-bold text-xl">{n}</span><h3 className="font-display font-semibold text-lg mt-2">{t}</h3><p className="text-white/75 text-sm mt-1">{d}</p></motion.div></Reveal>)}</div>
  <Reveal><div className="relative rounded-3xl overflow-hidden mt-4"><motion.img whileHover={{scale:1.03}} transition={{duration:.7}} src={delivery} alt="Tiffin delivery in Nagpur" className="w-full h-56 sm:h-72 object-cover"/><div className="absolute inset-0 bg-gradient-to-t from-navy/80 to-transparent"/><span className="absolute bottom-4 left-4 text-white font-display font-semibold text-lg">Delivered across Nagpur</span></div></Reveal>
  </section>

  <section id="menu" className="mt-16 sm:mt-20"><Reveal><p className="text-mustard font-bold tracking-[.28em] text-xs">SAMPLE ROTATION</p><h2 className="font-display text-3xl sm:text-4xl font-semibold mt-2">7-Day Weekly Menu</h2><p className="text-navy-muted mt-2">Sample weekly rotation. Menu and availability may change. Confirm today's menu on WhatsApp.</p>
   <div className="relative rounded-3xl overflow-hidden mt-6"><motion.img whileHover={{scale:1.03}} transition={{duration:.7}} src={menuDishes} alt="Weekly Indian dishes" className="w-full h-64 sm:h-80 object-cover"/><span className="absolute bottom-3 left-3 bg-white/95 text-navy px-3 py-1.5 rounded-full text-xs font-semibold shadow-sm">This week's flavours</span></div></Reveal>
   <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mt-6">{c.menu.map(([d,m],i)=><Reveal key={d} delay={i*.05}><motion.div whileHover={{y:-4}} className={`rounded-2xl p-5 border h-full ${d===today?'bg-navy text-white border-2 border-mustard':'bg-white border-navy/10'}`}><div className="flex justify-between items-center"><b className="font-display">{d}</b>{d===today&&<span className="bg-mustard text-navy text-xs font-bold px-2.5 py-1 rounded-md uppercase">Today</span>}</div><p className={`text-sm mt-2 ${d===today?'text-white/85':'text-navy-muted'}`}>{m}</p></motion.div></Reveal>)}
   <Reveal delay={.35}><div className="bg-mustard rounded-2xl p-5 h-full flex flex-col justify-between"><b className="font-display text-lg">Confirm Today's Availability</b><Btn variant="navy" className="mt-4 self-start" onClick={()=>enquiry("today's menu")}>Ask on WhatsApp</Btn></div></Reveal></div>
  </section>

  <section id="plans" className="mt-16 sm:mt-20 bg-[#FBF7EE] text-navy rounded-[2rem] border border-navy/10 px-5 py-12 sm:px-10 sm:py-16 overflow-hidden relative">
   <div className="absolute -top-32 left-1/2 -translate-x-1/2 w-[520px] h-[320px] bg-mustard/20 blur-[110px] rounded-full pointer-events-none"/>
   <Reveal className="relative text-center max-w-2xl mx-auto"><p className="text-mustard font-bold tracking-[.28em] text-xs">MONTHLY SUBSCRIPTIONS</p>
   <h2 className="font-display text-3xl sm:text-5xl font-semibold tracking-tight mt-3">Simple Monthly Plans</h2>
   <p className="text-navy-muted mt-3">Lunch + dinner, ghar jaisa khana — one simple monthly price. No yearly plan, no hidden charges.</p></Reveal>
   <div className="relative grid md:grid-cols-3 gap-5 md:gap-4 lg:gap-5 mt-12 max-w-5xl mx-auto items-stretch">
   {c.plans.map((p,i)=>{
    const feats=[
     ['Lunch + Dinner daily',true],
     [`${i===0?'4':'5'} Chapati per meal`,true],
     ['Rice, Dal & Vegetable',true],
     ['Weekly menu rotation',true],
     ['Sealed, hygienic packing',true],
     ['Pause on WhatsApp (a day before)',true],
     ['Non-Veg Curry',i===2],
    ];
    const sub=['For lighter everyday meals.','For complete daily lunch & dinner.','For non-veg lovers, ghar jaisa taste.'][i];
    return <Reveal key={p.name} delay={i*.1} className="h-full"><motion.div whileHover={{y:-6}} transition={{type:'spring',stiffness:260,damping:22}}
     className={`relative rounded-[1.4rem] p-7 h-full flex flex-col bg-white ${i===1?'border-2 border-mustard shadow-[0_24px_50px_rgba(212,154,42,.22)]':'border border-navy/10 shadow-sm'} ${sel===i&&i!==1?'ring-1 ring-mustard/70':''}`}>
     {i===1&&<span className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-mustard text-navy text-[13px] font-bold px-4 py-1 rounded-full shadow">Popular</span>}
     <h3 className="font-display font-semibold text-xl tracking-tight">{p.name.replace(' Tiffin','')}</h3>
     <p className="text-navy-muted text-[15px] mt-1.5 min-h-[44px]">{sub}</p>
     <p className="mt-5 flex items-baseline gap-1.5"><span className="font-display text-5xl font-bold tracking-tight">₹{p.price.toLocaleString('en-IN')}</span><span className="text-navy-muted font-medium">/mo</span></p>
     <p className="text-navy-muted text-sm mt-1.5">Billed monthly</p>
     <button onClick={()=>{setSel(i);enquiry(p.name)}} className={`mt-6 w-full rounded-full py-3.5 px-5 text-[15px] font-semibold transition active:scale-[.98] ${i===1?'bg-mustard text-navy hover:bg-navy hover:text-white':'bg-white text-navy border border-navy/15 hover:border-mustard'}`}>{sel===i?'Selected — Order on WhatsApp':`Choose ${p.name.replace(' Tiffin','')}`}</button>
     <ul className="mt-7 space-y-3.5 text-[15px] flex-1">
      {feats.map(([f,ok])=><li key={f} className={`flex items-start gap-3 ${ok?'text-navy/85':'text-navy/35'}`}>
       <span className={`mt-0.5 flex-none ${ok?'text-mustard':'text-navy/30'}`}>{ok?'✓':'✕'}</span><span>{f}</span></li>)}
     </ul>
    </motion.div></Reveal>})}
   </div>
   <Reveal className="relative"><div className="max-w-5xl mx-auto mt-6 bg-white border border-navy/10 rounded-2xl px-6 py-5 flex flex-wrap items-center justify-between gap-3">
    <p className="text-sm text-navy-muted"><b className="text-navy">Add-ons:</b> Extra Chapati ₹8 · Extra Rice ₹10 · Extra Dal ₹12 · Raita ₹15 · Salad ₹20</p>
    <button onClick={()=>enquiry('add-ons')} className="rounded-full border border-navy/15 px-5 py-2.5 text-sm font-semibold hover:border-mustard transition">Enquire Add-ons</button>
   </div>
   <p className="text-center text-navy-muted text-xs mt-5">Trial meal available before subscribing · Confirm delivery for your Nagpur locality on WhatsApp</p></Reveal>
  </section>

  <section id="our-kitchen" className="mt-16 sm:mt-20"><Reveal><p className="text-mustard font-bold tracking-[.28em] text-xs">HYGIENE & QUALITY</p><h2 className="font-display text-3xl sm:text-4xl font-semibold mt-2">Prepared with care. Packed with attention.</h2></Reveal>
   <div className="grid md:grid-cols-3 gap-4 mt-6">{['Sealed packaging for freshness on every daily commute.','Separate vegetarian and non-vegetarian preparation zones and utensils.','Quality, locally sourced ingredients selected for everyday cooking.'].map((t,i)=><Reveal key={t} delay={i*.08}><div className="bg-white rounded-2xl p-5 border border-navy/10 border-t-4 border-t-mustard h-full text-sm">{t}</div></Reveal>)}</div>
   <div className="grid sm:grid-cols-3 gap-4 mt-4">{[[menuDishes,'Fresh Ingredients'],[kitchen,'Cooking Preparation'],[nonveg,'Packed Tiffin Boxes']].map(([src,t],i)=><Reveal key={t} delay={i*.08}><div className="relative rounded-2xl overflow-hidden group"><motion.img whileHover={{scale:1.07}} transition={{duration:.6}} src={src} alt={`${t}`} className="w-full h-52 object-cover"/><span className="absolute bottom-3 left-3 bg-white/95 text-navy px-3 py-1.5 rounded-full text-xs font-semibold shadow-sm">{t}</span></div></Reveal>)}</div>
  </section>

  <section id="reviews" className="mt-16 sm:mt-20"><Reveal><p className="text-mustard font-bold tracking-[.28em] text-xs">CUSTOMER FEEDBACK</p><h2 className="font-display text-3xl sm:text-4xl font-semibold mt-2">Good food deserves good words.</h2><p className="text-navy-muted mt-2 max-w-xl">Genuine Google reviews for Priti's Kitchenette, Ram Nagar, Nagpur.</p></Reveal>
   <Testimonials reviews={c.reviews&&c.reviews.length&&!c.reviews.some(r=>String(r.text).includes('Real Google review will appear'))?c.reviews:DEF.reviews}/>
   <a href="https://www.google.com/search?q=Priti%27s+Kitchenette+Ram+Nagar+Nagpur" target="_blank" rel="noreferrer" className="inline-flex mt-5 text-sm font-bold text-navy underline decoration-mustard decoration-2 underline-offset-4">Read reviews on Google →</a>
  </section>

  <section id="delivery-areas" className="relative mt-16 sm:mt-20 bg-navy text-white rounded-3xl p-7 sm:p-10 overflow-hidden"><img src={delivery} alt="" className="absolute inset-0 w-full h-full object-cover opacity-30"/><div className="absolute inset-0 bg-gradient-to-r from-navy via-navy/70 to-transparent"/><div className="relative"><Reveal><p className="text-mustard font-bold tracking-[.28em] text-xs">NAGPUR, MAHARASHTRA</p>
   <h2 className="font-display text-3xl sm:text-4xl font-semibold mt-2">Bringing homemade comfort closer to you.</h2><p className="text-white/80 mt-2">{c.areas}</p>
   <div className="flex flex-col sm:flex-row gap-3 mt-6 max-w-xl"><input value={locality} onChange={e=>setLocality(e.target.value)} placeholder="Enter your Nagpur locality" className="flex-1 rounded-full px-5 py-3 text-navy border border-white/20"/>
   <Btn onClick={()=>enquiry(`delivery in ${locality||'my locality'}`)}>Check Delivery Availability</Btn></div>
   <p className="text-white/60 text-xs mt-3">Creates a prefilled WhatsApp enquiry for your locality—routes are confirmed directly by our team.</p></Reveal></div>
  </section>

  <FaqSection enquiry={enquiry}/>

  <section id="contact" className="mt-16 sm:mt-20 mb-14 relative rounded-3xl overflow-hidden bg-navy text-white text-center p-10 sm:p-16">
   <img src={heroThali} alt="" className="absolute inset-0 w-full h-full object-cover opacity-45"/><div className="absolute inset-0 bg-gradient-to-t from-navy via-navy/50 to-transparent"/>
   <Reveal className="relative"><p className="text-mustard font-bold tracking-[.28em] text-xs">TRIAL MEALS</p>
   <h2 className="font-display text-3xl sm:text-[2.75rem] leading-tight font-semibold mt-3">Want to try before subscribing?</h2>
   <p className="text-white/85 mt-3 max-w-xl mx-auto">Ask about booking a trial meal via WhatsApp. Confirm single-meal pricing and delivery availability for your Nagpur locality.</p>
   <div className="flex flex-wrap justify-center gap-3 mt-7"><Btn onClick={()=>enquiry('a trial meal')}>Book Your Trial on WhatsApp</Btn>
   <Btn variant="ghost" onClick={()=>document.getElementById('plans').scrollIntoView({behavior:'smooth'})}>Explore Monthly Plans</Btn></div></Reveal>
  </section>
 </main>

 <Footer areas={c.areas} nav={nav} onEnquiry={footerEnquiry}/>

 <div className="fixed bottom-0 inset-x-0 z-50 md:hidden bg-white/95 backdrop-blur border-t border-navy/10 p-3 flex gap-3">
  <Btn variant="navy" className="flex-1" onClick={()=>document.getElementById('plans').scrollIntoView({behavior:'smooth'})}>View Plans</Btn>
  <Btn className="flex-1" onClick={()=>enquiry('tiffin service details')}>WhatsApp Order</Btn>
 </div>
 </div></MotionConfig>}

function Admin({c,setC,nav}){
 const[ok,setOk]=useState(sessionStorage.getItem('pt_admin')==='1');const[u,setU]=useState('');const[p,setP]=useState('');const has=!!localStorage.getItem('pt_admin_hash');
 const login=()=>{if(!has){if(u&&p){localStorage.setItem('pt_admin_hash',hash(u+':'+p));sessionStorage.setItem('pt_admin','1');setOk(true);alert('Admin account created on this browser. Save your password safely.')}return}if(hash(u+':'+p)===localStorage.getItem('pt_admin_hash')){sessionStorage.setItem('pt_admin','1');setOk(true)}else alert('Wrong username/password')};
 if(!ok)return <div className="min-h-screen bg-slatebg flex items-center justify-center p-5"><div className="bg-white rounded-3xl border border-navy/10 p-8 w-full max-w-sm space-y-4">
  <h1 className="font-display text-2xl font-semibold text-navy">{has?'Admin Login':'Create Admin Account'}</h1>
  <p className="text-navy-muted text-sm">First time: choose username + password. Stored only in this browser until backend is connected.</p>
  <input className="w-full border border-navy/15 rounded-full px-4 py-3" placeholder="Username" value={u} onChange={e=>setU(e.target.value)}/>
  <input type="password" className="w-full border border-navy/15 rounded-full px-4 py-3" placeholder="Password" value={p} onChange={e=>setP(e.target.value)}/>
  <Btn variant="navy" className="w-full" onClick={login}>{has?'Login':'Create & Login'}</Btn>
  <a className="block text-center text-sm text-navy-muted cursor-pointer" onClick={()=>nav('/')}>← Back to site</a></div></div>;
 const analytics=load('pt_analytics',[]),enq=load('pt_enquiries',[]);
 const upd=(k,v)=>{const n={...c,[k]:v};setC(n);save('pt_content',n)};
 const follow=e=>{const msg=`Hello ${e.name}, this is Priti Tiffin Services, Nagpur. You enquired about ${e.plan}. Would you like a trial meal this week? Monthly plans start at ₹2,600 (lunch + dinner). Reply here and we will confirm delivery in your locality.`;window.open(`https://wa.me/${String(e.phone||'').replace(/\D/g,'')}?text=${encodeURIComponent(msg)}`,'_blank')};
 const inp="w-full border border-navy/15 rounded-xl px-4 py-2.5 mt-1 bg-white";
 return <div className="min-h-screen bg-slatebg text-navy font-sans p-5 sm:p-8"><div className="max-w-4xl mx-auto space-y-6">
  <h1 className="font-display text-3xl font-semibold">Admin — Priti Tiffin</h1>
  <p className="text-navy-muted text-sm">Note: edits & analytics are saved in this browser only (localStorage) until a backend (Supabase/Firebase) is connected.</p>
  <section className="bg-white rounded-2xl border border-navy/10 p-6 space-y-4"><h2 className="font-display font-semibold text-xl">Edit content</h2>
   <label className="block text-sm">WhatsApp number (with country code)<input className={inp} value={c.whatsapp} onChange={e=>upd('whatsapp',e.target.value)}/></label>
   <label className="block text-sm">Hero title<input className={inp} value={c.heroTitle} onChange={e=>upd('heroTitle',e.target.value)}/></label>
   <label className="block text-sm">Delivery areas<input className={inp} value={c.areas} onChange={e=>upd('areas',e.target.value)}/></label>
   <h3 className="font-display font-semibold">Weekly menu</h3>
   {c.menu.map(([d,m],i)=><label key={d} className="block text-sm">{d}<input className={inp} value={m} onChange={e=>{const menu=c.menu.map((x,j)=>j===i?[d,e.target.value]:x);upd('menu',menu)}}/></label>)}
   <h3 className="font-display font-semibold">Plan prices (₹/month)</h3>
   {c.plans.map((p,i)=><label key={p.name} className="block text-sm">{p.name}<input type="number" className={inp} value={p.price} onChange={e=>{const plans=c.plans.map((x,j)=>j===i?{...x,price:Number(e.target.value)}:x);upd('plans',plans)}}/></label>)}
   <h3 className="font-display font-semibold">Google reviews (one per line: Name | Area | Review text)</h3>
   <textarea rows={8} className={inp} value={(c.reviews||[]).map(r=>`${r.name} | ${r.area} | ${r.text}`).join('\n')} onChange={e=>upd('reviews',e.target.value.split('\n').filter(Boolean).map(l=>{const[a,b,...t]=l.split('|').map(x=>x.trim());return{name:a||'Customer name',area:b||'Nagpur',text:t.join('|')||''}}))}/>
  </section>
  <section className="bg-white rounded-2xl border border-navy/10 p-6"><h2 className="font-display font-semibold text-xl">Visitors & clicks ({analytics.length})</h2>
   <div className="text-sm space-y-1 mt-3 max-h-64 overflow-auto">{analytics.slice().reverse().map((a,i)=><p key={i} className="border-b border-navy/5 py-1">{new Date(a.time).toLocaleString()} · {a.type} · {a.label} · {a.device} · {a.ref}</p>)||<p>No visits yet.</p>}</div></section>
  <section className="bg-white rounded-2xl border border-navy/10 p-6"><h2 className="font-display font-semibold text-xl">Enquiries — AI follow-up message</h2>
   {enq.length?enq.map((e,i)=><div key={i} className="flex flex-wrap items-center justify-between gap-3 border-b border-navy/5 py-3 text-sm"><span>{e.name} · {e.phone} · {e.plan} · {new Date(e.time).toLocaleString()}</span><Btn variant="navy" className="!px-4 !py-2" onClick={()=>follow(e)}>Send WhatsApp Follow-up</Btn></div>):<p className="text-sm text-navy-muted mt-2">No enquiries yet on this browser.</p>}</section>
  <button className="text-sm text-navy-muted" onClick={()=>{sessionStorage.removeItem('pt_admin');location.href='/'}}>Logout</button>
 </div></div>}

createRoot(document.getElementById('root')).render(<App/>);
