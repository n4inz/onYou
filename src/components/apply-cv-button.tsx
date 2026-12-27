"use client";

import {useRef,useState,useEffect} from "react";

type Props={candidateKey:string;candidateName:string};
export default function ApplyCvButton({candidateKey,candidateName}:Props){
  const storageKey="onyou.demo-application."+candidateKey;
  const [confirmed,setConfirmed]=useState(false);
  const [consent,setConsent]=useState(false);
  const modal=useRef<HTMLDialogElement>(null);
  useEffect(()=>{
    const id=requestAnimationFrame(()=>{try{setConfirmed(sessionStorage.getItem(storageKey)==="1")}catch{/* local demo works without storage */}});
    return ()=>cancelAnimationFrame(id);
  },[storageKey]);
  const submit=()=>{
    if(!consent)return;
    try{sessionStorage.setItem(storageKey,"1")}catch{/* UI demo only */}
    setConfirmed(true);modal.current?.close();
  };
  return <>
    <button type="button" className="oy-apply" disabled={confirmed} onClick={()=>{setConsent(false);modal.current?.showModal()}}>{confirmed?"Draf diajukan":"Ajukan CV"}</button>
    <dialog className="oy-apply-dialog" ref={modal} aria-labelledby={"apply-title-"+candidateKey}>
      <h2 id={"apply-title-"+candidateKey}>Kenali {candidateName} lebih dekat.</h2>
      <p>Ajukan CV dengan niat baik. Penerima bebas menerima atau menolak permintaan.</p>
      <p className="oy-demo-note"><strong>Mode demo:</strong> pengajuan ini hanya disimpan pada tab ini. Belum ada pesan atau data yang dikirim ke server.</p>
      <label><input type="checkbox" checked={consent} onChange={e=>setConsent(e.target.checked)}/>Saya memahami bahwa keputusan tetap berada di tangan kedua pihak.</label>
      <div className="oy-dialog-actions"><button type="button" onClick={()=>modal.current?.close()}>Batal</button><button type="button" disabled={!consent} onClick={submit}>Simpan pengajuan demo</button></div>
    </dialog>
  </>;
}
