const BOTS: Record<string, string> = {
  case: 'CASE_BOT_TOKEN',
  member: 'MEMBER_BOT_TOKEN',
};

Deno.serve(async (req) => {
  if (req.method !== 'POST') return new Response('method not allowed', { status: 405 });

  const body = await req.json().catch(() => null);
  const secretName = BOTS[body?.type];
  const text = typeof body?.text === 'string' ? body.text.trim() : '';
  if (!secretName || !text || text.length > 4000) {
    return new Response('bad request', { status: 400 });
  }

  const token = Deno.env.get(secretName);
  const res = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ chat_id: Deno.env.get('FORM_CHAT_ID'), text }),
  });

  if (!res.ok) {
    console.error(res.status, await res.text());
    return new Response('send failed', { status: 502 });
  }
  return Response.json({ ok: true });
});