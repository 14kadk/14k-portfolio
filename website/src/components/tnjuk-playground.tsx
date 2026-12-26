"use client";
import { useEffect, useRef, useState } from "react";
import { ArrowUp, ArrowUpRight, BookOpen, Check, ChevronDown, CircleHelp, Compass, Database, Layers3, Loader2, MessageCircle, RotateCcw, TrainFront, Zap } from "lucide-react";
import type { ChatResult, Mode, RankedItem } from "@/lib/tnjuk/types";
import metrics from "@/data/tnjuk/metrics.json";
import { MODES, TransitScene } from "./tnjuk-transit-scene";

type Turn={question:string;response?:ChatResult;error?:string;modeNote?:string};
// Browser-memory only: conversation text is not written to persistent storage.
type Visit = {tab:"demo"|"technical";active:string;question:string;turns:Turn[];latest:ChatResult|null};
let visit: Visit | null = null;
const EXAMPLES=[
 "Jika ingin berpindah dari KRL ke MRT, di mana contoh titik integrasi di Jakarta?",
 "Bagaimana cara membayar tiket TransJakarta?",
 "Apa saja fasilitas MRT Jakarta?",
 "Berapa tarif SH2 yang berlaku sekarang?",
];
const sourceMode=(title:string)=> /LRT Jabodebek/i.test(title)?"lrtb":/LRT Jakarta/i.test(title)?"lrt":/TransJakarta/i.test(title)?"tj":/KRL/i.test(title)?"krl":/MRT/i.test(title)?"mrt":null;
const labels:Record<string,string>={v1_hybrid:"V1 Hybrid",bm25_contextual:"BM25 Contextual",hybrid_e5_contextual:"Hybrid E5"};
function TransitNetwork({active,onSelect}:{active:string;onSelect:(id:string)=>void}){
 return <div className="px-4 pb-4">
  <div className="flex justify-between items-center gap-3"><span className="text-xs font-semibold">Transit network</span><span className="text-[10px] font-mono text-text-muted">SCHEMATIC</span></div>
  <svg className="w-full mt-1" viewBox="0 0 320 138" role="img" aria-label="Illustrative five-mode Jakarta transit network, not a navigational map">
   {Array.from({length:6},(_,i)=><path key={"h"+i} d={`M 0 ${i*27} H 320`} stroke="currentColor" strokeOpacity=".045" />)}
   {Array.from({length:10},(_,i)=><path key={"v"+i} d={`M ${i*35} 0 V 138`} stroke="currentColor" strokeOpacity=".045" />)}
   {[
    {id:"mrt",d:"M 28 26 H 110 L 160 76 V 124",nodes:[[28,26],[68,26],[110,26],[160,76],[160,124]]},
    {id:"krl",d:"M 20 112 H 72 L 108 76 H 160 L 216 20 H 297",nodes:[[20,112],[72,112],[108,76],[160,76],[216,20],[297,20]]},
    {id:"tj",d:"M 22 56 H 87 L 134 103 H 222 L 255 70 H 303",nodes:[[22,56],[87,56],[134,103],[222,103],[255,70],[303,70]]},
    {id:"lrt",d:"M 206 43 H 251 L 289 5",nodes:[[206,43],[251,43],[289,5]]},
    {id:"lrtb",d:"M 160 76 H 231 L 275 120 H 303",nodes:[[160,76],[231,76],[275,120],[303,120]]},
   ].map(line=>{const color=MODES.find(m=>m.id===line.id)!.color;return <g key={line.id} opacity={active===line.id?1:.47}><path d={line.d} fill="none" stroke={color} strokeWidth={active===line.id?5:3} strokeLinecap="round" strokeLinejoin="round"/>{line.nodes.map(([x,y],i)=><circle key={i} cx={x} cy={y} r={active===line.id?4.5:3.5} stroke={color} strokeWidth="2" fill="var(--bg-elevated)"/>)}</g>;})}
   <circle cx="160" cy="76" r="9" stroke="var(--accent-gold)" strokeWidth="2" fill="var(--bg-elevated)"/><circle cx="160" cy="76" r="3" fill="var(--accent-gold)"/>
   <rect x="169" y="84" width="70" height="16" rx="3" fill="var(--bg-elevated)"/><text x="173" y="95" fontSize="9" fill="var(--text-secondary)">Dukuh Atas</text>
  </svg>
  <div className="grid grid-cols-2 gap-1.5 mt-2">{MODES.map(m=><button key={m.id} onClick={()=>onSelect(m.id)} aria-pressed={active===m.id} className={`flex items-center gap-2 px-2.5 py-2 rounded-md border text-left text-[11px] font-medium transition ${active===m.id?"bg-bg-surface border-border-strong":"border-transparent hover:border-border-subtle text-text-secondary"}`}><span className="w-2 h-2 rounded-full shrink-0" style={{background:m.color}}/>{m.name}</button>)}</div>
  <p className="text-[10px] text-text-muted mt-2">Illustration, not an official route map or live vehicle location.</p>
 </div>;
}
function Ranking({items,kind}:{items:RankedItem[];kind:string}){
 return <div className="rounded-md border border-border-subtle p-3 min-w-0">
  <p className="text-xs font-semibold mb-2">{kind}</p>
  {items.length?items.map(x=><div key={x.chunkId} className="flex items-start gap-2 py-2 border-t border-border-subtle"><span className="font-mono text-[10px] text-accent-gold-text pt-0.5">{x.rank}</span><div className="min-w-0"><p className="font-medium text-xs">{x.title}</p><p className="text-[10px] text-text-muted break-words">{x.section} · {x.score.toFixed(5)}</p></div></div>):<p className="text-xs text-text-muted">Enable Hybrid E5 to run semantic retrieval.</p>}
 </div>;
}
function Answer({r,question}:{r:ChatResult;question:string}){
 const english=/^(what|how|where|when|why|can|is|are|which|do|does|tell|show)\b/i.test(question.trim());
 const transfer=r.status==="answer"&&r.claims.some(c=>/sudirman/i.test(c.text)&&/dukuh atas/i.test(c.text)&&/sudirman/i.test(c.quote)&&/dukuh atas/i.test(c.quote)&&r.citations.some(x=>x.id===c.citationId&&x.chunkId==="release-dukuh-atas-01"));
 const notices={unavailable: r.reason==="not_configured"?(english?"Live generation is not configured. You can inspect the retrieved evidence below.":"Generation belum dikonfigurasi. Kamu tetap dapat memeriksa evidence yang ditemukan di bawah."):(english?"The AI providers are temporarily unavailable. Please try again later.":"Layanan AI sedang tidak tersedia. Silakan coba lagi nanti."),
 insufficient:english?"The available evidence is insufficient to confirm the requested detail. Check the official operator before travelling.":"Informasi yang tersedia belum cukup untuk memastikan detail tersebut. Periksa kanal resmi operator sebelum perjalanan.",
 out_of_scope:english?"I can help with Jakarta public transport within the knowledge base, not that request.":"Saya hanya membantu informasi transportasi publik Jakarta sesuai knowledge base.",answer:""};
 return <div>
  {r.status!=="answer"&&<p className="text-sm leading-relaxed">{notices[r.status]}</p>}
  {!!r.claims.length&&<ol className={`space-y-2.5 text-sm leading-relaxed ${r.status!=="answer"?"mt-3":""}`}>{r.claims.map((claim,i)=><li key={i} className="flex gap-2"><span className="text-accent-gold-text shrink-0">•</span><span>{claim.text} <span className="text-[10px] font-mono text-accent-gold-text bg-bg-surface border border-border-subtle rounded px-1 py-0.5 whitespace-nowrap">[{claim.citationId}]</span><details className="mt-1"><summary className="cursor-pointer text-[10px] text-text-muted">{english?"Evidence excerpt":"Kutipan evidence"}</summary><blockquote className="mt-1 text-xs text-text-secondary border-l-2 border-accent-gold pl-2 whitespace-pre-line">{claim.quote}</blockquote></details></span></li>)}</ol>}
  {transfer&&<div className="rounded-md border border-border-subtle bg-bg-surface p-3 mt-3"><p className="text-xs font-semibold">{english?"Example transfer":"Contoh perpindahan moda"}</p><div className="flex items-center flex-wrap gap-2 text-[11px] mt-2"><span className="rounded border border-border-subtle px-2 py-1">KRL Sudirman</span><span aria-hidden="true">↔</span><span>Dukuh Atas</span><span aria-hidden="true">↔</span><span className="rounded border border-border-subtle px-2 py-1">MRT Dukuh Atas BNI</span></div><p className="text-[10px] text-text-muted mt-2">{english?"Illustrative connection, not turn-by-turn navigation.":"Koneksi ilustratif, bukan petunjuk arah atau waktu berjalan."}</p></div>}
  {r.claims.length>0&&<p className="text-[11px] text-text-muted mt-3">{english?"Based on a dated knowledge snapshot; verify changing fares, schedules and facilities.":"Berdasarkan snapshot knowledge base; konfirmasi tarif, jadwal, dan fasilitas yang dapat berubah."}</p>}
  <div className="mt-3 flex flex-wrap gap-x-3 gap-y-1 text-[10px] font-mono text-text-muted"><span>{r.mode==="hybrid"?"Hybrid E5 · RRF":"BM25 Contextual"}</span>{r.provider&&<span>{r.provider} · {r.model}</span>}<span>{r.retrievalMs.toFixed(1)} ms retrieval</span>{r.generationMs!==null&&<span>{r.generationMs} ms generation</span>}</div>
  {!!r.citations.length&&<details className="mt-4 border-t border-border-subtle pt-3"><summary className="cursor-pointer font-medium text-xs flex items-center gap-2"><BookOpen size={14}/> {r.citations.length} retrieved sources <ChevronDown size={13}/></summary><div className="space-y-2 mt-3">{r.citations.map(c=><div key={c.id} className="bg-bg-primary border border-border-subtle rounded-md p-3"><p className="font-medium text-xs">{c.id} · {c.title} — {c.section}</p><p className="mt-1 text-[10px] text-text-muted">{c.sourceStatus.replaceAll("_"," ")}{c.checkedOn?" · "+c.checkedOn:" · not reverified"}</p><div className="text-xs leading-relaxed whitespace-pre-line mt-2 text-text-secondary max-h-44 overflow-auto">{c.text}</div>{c.urls.length>0&&<div className="mt-2 flex flex-wrap gap-2">{c.urls.map((url,i)=><a key={url} href={url} target="_blank" rel="noreferrer noopener" className="text-link text-[11px]">Source reference {i+1} <ArrowUpRight size={12}/></a>)}</div>}</div>)}</div><p className="text-[10px] text-text-muted mt-2">Links identify source documents; not every individual claim was independently reverified.</p></details>}
 </div>;
}
export function TnjukPlayground(){
 const [tab,setTab]=useState<"demo"|"technical">(()=>visit?.tab ?? "demo");
 const [active,setActive]=useState(()=>visit?.active ?? "mrt");
 const [question,setQuestion]=useState(()=>visit?.question ?? "");
 const [turns,setTurns]=useState<Turn[]>(()=>visit?.turns ?? []);
 const [busy,setBusy]=useState(false);
 const [mode,setMode]=useState<Mode>("bm25");
 const [encoderState,setEncoderState]=useState<"idle"|"loading"|"ready"|"failed">("idle");
 const [progress,setProgress]=useState("");
 const [configured,setConfigured]=useState<boolean|null>(null);
 const [latest,setLatest]=useState<ChatResult|null>(()=>visit?.latest ?? null);
 const worker=useRef<Worker|null>(null),scroll=useRef<HTMLDivElement>(null),serial=useRef(0),controller=useRef<AbortController|null>(null);
 const locked=useRef(false);
 const technicalTabRef=useRef<HTMLButtonElement>(null);
 useEffect(()=>{
  // An unfinished API request is canceled on route exit, so don't restore a spinner.
  visit={tab,active,question,turns:turns.filter(t=>t.response||t.error),latest};
 },[tab,active,question,turns,latest]);
 useEffect(()=>{const ac=new AbortController();fetch("/api/tnjuk/chat",{signal:ac.signal,cache:"no-store"}).then(r=>r.json()).then(d=>setConfigured(Boolean(d.configured))).catch(()=>{});return()=>{ac.abort();controller.current?.abort();worker.current?.terminate();};},[]);
 useEffect(()=>{scroll.current?.scrollTo({top:scroll.current.scrollHeight,behavior:window.matchMedia("(prefers-reduced-motion: reduce)").matches?"instant":"smooth"});},[turns,busy,tab]);
 function workerRequest(type:"init"|"encode",text?:string):Promise<number[]|null>{
  if(!worker.current)worker.current=new Worker("/tnjuk/encoder-worker.mjs",{type:"module"});
  const w=worker.current;const id=++serial.current;
  return new Promise((resolve,reject)=>{
   const clean=()=>{clearTimeout(timer);w.removeEventListener("message",listener);w.removeEventListener("error",onError);};
   const timer=window.setTimeout(()=>{clean();w.terminate();worker.current=null;reject(Error("Embedding timeout"));},type==="init"?240000:30000);
   const onError=()=>{clean();reject(Error("Embedding unavailable"));};
   const listener=(event:MessageEvent)=>{const d=event.data;if(d.id!==id)return;if(d.type==="progress"){setProgress(d.file+" "+d.progress+"%");return;}clean();if(d.type==="error")reject(Error(d.message));else if(d.type==="ready"){setProgress(typeof d.cosine==="number"?`Compatibility cosine ${d.cosine.toFixed(3)}`:"Compatible encoder");resolve(null);}else resolve(d.vector);};
   w.addEventListener("message",listener);w.addEventListener("error",onError);w.postMessage({id,type,text});
  });
 }
 async function enableHybrid(){
  if(encoderState==="ready"){setMode("hybrid");return;}
  setEncoderState("loading");setProgress("Loading model library…");
  try{await workerRequest("init");setEncoderState("ready");setMode("hybrid");}
  catch{worker.current?.terminate();worker.current=null;setEncoderState("failed");setMode("bm25");setProgress("Model download or compatibility check failed. BM25 remains available.");}
 }
 async function send(value:string){
  const q=value.trim();if(!q||q.length>500||locked.current)return;
  locked.current=true;setBusy(true);setQuestion("");
  const ac=new AbortController();controller.current=ac;
  const isFollowup=/^(kalau|lalu|terus|dan|bagaimana dengan|how about|what about|then|and)\b/i.test(q);
  const previous=isFollowup?([...turns].reverse().find(t=>t.response&&t.response.status==="answer")?.question??null):null;
  const index=turns.length;setTurns(t=>[...t,{question:q}]);
  let vector:number[]|null=null;let modeNote:string|undefined;
  if(mode==="hybrid"){
   try{vector=await workerRequest("encode",previous?previous+" "+q:q);}
   catch{modeNote="Hybrid encoder unavailable; BM25 used instead.";setMode("bm25");setEncoderState("failed");worker.current?.terminate();worker.current=null;}
  }
  if(ac.signal.aborted)return;
  try{
   const response=await fetch("/api/tnjuk/chat",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({question:q,previousQuestion:previous,vector}),signal:ac.signal});
   const data=await response.json();
   if(!response.ok)throw Error(data.error||"Request failed.");
   const result=data as ChatResult;
   setLatest(result);setTurns(t=>t.map((turn,i)=>i===index?{...turn,response:result,modeNote}:turn));
   const found=result.citations.map(c=>sourceMode(c.title)).find(Boolean);if(found)setActive(found);
  }catch(e){setTurns(t=>t.map((turn,i)=>i===index?{...turn,error:e instanceof Error?e.message:"Connection failed."}:turn));}
  finally{setBusy(false);locked.current=false;controller.current=null;}
 }
 function selectMode(id:string){setActive(id);const m=MODES.find(x=>x.id===id);if(m)setQuestion(m.query);}
 return <div>
  <div className="play-tabs" role="group" aria-label="Playground view">
   <button type="button" className={tab==="demo"?"selected":""} aria-pressed={tab==="demo"} onClick={()=>setTab("demo")}>Try the assistant</button>
   <button type="button" ref={technicalTabRef} className={tab==="technical"?"selected":""} aria-pressed={tab==="technical"} onClick={()=>setTab("technical")}>Under the Hood</button>
  </div>
  {tab==="demo"?<>
  <div className="tnjuk-layout">
   <aside className="tnjuk-transit-panel rounded-xl border border-border-subtle bg-bg-elevated overflow-hidden">
    <div className="px-4 pt-4 pb-1 flex items-center justify-between"><div><p className="eyebrow">Living Jakarta Transit</p><p className="text-xs text-text-muted mt-1">Explore five public transport modes</p></div><Compass className="text-accent-gold" size={22}/></div>
    <TransitScene active={active}/>
    <TransitNetwork active={active} onSelect={selectMode}/>
    <div className="border-t border-border-subtle px-4 py-3 text-xs text-text-secondary"><p className="font-medium">{MODES.find(m=>m.id===active)?.name}</p><p className="mt-1">Select a mode to prepare a question in the chat.</p></div>
   </aside>
   <section className="tnjuk-chat rounded-xl border border-border-subtle bg-bg-elevated overflow-hidden min-w-0" aria-label="TNJUK assistant">
    <div className="flex items-center gap-3 px-4 sm:px-5 py-4 border-b border-border-subtle">
     <div className="flex items-center justify-center w-10 h-10 rounded-full bg-accent-cta-bg text-accent-cta-fg shrink-0"><TrainFront size={21}/></div>
     <div className="flex-1 min-w-0"><p className="font-display font-semibold">TNJUK Assistant</p><p className="text-xs text-text-muted flex items-center gap-1.5"><span className={`w-1.5 h-1.5 rounded-full ${configured?"bg-emerald-500":"bg-accent-gold"}`}/>{configured===null?"Checking service":configured?"Generation configured":"Retrieval-only mode"}</p></div>
     <button disabled={busy} onClick={()=>{setTurns([]);setLatest(null);setQuestion("");}} title="Clear conversation" aria-label="Clear conversation" className="p-2 rounded-md border border-border-subtle hover:bg-bg-surface disabled:opacity-40"><RotateCcw size={16}/></button>
    </div>
    <div className="px-4 sm:px-5 py-3 border-b border-border-subtle">
     <div className="flex items-center justify-between gap-2 flex-wrap"><span className="text-[11px] font-medium text-text-secondary">Retrieval engine</span><div className="flex gap-1 bg-bg-surface rounded-md p-1 border border-border-subtle">
      <button onClick={()=>setMode("bm25")} disabled={busy||encoderState==="loading"} aria-pressed={mode==="bm25"} className={`tnjuk-mode ${mode==="bm25"?"tnjuk-mode-active":""}`}><Zap size={12}/> Fast BM25</button>
      <button onClick={()=>void enableHybrid()} disabled={busy||encoderState==="loading"} aria-pressed={mode==="hybrid"} className={`tnjuk-mode ${mode==="hybrid"?"tnjuk-mode-active":""}`}>{encoderState==="loading"?<Loader2 size={12} className="animate-spin"/>:<Layers3 size={12}/>} Hybrid E5</button>
     </div></div>
     <p className="text-[10px] text-text-muted mt-2">{encoderState==="loading"?progress:encoderState==="failed"?progress:encoderState==="ready"?progress:"Fast mode starts instantly. Hybrid downloads a quantized model on your device (large first download)."} </p>
    </div>
    <div ref={scroll} className="tnjuk-chat-scroll px-4 sm:px-5 py-5 space-y-5" aria-live="polite">
     {!turns.length&&<div className="tnjuk-welcome"><div className="text-accent-gold-text mb-3"><MessageCircle size={30}/></div><h2 className="font-display font-semibold text-xl sm:text-2xl leading-tight">Halo! Mau bepergian ke mana hari ini?</h2><p className="mt-3 text-sm text-text-secondary">Tanyakan tentang rute, tiket, tarif, fasilitas, dan perpindahan moda di Jakarta. Saya akan mencari evidence dari knowledge base sebelum menjawab.</p><div className="flex flex-col gap-2 mt-5">{EXAMPLES.map(q=><button disabled={busy} key={q} onClick={()=>void send(q)} className="tnjuk-suggestion text-left text-xs"><span>{q}</span><ArrowUpRight size={14} className="shrink-0 text-accent-gold-text"/></button>)}</div></div>}
     {turns.map((turn,i)=><div key={i} className="space-y-3"><div className="flex justify-end"><p className="tnjuk-user-bubble">{turn.question}</p></div><div className="flex items-start gap-2.5"><div className="w-7 h-7 bg-accent-cta-bg text-accent-cta-fg rounded-full grid place-items-center shrink-0"><TrainFront size={14}/></div><div className="tnjuk-response flex-1 min-w-0">{turn.response?<>{turn.modeNote&&<p className="text-[11px] text-accent-gold-text mb-2">{turn.modeNote}</p>}<Answer r={turn.response} question={turn.question}/></>:turn.error?<p className="text-sm text-accent-primary">{turn.error}</p>:<div className="flex items-center gap-2 text-xs text-text-muted"><Loader2 size={14} className="animate-spin"/> Mencari evidence dan menyiapkan jawaban…</div>}</div></div></div>)}
    </div>
    <form className="border-t border-border-subtle px-4 sm:px-5 pt-3 pb-4" onSubmit={e=>{e.preventDefault();void send(question);}}>
     <div className="flex items-end gap-2 border border-border-strong rounded-lg bg-bg-primary p-2.5"><textarea rows={2} maxLength={500} aria-label="Tanyakan TNJUK" placeholder="Tanyakan sesuatu tentang transportasi Jakarta…" value={question} onChange={e=>setQuestion(e.target.value)} onKeyDown={e=>{if(e.key==="Enter"&&!e.shiftKey){e.preventDefault();void send(question);}}} className="flex-1 min-w-0 bg-transparent text-sm resize-none p-1 outline-none" disabled={busy}/><button type="submit" aria-label="Send message" disabled={busy||!question.trim()} className="bg-accent-cta-bg text-accent-cta-fg rounded-md w-10 h-10 grid place-items-center shrink-0 disabled:opacity-40">{busy?<Loader2 size={19} className="animate-spin"/>:<ArrowUp size={19}/>}</button></div>
     <div className="flex justify-between text-[10px] text-text-muted mt-2 gap-2"><span>Snapshot knowledge · Not real-time · Avoid personal information</span><span>{question.length}/500</span></div>
    </form>
   </section>
  </div>
  <div className="flex justify-end mt-4">
   <button type="button" className="text-link text-sm" onClick={()=>{setTab("technical");technicalTabRef.current?.focus();}}>{latest?"View retrieval trace":"How the assistant works"} <ArrowUpRight size={15}/></button>
  </div>
  </>:<div className="space-y-8">
  <section className="technical-section">
   <header className="flex flex-wrap justify-between items-end gap-3 mb-5"><div><h2 className="font-display text-2xl sm:text-3xl font-semibold tracking-tight">Retrieval inspector</h2><p className="text-sm text-text-secondary mt-2">See what the model retrieved before it generated an answer.</p></div>{latest&&<span className="text-xs font-mono border border-border-subtle rounded-full px-3 py-1">{latest.mode==="hybrid"?"Hybrid E5 + BM25":"Contextual BM25"} · k=3</span>}</header>
   <div>
    {latest?<><div className="grid sm:grid-cols-3 gap-3"><Ranking items={latest.comparison.sparse} kind="Sparse · BM25"/><Ranking items={latest.comparison.dense} kind="Dense · E5 cosine"/><Ranking items={latest.comparison.fused} kind={latest.mode==="hybrid"?"Fusion · RRF":"Final · BM25"}/></div><p className="text-xs text-text-muted mt-3">Actual ranking for your latest question. Raw scores are method-specific, not confidence or probability.</p><div className="mt-3 flex flex-wrap gap-3 text-xs font-mono text-text-secondary"><span>Retrieval {latest.retrievalMs.toFixed(1)} ms (server ranking)</span>{latest.generationMs!==null&&<span>Successful generation {latest.generationMs} ms</span>}{latest.attempts.map((a,i)=><span key={i} className="rounded border border-border-subtle px-2 py-0.5">{a.provider}: {a.result}</span>)}</div></>:<div className="flex items-start gap-3 text-text-muted"><Database size={24} className="shrink-0 text-accent-gold"/><div><p className="font-medium text-text-primary text-sm">Ask a question to see the retrieval trace.</p><p className="text-sm mt-1">Dense, sparse and fused rankings will reflect the engine actually used. No simulated results.</p></div></div>}
   </div>
  </section>
  <section className="technical-section">
   <header className="mb-5"><p className="eyebrow">Offline evaluation</p><h2 className="font-display text-2xl sm:text-3xl font-semibold tracking-tight">Evidence over assumptions.</h2><p className="text-sm text-text-secondary mt-2">Frozen notebook benchmark, 12 answerable held-out questions on the original 81-chunk corpus, k=3.</p></header>
   <div className="grid gap-4 md:grid-cols-2">
    <div className="border border-border-subtle rounded-lg bg-bg-elevated p-5"><h3 className="font-semibold text-sm mb-4">All Evidence @3</h3>{["v1_hybrid","bm25_contextual","hybrid_e5_contextual"].map((m,i)=>{const value=metrics.test.find(x=>x.method===m)!.all_evidence;return <div key={m} className="mb-4 last:mb-0"><div className="flex justify-between text-xs gap-2"><span>{labels[m]}</span><span className="font-mono">{(value*100).toFixed(1)}%</span></div><div className="h-2.5 bg-bg-surface rounded-full mt-1.5 overflow-hidden"><div className="h-full rounded-full" style={{width:`${value*100}%`,background:["#8b9297","#b39a68","var(--accent-primary)"][i]}}/></div></div>;})}<p className="mt-4 text-[11px] text-text-muted">Hybrid recovered all evidence for 12/12 questions vs 8/12 in V1. Not an answer-accuracy score.</p></div>
    <div className="border border-border-subtle rounded-lg bg-bg-elevated p-5"><h3 className="font-semibold text-sm mb-4">Generation reliability · release corpus</h3><div className="grid grid-cols-3 gap-2"><div><p className="font-mono text-2xl tabular-nums">{metrics.generation.completed}/22</p><p className="text-xs text-text-muted">completed</p></div><div><p className="font-mono text-2xl tabular-nums">{metrics.generation.statusAgreement}/22</p><p className="text-xs text-text-muted">status match</p></div><div><p className="font-mono text-2xl tabular-nums">{metrics.generation.fallback503}</p><p className="text-xs text-text-muted">503 fallbacks</p></div></div><div className="flex mt-5 h-3 rounded-full overflow-hidden"><div className="bg-accent-gold" style={{width:`${20/22*100}%`}}/><div className="bg-accent-cta-bg" style={{width:`${2/22*100}%`}}/></div><div className="flex justify-between text-xs mt-2"><span>Gemini · 20</span><span>Groq · 2</span></div><p className="mt-4 text-[11px] text-text-muted">Manual review found remaining completeness and grounding limitations; status agreement is not factual accuracy.</p></div>
   </div>
  </section>
  <section className="technical-section">
   <div className="grid md:grid-cols-2 gap-5">
    <div><h2 className="font-display font-semibold text-lg flex items-center gap-2"><Check size={17} className="text-accent-gold-text"/> How it works</h2><ol className="space-y-2 text-sm text-text-secondary mt-3 list-decimal pl-5"><li>Contextualized 83-chunk Indonesian transport corpus.</li><li>BM25 keyword search and optional browser E5 semantic search. RRF merges top ten candidates per method into three evidence chunks.</li><li>Gemini, with Groq fallback, selects quote IDs. The server validates sources and resolves exact excerpts.</li><li>Previous user question helps resolve simple follow-ups when detected.</li></ol></div>
    <div><h2 className="font-display font-semibold text-lg flex items-center gap-2"><CircleHelp size={17} className="text-accent-gold-text"/> Scope & limitations</h2><ul className="space-y-2 text-sm text-text-secondary mt-3 list-disc pl-5"><li>Not an official transit planner; no live arrivals, exact routing or fare guarantees.</li><li>Targeted source review on 25 Dec 2026; many original facts have not been reverified.</li><li>Browser quantized E5 is a different runtime from the notebook; compatibility probe is not a held-out evaluation.</li><li>Exact quote matching does not prove semantic entailment. Free provider limits can temporarily interrupt generation.</li></ul></div>
   </div>
  </section>
  </div>}
 </div>;
}
