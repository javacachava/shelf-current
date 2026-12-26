import type {Metadata} from 'next';
import {notFound} from 'next/navigation';
import type {ReactNode} from 'react';
import {StoreProvider} from '@/components/Store';
import {Shell} from '@/components/Shell';
import {MoodboardProvider} from '@/components/MoodboardStore';
import type {Locale} from '@/lib/catalog';
import '../review.css';
import '../shelf-art.css';
import '../site.css';
import '../editorial.css';
import '../platform.css';
export const metadata:Metadata={title:'Shelf Current — Concept Store',description:'Una tienda conceptual de objetos cotidianos.',robots:{index:false,follow:false},icons:{icon:'/assets/favicon.svg'}};
export function generateStaticParams(){return [{locale:'es'},{locale:'en'}]}
export default async function RootLayout({children,params}:{children:ReactNode,params:Promise<{locale:string}>}){const {locale}=await params;if(locale!=='es'&&locale!=='en')notFound();return <html lang={locale}><body><StoreProvider locale={locale as Locale}><MoodboardProvider locale={locale as Locale}><Shell locale={locale as Locale}>{children}</Shell></MoodboardProvider></StoreProvider></body></html>}
