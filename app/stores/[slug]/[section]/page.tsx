import { notFound } from 'next/navigation';
import { Storefront } from '@/components/storefront';
import { ToyotaMetaPixel } from '@/components/toyota-meta-pixel';
export default async function StoreSection({params}:{params:Promise<{slug:string;section:string}>}){
 const {slug,section}=await params;
 if(section!=='catalog'&&section!=='request')notFound();
 return <>{slug==='toyota-parts'&&<ToyotaMetaPixel/>}<Storefront slug={slug} view={section}/></>;
}
