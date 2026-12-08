"use client";
import {useRef,useState} from "react";
import Image from "next/image";
export type Cert={title:string;meta:string;img?:string;link?:string};
export default function Certs({items}:{items:Cert[]}){const ref=useRef<HTMLDialogElement>(null);const [c,set]=useState<Cert>(items[0]);
return <section id="certifications"><h2>Certifications & Training</h2><div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">{items.map(x=><article key={x.title} className="card flex flex-col gap-3"><h3>{x.title}</h3><p>{x.meta}</p><button className="btn mt-auto" onClick={()=>{set(x);ref.current?.showModal()}}>Preview</button></article>)}</div>
<dialog ref={ref} aria-label={c.title} className="w-[min(40rem,92vw)] rounded-xl border border-cyan bg-navy p-6 backdrop:bg-black/70" style={{color:"var(--muted)"}}><h3>{c.title}</h3><p>{c.meta}</p>{c.img?<Image src={c.img} alt={`${c.title} certificate`} width={800} height={560} className="my-4 h-auto w-full"/>:<p className="my-6">Certificate image not added yet.</p>}<div className="flex gap-3">{c.link&&<a className="btn" href={c.link} target="_blank" rel="noreferrer">Open certificate link</a>}<button className="btn" onClick={()=>ref.current?.close()}>Close</button></div></dialog></section>}
