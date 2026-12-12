import {open} from 'node:fs/promises';
import {constants} from 'node:fs';
import {join} from 'node:path';
import {kaggleReferences,kaggleReference} from '@/lib/research-samples';
import {validInsuranceReference} from '@/lib/insurance-reference-bytes';
const headers={'Cache-Control':'private, no-store','X-Content-Type-Options':'nosniff'};
type Sample=typeof kaggleReferences[number];
const missing=(error:unknown)=>error instanceof Error&&(error as NodeJS.ErrnoException).code==='ENOENT';
async function localBytes(sample:Sample){
  // Publicly authored fixtures ship with the application. Third-party
  // references remain private local files and are never bundled for Vercel.
  const root=sample.sourceKind==='authored-fixture'
    ?join(process.cwd(),'services','credit-api','src','main','resources','real-estate')
    :join(process.cwd(),'.local','reference-pdfs');
  const file=await open(join(root,sample.file),constants.O_RDONLY|constants.O_NOFOLLOW);
  try{const stat=await file.stat();if(!stat.isFile()||stat.size>3_000_000)throw new Error('Invalid reference');
    const bytes=await file.readFile();if(!validInsuranceReference(bytes,sample.sha256))throw new Error('Invalid reference');return bytes;
  }finally{await file.close();}
}
// Third-party samples are not on Vercel: the private API serves its hash-pinned copies.
async function remoteBytes(api:string,auth:string,sample:Sample){
  const response=await fetch(api.replace(/\/$/,'')+'/api/cases/research-references?sample='+encodeURIComponent(sample.file),{headers:{Authorization:auth},redirect:'error',cache:'no-store',signal:AbortSignal.timeout(15_000)});
  if(!response.ok){await response.body?.cancel();throw new Error('Remote reference unavailable');}
  const bytes=Buffer.from(await response.arrayBuffer());
  if(bytes.length>3_000_000||!validInsuranceReference(bytes,sample.sha256))throw new Error('Invalid reference');
  return bytes;
}
async function remoteAvailable(api:string,auth:string){
  const response=await fetch(api.replace(/\/$/,'')+'/api/cases/research-references',{headers:{Authorization:auth},redirect:'error',cache:'no-store',signal:AbortSignal.timeout(10_000)});
  if(!response.ok){await response.body?.cancel();throw new Error('Remote list unavailable');}
  const data=await response.json() as {references?:{file:string;available:boolean}[]};
  if(!Array.isArray(data.references))throw new Error('Invalid list');
  return new Set(data.references.filter(row=>row.available).map(row=>row.file));
}
export async function serveResearchReferences(request:Request,onlyDomain?:'insurance'|'real-estate'|'general'){
  const requested=new URL(request.url).searchParams.get('domain');
  if(requested&&!['insurance','real-estate','general'].includes(requested))return Response.json({error:'Unknown domain'},{status:400,headers});
  const domain=onlyDomain||requested;
  const catalogue=kaggleReferences.filter(sample=>!domain||sample.domain===domain);
  if(process.env.NEXT_PUBLIC_DEMO_MODE==='true')return Response.json({error:'Private local references only'},{status:403,headers});
  const auth=request.headers.get('authorization');
  if(!auth?.startsWith('Bearer '))return Response.json({error:'Sign in required'},{status:401,headers});
  const api=process.env.CREDIT_API_URL;
  if(!api)return Response.json({error:'Local API required'},{status:503,headers});
  try{
    // Java verifies signature, issuer, API audience, role and tenant.
    const authorized=await fetch(api.replace(/\/$/,'')+'/api/cases',{headers:{Authorization:auth},redirect:'error',cache:'no-store',signal:AbortSignal.timeout(10_000)});
    await authorized.body?.cancel();
    if(!authorized.ok)return Response.json({error:'Access denied'},{status:authorized.status===401?401:403,headers});
    const id=new URL(request.url).searchParams.get('sample');
    if(id!==null){const sample=kaggleReference(id);if(!sample||!catalogue.some(row=>row.id===sample.id))return Response.json({error:'Unknown reference'},{status:404,headers});
      const bytes=await localBytes(sample).catch(error=>{if(!missing(error))throw error;return remoteBytes(api,auth,sample);});
      return new Response(Uint8Array.from(bytes),{headers:{...headers,'Content-Type':'application/pdf','Content-Disposition':`inline; filename="${sample.file}"`}});}
    const local=await Promise.all(catalogue.map(async sample=>{try{await localBytes(sample);return {id:sample.id,file:sample.file,available:true};}catch{return {id:sample.id,file:sample.file,available:false};}}));
    if(local.some(reference=>!reference.available)){
      const remote=await remoteAvailable(api,auth).catch(()=>undefined);
      if(remote)for(const reference of local)if(!reference.available&&remote.has(reference.file))reference.available=true;
    }
    return Response.json({references:local.map(({id,available})=>({id,available}))},{headers});
  }catch{return Response.json({error:'Private reference unavailable'},{status:503,headers});}
}
