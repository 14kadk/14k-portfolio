import corpusData from "@/data/tnjuk/contextual_corpus.json";
import vectorData from "@/data/tnjuk/vectors.json";
import config from "@/data/tnjuk/retrieval_config.json";
import type { Citation, Mode, RankedItem } from "./types";

type Record = (typeof corpusData)[number];
const corpus: Record[] = corpusData;
const vectors = vectorData;
const N = corpus.length;
const K = config.top_k;
const depth = config.candidate_pool_per_retriever;
export const tokenize = (text: string) => text.toLowerCase().match(/[\p{L}\p{N}]+/gu) ?? [];
const documents = corpus.map(r => tokenize(r.contextual_text));
const avgdl = documents.reduce((sum,d) => sum + d.length, 0) / N;
const termFreqs = documents.map(tokens => {
  const map = new Map<string, number>();
  for (const token of tokens) map.set(token, (map.get(token) ?? 0) + 1);
  return map;
});
const dfs = new Map<string, number>();
for (const terms of termFreqs) for (const token of terms.keys()) dfs.set(token, (dfs.get(token) ?? 0) + 1);
const idfs = new Map(Array.from(dfs, ([token, df]) => [token, Math.log(N - df + .5) - Math.log(df + .5)]));
const avgIdf = Array.from(idfs.values()).reduce((a,b) => a+b,0) / idfs.size;
for (const [term,idf] of idfs) if (idf < 0) idfs.set(term, config.bm25_epsilon * avgIdf);
function sparseRank(query: string) {
  const tokens = tokenize(query);
  return documents.map((doc,idx) => {
    const score = tokens.reduce((s,t) => {
      const tf = termFreqs[idx].get(t) ?? 0;
      const idf = idfs.get(t) ?? 0;
      return s + idf * tf * (config.bm25_k1 + 1) / (tf + config.bm25_k1 * (1 - config.bm25_b + config.bm25_b * doc.length / avgdl));
    },0);
    return { idx, score };
  }).sort((a,b) => b.score-a.score || b.idx-a.idx).slice(0,depth);
}
export function normalizeVector(x: unknown): number[] | null {
  if (!Array.isArray(x) || x.length !== 384 || x.some(v => typeof v !== "number" || !Number.isFinite(v))) return null;
  const norm = Math.sqrt(x.reduce((s,v)=>s+v*v,0));
  if (norm < .95 || norm > 1.05) return null;
  return x.map(v=>v/norm);
}
function denseRank(vector: number[]) {
  return vectors.map((v,idx)=>({idx,score:v.reduce((s,x,i)=>s+x*vector[i],0)}))
    .sort((a,b)=>b.score-a.score || a.idx-b.idx).slice(0,depth);
}
export function allowedUrls(urls: string[]): string[] {
  const allowed = ["transjakarta.co.id","commuterline.id","kci.id","jakartamrt.co.id","lrtjakarta.co.id","kai.id","jakarta.go.id"];
  return [...new Set(urls.filter(value => {
    try { const url = new URL(value); return url.protocol==="https:" && allowed.some(host=>url.hostname===host || url.hostname.endsWith("."+host)); }
    catch { return false; }
  }))].slice(0,5);
}
const round = (n:number) => Math.round(n*100000)/100000;
export function retrieve(query: string, vector: number[] | null) {
  const started = performance.now();
  const sparse = sparseRank(query);
  const dense = vector ? denseRank(vector) : [];
  const mode: Mode = vector ? "hybrid" : "bm25";
  const scores = new Map<number,number>();
  if (vector) {
    [dense,sparse].forEach((ranks,j)=>ranks.forEach(({idx},i)=>scores.set(idx,(scores.get(idx)??0)+config.rrf_weights[j]/(config.rrf_c+i+1))));
  }
  const fused = vector ? Array.from(scores,([idx,score])=>({idx,score})).sort((a,b)=>b.score-a.score) : sparse;
  const chosen = fused.slice(0,K);
  const toRanked = (list:{idx:number;score:number}[]): RankedItem[] => list.slice(0,K).map(({idx,score},i)=>({title:corpus[idx].title,section:corpus[idx].section,chunkId:corpus[idx].chunk_id,rank:i+1,score:round(score)}));
  const citations: Citation[] = chosen.map(({idx,score},i) => {
    const r = corpus[idx];
    const sr = sparse.findIndex(x=>x.idx===idx);
    const dr = dense.findIndex(x=>x.idx===idx);
    return {id:"C"+(i+1),chunkId:r.chunk_id,title:r.title,section:r.section,source:r.source,text:r.text,urls:allowedUrls(r.source_urls),sourceStatus:r.source_status,checkedOn:r.checked_on,sparseRank:sr<0?null:sr+1,denseRank:dr<0?null:dr+1,score:round(score)};
  });
  return {citations, mode, retrievalMs:round(performance.now()-started),comparison:{sparse:toRanked(sparse),dense:toRanked(dense),fused:toRanked(fused)}};
}
