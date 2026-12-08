"use client";
import {Home,User,Cpu,Briefcase,RadioTower,FolderOpen,Award,Mail,SunMoon} from "lucide-react";
const items=[["home",Home],["about",User],["skills",Cpu],["experience",Briefcase],["equipment",RadioTower],["projects",FolderOpen],["certifications",Award],["contact",Mail]] as const;
export default function Nav(){return <>
<button aria-label="Toggle theme" onClick={()=>{const l=document.documentElement.classList.toggle("light");try{localStorage.setItem("theme",l?"light":"dark")}catch{}}} className="fixed left-4 top-4 z-20 rounded-full border border-white/20 bg-navy p-3"><SunMoon size={20}/></button>
<nav aria-label="Main" className="fixed inset-x-0 bottom-0 z-20 flex justify-around bg-navy/95 p-2 lg:inset-x-auto lg:bottom-auto lg:right-3 lg:top-1/2 lg:-translate-y-1/2 lg:flex-col lg:gap-3 lg:bg-transparent">{items.map(([id,I])=><a key={id} data-nav={id} href={`/#${id}`} aria-label={id} title={id} className="rounded-full border border-white/15 bg-navy p-2 hover:border-cyan hover:text-cyan hover:scale-110 transition lg:p-3 aria-[current=true]:border-cyan aria-[current=true]:text-cyan aria-[current=true]:shadow-[0_0_12px_rgb(var(--hi))]"><I size={18}/></a>)}</nav></>}
