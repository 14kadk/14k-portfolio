// ONNX inference runs on the visitor's device, not on Vercel.
let extractor;
let ready = false;
let checking = false;
self.onmessage = async ({ data }) => {
  const {id, type, text} = data;
  try {
    if(type === "init") {
      if(ready){self.postMessage({id,type:"ready"});return;}
      if(checking)throw Error("Already loading");
      checking=true;
      const { pipeline, env } = await import("https://cdn.jsdelivr.net/npm/@huggingface/transformers@3.8.1");
      env.allowLocalModels=false; env.useBrowserCache=true;
      env.backends.onnx.wasm.numThreads=1;
      extractor=await pipeline("feature-extraction","Xenova/multilingual-e5-small",{device:"wasm",dtype:"q8",revision:"761b726",progress_callback:p=>{
        if(p.status==="progress"&&Number.isFinite(p.progress))self.postMessage({id,type:"progress",file:p.file,progress:Math.round(p.progress)});
      }});
      const probes=await fetch("/tnjuk/embedding-probe.json").then(r=>{if(!r.ok)throw Error("Probe unavailable");return r.json();});
      const scores=[];
      for(const probe of probes){
        const result=await extractor(probe.text,{pooling:"mean",normalize:true});
        const v=Array.from(result.data);
        if(v.length!==384||v.some(x=>!Number.isFinite(x)))throw Error("Invalid embedding");
        scores.push(v.reduce((s,x,i)=>s+x*probe.vector[i],0));
      }
      if(Math.min(...scores)<.97)throw Error("Embedding compatibility check failed");
      ready=true;
      self.postMessage({id,type:"ready",cosine:Math.min(...scores)});
    } else if(type==="encode"){
      if(!ready)throw Error("Encoder not ready");
      const result=await extractor("query: "+text.replace(/\n/g," "),{pooling:"mean",normalize:true});
      self.postMessage({id,type:"vector",vector:Array.from(result.data)});
    }
  } catch(e){self.postMessage({id,type:"error",message:e instanceof Error?e.message:"Embedding unavailable"});}
  finally{checking=false;}
};
