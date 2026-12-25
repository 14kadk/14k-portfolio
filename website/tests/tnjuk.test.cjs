/* eslint-disable @typescript-eslint/no-require-imports -- Node CommonJS test harness transpiles isolated modules. */
// Run with node --test tests/tnjuk.test.cjs. Provider responses are mocked, not live calls.
const {test} = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const ts = require("typescript");
function load(relative) {
  const f = path.join(__dirname, "../src", relative);
  const {outputText} = ts.transpileModule(fs.readFileSync(f, "utf8"), {
    compilerOptions: {module:ts.ModuleKind.CommonJS, target:ts.ScriptTarget.ES2022, esModuleInterop:true}
  });
  const mod = {exports:{}};
  new Function("require","module","exports", outputText)(
    name => name.startsWith("@/") ? require(path.join(__dirname,"../src",name.slice(2))) : require(name),
    mod,mod.exports);
  return mod.exports;
}
const r = load("lib/tnjuk/retrieval.ts");
const g = load("lib/tnjuk/generation.ts");
const corpus = require("../src/data/tnjuk/contextual_corpus.json");
const vectors = require("../src/data/tnjuk/vectors.json");
const sample = r.retrieve("KRL Sudirman dan MRT Dukuh Atas BNI", null);
test("release corpus and normalized embeddings", () => {
 assert.equal(corpus.length,83);
 assert.equal(vectors.length,83);
 assert.ok(vectors.every(v=>r.normalizeVector(v)));
 assert.equal(r.normalizeVector([1,2,3]),null);
});
test("real BM25 ranking, valid links and supplied-vector hybrid ranking", () => {
 assert.equal(sample.mode,"bm25");
 assert.equal(sample.citations.length,3);
 assert.ok(sample.citations.some(c=>c.chunkId==="release-dukuh-atas-01"));
 assert.equal(sample.comparison.dense.length,0);
 const hybrid=r.retrieve("Dukuh Atas",r.normalizeVector(vectors[0]));
 assert.equal(hybrid.mode,"hybrid");
 assert.equal(hybrid.comparison.dense.length,3);
 assert.deepEqual(r.allowedUrls(["javascript:alert(1)","https://evil.jakartamrt.co.id.example.com","https://jakartamrt.co.id"]),["https://jakartamrt.co.id"]);
});
test("quote validation and rejection of fabricated IDs, unsafe output, empty answers", () => {
 const quotes=g.quoteOptions(sample.citations);
 const key=Object.keys(quotes)[0];
 const parsed=g.validate(JSON.stringify({status:"answer",claims:[{text:"Test claim",quote_id:key}]}),quotes,sample.citations,[]);
 assert.equal(parsed.claims[0].quote,quotes[key].quote);
 assert.throws(()=>g.validate('{"status":"answer","claims":[{"text":"Fake","quote_id":"Q9999"}]}',quotes,sample.citations,[]));
 assert.throws(()=>g.validate('{"status":"answer","claims":[]}',quotes,sample.citations,[]));
 assert.throws(()=>g.validate('{"status":"answer","claims":[{"text":"secret-test-key","quote_id":"Q1"}]}',quotes,sample.citations,["secret-test-key"]));
});
test("provider fallback and missing keys (mock HTTP)", async () => {
 const originalFetch=global.fetch;
 const saved={GEMINI_API_KEY:process.env.GEMINI_API_KEY,GROQ_API_KEY:process.env.GROQ_API_KEY};
 delete process.env.GEMINI_API_KEY;delete process.env.GROQ_API_KEY;
 try {
  const offline=await g.generate("Question",null,sample.citations);
  assert.equal(offline.reason,"not_configured");
  process.env.GEMINI_API_KEY="mock-gemini-key";process.env.GROQ_API_KEY="mock-groq-key";
  let count=0;
  global.fetch=async(url,request)=>{
   count++;
   if(url.includes("googleapis.com")){
    assert.equal(request.headers["x-goog-api-key"],"mock-gemini-key");
    return new Response("unavailable",{status:503});
   }
   assert.equal(request.headers.Authorization,"Bearer mock-groq-key");
   return Response.json({choices:[{message:{content:JSON.stringify({status:"answer",claims:[{text:"Mocked answer for test only",quote_id:"Q1"}]})}}]});
  };
  const result=await g.generate("Question",null,sample.citations);
  assert.equal(count,2);assert.equal(result.provider,"groq");assert.equal(result.status,"answer");
  assert.deepEqual(result.attempts.map(x=>x.result),["http_503","validated"]);
  assert.ok(!JSON.stringify(result).includes("mock-groq-key"));
  global.fetch=async()=>new Response("bad",{status:429});
  const unavailable=await g.generate("Question",null,sample.citations);
  assert.equal(unavailable.status,"unavailable");assert.equal(unavailable.claims.length,0);
 } finally {
  global.fetch=originalFetch;
  for(const [key,value] of Object.entries(saved)){if(value===undefined)delete process.env[key];else process.env[key]=value;}
 }
});
