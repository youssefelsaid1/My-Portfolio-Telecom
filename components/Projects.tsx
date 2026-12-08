"use client";
import {useState} from "react";
import Link from "next/link";
import {projects} from "@/lib/data";
import {Tags} from "./ui";
export default function Projects(){const [f,set]=useState("All");const list=projects.filter(p=>f==="All"||p.cats.includes(f));return <section id="projects"><h2>My Projects</h2>
<div className="mb-8 flex flex-wrap justify-center gap-2">{["All","Telecommunications","Networking","Cybersecurity",".NET","Programming"].map(c=><button key={c} aria-pressed={c===f} onClick={()=>set(c)} className={`btn ${c===f?"bg-cyan/20":""}`}>{c}</button>)}</div>
{!list.length&&<p className="text-center">No projects in this category yet.</p>}
<div key={f} className="enter grid gap-5 md:grid-cols-2 lg:grid-cols-3">{list.map(p=><article key={p.slug} className={`card flex flex-col gap-3 ${p.slug==="wids"?"border-cyan/60 lg:col-span-2":""}`}><p className="tag" aria-label="Architecture preview">{p.flow.join(" → ")}</p>{p.slug==="wids"&&<p className="text-sm text-cyan">Featured project</p>}<h3>{p.name}</h3><p>{p.text}</p><Tags items={p.tech}/><div className="mt-auto flex flex-wrap gap-2"><Link className="btn" href={`/projects/${p.slug}`}>View Details</Link>{p.github&&<a className="btn" href={p.github}>GitHub</a>}</div></article>)}</div></section>}
