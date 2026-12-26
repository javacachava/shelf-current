import type {Locale} from '@/lib/catalog';
import {Account} from '@/components/Account';
export default async function Page({params}:{params:Promise<{locale:Locale}>}){const {locale}=await params;return <Account locale={locale}/>}
