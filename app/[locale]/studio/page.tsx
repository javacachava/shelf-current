import type {Locale} from '@/lib/catalog';
import {Studio} from '@/components/Studio';
export default async function Page({params}:{params:Promise<{locale:Locale}>}){const {locale}=await params;return <Studio locale={locale}/>}
