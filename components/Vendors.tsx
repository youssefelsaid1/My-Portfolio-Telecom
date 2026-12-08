"use client";
import {useState} from "react";
import {vendors} from "@/lib/data";
import {Tags} from "./ui";
export default function Vendors(){const [i,set]=useState(0);const v=vendors[i];return <section id="equipment"><h2>Telecom equipment and vendors</h2>
<div className="mb-6 flex gap-3">{vendors.map((x,n)=><button key={x.name} aria-pressed={n===i} onClick={()=>set(n)} className={`btn ${n===i?"bg-cyan/20":""}`}>{x.name}</button>)}</div>
<div key={v.name} className="enter net grid gap-6 md:grid-cols-2"><div className="card"><h3 className="mb-4">{v.name} equipment categories</h3><Tags items={v.gear}/></div><div className="card"><h3 className="mb-4">Practical exposure</h3><Tags items={v.work}/></div></div>
<p className="mt-4 text-sm">Reflects practical exposure and supporting field work, not advanced independent expertise.</p></section>}
