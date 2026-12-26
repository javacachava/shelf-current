'use client';
import {createContext,useCallback,useContext,useEffect,useRef,useState,type ReactNode} from 'react';
import {productById,type CustomProduct,type Locale} from '@/lib/catalog';
import {useStore} from './Store';
const KEY='shelf-current-moodboard-v1';
type MoodboardContext={ids:string[];ready:boolean;volatile:boolean;conflict:boolean;toggle:(id:string)=>void;move:(id:string,direction:-1|1)=>void;reorder:(id:string,target:string)=>void;clear:()=>void};
const Context=createContext<MoodboardContext|null>(null);
export function useMoodboard(){const value=useContext(Context);if(!value)throw new Error('Moodboard provider missing');return value;}
function parse(raw:string|null,custom:readonly CustomProduct[]):string[]|null{if(!raw)return [];try{const data:unknown=JSON.parse(raw);if(!Array.isArray(data)||data.length>62||data.some(id=>typeof id!=='string'||!productById(id,custom))||new Set(data).size!==data.length)return null;return data as string[];}catch{return null}}
export function MoodboardProvider({locale,children}:{locale:Locale;children:ReactNode}){
 const store=useStore();
 const [ids,setIds]=useState<string[]>([]),idsRef=useRef<string[]>([]),seen=useRef<string|null>(null),[ready,setReady]=useState(false),[volatile,setVolatile]=useState(false),[conflict,setConflict]=useState(false),conflictRef=useRef(false);
 const t=useCallback((es:string,en:string)=>locale==='es'?es:en,[locale]);
 // Browser storage is read after hydration; incompatible data is never overwritten.
 // eslint-disable-next-line react-hooks/set-state-in-effect
 useEffect(()=>{if(!store.ready)return;try{const raw=localStorage.getItem(KEY),value=parse(raw,store.state.custom);seen.current=raw;if(value){idsRef.current=value;setIds(value)}else{conflictRef.current=true;setConflict(true)}}catch{setVolatile(true)}setReady(true)},[store.ready,store.state.custom]);
 useEffect(()=>{const onStorage=(event:StorageEvent)=>{if(event.key!==KEY)return;const value=parse(event.newValue,store.state.custom);if(!value){conflictRef.current=true;setConflict(true);return}seen.current=event.newValue;idsRef.current=value;setIds(value)};window.addEventListener('storage',onStorage);return()=>window.removeEventListener('storage',onStorage)},[store.state.custom]);
 function commit(next:string[]){if(!ready||conflictRef.current)return;let persisted=false;try{const current=localStorage.getItem(KEY);if(current!==seen.current){conflictRef.current=true;setConflict(true);return}const raw=JSON.stringify(next);localStorage.setItem(KEY,raw);seen.current=raw;persisted=true}catch{}idsRef.current=next;setIds(next);setVolatile(!persisted)}
 function toggle(id:string){if(!productById(id,store.state.custom))return;const current=idsRef.current;commit(current.includes(id)?current.filter(value=>value!==id):[...current,id]);}
 function move(id:string,direction:-1|1){const next=[...idsRef.current],index=next.indexOf(id),target=index+direction;if(index<0||target<0||target>=next.length)return;[next[index],next[target]]=[next[target],next[index]];commit(next)}
 function reorder(id:string,target:string){const next=[...idsRef.current],from=next.indexOf(id),to=next.indexOf(target);if(from<0||to<0||from===to)return;next.splice(to,0,next.splice(from,1)[0]);commit(next)}
 function clear(){if(!idsRef.current.length||!window.confirm(t('¿Vaciar el moodboard de este navegador?','Clear this browser’s moodboard?')))return;commit([])}
 return <Context.Provider value={{ids,ready,volatile,conflict,toggle,move,reorder,clear}}>{children}</Context.Provider>
}
