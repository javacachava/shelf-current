import {CustomProductPage} from '@/components/CustomProductPage';
import {notFound} from 'next/navigation';
import {ProductDetail} from '@/components/ProductDetail';
import {productById,products,type Locale} from '@/lib/catalog';
export function generateStaticParams(){return ['es','en'].flatMap(locale=>products.map(product=>({locale,id:product.id})))}
export default async function Page({params,searchParams}:{params:Promise<{locale:Locale,id:string}>,searchParams:Promise<{variant?:string}>}){const {locale,id}=await params;const product=productById(id);const {variant}=process.env.NEXT_PUBLIC_DEMO_BASE?{variant:undefined}:await searchParams;if(!product){if(/^custom-[a-z0-9-]{36}$/.test(id))return <CustomProductPage id={id} variant={variant} locale={locale}/>;notFound()}const selected=(product.variants as readonly string[]).includes(variant||'')?variant!:product.variants[0];return <ProductDetail product={product} selected={selected} locale={locale}/>}
