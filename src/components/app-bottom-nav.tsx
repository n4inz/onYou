"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const navigation = [
  { label: "Jelajahi", href: "/feed", icon: "compass" },
  { label: "Pesan", href: "/pesan", icon: "message" },
  { label: "CV Saya", href: "/accounts/cv-pernikahan", icon: "profile" },
  { label: "Postingan", href: "/accounts/post", icon: "post" },
] as const;

type NavIcon = (typeof navigation)[number]["icon"];

function Icon({ name }: { name: NavIcon }) {
  const paths = {
    compass: <><circle cx="12" cy="12" r="9"/><path d="m15.5 8.5-2.3 4.7-4.7 2.3 2.3-4.7 4.7-2.3Z"/></>,
    message: <><path d="M20.5 11.5a8.5 8.5 0 0 1-8.5 8.5 9 9 0 0 1-3.7-.8L3.5 21l1.6-4.7a8.5 8.5 0 1 1 15.4-4.8Z"/><path d="M8 11.5h8M8 14.5h5"/></>,
    profile: <><rect x="4" y="3" width="16" height="18" rx="2.5"/><circle cx="12" cy="9" r="2.3"/><path d="M7.7 16c.5-2 2-3.1 4.3-3.1s3.8 1.1 4.3 3.1M8 18.5h8"/></>,
    post: <><rect x="3.5" y="4" width="17" height="16" rx="2.5"/><path d="M8 8.5h8M8 12h8M8 15.5h5"/></>,
  };

  return <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">{paths[name]}</svg>;
}

export default function AppBottomNav() {
  const pathname = usePathname();
  const active = (href: string) => pathname === href || pathname.startsWith(href + "/");
  if (!navigation.some(item => active(item.href))) return null;

  return (
    <nav className="oy-bottom-nav" aria-label="Navigasi aplikasi mobile">
      {navigation.map(item => (
        <Link key={item.href} href={item.href} aria-current={active(item.href) ? "page" : undefined}>
          <span className="oy-bottom-nav-icon"><Icon name={item.icon} /></span>
          <span className="oy-bottom-nav-label">{item.label}</span>
        </Link>
      ))}
    </nav>
  );
}
