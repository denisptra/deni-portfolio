import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';

const contactSchema = z.object({
  name: z.string().max(120).optional(),
  email: z.string().email('Invalid email format'),
  subject: z.string().max(160).optional(),
  message: z.string().min(3, 'Message must be at least 3 characters').max(2000),
  source: z.string().max(60).optional(),
});

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const parsed = contactSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || 'Invalid input' },
        { status: 400 }
      );
    }

    const strapiBase = (
      process.env.STRAPI_URL ||
      process.env.NEXT_PUBLIC_STRAPI_URL ||
      'http://127.0.0.1:1337'
    ).replace(/\/$/, '');

    try {
      const strapiRes = await fetch(`${strapiBase}/api/contact-messages`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          data: {
            name: parsed.data.name || 'Visitor',
            email: parsed.data.email,
            subject: parsed.data.subject || 'Portfolio Inquiry',
            message: parsed.data.message,
            source: parsed.data.source || 'website',
          },
        }),
      });

      if (strapiRes.ok) {
        return NextResponse.json({ ok: true, savedToCms: true });
      }
    } catch {
      // Strapi might be offline during static preview; still return clean ack
    }

    return NextResponse.json({ ok: true, savedToCms: false });
  } catch {
    return NextResponse.json({ error: 'Invalid request' }, { status: 400 });
  }
}
