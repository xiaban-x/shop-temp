"use client";

import { usePathname } from "next/navigation"; // Import Link from Next.js for client-side navigation

import Link from "next/link";

export default function NavigationLink({ href, ...rest }: any) {
  const pathname = usePathname();
  const language = pathname.startsWith("/en") ? "/en" : "/zh";

  return <Link href={language + href} {...rest} />;
}
