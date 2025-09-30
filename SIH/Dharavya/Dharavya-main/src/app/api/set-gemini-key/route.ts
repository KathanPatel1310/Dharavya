import { NextResponse } from 'next/server';
import { promises as fs } from 'fs';
import path from 'path';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

export async function POST(request: Request) {
  try {
    const { apiKey } = await request.json();
    if (!apiKey || typeof apiKey !== 'string') {
      return NextResponse.json({ ok: false, error: 'Missing apiKey' }, { status: 400 });
    }

    // Update process env for current runtime
    (process as any).env.GOOGLE_GENAI_API_KEY = apiKey;
    (process as any).env.GOOGLE_API_KEY = apiKey;

    // Persist to .env.local (best-effort)
    const envPath = path.join(process.cwd(), '.env.local');
    const content = `GOOGLE_GENAI_API_KEY=${apiKey}\nGOOGLE_API_KEY=${apiKey}\n`;
    try {
      await fs.writeFile(envPath, content, { encoding: 'utf8' });
    } catch (e) {
      // Ignore write errors; still return success if env is set in-memory
    }

    return NextResponse.json({ ok: true });
  } catch (e: any) {
    return NextResponse.json({ ok: false, error: e?.message || 'Unknown error' }, { status: 500 });
  }
}


