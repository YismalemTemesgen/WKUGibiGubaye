import { createClient } from 'npm:@supabase/supabase-js@2';

const env = (k: string) => Deno.env.get(k)!;
const db = createClient(env('SUPABASE_URL'), env('SUPABASE_SERVICE_ROLE_KEY'));

Deno.serve(async (req) => {
  if (req.headers.get('x-hook-secret') !== env('HOOK_SECRET')) {
    return new Response('forbidden', { status: 403 });
  }

  const { record } = await req.json();
  const chatId = Number(env('TEACHER_CHAT_ID'));

  // The new question, plus any older one that failed to send
  const cutoff = new Date(Date.now() - 120_000).toISOString();
  const { data: rows, error } = await db.from('questions').select('*')
    .eq('status', 'pending').is('tg_message_id', null)
    .or(`id.eq.${record.id},created_at.lt.${cutoff}`)
    .order('ref_no').limit(10);
  if (error) return new Response(error.message, { status: 500 });

  for (const q of rows) {
    const time = new Date(q.created_at).toLocaleString('en-GB', { timeZone: 'Africa/Addis_Ababa' });
    const text = `❓ Q-${q.ref_no}\n👤 ${q.author_name} (${q.asker_id.slice(0, 8)})\n🕒 ${time}\n\n${q.body}\n\nለመመለስ Reply ያድርጉ`;

    const res = await fetch(`https://api.telegram.org/bot${env('BOT_TOKEN')}/sendMessage`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ chat_id: chatId, text }),
    });
    const out = await res.json();

    if (out.ok) {
      await db.from('questions')
        .update({ tg_chat_id: chatId, tg_message_id: out.result.message_id })
        .eq('id', q.id);
    }
    await db.from('telegram_sync_logs').insert({
      direction: 'out', question_id: q.id, chat_id: chatId,
      message_id: out.result?.message_id ?? null,
      outcome: out.ok ? 'sent' : 'failed', error: out.description ?? null,
    });
  }

  return new Response('ok');
});