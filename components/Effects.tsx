"use client";
import {useEffect,useState} from "react";
import {usePathname} from "next/navigation";
import {ArrowUp} from "lucide-react";
export default function Effects(){const path=usePathname();const [top,setTop]=useState(false);
useEffect(()=>{const root=document.documentElement,calm=matchMedia("(prefers-reduced-motion: reduce)").matches;
const scroll=()=>{root.style.setProperty("--p",String(scrollY/Math.max(1,root.scrollHeight-innerHeight)));setTop(scrollY>600);
let cur="home";document.querySelectorAll("section[id]").forEach(s=>{if(s.getBoundingClientRect().top<innerHeight/2)cur=s.id});
document.querySelectorAll<HTMLElement>("[data-nav]").forEach(a=>a.setAttribute("aria-current",String(a.dataset.nav===cur)))};
const move=(e:PointerEvent)=>{root.style.setProperty("--x",e.clientX+"px");root.style.setProperty("--y",e.clientY+"px")};
const io=new IntersectionObserver(es=>es.forEach((e,i)=>{if(!e.isIntersecting)return;io.unobserve(e.target);const el=e.target as HTMLElement;if(calm)return;
if(el.dataset.count){const end=+el.dataset.count,t0=performance.now();const step=(t:number)=>{const k=Math.max(0,Math.min(1,(t-t0)/900));el.textContent=String(Math.round(end*k));if(k<1)requestAnimationFrame(step)};requestAnimationFrame(step);return}
el.animate(el.classList.contains("bar")?[{transform:"scaleX(0)"},{transform:"scaleX(1)"}]:el.classList.contains("line")?[{transform:"scaleY(0)"},{transform:"scaleY(1)"}]:[{opacity:0,translate:"0 24px"},{opacity:1,translate:"0 0"}],{duration:600,delay:Math.min(i,5)*80,easing:"ease-out",fill:"backwards"})}),{threshold:.05});
document.querySelectorAll("main h2,.card,.bar,.line,[data-count]").forEach(el=>io.observe(el));
scroll();addEventListener("scroll",scroll,{passive:true});addEventListener("pointermove",move,{passive:true});
return()=>{io.disconnect();removeEventListener("scroll",scroll);removeEventListener("pointermove",move)}},[path]);
return <><div aria-hidden className="progress"/><div aria-hidden className="glow"/>{top&&<button aria-label="Back to top" onClick={()=>scrollTo({top:0})} className="fixed bottom-20 right-4 z-30 rounded-full border border-cyan bg-navy p-3 lg:bottom-4"><ArrowUp size={18}/></button>}</>}
