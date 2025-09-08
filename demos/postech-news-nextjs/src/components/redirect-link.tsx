'use client';

import Link from 'next/link';

interface RedirectLinkProps {
  href: string;
  children: React.ReactNode;
  className?: string;
}

export function RedirectLink({ href, children, className }: RedirectLinkProps) {
  return (
    <Link
      href={href}
      className={className}
      onClick={e => {
        e.preventDefault();
        window.location.href = href;
      }}
    >
      {children}
    </Link>
  );
}
