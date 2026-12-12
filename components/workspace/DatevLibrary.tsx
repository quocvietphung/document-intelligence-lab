"use client";

import {useEffect,useRef,useState} from "react";
import {FileCheck2,FileText} from "lucide-react";
import {useAuth} from "@/components/auth/KeycloakProvider";
import type {CreditDocument} from "@/lib/credit-data";
import {activeDocumentJob,completedJobDocument,sampleDocumentJob,type DocumentJob} from "@/lib/document-results";
import {datevReferences} from "@/lib/datev-reference";

const copy={
  en:{title:"DATEV Gehaltsabrechnung samples",hint:"Fictional publisher pages (LODAS 2025). Net earnings and payout are different amounts.",run:"Run extraction",open:"Open result",progress:"View progress",unavailable:"Not prepared on the server",error:"This DATEV sample could not run."},
  de:{title:"DATEV-Gehaltsabrechnungen (Muster)",hint:"Fiktive Herausgebermuster (LODAS 2025). Netto-Verdienst und Auszahlung sind verschiedene Beträge.",run:"Extraktion starten",open:"Ergebnis öffnen",progress:"Fortschritt ansehen",unavailable:"Auf dem Server nicht vorbereitet",error:"Dieses DATEV-Muster konnte nicht gestartet werden."},
  vi:{title:"Mẫu bảng lương DATEV (Gehaltsabrechnung)",hint:"Trang mẫu giả lập của nhà phát hành (LODAS 2025). Lương thuần và số tiền thanh toán là hai số khác nhau.",run:"Chạy trích xuất",open:"Mở kết quả",progress:"Xem tiến trình",unavailable:"Chưa chuẩn bị trên máy chủ",error:"Không chạy được mẫu DATEV này."},
} as const;

type Props={
  locale:string;
  disabled:boolean;
  jobs:readonly DocumentJob[];
  documents:readonly CreditDocument[];
  analyze:(file:string)=>Promise<void>;
  openResult:(doc:CreditDocument)=>void;
  showProgress:()=>void;
};

export function DatevLibrary({locale,disabled,jobs,documents,analyze,openResult,showProgress}:Props){
  const auth=useAuth();
  const t=copy[locale==="vi"?"vi":locale==="de"?"de":"en"];
  const [available,setAvailable]=useState<Set<string>>();
  const [error,setError]=useState(false);
  const [running,setRunning]=useState<string>();
  const accepting=useRef(false);

  useEffect(()=>{
    if(!auth.token||auth.mode==="demo")return;
    const controller=new AbortController();
    void fetch("/api/payroll-references",{headers:{Authorization:`Bearer ${auth.token}`},cache:"no-store",signal:controller.signal})
      .then(async response=>{
        if(!response.ok)throw new Error();
        const data=await response.json() as {references?:{id:string;available:boolean}[]};
        if(!Array.isArray(data.references))throw new Error();
        if(!controller.signal.aborted)setAvailable(new Set(data.references.filter(row=>row.available).map(row=>row.id)));
      })
      .catch(()=>{if(!controller.signal.aborted){setAvailable(new Set());setError(true);}});
    return()=>controller.abort();
  },[auth.mode,auth.token]);

  async function run(file:string){
    if(accepting.current)return;
    accepting.current=true;setRunning(file);setError(false);
    try{await analyze(file);}catch{setError(true);}finally{accepting.current=false;setRunning(undefined);}
  }

  return <section className="recruiter-samples" id="datev-samples" aria-labelledby="datev-samples-title">
    <header><div><span className="eyebrow">DATEV</span><h2 id="datev-samples-title">{t.title}</h2><p>{t.hint}</p></div></header>
    {error?<p className="notice-error" role="alert">{t.error}</p>:null}
    <div className="recruiter-sample-grid">{datevReferences.map((sample,index)=>{
      const job=sampleDocumentJob(sample.file,jobs),result=completedJobDocument(job,documents),active=Boolean(job&&activeDocumentJob(job));
      const ready=available?.has(sample.id)===true;
      return <article className="recruiter-sample-card" key={sample.id}>
        <div className="recruiter-sample-index">{String(index+1).padStart(2,"0")}</div><FileText size={19} aria-hidden="true"/>
        <div className="recruiter-sample-copy"><small>DATEV</small><strong>{sample.name}</strong><span>{sample.file}</span></div>
        {result?<button type="button" className="button-primary" onClick={()=>openResult(result)}><FileCheck2 size={15}/>{t.open}</button>:active?<button type="button" className="button-primary" onClick={showProgress}>{t.progress}</button>:<button type="button" className={ready?"button-primary":"button-secondary"} disabled={disabled||!ready||running!==undefined} onClick={()=>void run(sample.file)}>{ready?t.run:t.unavailable}</button>}
      </article>;
    })}</div>
  </section>;
}
