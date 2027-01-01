import { tr } from "../../../lib/i18n";
import { NextResponse } from 'next/server';
import { getBibleSummary } from '../../../lib/local-data';

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const book = searchParams.get('book');
  const lang = searchParams.get('lang') || tr("app.api.summary.route.en");

  if (!book) return NextResponse.json({ error: 'Missing book param' }, { status: 400 });

  const data = await getBibleSummary(book, lang);
  if (!data) return NextResponse.json({ error: 'Summary not found' }, { status: 404 });
  
  return NextResponse.json({ summary: data });
}
