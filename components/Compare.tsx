'use client';
import {photoIdFor} from '@/lib/catalog';
import {useState} from 'react';
import Link from 'next/link';
import {categoryName,money,productById,products,type Locale} from '@/lib/catalog';
import {photoPath} from '@/lib/photos';
import {useStore} from './Store';
export function Compare({locale}:{locale:Locale}){
 const store=useStore(),all=[...products,...store.state.custom.filter(p=>!p.archived)];const t=(es:string,en:string)=>locale==='es'?es:en,[ids,setIds]=useState<string[]>(['','','']);const selected=ids.map(id=>productById(id,store.state.custom));
 return <section className="compare-section" aria-labelledby="compare-title"><div><p className="eyebrow">{t('COMPARADOR','COMPARE')} / 02</p><h2 id="compare-title">{t('Encuentra tu','Find your')} <em>{t('pieza.','piece.')}</em></h2><p>{t('Compara hasta tres objetos de la colección conceptual.','Compare up to three objects from the concept collection.')}</p></div><div className="compare-grid">{ids.map((id,index)=>{const p=selected[index];return <article key={index}><label>{t('Objeto','Object')} 0{index+1}<select value={id} onChange={e=>setIds(ids.map((value,i)=>i===index?e.target.value:value))}><option value="">{t('Seleccionar','Select')}</option>{all.map(product=><option disabled={ids.includes(product.id)&&id!==product.id} value={product.id} key={product.id}>{product.name}</option>)}</select></label>{p?<><Link href={`/${locale}/object/${p.id}`}><img src={photoPath(photoIdFor(p))} alt=""/><strong>{p.name}</strong></Link><p>{money(p.cents)} / USD</p><small>{categoryName(p.category,locale)} · {p.variants.length} {t('variantes ficticias','fictional variations')}</small></>:<div className="compare-empty">{t('Elige una pieza','Choose an object')}</div>}</article>})}</div><p className="studio-muted">{t('Las medidas y los materiales no están verificados. Precios ficticios.','Dimensions and materials are not verified. Fictional prices.')}</p></section>
}
