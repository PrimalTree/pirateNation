// Offline review candidate: intentionally no side effects.
export async function POST() {
  return Response.json({ error: "Temporarily unavailable" }, { status: 503, headers: { "Cache-Control": "no-store" } });
}
