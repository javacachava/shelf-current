'use client';
import {useEffect,useRef,useState} from 'react';
import type {Locale} from '@/lib/catalog';

/** A procedural study, not a digital twin of the object in the reference photograph. */
export function Product360({variant,locale}:{variant:string;locale:Locale}){
 const container=useRef<HTMLDivElement>(null),rotate=useRef<(direction:number)=>void>(()=>{}),setLight=useRef<(level:number)=>void>(()=>{}),resetView=useRef<()=>void>(()=>{}),[lightLevel,setLightLevel]=useState(100),[status,setStatus]=useState<'loading'|'ready'|'error'>('loading');
 const t=(es:string,en:string)=>locale==='es'?es:en;
 useEffect(()=>{
  let cancelled=false,dispose=()=>{};
  async function initialize(){try{
   const THREE=await import('three');
   const {OrbitControls}=await import('three/examples/jsm/controls/OrbitControls.js');
   const element=container.current;if(cancelled||!element)return;
   const renderer=new THREE.WebGLRenderer({antialias:true,alpha:true,powerPreference:'low-power'});
   renderer.setPixelRatio(Math.min(window.devicePixelRatio,1.5));renderer.outputColorSpace=THREE.SRGBColorSpace;renderer.shadowMap.enabled=true;renderer.shadowMap.type=THREE.PCFSoftShadowMap;element.appendChild(renderer.domElement);
   const scene=new THREE.Scene(),camera=new THREE.PerspectiveCamera(35,1,.1,100);camera.position.set(3,2.2,5);camera.lookAt(0,.5,0);
   scene.add(new THREE.HemisphereLight(0xffffff,0x867768,2));const key=new THREE.DirectionalLight(0xfff5e7,3);key.position.set(-3,6,4);key.castShadow=true;key.shadow.mapSize.set(1024,1024);scene.add(key);const fill=new THREE.DirectionalLight(0xc7d3da,1.3);fill.position.set(4,2,-5);scene.add(fill);
   const group=new THREE.Group(),material=new THREE.MeshStandardMaterial({color:variant==='Ink'?0x363a39:0xe3dfd4,roughness:.43,metalness:.04});scene.add(group);
   const profile=new THREE.SplineCurve([new THREE.Vector2(.22,0),new THREE.Vector2(.34,.05),new THREE.Vector2(.38,.25),new THREE.Vector2(.35,.50),new THREE.Vector2(.27,.72),new THREE.Vector2(.18,.97),new THREE.Vector2(.13,1.24),new THREE.Vector2(.14,1.38)]);
   const body=new THREE.Mesh(new THREE.LatheGeometry(profile.getPoints(64),96),material);group.add(body);
   const ring=new THREE.Mesh(new THREE.TorusGeometry(.13,.018,16,48),material);ring.rotation.x=Math.PI/2;ring.position.y=1.38;group.add(ring);
   const openingMaterial=new THREE.MeshStandardMaterial({color:variant==='Ink'?0x171a19:0x777166,roughness:1});
   const opening=new THREE.Mesh(new THREE.CircleGeometry(.12,48),openingMaterial);opening.rotation.x=-Math.PI/2;opening.position.y=1.375;group.add(opening);
   group.traverse(object=>{if(object instanceof THREE.Mesh)object.castShadow=true});const shadow=new THREE.Mesh(new THREE.PlaneGeometry(20,20),new THREE.ShadowMaterial({opacity:.2}));shadow.rotation.x=-Math.PI/2;shadow.position.y=-.01;shadow.receiveShadow=true;scene.add(shadow);
   const controls=new OrbitControls(camera,renderer.domElement);controls.target.set(0,.5,0);controls.enableDamping=false;controls.enablePan=false;controls.minDistance=3;controls.maxDistance=9;controls.update();
   const render=()=>renderer.render(scene,camera);const resize=()=>{const width=element.clientWidth,height=element.clientHeight;if(!width||!height)return;renderer.setSize(width,height);camera.aspect=width/height;camera.updateProjectionMatrix();render()};
   controls.addEventListener('change',render);rotate.current=(direction)=>{group.rotation.y+=direction*Math.PI/6;render()};setLight.current=(level)=>{key.intensity=3*level/100;render()};resetView.current=()=>{group.rotation.y=0;controls.reset();key.intensity=3;render()};const observer=new ResizeObserver(resize);observer.observe(element);resize();
   const lost=(event:Event)=>{event.preventDefault();setStatus('error')};renderer.domElement.addEventListener('webglcontextlost',lost);
   dispose=()=>{observer.disconnect();renderer.domElement.removeEventListener('webglcontextlost',lost);controls.dispose();group.traverse(object=>{if(object instanceof THREE.Mesh)object.geometry.dispose()});material.dispose();openingMaterial.dispose();shadow.geometry.dispose();shadow.material.dispose();renderer.dispose();renderer.domElement.remove();rotate.current=()=>{};setLight.current=()=>{};resetView.current=()=>{}};
   if(cancelled){dispose();return}setStatus('ready');
  }catch{if(!cancelled)setStatus('error')}}
  void initialize();return()=>{cancelled=true;dispose()};
 },[variant]);
 return <div className="model-view"><div className="model-canvas" ref={container}/>{status==='loading'&&<p className="model-status" role="status">{t('Preparando vista 3D…','Preparing 3D view…')}</p>}{status==='error'&&<p className="model-status" role="status">{t('La vista 3D no está disponible en este navegador. Selecciona una fotografía para continuar.','3D view is unavailable in this browser. Select a photograph to continue.')}</p>}{status==='ready'&&<div className="model-controls"><button type="button" onClick={()=>rotate.current(-1)} aria-label={t('Girar a la izquierda','Rotate left')}>←</button><span>{t('Arrastra para explorar','Drag to explore')}</span><button type="button" onClick={()=>rotate.current(1)} aria-label={t('Girar a la derecha','Rotate right')}>→</button></div>}{status==='ready'&&<div className="model-extra-controls"><label>{t('Iluminación de estudio','Studio lighting')}<input type="range" min="35" max="140" value={lightLevel} onChange={event=>{const level=Number(event.target.value);setLightLevel(level);setLight.current(level)}}/></label><button type="button" onClick={()=>{resetView.current();setLightLevel(100)}}>{t('Restablecer vista','Reset view')}</button></div>}<span className="model-note">{t('Modelo conceptual; no es una réplica exacta de la fotografía.','Concept model; not an exact replica of the photograph.')}</span></div>
}
