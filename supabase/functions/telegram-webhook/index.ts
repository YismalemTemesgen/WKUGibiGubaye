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

async function saveAnnouncement(post: any) {
  const raw: string = (post.text ?? post.caption ?? '').trim();

  // Lets you find the channel ID
  if (/^\/chatid(@\w+)?$/.test(raw)) {
    await reply(post, `Chat ID: ${post.chat.id}`);
    return;
  }

  if (String(post.chat.id) !== env('ANNOUNCEMENT_CHANNEL_ID')) return;

  // #ሰርዝ: reply to a post with it, or edit the post to include it
  if (raw.includes('#ሰርዝ')) {
    const targetId = post.reply_to_message?.message_id ?? post.message_id;
    const { error } = await db.from('announcements')
      .update({
        deleted: true,
        title: null,
        body: null,
        media: [],
        updated_at: new Date().toISOString(),
      })
      .eq('telegram_chat_id', post.chat.id)
      .eq('telegram_message_id', targetId);
    if (error) throw error;
    return;
  }

  if (!raw) return; // photos without captions come in a later milestone

  const { error } = await db.from('announcements').upsert({
    telegram_chat_id: post.chat.id,
    telegram_message_id: post.message_id,
    body: raw.replaceAll('#አስቸኳይ', '').trim(),
    urgent: raw.includes('#አስቸኳይ'),
    deleted: false,
    source: 'telegram',
    created_at: new Date(post.date * 1000).toISOString(),
    updated_at: new Date().toISOString(),
  }, { onConflict: 'telegram_chat_id,telegram_message_id' });
  if (error) throw error;
}

async function handle(update: any) {
  // Channel posts become announcements
  const post = update.channel_post ?? update.edited_channel_post;
  if (post) {
    await saveAnnouncement(post);
    return;
  }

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
  if (req.headers.get('x-telegram-bot-api-secret-token') !== env('TG_WEBHOOK_SECRET')) {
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