// Supabase Edge Function template for live ASH AI.
// Deploy with: supabase functions deploy ash-ai
// Secret: supabase secrets set AI_API_KEY=...   (never in frontend/GitHub)
// The browser calls this function; it holds the key server-side, applies
// the ASHSUTWR_ system prompt (bilingual, no pricing, no invented Balaji
// services, escalate project-specific decisions), and returns the reply.
Deno.serve(async (req) => {
  const { messages, lang } = await req.json();
  const key = Deno.env.get("AI_API_KEY");
  if (!key) return Response.json({ error: "AI backend not configured" }, { status: 503 });
  // TODO: call chosen AI provider with key + system prompt + messages.
  return Response.json({ reply: "TODO: wire provider", lang });
});
