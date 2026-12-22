import { NextResponse } from 'next/server';
import { loadGuide } from '../../../../../lib/leerpad/server';

/** The book button above the path: our own lesson texts, so open to a guest. */
export async function GET(request: Request) {
  const query = new URL(request.url).searchParams;
  const day = Number(query.get('day'));
  const guide = Number.isInteger(day) ? await loadGuide(query.get('studie') ?? '', day) : null;
  return NextResponse.json({ guide }, { headers: { 'Cache-Control': 'public, max-age=3600' } });
}
