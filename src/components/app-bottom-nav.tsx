"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const navigation = [
  { label:"Jelajahi",href:"/feed" },
  { label:"Pesan",href:"/pesan" },
  { label:"CV Saya",href:"/accounts/cv-pernikahan" },
  { label:"Postingan",href:"/accounts/post" },
] as const;

export default function AppBottomNav() {
  const pathname=usePathname();
  const active=(href:string)=>pathname===href||pathname.startsWith(href+"/");
  if(!navigation.some(item=>active(item.href)))return null;
  return <nav className="oy-bottom-nav" aria-label="Navigasi aplikasi mobile">
    {navigation.map(item=><Link key={item.href} href={item.href} aria-current={active(item.href)?"page":undefined}>{item.label}</Link>)}
  </nav>;
}
