import { createClient } from 'npm:@supabase/supabase-js@2';

const env = (k: string) => Deno.env.get(k) ?? '';
const db = createClient(env('SUPABASE_URL'), env('SUPABASE_SERVICE_ROLE_KEY'));

async function reply(msg: any, text: string) {
  await fetch(`https://api.telegram.org/bot${env('BOT_TOKEN')}/sendMessage`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      chat_id: msg.chat.id,
      text,
      reply_parameters: { message_id: msg.message_id },
    }),
  });
}

async function notifyStudent(userId: string, refNo: number) {
  try {
    const { data: user } = await db.from('users')
      .select('push_token').eq('id', userId).maybeSingle();
    if (!user?.push_token) return;
    await fetch('https://exp.host/--/api/v2/push/send', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        to: user.push_token,
        sound: 'default',
        title: 'ጥያቄዎ ተመልሷል',
        body: `ጥያቄ Q-${refNo} መልስ አግኝቷል።`,
      }),
    });
  } catch (e) {
    console.error('push failed', e);
  }
}

async function handle(update: any) {
  const msg = update.message;
  if (!msg?.text || !msg.from) return;
  const text = msg.text.trim();

  // Works before the teacher settings exist
  if (/^\/chatid(@\w+)?$/.test(text)) {
    await reply(msg, `Chat ID: ${msg.chat.id}\nYour ID: ${msg.from.id}`);
    return;
  }

  if (String(msg.chat.id) !== env('TEACHER_CHAT_ID')) return;
  const teachers = env('TEACHER_IDS').split(',').map((s) => s.trim());
  if (!teachers.includes(String(msg.from.id))) return;

  // Only a reply to one of the bot's question messages counts as an answer
  const target = msg.reply_to_message;
  if (!target || text.startsWith('/')) return;

  const { data: q, error } = await db.from('questions')
    .select('id, ref_no, asker_id, status')
    .eq('tg_chat_id', msg.chat.id)
    .eq('tg_message_id', target.message_id)
    .maybeSingle();
  if (error) throw error;
  if (!q) return;

  if (q.status !== 'pending') {
    await reply(msg, `Q-${q.ref_no} አስቀድሞ ተመልሷል።`);
    return;
  }

  const { data: saved, error: saveError } = await db.from('questions')
    .update({ status: 'answered', answer: text, answered_at: new Date().toISOString() })
    .eq('id', q.id).eq('status', 'pending')
    .select('id');
  if (saveError) throw saveError;
  if (!saved.length) return;

  await db.from('telegram_sync_logs')
    .update({ question_id: q.id, chat_id: msg.chat.id, message_id: msg.message_id })
    .eq('update_id', update.update_id);

  await notifyStudent(q.asker_id, q.ref_no);
  await reply(msg, `✅ Q-${q.ref_no} መልሱ ተቀምጧል።`);
}

Deno.serve(async (req) => {
  if (req.headers.get('x-telegram-bot-api-secret-token') !== env('HOOK_SECRET')) {
    return new Response('forbidden', { status: 403 });
  }
  const update = await req.json();

  // The unique update_id stops the same message being processed twice
  const { error } = await db.from('telegram_sync_logs')
    .insert({ update_id: update.update_id, direction: 'in', outcome: 'received' });
  if (error?.code === '23505') return new Response('duplicate');
  if (error) return new Response(error.message, { status: 500 });

  try {
    await handle(update);
    return new Response('ok');
  } catch (e) {
    console.error(e);
    // Allow Telegram to retry
    await db.from('telegram_sync_logs').delete().eq('update_id', update.update_id);
    return new Response('error', { status: 500 });
  }
});
