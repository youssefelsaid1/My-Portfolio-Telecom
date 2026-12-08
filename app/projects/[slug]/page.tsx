import {notFound} from "next/navigation";
import {projects,me} from "@/lib/data";
import {Tags,Flow} from "@/components/ui";
type P={params:Promise<{slug:string}>};
export const generateStaticParams=()=>projects.map(p=>({slug:p.slug}));
export async function generateMetadata({params}:P){const {slug}=await params;return {title:`${projects.find(p=>p.slug===slug)?.name} | ${me.name}`}}
export default async function Page({params}:P){const {slug}=await params;const p=projects.find(x=>x.slug===slug);if(!p)notFound();return <section><h1 className="mb-4 text-4xl font-bold text-white">{p.name}</h1><p className="mb-4">{p.text}</p><Tags items={p.tech}/><h2 className="mt-10">Architecture overview</h2><div className="max-w-md"><Flow steps={p.flow}/></div><h2>Key features</h2><ul className="list-disc pl-5">{p.features.map(f=><li key={f}>{f}</li>)}</ul>{(p.github||p.link)&&<a className="btn mt-8 inline-block" href={p.github||p.link}>{p.github?"View on GitHub":"View project files"}</a>}</section>}
