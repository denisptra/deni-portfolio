import { NextRequest, NextResponse } from 'next/server';

export async function POST(
  _req: NextRequest,
  context: { params: Promise<{ documentId: string }> }
) {
  const { documentId } = await context.params;
  if (!documentId) {
    return NextResponse.json({ error: 'documentId is required' }, { status: 400 });
  }

  const strapiBase = (
    process.env.STRAPI_URL ||
    process.env.NEXT_PUBLIC_STRAPI_URL ||
    'http://127.0.0.1:1337'
  ).replace(/\/$/, '');

  try {
    const res = await fetch(`${strapiBase}/api/stories/${encodeURIComponent(documentId)}/like`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
    });

    if (res.ok) {
      const json = (await res.json()) as { data?: { likes?: number } };
      return NextResponse.json({
        ok: true,
        persistedToCms: true,
        likes: json.data?.likes ?? null,
      });
    }
  } catch {
    // Graceful fallback when Strapi is unreachable
  }

  return NextResponse.json({ ok: true, persistedToCms: false, likes: null });
}
