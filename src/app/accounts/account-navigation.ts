export type AccountNavigationKey = "cv" | "posts" | "messages" | "feed";

export const ACCOUNT_NAVIGATION = [
  { key: "feed", label: "Jelajahi", href: "/feed", activePrefix: "/feed", icon: "post" },
  {
    key: "cv",
    label: "CV Nikah",
    href: "/accounts/cv-pernikahan",
    activePrefix: "/accounts/cv-pernikahan",
    icon: "cv",
  },
  {
    key: "posts",
    label: "Postingan",
    href: "/accounts/post",
    activePrefix: "/accounts/post",
    icon: "post",
  },
  {
    key: "messages",
    label: "Pesan Masuk",
    href: "/pesan",
    activePrefix: "/pesan",
    icon: "chat",
  },
] as const;

export function isAccountNavigationActive(pathname: string, activePrefix: string) {
  return pathname === activePrefix || pathname.startsWith(`${activePrefix}/`);
}
