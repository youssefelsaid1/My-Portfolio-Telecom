"use client";
import {FormEvent,useState} from "react";
import {me} from "@/lib/data";
const url=process.env.NEXT_PUBLIC_FORM_ENDPOINT;
export default function Contact(){const [msg,set]=useState("");const [busy,setBusy]=useState(false);
async function send(e:FormEvent<HTMLFormElement>){e.preventDefault();const f=e.currentTarget,d=new FormData(f);
if(!url){location.href=`mailto:${me.email}?subject=${encodeURIComponent(String(d.get("subject")))}&body=${encodeURIComponent(d.get("message")+"\n\n"+d.get("name")+", "+d.get("email"))}`;set("Opening your email app. Send the draft there to finish.");return}
setBusy(true);try{const r=await fetch(url,{method:"POST",body:d,headers:{Accept:"application/json"}});if(!r.ok)throw 0;f.reset();set("Message sent.")}catch{set(`Message not sent. Please email ${me.email}.`)}setBusy(false)}
return <form onSubmit={send} className="space-y-3"><input name="name" required aria-label="Name" placeholder="Name"/><input name="email" type="email" required aria-label="Email" placeholder="Email"/><input name="subject" required aria-label="Subject" placeholder="Subject"/><textarea name="message" required minLength={10} rows={5} aria-label="Message" placeholder="Message"/><button className="btn" disabled={busy}>{busy?"Sending…":msg==="Message sent."?"Sent ✓":"Send message"}</button><p role="status">{msg}</p></form>}
