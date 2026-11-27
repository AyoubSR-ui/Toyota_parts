import { notFound } from 'next/navigation';
import { Storefront } from '@/components/storefront';
import { ToyotaMetaPixel } from '@/components/toyota-meta-pixel';
export default async function ProductPage({params}:{params:Promise<{slug:string;id:string}>}){
 const {slug,id}=await params;
 if(!/^[1-9]\d*$/.test(id)||!Number.isSafeInteger(Number(id)))notFound();
 return <>{slug==='toyota-parts'&&<ToyotaMetaPixel/>}<Storefront slug={slug} view="catalog" productId={id}/></>;
}
