import Effects from "@/components/Effects";
import Nav from "@/components/Nav";
import "./globals.css";
import type {Metadata} from "next";
import {me} from "@/lib/data";
export const metadata:Metadata={metadataBase:new URL(process.env.NEXT_PUBLIC_SITE_URL||"http://localhost:3000"),title:`${me.name} | Telecom Site Engineer`,description:"Portfolio of Youssef Zakaria: RAN, mobile network infrastructure, field operations and IP networking.",openGraph:{title:me.name,description:me.title,type:"website",images:["/photo.jpg"]}};
export default function Layout({children}:{children:React.ReactNode}){return <html lang="en" suppressHydrationWarning><head><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Space+Mono&family=Rajdhani:wght@600;700&family=Exo+2:wght@300;400;600;800&display=swap"/><script dangerouslySetInnerHTML={{__html:`try{if(localStorage.theme==="light")document.documentElement.classList.add("light")}catch(e){}`}}/></head><body><Nav/><Effects/><main>{children}</main></body></html>}
