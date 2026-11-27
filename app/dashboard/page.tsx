import { currentMember } from '@/lib/member-auth';
import { redirect } from 'next/navigation';
export const dynamic='force-dynamic';
export default async function DashboardPage({searchParams}:{searchParams:Promise<{tab?:string}>}){
 if(!(await currentMember()))redirect('/account');
 const {tab}=await searchParams;
 redirect('/dashboard/'+(tab&&['stock','profile','requests','form','share','telegram'].includes(tab)?tab:'stock'));
}
