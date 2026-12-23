"use client"

import Link from "next/link"
import { BookOpen } from "lucide-react"
import { PathArt } from "../learn/art/PathArt"

/** "Waar je aan het lezen was": the last chapter in the reader, under a running study. */
export default function ReadingCard({ book, chapter, href }: { book: string; chapter: number; href: string }) {
  return (
    <section className="bs-card">
      <div className="flex items-center gap-3">
        <div className="min-w-0 flex-1">
          <p className="bs-meta">Waar je aan het lezen was</p>
          <h2 className="bs-h2 bs-trunc mt-0.5">{book}</h2>
          <p className="bs-body">Hoofdstuk {chapter}</p>
        </div>
        <PathArt name="bookOpen" size={60} ground={false} />
      </div>
      <Link
        href={href}
        aria-label={`Verder lezen, ${book}, hoofdstuk ${chapter}`}
        className="bs-btn bs-btn-s bs-btn-full mt-3 no-underline"
      >
        <BookOpen size={18} strokeWidth={2.3} aria-hidden />
        Verder lezen
      </Link>
    </section>
  )
}
