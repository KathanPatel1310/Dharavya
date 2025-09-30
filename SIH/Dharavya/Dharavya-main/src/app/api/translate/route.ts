import { NextResponse } from 'next/server';
import { translateTexts } from '@/ai/flows/translate';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { targetLanguage, texts } = body || {};
    if (!targetLanguage || !Array.isArray(texts) || texts.length === 0) {
      return NextResponse.json({ ok: false, error: 'Invalid input' }, { status: 400 });
    }
    const result = await translateTexts({ targetLanguage, texts });
    return NextResponse.json({ ok: true, translations: result.translations });
  } catch (e: any) {
    return NextResponse.json({ ok: false, error: e?.message || 'Unknown error' }, { status: 500 });
  }
}


