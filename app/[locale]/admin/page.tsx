import type {Locale} from '@/lib/catalog';
import {Admin} from '@/components/Admin';
export default async function Page({params}:{params:Promise<{locale:Locale}>}){const {locale}=await params;return <Admin locale={locale}/>}
