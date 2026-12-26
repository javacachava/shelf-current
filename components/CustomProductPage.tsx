'use client';
import Link from 'next/link';
import {productById,type Locale} from '@/lib/catalog';
import {useStore} from './Store';
import {ProductDetail} from './ProductDetail';
export function CustomProductPage({id,variant,locale}:{id:string;variant?:string;locale:Locale}){
 const store=useStore();const product=productById(id,store.state.custom);const es=locale==='es';
 if(!store.ready)return <main id="main" className="credits-page"><p role="status">{es?'Cargando producto de demo…':'Loading demo product…'}</p></main>;
 if(!product||('archived' in product&&product.archived))return <main id="main" className="credits-page"><h1>{es?'Objeto no disponible.':'Object unavailable.'}</h1><p>{es?'Este producto pertenece a una demo local y no está disponible en este navegador.':'This is a local demo product and is unavailable in this browser.'}</p><Link href={`/${locale}#shop`}>{es?'Volver a la colección':'Back to the collection'}</Link></main>;
 const selected=product.variants.includes(variant as never)?variant!:product.variants[0];return <ProductDetail product={product} selected={selected} locale={locale}/>;
}
