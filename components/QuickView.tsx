'use client';
import {photoIdFor} from '@/lib/catalog';
import {useRef,useState} from 'react';
import Link from 'next/link';
import {keyFor,money,variantName,type Locale,type Product} from '@/lib/catalog';
import {photoPath} from '@/lib/photos';
import {useStore} from './Store';
export function QuickView({product,locale}:{product:Product;locale:Locale}){
 const t=(es:string,en:string)=>locale==='es'?es:en,store=useStore(),dialog=useRef<HTMLDialogElement>(null),[variant,setVariant]=useState<string>(product.variants[0]);const key=keyFor(product.id,variant),remaining=(store.state.stock[key]??0)-(store.state.bag[key]??0);
 return <><button className="quick-view-trigger" type="button" onClick={()=>dialog.current?.showModal()}>{t('Vista rápida','Quick view')} <span className="sr-only">{product.name}</span></button><dialog ref={dialog} className="modal quick-view" aria-label={`${t('Vista rápida de','Quick view of')} ${product.name}`}><button type="button" className="close-button quick-close" onClick={()=>dialog.current?.close()} aria-label={t('Cerrar vista rápida','Close quick view')}>×</button><img src={photoPath(photoIdFor(product))} alt=""/><div><p className="eyebrow">SHELF CURRENT / {t('VISTA RÁPIDA','QUICK VIEW')}</p><h2>{product.name}</h2><strong>{money(product.cents)} / USD</strong><p>{product.copy[locale==='es'?0:1]}</p><label>{t('Variante de demo','Demo variation')}<select value={variant} onChange={event=>setVariant(event.target.value)}>{product.variants.map(v=><option key={v} value={v}>{variantName(v,locale)}</option>)}</select></label><p className="studio-muted">{t('Fotografía de referencia. Variantes y precio ficticios.','Reference photograph. Fictional variants and price.')}</p><button type="button" className="button primary full" disabled={!store.ready||store.conflict||remaining<=0} onClick={()=>store.change(key,1)}>{t('Añadir a la bolsa de demo','Add to demo bag')}</button><Link href={`/${locale}/object/${product.id}?variant=${encodeURIComponent(variant)}`} onClick={()=>dialog.current?.close()}>{t('Ver detalles','View details')} ↗</Link></div></dialog></>
}
