"use client";
import { useEffect, useRef } from "react";
import * as THREE from "three";
export const MODES = [
 {id:"mrt",name:"MRT Jakarta",color:"#527f95",query:"Bagaimana cara naik MRT Jakarta?",short:"MRT"},
 {id:"krl",name:"KRL Commuter Line",color:"#a13c52",query:"Bagaimana cara naik KRL Commuter Line?",short:"KRL"},
 {id:"tj",name:"TransJakarta",color:"#bc9355",query:"Bagaimana cara membayar tiket TransJakarta?",short:"TJ"},
 {id:"lrt",name:"LRT Jakarta",color:"#618d7e",query:"Apa saja stasiun LRT Jakarta?",short:"LRTJ"},
 {id:"lrtb",name:"LRT Jabodebek",color:"#a06b4c",query:"Di mana titik integrasi LRT Jabodebek?",short:"LRTB"},
] as const;
export function TransitScene({active}:{active:string}){
 const ref=useRef<HTMLDivElement>(null);
 useEffect(()=>{
  const container=ref.current;if(!container)return;
  let renderer:THREE.WebGLRenderer;
  try{renderer=new THREE.WebGLRenderer({alpha:true,antialias:true});}catch{container.dataset.webglFailed="true";return;}
  delete container.dataset.webglFailed;
  const scene=new THREE.Scene();
  const camera=new THREE.OrthographicCamera(-6,6,4,-4,.1,100);
  camera.position.set(10,8,11);camera.lookAt(0,.8,0);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio,1.75));renderer.shadowMap.enabled=true;
  renderer.shadowMap.type=THREE.PCFSoftShadowMap;container.appendChild(renderer.domElement);
  scene.add(new THREE.HemisphereLight(0xfff4dd,0x7f8392,2.7));
  const sun=new THREE.DirectionalLight(0xffe4b8,3);sun.position.set(4,9,5);sun.castShadow=true;sun.shadow.mapSize.set(1024,1024);scene.add(sun);
  const material=(color:string,roughness=.65)=>new THREE.MeshStandardMaterial({color,roughness});
  const mats={base:material("#d9d1be"),concrete:material("#b8ac95"),rail:material("#575555",.38),roof:material("#ece5d7"),glass:material("#2a3c49",.28),rubber:material("#262829"),accent:material(MODES.find(m=>m.id===active)?.color??"#527f95"),building:material("#ada69b"),dark:material("#585c5b")};
  const box=(w:number,h:number,d:number,m:THREE.Material,x:number,y:number,z:number,parent:THREE.Object3D=scene)=>{
    const mesh=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),m);mesh.position.set(x,y,z);mesh.castShadow=true;mesh.receiveShadow=true;parent.add(mesh);return mesh;
  };
  box(9.5,.22,5.8,mats.base,0,-.17,0);
  box(8.8,.1,1.45,mats.dark,0,.04,.85);
  const bus=active==="tj";
  if(!bus){
   for(let i=0;i<18;i++)box(.15,.07,1.35,mats.concrete,-4.2+i*.49,.14,.85);
   for(const z of [.45,1.25])box(9,.1,.07,mats.rail,0,.2,z);
  }else{
   for(let i=0;i<9;i++)box(.43,.013,.045,mats.roof,-4+i,.105,.85);
  }
  box(8.8,.35,1.2,mats.concrete,0,.17,-.4);
  box(8.8,.06,.085,mats.accent,0,.375,.22);
  for(const x of [-3.5,-1.1,1.1,3.5])box(.075,1.6,.075,mats.rail,x,1.1,-.85);
  box(8.6,.13,1.4,mats.roof,0,1.93,-.55);
  // Small neutral blocks evoke the city without representing a real station.
  for(const [x,h,w] of [[-3.7,2.1,.55],[-2.7,1.2,.8],[-1.65,2.6,.85],[.6,1.65,1],[1.85,2.15,.75],[3.1,1.4,.9]]){
   box(w,h,.65,mats.building,x,h/2,-2.25);
   for(let y=.42;y<h-.15;y+=.45)box(w*.64,.08,.02,mats.glass,x,y,-1.91);
  }
  const vehicle=new THREE.Group();scene.add(vehicle);
  const car=(x:number,len:number)=>{
   box(len,.72,.83,mats.roof,x,.73,.85,vehicle);
   box(len,.17,.845,mats.accent,x,.47,.85,vehicle);
   box(len*.91,.28,.85,mats.glass,x,.82,.85,vehicle);
   for(let i=0;i<4;i++)box(.05,.33,.87,mats.roof,x-len*.34+i*len*.22,.82,.85,vehicle);
   box(.055,.29,.57,mats.glass,x+len*.5,.82,.85,vehicle);
   for(const dx of [-len*.27,len*.27])for(const z of [.52,1.18]){
    const wheel=new THREE.Mesh(new THREE.CylinderGeometry(.15,.15,.09,12),mats.rubber);wheel.rotation.x=Math.PI/2;wheel.position.set(x+dx,.31,z);vehicle.add(wheel);
   }
  };
  if(bus)car(0,2.5);else{car(-1.2,2.2);car(1.2,2.2);}
  const resize=()=>{const w=Math.max(container.clientWidth,1),h=Math.max(container.clientHeight,1);const aspect=w/h;const scale=6.0;camera.left=-scale;camera.right=scale;camera.top=scale/aspect;camera.bottom=-scale/aspect;camera.updateProjectionMatrix();renderer.setSize(w,h,false);renderer.render(scene,camera);};
  const observer=new ResizeObserver(resize);observer.observe(container);resize();
  const reduced=window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let frame=0;const start=performance.now();const animate=()=>{if(!document.hidden){vehicle.position.x=Math.sin((performance.now()-start)/2700)*1.38;renderer.render(scene,camera);}frame=requestAnimationFrame(animate);};if(!reduced)frame=requestAnimationFrame(animate);
  return()=>{cancelAnimationFrame(frame);observer.disconnect();scene.traverse(o=>{if(o instanceof THREE.Mesh)o.geometry.dispose();});Object.values(mats).forEach(m=>m.dispose());renderer.dispose();renderer.domElement.remove();};
 },[active]);
 return <div className="tnjuk-scene" aria-label="Illustrative three-dimensional transit vehicle, not live tracking">
   <div ref={ref} className="absolute inset-0" />
   <div className="absolute inset-0 tnjuk-scene-fallback hidden"><span>Transit illustration · WebGL unavailable</span></div>
   <div className="absolute left-3 top-3 rounded-full border border-border-subtle bg-bg-elevated/90 px-3 py-1 text-[10px] font-mono text-text-secondary">ILLUSTRATIVE · {MODES.find(m=>m.id===active)?.short}</div>
 </div>;
}
