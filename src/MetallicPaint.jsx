import React,{useEffect,useRef,useState} from 'react';
// MetallicPaint (React Bits style, text mode) — lightweight adaptation with the
// supplied props. Animated liquid-gold gradient clipped to text, mouse tilt,
// static fallback for prefers-reduced-motion / touch devices.
export default function MetallicPaint({text='Priti',color='#f2c46b',density=4.5,softness=0.26,distortion=0.1,edgeBend=0.41,angle=100,scale=0.68,speed=1.85,mouseTilt=0.6,className='',style={}}){
 const ref=useRef(null);const[tilt,setTilt]=useState({x:0,y:0});const[reduced,setReduced]=useState(false);
 useEffect(()=>{const mq=matchMedia('(prefers-reduced-motion: reduce)');setReduced(mq.matches);const f=e=>setReduced(e.matches);mq.addEventListener?.('change',f);return()=>mq.removeEventListener?.('change',f)},[]);
 const move=e=>{if(reduced||!mouseTilt)return;const r=ref.current.getBoundingClientRect();setTilt({x:((e.clientX-r.left)/r.width-.5)*mouseTilt*14,y:((e.clientY-r.top)/r.height-.5)*mouseTilt*-10})};
 const dur=Math.max(1.2,6/Math.max(speed,.1));
 return <span ref={ref} onMouseMove={move} onMouseLeave={()=>setTilt({x:0,y:0})} role="img" aria-label={text}
  className={`metallic-paint ${className}`}
  style={{'--mp-color':color,'--mp-angle':`${angle}deg`,'--mp-dur':`${dur}s`,'--mp-density':density,'--mp-soft':softness,'--mp-edge':edgeBend,
   transform:`perspective(600px) rotateY(${tilt.x}deg) rotateX(${tilt.y}deg) scale(${0.9+scale*0.15})`,
   animationPlayState:reduced?'paused':'running',...style}}>{text}</span>}
