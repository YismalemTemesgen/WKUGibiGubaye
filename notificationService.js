// notificationService.js  (put next to App.js, or in /utils and fix the imports)
import { Platform, Alert, Linking } from 'react-native';
import * as Notifications from 'expo-notifications';
import AsyncStorage from '@react-native-async-storage/async-storage';

// NOTE: Android notification channels are immutable once created. If you ever change the sound /
// importance, bump the suffix (v1 -> v2) so Android creates a fresh channel.
export const CHANNEL_ID = 'gibi-gubaye-alarm-v1';
const PREFS_KEY = 'reminder_prefs_v1';

export const FRIDAY_ID = 'friday-weekly-reminder';
export const FRIDAY_HOUR = 17; // Ethiopian 11:00 (ቀን 11) = 5:00 PM standard time
export const FRIDAY_MINUTE = 0;
export const FRIDAY_WEEKDAY = 6; // expo-notifications: 1 = Sunday ... 6 = Friday

export const FRIDAY_TITLE = 'ተናፋቂዋ ዕለተ አርብ';
export const FRIDAY_BODY = `"የማይደልይ ሰው ቅፅር የሌላት ሀገርን ይመስላል ያንን ማንም እየገባ እንዲዘርፋው እርሱም የተሰጠውን ጸጋ ያጣል"::

ተናፋቂዋ ዕለተ አርብ እነሆ ዛሬ መጣች!
◇◇◇◇◇◇◇◇◇◇◇◇◇◇◇◇◇◇

ሁላችሁም ኦርቶዶክሳውያን ቤተሰቦች መሐረነ አብ ጸሎትን በጋራ እንሳተፍ::

በዶርም የሚገኙ ኦርቶዶክሳውያን ወንድም እህቶቻችንን ኑ ወደ እግዚአብሔር ቤት በጋራ እንሂድ እንበላቸው:: ክርስቶስ የተጠማቸው ነፍሳት እኛ በዶርማችን ትተናቸው የምንሄዳቸው ወንድም እህቶቻችን ናቸው:: ሳናስተውለው ብዙዎች ዛሬ ነገ እያሉ ፤የእርሱን ደጅ እየናፈቁ፤ የእኛን ኑ እንሂድ የሚል የወንድምነት(የእህትነት) ድምጽ ከእኛ እየጠበቁ ከጎናችን ርቀናል! እነሱን ይህንለት ወደቤቱ በጋራ ከመሄድ በላይ ክርስቶስን ምን የሚያስደስተው ይመስላችኋል? ዛሬም ቢሆን ቤተክርስቲያን እናንተን እየጠበቀቻችሁ ነውና ኑ አብረን እንሂድ፤ የሞተልንን አምላክ አብረን በጋራ እናመስግን፤ አብረን የወለደችንን ቤተክርስቲያን በጋራ ሰላም እንበላት እንበላቸው 🙏

"ስለ ወንድሙ መዳን የማይጨነቅ እሱ እንደዳነ አልቆጥርም" 👉 ቅዱስ ዮሐንስ አፈወርቅ

🕰 ምሽት 11:30 ጀምሮ
📍 በቅዱስ ሚካኤል ቤተክርስቲያን (አዳራሽ)`;

// ---------- Reminder definitions (key -> notification text) ----------
export const REMINDERS = {
  dailyReading: {
    title: 'የዕለታዊ ንባብ ማሳሰቢያ',
    body: 'መጽሐፍ ቅዱስን የሚያነቡበት ሰዓት ደርሷል።',
  },
  morning: { title: 'ጸሎተ ነግህ', body: 'የጸሎተ ነግህ ሰዓት ደርሷል። የዕለቱን ውዳሴ ማርያም ይጸልዩ።' },
  evening: { title: 'ጸሎተ ሠርክ', body: 'የጸሎተ ሠርክ ሰዓት ደርሷል። መዝሙረ ዳዊት ይጸልዩ።' },
  night: { title: 'ጸሎተ ንዋም', body: 'የጸሎተ ንዋም ሰዓት ደርሷል። ቀኑን በጸሎት ይዝጉ።' },
};

export const DEFAULT_PREFS = {
  dailyReading: { enabled: false, hour: 6, minute: 0 },
  morning: { enabled: false, hour: 6, minute: 0 },
  evening: { enabled: false, hour: 18, minute: 0 },
  night: { enabled: false, hour: 21, minute: 0 },
};

// ---------- Time formatting ----------
const pad = (n) => String(n).padStart(2, '0');

// 6:00 AM, 6:00 PM, 9:00 PM ...
export function formatStandard(hour, minute) {
  const period = hour >= 12 ? 'PM' : 'AM';
  const h12 = hour % 12 === 0 ? 12 : hour % 12;
  return `${h12}:${pad(minute)} ${period}`;
}

// Ethiopian clock: day starts at 6:00 AM, so Ethiopian hour = standard hour - 6.
//  6:00 AM -> ጠዋት 12:00 | 12:00 PM -> ቀን 6:00 | 5:00 PM -> ቀን 11:00
//  6:00 PM -> ማታ 12:00  | 9:00 PM -> ማታ 3:00  | 12:00 AM -> ሌሊት 6:00
export function formatEthiopian(hour, minute) {
  const eh = (hour + 6) % 12 === 0 ? 12 : (hour + 6) % 12;
  let period;
  if (hour >= 6 && hour < 12) period = 'ጠዋት';
  else if (hour >= 12 && hour < 18) period = 'ቀን';
  else if (hour >= 18) period = 'ማታ';
  else period = 'ሌሊት';
  return `${period} ${eh}:${pad(minute)}`;
}

// ---------- Setup ----------
let handlerSet = false;
export function setupNotificationHandler() {
  if (handlerSet) return;
  handlerSet = true;
  // Shows the notification (with sound) even while the app is open
  Notifications.setNotificationHandler({
    handleNotification: async () => ({
      shouldShowAlert: true,
      shouldShowBanner: true,
      shouldShowList: true,
      shouldPlaySound: true,
      shouldSetBadge: false,
    }),
  });
}

let channelOk = false;
const chan = () => (channelOk ? { channelId: CHANNEL_ID } : {});

export async function ensureChannel() {
  if (Platform.OS !== 'android') return;
  if (channelOk) return;
  // Try the full channel first, then simpler versions. A failure here must never stop the app.
  const attempts = [
    {
      name: 'ጸሎትና ማሳሰቢያዎች',
      importance: Notifications.AndroidImportance.MAX, // MAX = heads-up + sound
      sound: 'default',
      enableVibrate: true,
      vibrationPattern: [0, 500, 250, 500],
    },
    {
      name: 'ጸሎትና ማሳሰቢያዎች',
      importance: Notifications.AndroidImportance.MAX,
      vibrationPattern: [0, 500, 250, 500],
    },
    { name: 'ጸሎትና ማሳሰቢያዎች', importance: Notifications.AndroidImportance.MAX },
  ];
  for (const opts of attempts) {
    try {
      await Notifications.setNotificationChannelAsync(CHANNEL_ID, opts);
      channelOk = true;
      return;
    } catch (e) {
      console.warn('Notification channel attempt failed', e?.message);
    }
  }
}

export async function requestNotificationPermission(showAlertIfDenied = true) {
  await ensureChannel();
  let { status } = await Notifications.getPermissionsAsync();
  if (status !== 'granted') {
    const res = await Notifications.requestPermissionsAsync({
      ios: { allowAlert: true, allowSound: true, allowBadge: false },
    });
    status = res.status;
  }
  if (status !== 'granted' && showAlertIfDenied) {
    Alert.alert(
      'ፈቃድ ያስፈልጋል',
      'ማሳሰቢያዎች በድምፅ እንዲደርሱዎት የማሳወቂያ (Notification) ፈቃድ ይፍቀዱ።',
      [
        { text: 'ተው', style: 'cancel' },
        { text: 'ቅንብር ክፈት', onPress: () => Linking.openSettings() },
      ]
    );
  }
  return status === 'granted';
}

// ---------- Triggers ----------
const TYPES = Notifications.SchedulableTriggerInputTypes;

const dailyTrigger = (hour, minute) =>
  TYPES
    ? { type: TYPES.DAILY, hour, minute, ...chan() }
    : { hour, minute, repeats: true, ...chan() }; // older Expo SDKs

const weeklyTrigger = (weekday, hour, minute) =>
  TYPES
    ? { type: TYPES.WEEKLY, weekday, hour, minute, ...chan() }
    : { weekday, hour, minute, repeats: true, ...chan() };

// ---------- Scheduling ----------
export async function cancelReminder(key) {
  try {
    await Notifications.cancelScheduledNotificationAsync(key);
  } catch (e) {}
}

export async function scheduleReminder(key, hour, minute) {
  await cancelReminder(key); // replace the old time
  const { title, body } = REMINDERS[key];
  return Notifications.scheduleNotificationAsync({
    identifier: key,
    content: {
      title,
      body,
      sound: 'default', // audible (iOS + Android < 8). Android 8+ uses the channel sound.
      priority: Notifications.AndroidNotificationPriority.MAX,
    },
    trigger: dailyTrigger(hour, minute),
  });
}

// Always-on: every Friday 11:00 Ethiopian time (5:00 PM)
export async function ensureFridayReminder() {
  await cancelReminder(FRIDAY_ID);
  return Notifications.scheduleNotificationAsync({
    identifier: FRIDAY_ID,
    content: {
      title: FRIDAY_TITLE,
      body: FRIDAY_BODY,
      sound: 'default',
      priority: Notifications.AndroidNotificationPriority.MAX,
    },
    trigger: weeklyTrigger(FRIDAY_WEEKDAY, FRIDAY_HOUR, FRIDAY_MINUTE),
  });
}

// ---------- Saved preferences ----------
export async function loadPrefs() {
  try {
    const raw = await AsyncStorage.getItem(PREFS_KEY);
    if (!raw) return DEFAULT_PREFS;
    const saved = JSON.parse(raw);
    const merged = {};
    Object.keys(DEFAULT_PREFS).forEach((k) => {
      merged[k] = { ...DEFAULT_PREFS[k], ...(saved[k] || {}) };
    });
    return merged;
  } catch (e) {
    return DEFAULT_PREFS;
  }
}

export async function savePrefs(prefs) {
  try {
    await AsyncStorage.setItem(PREFS_KEY, JSON.stringify(prefs));
  } catch (e) {}
}

// Call once when the app starts: re-applies every saved schedule and the Friday reminder.
export async function initNotifications() {
  try {
    setupNotificationHandler();
    await ensureChannel();
    const granted = await requestNotificationPermission(false);
    if (!granted) return;
    const prefs = await loadPrefs();
    for (const key of Object.keys(DEFAULT_PREFS)) {
      const p = prefs[key];
      if (p.enabled) await scheduleReminder(key, p.hour, p.minute);
      else await cancelReminder(key);
    }
    await ensureFridayReminder();
  } catch (e) {
    console.warn('initNotifications failed', e);
  }
}