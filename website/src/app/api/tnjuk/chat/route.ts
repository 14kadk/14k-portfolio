import { NextRequest, NextResponse } from "next/server";
import { configuredProviders, generate } from "@/lib/tnjuk/generation";
import { normalizeVector, retrieve } from "@/lib/tnjuk/retrieval";
export const runtime = "nodejs";
export const maxDuration = 45;
export const dynamic = "force-dynamic";
const limit = new Map<string,{count:number;expires:number}>();
const globalLimit={count:0,expires:0};
function permitted(ip:string) {
  const now=Date.now();
  for(const [key,value] of limit) if(value.expires<=now) limit.delete(key);
  if(globalLimit.expires<=now){globalLimit.expires=now+60000;globalLimit.count=0;}
  const old=limit.get(ip)??{count:0,expires:now+60000};
  if(old.count>=5||globalLimit.count>=30||limit.size>=2000&&!limit.has(ip))return false;
  old.count++;globalLimit.count++;limit.set(ip,old);return true;
}
const reply=(data:unknown,status=200)=>NextResponse.json(data,{status,headers:{"Cache-Control":"no-store"}});
export function GET(){return reply({configured:configuredProviders().length>0,providers:configuredProviders(),chunks:83,snapshot:"2026-12-25"});}
export async function POST(req:NextRequest){
  const origin=req.headers.get("origin");
  // Browser origin is checked; it is not an authentication mechanism.
  const host=req.headers.get("host");
  if(origin){try{if(new URL(origin).host!==host)return reply({error:"Cross-origin requests are not allowed."},403);}catch{return reply({error:"Invalid origin."},403);}}
  if(!req.headers.get("content-type")?.includes("application/json"))return reply({error:"JSON required."},415);
  if(Number(req.headers.get("content-length")??0)>16000)return reply({error:"Request is too large."},413);
  let data:Record<string,unknown>;
  try{const raw=await req.text();if(raw.length>16000)return reply({error:"Request is too large."},413);data=JSON.parse(raw);if(!data||typeof data!=="object"||Array.isArray(data))throw Error();}
  catch{return reply({error:"Invalid request."},400);}
  const question=typeof data.question==="string"?data.question.trim():"";
  const previous=typeof data.previousQuestion==="string"?data.previousQuestion.trim():null;
  if(!question||question.length>500||previous&&previous.length>500)return reply({error:"Pertanyaan harus berisi 1–500 karakter."},400);
  if(data.vector!=null&&!normalizeVector(data.vector))return reply({error:"Invalid embedding."},400);
  const ip=req.headers.get("x-vercel-forwarded-for")?.split(",")[0].trim()??req.headers.get("x-forwarded-for")?.split(",")[0].trim()??"local";
  if(!permitted(ip))return reply({error:"Terlalu banyak permintaan. Coba lagi dalam satu menit."},429);
  const vector=normalizeVector(data.vector);
  const retrieved=retrieve(previous?previous+" "+question:question,vector);
  const completion=await generate(question,previous,retrieved.citations);
  return reply({...retrieved,...completion});
}
