import { NextResponse } from "next/server";
import { getPortfolio } from "@/lib/portfolio-server";

export async function GET() {
    try {
        const data = await getPortfolio();
        return NextResponse.json(data, {
            headers: { 'Cache-Control': 'public, s-maxage=3600, stale-while-revalidate=86400' }
        });
    } catch (err) {
        const message = err instanceof Error ? err.message : 'Failed to load portfolio';
        return new Response(JSON.stringify({ error: message }), { status: 500 });
    }
}
