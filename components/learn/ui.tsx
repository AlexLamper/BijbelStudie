'use client';

import React from 'react';
import Link from 'next/link';

/** The building blocks of the learning screens, one place so they stay alike. */

type Kind = 'primary' | 'secondary' | 'text' | 'ok' | 'bad' | 'off';

const KIND: Record<Kind, string> = {
  primary: 'bg-teal text-white hover:opacity-90',
  secondary: 'border border-line-strong bg-surface text-ink hover:bg-line-soft',
  text: 'text-teal-dark hover:underline dark:text-teal-400',
  ok: 'bg-[#059669] text-white hover:opacity-90',
  bad: 'bg-[#dc2626] text-white hover:opacity-90',
  off: 'cursor-default bg-line text-ink-faint',
};

export function btnClass(kind: Kind = 'primary') {
  return `flex h-12 w-full flex-none items-center justify-center gap-2 rounded-[12px] px-4 text-[15px] font-bold no-underline outline-none transition-opacity focus-visible:ring-2 focus-visible:ring-teal disabled:opacity-60 ${KIND[kind]}`;
}

/** On a darker edge that it sinks into when pressed, like the path's tiles. */
const RAISED: Partial<Record<Kind, string>> = {
  primary: 'shadow-[0_4px_0_#0a766d] active:shadow-[0_1px_0_#0a766d]',
  secondary: 'shadow-[0_4px_0_var(--line-strong)] active:shadow-[0_1px_0_var(--line-strong)]',
};

export function Btn({
  kind = 'primary',
  raised = false,
  href,
  onClick,
  disabled,
  children,
}: {
  kind?: Kind;
  raised?: boolean;
  href?: string;
  onClick?: () => void;
  disabled?: boolean;
  children: React.ReactNode;
}) {
  const className = `${btnClass(kind)}${raised ? ` mb-1 transition-[transform,box-shadow] duration-75 active:translate-y-[3px] ${RAISED[kind] ?? ''}` : ''}`;
  if (href) {
    return (
      <Link href={href} className={className} onClick={onClick}>
        {children}
      </Link>
    );
  }
  return (
    <button type="button" onClick={onClick} disabled={disabled} className={className}>
      {children}
    </button>
  );
}

export function Card({ className = '', children }: { className?: string; children: React.ReactNode }) {
  return <div className={`rounded-card border border-line bg-surface px-4 py-3.5 ${className}`}>{children}</div>;
}

export function Eyebrow({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  return (
    <div className={`text-[11px] font-bold uppercase tracking-[0.08em] text-teal-dark dark:text-teal-400 ${className}`}>
      {children}
    </div>
  );
}

export function Tile({ value, label, big = false, accent = false }: { value: string; label: string; big?: boolean; accent?: boolean }) {
  return (
    <div className={`min-w-0 flex-1 rounded-card border border-line bg-surface px-2 text-center ${big ? 'py-5' : 'py-3.5'}`}>
      <div className={`font-bold leading-tight tabular-nums ${big ? 'text-[34px]' : 'text-[21px]'} ${accent ? 'text-teal-dark dark:text-teal-400' : 'text-ink'}`}>
        {value}
      </div>
      <div className={`text-ink-muted ${big ? 'mt-1.5 text-[13px]' : 'text-[12px]'}`}>{label}</div>
    </div>
  );
}

/** The centred end screens: an icon in a soft square, a title, a line. */
export function Medallion({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex h-14 w-14 flex-none items-center justify-center self-center rounded-[16px] bg-line-soft text-ink-muted">
      {children}
    </div>
  );
}
