import { notFound } from 'next/navigation';
import Page from '../page';
export default async function AdminSection({params}:{params:Promise<{section:string}>}){
 const {section}=await params;
 if(!['stores','users','support','settings'].includes(section))notFound();
 return <Page/>;
}
