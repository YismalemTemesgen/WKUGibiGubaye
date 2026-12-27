// App side. Put next to BegenaForm, or in a lib folder.
// Trailing slash or /rest/v1 in .env would break the address, so remove them.
const BASE_URL = (process.env.EXPO_PUBLIC_SUPABASE_URL ?? '')
  .trim()
  .replace(/\/(rest\/v1)?\/*$/, '');
const KEY = process.env.EXPO_PUBLIC_SUPABASE_PUBLISHABLE_KEY;

export const MESSAGES = {
  COHORT_FULL:
    'የዚህ ዙር የጀማሪዎች ምዝገባ ቦታ ሞልቷል። ስለ ፍላጎትዎ ከልብ እናመሰግናለን! በቀጣዩ ዙር እንጋብዝዎታለን።',
  CLOSED: 'ምዝገባ ለጊዜው ተዘግቷል። እባክዎ ቀጣዩን ዙር ይጠብቁ።',
  DUPLICATE_PHONE: 'በዚህ ስልክ ቁጥር ከዚህ በፊት ተመዝግበዋል።',
  INVALID_PHONE: 'እባክዎ ትክክለኛ ስልክ ቁጥር ያስገቡ።',
  INVALID: 'እባክዎ ሁሉንም አስፈላጊ መረጃዎች ይሙሉ።',
  NETWORK: 'ግንኙነት አልተሳካም። እባክዎ እንደገና ይሞክሩ።',
};

export const newRequestId = () =>
  'xxxxxxxx-xxxx-4xxx-8xxx-xxxxxxxxxxxx'.replace(/x/g, () =>
    Math.floor(Math.random() * 16).toString(16),
  );

export async function registerBegena(form, requestId) {
  const fail = (code) => ({ ok: false, message: MESSAGES[code] ?? MESSAGES.NETWORK });

  if (!BASE_URL || !KEY) {
    console.log('REGISTER: missing .env values', { url: !!BASE_URL, key: !!KEY });
    return fail('NETWORK');
  }

  const endpoint = `${BASE_URL}/functions/v1/register-begena`;
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 20000);
  try {
    const res = await fetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', apikey: KEY },
      body: JSON.stringify({ ...form, requestId }),
      signal: controller.signal,
    });
    const body = await res.text();
    console.log('REGISTER', endpoint, res.status, body);
    const data = JSON.parse(body);
    if (data.ok) return { ok: true, registration: data.registration };
    return fail(data.code);
  } catch (e) {
    console.log('REGISTER FAILED', endpoint, e.message);
    return fail('NETWORK');
  } finally {
    clearTimeout(timer);
  }
}