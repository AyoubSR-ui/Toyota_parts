import { currentMember } from '@/lib/member-auth';
import { redirect,notFound } from 'next/navigation';
import AccountClient from '@/components/account-client';
export const dynamic='force-dynamic';
export default async function DashboardSection({params}:{params:Promise<{section:string}>}){
 const {section}=await params;
 if(!['stock','profile','requests','form','share','telegram'].includes(section))notFound();
 if(!(await currentMember()))redirect('/account');
 return <AccountClient dashboard/>;
}
