import { NextResponse } from 'next/server';
import { revalidatePath, revalidateTag } from 'next/cache';

/**
 * Refresh portfolio content (Supabase + GitHub projects) immediately instead of
 * waiting for the hourly cache. Call with the REVALIDATE_SECRET:
 *   POST /api/revalidate   header  x-revalidate-secret: <secret>
 *   GET  /api/revalidate?secret=<secret>
 */
async function handle(request: Request) {
    const secret = process.env.REVALIDATE_SECRET;
    const url = new URL(request.url);
    const provided = request.headers.get('x-revalidate-secret') ?? url.searchParams.get('secret');

    if (!secret || provided !== secret) {
        return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    revalidateTag('portfolio');
    revalidatePath('/', 'layout');
    return NextResponse.json({ revalidated: true, at: new Date().toISOString() });
}

export const GET = handle;
export const POST = handle;
