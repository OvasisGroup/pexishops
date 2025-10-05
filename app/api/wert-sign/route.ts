import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    
    // For basic fiat onramp, we don't need to sign anything
    // This endpoint exists for compatibility but returns empty signature
    return NextResponse.json({ signature: "" });
  } catch (error) {
    console.error('Wert API error:', error);
    return NextResponse.json({ error: "Failed to process request" }, { status: 500 });
  }
}
