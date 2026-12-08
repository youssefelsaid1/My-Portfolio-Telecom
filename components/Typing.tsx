"use client";
import {useEffect,useState} from "react";
const roles=["Telecom Site Engineer","RAN & Mobile Network Engineer","Networking & Cybersecurity Enthusiast"];
export default function Typing(){const [s,set]=useState({r:0,n:roles[0].length,d:true});
useEffect(()=>{if(matchMedia("(prefers-reduced-motion: reduce)").matches)return;const full=roles[s.r].length;
const t=setTimeout(()=>set(!s.d&&s.n<full?{...s,n:s.n+1}:!s.d?{...s,d:true}:s.n>0?{...s,n:s.n-1}:{r:(s.r+1)%roles.length,n:0,d:false}),s.d&&s.n===full?1800:s.d?30:60);return()=>clearTimeout(t)},[s]);
return <p className="mt-3 min-h-[3.5rem] text-xl text-cyan"><span className="sr-only">{roles.join(", ")}</span><span aria-hidden>{roles[s.r].slice(0,s.n)}|</span></p>}
