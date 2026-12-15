import React, { useState, useEffect } from 'react';
import { StyleSheet, Text, View, Modal, ScrollView, TouchableOpacity, Switch, Clipboard, Alert, Linking, Share, Image, Platform } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import DateTimePicker from '@react-native-community/datetimepicker'; // npx expo install @react-native-community/datetimepicker
import QRCode from 'react-native-qrcode-svg'; // npm i react-native-qrcode-svg  +  npx expo install react-native-svg
import {
  DEFAULT_PREFS,
  loadPrefs,
  savePrefs,
  scheduleReminder,
  cancelReminder,
  requestNotificationPermission,
  formatStandard,
  formatEthiopian,
} from '../notificationService';

// ---------- Editable app info ----------
const APP_NAME = 'Wolkite University Gibi Gubaye';
const DEVELOPER_NAME = 'Yismalem Temesgen and Ayalekbet Tigistu';

// ---------- Contact page data (fill in the empty links later) ----------
// Media of the Gibi Gubae (shown as buttons in "ሚዲያዎቻችን")
const MEDIA_LINKS = [
  { id: 'tiktok',    label: 'TikTok',                 icon: 'music-note', color: '#0033CC', url: 'https://www.tiktok.com/@wku_gg' },
  { id: 'youtube',   label: 'YouTube',                icon: 'youtube',    color: '#0033CC', url: 'https://www.youtube.com/@Wku_gg' },
  { id: 'instagram', label: 'Instagram',              icon: 'instagram',  color: '#0033CC', url: 'https://www.instagram.com/wku_gbi_gubae' },
  { id: 'telegram',  label: 'ወልቂጤ ዩኒቨርሲቲ ግቢ ጉባኤ', icon: 'send',       color: '#0033CC', url: 'https://t.me/wku_gg_media' },
];

// The developers. telegram / instagram = username without "@", whatsapp = number with country code, digits only (e.g. 2519XXXXXXXX).
// whatsapp and instagram are optional: each card is shown only when it is filled in.
const DEVELOPERS = [
  { id: 'yismalem',  name: 'Yismalem Temesgen', telegram: 'yiteme', whatsapp: '251969922708', instagram: 'yismalemtemesgen', email: 'yismalemtemesgen@gmail.com' },
  { id: 'ayalekbet', name: 'Ayalekbet Tigistu', telegram: 'HbtemariamAT', whatsapp: '', instagram: 'ayalke12', email: 'ayalkbettigstu5@gmail.com' },
];

const CONTACT_EMAILS = DEVELOPERS.map((d) => d.email);
const APP_VERSION = '1.0.0';
const SHARE_URL = 'https://t.me/WkuGibiGubaye';  // link encoded in the QR code and used for sharing
const LAST_UPDATED = 'December 2026';

// Message shown when a language other than Amharic is tapped
const LANGUAGE_SOON_MESSAGE = 'አልተጫነም በቅርብ ቀን ተጭኖ ሲያልቅ update ያደርጋሉ በትዕግስት ይጠብቁ';

// The three prayer reminders shown under "የጸሎት ማሳሰቢያዎች"
const PRAYER_ITEMS = [
  { key: 'morning', title: 'ጸሎተ ነግህ', sub: 'የዕለቱ ውዳሴ ማርያም', icon: 'weather-sunny',       color: '#F57F17', bg: '#FFF8E1' },
  { key: 'evening', title: 'ጸሎተ ሠርክ', sub: 'ጸሎት በመዝሙረ ዳዊት',  icon: 'white-balance-sunny', color: '#E65100', bg: '#FFF3E0' },
  { key: 'night',   title: 'ጸሎተ ንዋም', sub: 'ቀኑን በጸሎት ይዝጉ',    icon: 'weather-night',       color: '#512DA8', bg: '#EDE7F6' },
];

// ---------- Copyright page content ----------
const COPYRIGHT_INTRO = `This page explains where the content in ${APP_NAME} comes from, who owns it, and how you may use it.`;

const COPYRIGHT_SECTIONS = [
  {
    title: 'Ownership of the App',
    paragraphs: [
      `© 2026 ${APP_NAME}. All rights reserved. ${APP_NAME} was developed by ${DEVELOPER_NAME}.`,
      "The app's design, source code, logo, illustrations and the way its content is arranged are protected by copyright. Copying, reverse engineering, modifying or redistributing the app or its data files is not permitted.",
    ],
  },
  {
    title: 'Copyright-Protected Content',
    paragraphs: [
      `The writings in the Basic Teachings, Orthodox Answers, Announcements and Departments sections were written or prepared for ${APP_NAME} and are protected by copyright.`,
    ],
    bullets: [
      `You may read them for personal, non-commercial use, and share short quotations that credit ${APP_NAME} as the source.`,
      'You may not copy, republish or sell them in another app, website, book or social media page without our written permission.',
    ],
  },
  {
    title: 'Texts of the Church',
    paragraphs: [
      'The prayers (such as Mehareneab), hymns and other traditional texts of the Ethiopian Orthodox Tewahedo Church are the shared spiritual heritage of all the faithful. They are offered here for prayer and learning.',
      'The way they are laid out and organized in this app remains part of the app.',
    ],
  },
  {
    title: 'The Holy Bible',
    paragraphs: [
      "The Bible text in this app is used with the approval of Bible.org, which permits its free distribution. Rights to the text remain with its copyright holders. See Bible.org's terms for details:",
    ],
    links: [{ label: 'Bible.org copyright information', url: 'https://bible.org/copyright' }],
    paragraphsAfter: [
      'Related verses (cross references) come from OpenBible.info, used under the Creative Commons Attribution (CC BY) license:',
    ],
    linksAfter: [{ label: 'OpenBible.info cross references', url: 'https://www.openbible.info/labs/cross-references/' }],
  },
  {
    title: 'Other Content',
    paragraphs: [
      'Mezmur lyrics and recordings belong to their singers and composers. The texts in the Books and Haymanote Abew sections belong to their authors, translators and publishers. Videos play from YouTube and belong to their channels. This content is shared for non-commercial spiritual education.',
    ],
  },
  {
    title: 'Haymanote Abew (Church Fathers)',
    paragraphs: [
      'The writings in Haymanote Abew belong to their authors, translators and publishers.',
      'Including a Father or a council here does not mean that everything in the text is the teaching of the Ethiopian Orthodox Tewahedo Church. For what the Church teaches, ask your priest or father confessor.',
    ],
  },
  {
    title: 'Orthodox Answers',
    paragraphs: [
      `Answers in the Orthodox Answers section of ${APP_NAME} may contain mistakes or be incomplete. They are not official teaching of the Ethiopian Orthodox Tewahedo Church and do not replace the guidance of a priest. For spiritual matters and decisions, please consult your father confessor or your priest.`,
    ],
  },
  {
    title: 'Calendar and Feast Dates',
    paragraphs: [
      "Dates for feasts, fasts and readings are calculated. If they differ from what your parish or the Holy Synod announces, follow the Church's announcement.",
    ],
  },
  {
    title: 'Not an Official Church Publication',
    paragraphs: [
      `${APP_NAME} is an independent service project. It is not an official publication of the Ethiopian Orthodox Tewahedo Church or the Holy Synod.`,
    ],
  },
  {
    title: 'Limitation of Liability',
    paragraphs: [
      'The app and its content are provided "as is". We work to keep the content accurate and up to date, but we cannot guarantee it is free of errors, and we are not responsible for any loss arising from use of the app.',
    ],
  },
  {
    title: 'Trademarks',
    paragraphs: [
      'Google Play, YouTube, Telegram, TikTok and WhatsApp are trademarks of their respective owners. Mentioning them here does not imply any affiliation or endorsement.',
    ],
  },
  {
    title: 'Copyright Concerns',
    paragraphs: [
      'If you own content in this app and believe it appears without your permission or without proper credit, please email us. Tell us what the content is, where it appears in the app, and how you own it. We will respond promptly and either add the proper credit or remove the content.',
    ],
    email: true,
  },
];


export default function SettingsModal({ visible, onClose, isDarkMode, setIsDarkMode }) {
  const [activeSubPage, setActiveSubPage] = useState(null); // null | 'support' | 'settings' | 'contact' | 'copyright'

  // The app stays in Amharic for now; English / Afaan Oromoo only show a "coming soon" message.
  const selectedLanguage = 'am';

  // Reminder settings: { dailyReading, morning, evening, night } -> { enabled, hour, minute }
  const [prefs, setPrefs] = useState(DEFAULT_PREFS);
  const [pickerKey, setPickerKey] = useState(null); // which reminder's time picker is open

  const accountNumber = "1000467682028";
  const accountName = "Eotc m/k/w/m/ wku wana gibi gubae";

  // Load saved reminder settings
  useEffect(() => {
    let alive = true;
    loadPrefs().then((p) => { if (alive) setPrefs(p); });
    return () => { alive = false; };
  }, []);

  // Close any open picker when leaving the settings page / modal
  useEffect(() => {
    if (activeSubPage !== 'settings' || !visible) setPickerKey(null);
  }, [activeSubPage, visible]);

  // Save + (re)schedule or cancel one reminder
  const updateReminder = async (key, patch) => {
    const next = { ...prefs, [key]: { ...prefs[key], ...patch } };
    setPrefs(next);
    await savePrefs(next);
    const r = next[key];
    try {
      if (r.enabled) await scheduleReminder(key, r.hour, r.minute);
      else await cancelReminder(key);
    } catch (e) {
      Alert.alert("ስህተት", "ማሳሰቢያውን መመዝገብ አልተቻለም");
    }
  };

  // Toggle ON needs notification permission first
  const handleToggle = async (key, value) => {
    if (value) {
      const ok = await requestNotificationPermission(true);
      if (!ok) return;
    }
    updateReminder(key, { enabled: value });
  };

  const handlePickerChange = (event, selectedDate) => {
    const key = pickerKey;
    if (Platform.OS === 'android') setPickerKey(null); // Android dialog closes itself
    if (!key || event?.type === 'dismissed' || !selectedDate) return;
    updateReminder(key, { hour: selectedDate.getHours(), minute: selectedDate.getMinutes() });
  };

  const pickerDate = (key) => {
    const d = new Date();
    d.setHours(prefs[key].hour, prefs[key].minute, 0, 0);
    return d;
  };

  const handleLanguagePress = (code) => {
    if (code === 'am') return; // already Amharic
    Alert.alert("ቋንቋ", LANGUAGE_SOON_MESSAGE);
  };

  const handleCopyAccount = () => {
    Clipboard.setString(accountNumber);
    Alert.alert("ተሳክቷል", "የአካውንት ቁጥሩ ተቀድቷል (Copied)!");
  };

  const handleOpenUrl = (url) => {
    if (!url) {
      Alert.alert("በቅርብ ቀን", "ይህ ሊንክ በቅርብ ቀን ይጨመራል");
      return;
    }
    Linking.openURL(url).catch(() => {
      Alert.alert("ስህተት", "ሊንኩን መክፈት አልተቻለም");
    });
  };

  // One contact card (Telegram / WhatsApp / Email / Share App)
  const renderContactCard = (key, { title, subtitle, icon, color, tint, onPress }) => (
    <TouchableOpacity
      key={key}
      activeOpacity={0.8}
      onPress={onPress}
      style={[styles.contactCard, { backgroundColor: dynamicStyles.cardBg, borderColor: tint }]}
    >
      <View style={[styles.contactIconCircle, { backgroundColor: tint }]}>
        <MaterialCommunityIcons name={icon} size={24} color={color} />
      </View>
      <View style={{ flex: 1, marginLeft: 14 }}>
        <Text style={[styles.contactTitle, { color: dynamicStyles.textColor }]}>{title}</Text>
        <Text style={[styles.contactSub, { color: dynamicStyles.subTextColor }]} numberOfLines={1}>{subtitle}</Text>
      </View>
      <MaterialCommunityIcons name="chevron-right" size={22} color="#888" />
    </TouchableOpacity>
  );

  const handleEmail = (address) => {
    Linking.openURL(`mailto:${address}`).catch(() => {
      Alert.alert("ስህተት", "የኢሜይል መተግበሪያውን መክፈት አልተቻለም");
    });
  };

  const handleShareApp = async () => {
    try {
      await Share.share({
        message: `እንኳን ወደ ወልቂጤ ዩኒቨርሲቲ ግቢ ጉባኤ መተግበሪያ በደህና መጡ! መተግበሪያውን ለማውረድ ይህንን ሊንክ ይጠቀሙ፦ ${SHARE_URL}`,
      });
    } catch (error) {
      Alert.alert("ስህተት", "ማጋራት አልተቻለም");
    }
  };

  const dynamicStyles = {
    modalBg: isDarkMode ? '#121212' : '#FAF9F6',
    cardBg: isDarkMode ? '#1E1E1E' : '#FFF',
    textColor: isDarkMode ? '#EEE' : '#111',
    subTextColor: isDarkMode ? '#AAA' : '#666',
    bannerBg: isDarkMode ? '#00332C' : '#004D40',
    infoBoxBg: isDarkMode ? '#1E2D2A' : '#F5F5F5',
    greenText: isDarkMode ? '#80CBC4' : '#004D40',
    bankBoxBg: isDarkMode ? '#1E2D2A' : '#F1F8F5',
    bankBoxBorder: isDarkMode ? '#2F4A45' : '#C8E6C9',
    backBtnBg: isDarkMode ? '#24403B' : '#E0F2F1',
    legalBody: isDarkMode ? '#CFCFCF' : '#444',
    legalHeading: isDarkMode ? '#4DB6AC' : '#00796B',
    shareCardBg: isDarkMode ? '#1E2D2A' : '#FFF8EC',
    fridayBg: isDarkMode ? '#1E2D2A' : '#F1F8F5',
    fridayBorder: isDarkMode ? '#2F4A45' : '#C8E6C9',
  };

  const headerTitle =
    activeSubPage === 'support' ? "ግቢ ጉባኤውን ለመረዳት"
    : activeSubPage === 'settings' ? "ቅንብሮች"
    : activeSubPage === 'contact' ? "ስለ እኛ እና ያግኙን"
    : activeSubPage === 'copyright' ? "የቅጂ መብት"
    : "ማስተካከያዎች";

  // One language row
  const renderLanguageRow = (code, label, isLast) => (
    <TouchableOpacity
      key={code}
      style={[styles.langRow, isLast && { borderBottomWidth: 0 }]}
      onPress={() => handleLanguagePress(code)}
    >
      <MaterialCommunityIcons name="web" size={22} color={dynamicStyles.greenText} />
      <Text style={[styles.langText, { color: dynamicStyles.textColor }]}>{label}</Text>
      {selectedLanguage === code && (
        <MaterialCommunityIcons name="check-circle" size={22} color={dynamicStyles.greenText} />
      )}
    </TouchableOpacity>
  );

  return (
    <Modal visible={visible} animationType="slide" transparent={false}>
      <View style={[styles.container, { backgroundColor: dynamicStyles.modalBg }]}>

        {/* Header Bar */}
        <View style={[styles.headerBar, { backgroundColor: dynamicStyles.bannerBg }]}>
          <Text style={styles.headerTitle}>{headerTitle}</Text>
          <TouchableOpacity
            style={styles.closeBtn}
            onPress={() => {
              if (activeSubPage !== null) {
                setActiveSubPage(null);
              } else {
                onClose();
              }
            }}
          >
            <MaterialCommunityIcons name="close" size={24} color="#004D40" />
          </TouchableOpacity>
        </View>

        {/* 0. ግቢ ጉባኤውን ለመረዳት (Support Page) */}
        {activeSubPage === 'support' && (
          <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>

            {/* Banner */}
            <View style={[styles.supportBanner, { backgroundColor: dynamicStyles.bannerBg }]}>
              <View style={styles.supportBannerIcon}>
                <MaterialCommunityIcons name="hand-heart" size={32} color="#E0F2F1" />
              </View>
              <View style={{ flex: 1, marginLeft: 14 }}>
                <Text style={styles.supportBannerTitle}>ግቢ ጉባኤውን ለመረዳት</Text>
                <Text style={styles.supportBannerSub}>
                  ለተማሪዎች አገልግሎት የሚደረግ የድጋፍ እና የበጎ አድራጎት መርሃ ግብር
                </Text>
              </View>
            </View>

            {/* Main card */}
            <View style={[styles.supportCard, { backgroundColor: dynamicStyles.cardBg }]}>
              <Text style={[styles.supportGreeting, { color: dynamicStyles.greenText }]}>
                ሰላም የእግዚአብሔር ቤተሰቦች የግቢ ጉባኤያችን ፍሬዎች እንደት ናችሁ!!!
              </Text>

              <Text style={[styles.supportBody, { color: dynamicStyles.subTextColor }]}>
                የወልቂጤ ዩኒቨርሲቲ ኦርቶዶክስ ተዋሕዶ ግቢ ጉባኤ አባላት እና መምህራን ለተልዕኮው ስኬት ሁልጊዜም በጸሎትና በሃብት ከጎናችን ናችሁ። ይህንን አገልግሎት በለጠ ለማጠናከር እና የተማሪዎችን ፍላጎት ለማሟላት የበኩላችሁን አስተዋጽኦ እንዲያበረክቱ ጥሪያችንን እናቀርባለን።
              </Text>

              {/* Bank account box */}
              <View style={[styles.bankBox, { backgroundColor: dynamicStyles.bankBoxBg, borderColor: dynamicStyles.bankBoxBorder }]}>
                <View style={styles.bankHeaderRow}>
                  <MaterialCommunityIcons name="bank" size={24} color={dynamicStyles.greenText} />
                  <Text style={[styles.bankHeaderText, { color: dynamicStyles.greenText }]}>የባንክ አካውንት መረጃ</Text>
                </View>

                <Text style={[styles.bankLabel, { color: dynamicStyles.textColor }]}>
                  የአካውንት ቁጥር፦{' '}
                  <Text style={[styles.bankNumber, { color: dynamicStyles.greenText }]}>{accountNumber}</Text>
                </Text>

                <Text style={[styles.bankName, { color: dynamicStyles.textColor }]}>
                  🏦 {accountName}
                </Text>

                <TouchableOpacity style={styles.copyBtn} activeOpacity={0.8} onPress={handleCopyAccount}>
                  <MaterialCommunityIcons name="content-copy" size={20} color="#FFF" />
                  <Text style={styles.copyBtnText}>አካውንት ቁጥር ቅዳ (Copy)</Text>
                </TouchableOpacity>
              </View>

              <Text style={styles.supportRedText}>
                በረከቱ ያልደረሳችሁ አሁንም መሳተፍ ትችላላችሁ!!!{'\n'}መሳተፍ ለሚፈልጉትም አሳውቁ!!!
              </Text>

              <Text style={[styles.supportClosing, { color: dynamicStyles.greenText }]}>
                እንወዳችኋለን እግዚአብሔር ያክብራችሁ እግዚአብሔር ይባርካችሁ!!!
              </Text>

              <Text style={[styles.supportClosing, { color: dynamicStyles.greenText }]}>
                ሰላመ እግዚአብሔር አይለየን!!!! ❤️
              </Text>

              {/* Back button */}
              <TouchableOpacity
                style={[styles.backBtn, { backgroundColor: dynamicStyles.backBtnBg }]}
                activeOpacity={0.8}
                onPress={() => setActiveSubPage(null)}
              >
                <MaterialCommunityIcons name="arrow-left" size={20} color={dynamicStyles.greenText} />
                <Text style={[styles.backBtnText, { color: dynamicStyles.greenText }]}>ወደ ዋናው ገጽ ተመለስ</Text>
              </TouchableOpacity>
            </View>

          </ScrollView>
        )}

        {/* 1. ቅንብሮች (Settings Page) */}
        {activeSubPage === 'settings' && (
          <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>

            {/* 1.1 ማሳሰቢያዎች እና ማስታወቂያዎች */}
            <Text style={[styles.sectionHeaderTitle, { color: dynamicStyles.textColor }]}>ማሳሰቢያዎችና ማስታወቂያዎች</Text>
            <View style={[styles.cardBox, { backgroundColor: dynamicStyles.cardBg }]}>

              <View style={styles.reminderRow}>
                <View style={styles.bellIconBg}>
                  <MaterialCommunityIcons name="bell-ring-outline" size={22} color="#D84315" />
                </View>
                <View style={{ flex: 1, marginLeft: 10 }}>
                  <Text style={[styles.reminderTitle, { color: dynamicStyles.textColor }]}>የዕለታዊ ንባብ ማሳሰቢያ</Text>
                  <Text style={styles.reminderSub}>በየቀኑ መጽሐፍ ቅዱስን እንዲያነቡ ማሳሰቢያ ይደርስዎታል</Text>
                </View>
                <Switch
                  value={prefs.dailyReading.enabled}
                  onValueChange={(v) => handleToggle('dailyReading', v)}
                  trackColor={{ false: '#DDD', true: '#004D40' }}
                />
              </View>

              <TouchableOpacity
                style={styles.timeRow}
                activeOpacity={0.7}
                onPress={() => setPickerKey('dailyReading')}
              >
                <Text style={[styles.timeLabel, { color: dynamicStyles.textColor }]}>መደበኛ የማሳሰቢያ ሰዓት</Text>
                <View style={styles.timeBadge}>
                  <Text style={styles.timeText}>
                    {String(prefs.dailyReading.hour).padStart(2, '0')}:{String(prefs.dailyReading.minute).padStart(2, '0')}
                  </Text>
                </View>
              </TouchableOpacity>

              {/* Always-on Friday weekly reminder */}
              <View style={[styles.fridayBox, { backgroundColor: dynamicStyles.fridayBg, borderColor: dynamicStyles.fridayBorder }]}>
                <View style={styles.reminderRow}>
                  <View style={[styles.bellIconBg, { backgroundColor: '#E0F2F1' }]}>
                    <MaterialCommunityIcons name="calendar-star" size={22} color="#004D40" />
                  </View>
                  <View style={{ flex: 1, marginLeft: 10 }}>
                    <Text style={[styles.reminderTitle, { color: dynamicStyles.textColor }]}>ተናፋቂዋ ዕለተ አርብ</Text>
                    <Text style={[styles.fridayText, { color: dynamicStyles.subTextColor }]}>
                      በሳምንት አንድ ቀን ተናፋቂዋ ዕለት ዕለተ አርብ ስትደርስ 11 : 00 በስልኮ መልእክት ይደርሶታል።
                    </Text>
                    <Text style={styles.timeSubText}>🔒 ሁልጊዜ ክፍት • በየአርቡ 11:00 (5:00 PM)</Text>
                  </View>
                  <Switch
                    value={true}
                    disabled={true}
                    trackColor={{ false: '#DDD', true: '#004D40' }}
                    thumbColor="#FFF"
                  />
                </View>
              </View>
            </View>

            {/* 1.2 የጸሎት ማሳሰቢያዎች */}
            <Text style={[styles.sectionHeaderTitle, { color: dynamicStyles.textColor }]}>የጸሎት ማሳሰቢያዎች</Text>
            <View style={[styles.cardBox, { backgroundColor: dynamicStyles.cardBg }]}>
              {PRAYER_ITEMS.map((item) => {
                const r = prefs[item.key];
                return (
                  <View key={item.key} style={styles.reminderRow}>
                    {/* Tapping the item opens the time picker */}
                    <TouchableOpacity
                      style={styles.prayerTapArea}
                      activeOpacity={0.7}
                      onPress={() => setPickerKey(item.key)}
                    >
                      <View style={[styles.bellIconBg, { backgroundColor: item.bg }]}>
                        <MaterialCommunityIcons name={item.icon} size={22} color={item.color} />
                      </View>
                      <View style={{ flex: 1, marginLeft: 10 }}>
                        <Text style={[styles.reminderTitle, { color: dynamicStyles.textColor }]}>{item.title}</Text>
                        <Text style={styles.reminderSub}>{item.sub}</Text>
                        <Text style={[styles.timeSubText, { color: dynamicStyles.greenText }]}>
                          ⏰ {formatStandard(r.hour, r.minute)} • {formatEthiopian(r.hour, r.minute)}
                        </Text>
                      </View>
                    </TouchableOpacity>
                    <Switch
                      value={r.enabled}
                      onValueChange={(v) => handleToggle(item.key, v)}
                      trackColor={{ false: '#DDD', true: '#004D40' }}
                    />
                  </View>
                );
              })}
            </View>

            {/* Time picker (shared by every reminder) */}
            {pickerKey && (
              <View style={[styles.pickerBox, { backgroundColor: dynamicStyles.cardBg }]}>
                {Platform.OS === 'ios' && (
                  <Text style={[styles.pickerTitle, { color: dynamicStyles.textColor }]}>
                    {pickerKey === 'dailyReading'
                      ? 'የዕለታዊ ንባብ ሰዓት ይምረጡ'
                      : `${PRAYER_ITEMS.find((p) => p.key === pickerKey)?.title} ሰዓት ይምረጡ`}
                  </Text>
                )}
                <DateTimePicker
                  value={pickerDate(pickerKey)}
                  mode="time"
                  is24Hour={false}
                  display={Platform.OS === 'ios' ? 'spinner' : 'default'}
                  onChange={handlePickerChange}
                  themeVariant={isDarkMode ? 'dark' : 'light'}
                />
                {Platform.OS === 'ios' && (
                  <TouchableOpacity style={styles.pickerDoneBtn} onPress={() => setPickerKey(null)}>
                    <Text style={styles.pickerDoneText}>እሺ</Text>
                  </TouchableOpacity>
                )}
              </View>
            )}

            {/* 1.3 ቋንቋ (Amharic, English, Oromiffa) */}
            <Text style={[styles.sectionHeaderTitle, { color: dynamicStyles.textColor }]}>ቋንቋ</Text>
            <View style={[styles.cardBox, { backgroundColor: dynamicStyles.cardBg }]}>
              {renderLanguageRow('am', 'አማርኛ', false)}
              {renderLanguageRow('en', 'English', false)}
              {renderLanguageRow('om', 'Afaan Oromoo', true)}
            </View>

          </ScrollView>
        )}

        {/* 1.5 ስለ እኛ እና ያግኙን (Contact Page) */}
        {activeSubPage === 'contact' && (
          <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>

            {/* 1. About the app */}
            <View style={[styles.aboutCard, { backgroundColor: dynamicStyles.cardBg }]}>
              <View style={styles.aboutLogoWrap}>
                <Image
                  source={require('../assets/wku-logo.jpg')}
                  style={styles.aboutLogo}
                  resizeMode="contain"
                />
              </View>
              <Text style={[styles.aboutName, { color: dynamicStyles.textColor }]}>ወልቂጤ ዩኒቨርሲቲ ግቢ ጉባኤ</Text>

              <View style={styles.versionBadge}>
                <Text style={styles.versionBadgeText}>ዕትም {APP_VERSION}</Text>
              </View>

              <Text style={[styles.aboutDesc, { color: dynamicStyles.legalBody }]}>
                «ወልቂጤ ዩኒቨርሲቲ ግቢ ጉባኤ» መተግበሪያ የወልቂጤ ዩኒቨርሲቲ ኦርቶዶክስ ተዋሕዶ ግቢ ጉባኤን አገልግሎቶችና ማስታወቂያዎች፣ የኦርቶዶክስ ተዋሕዶ ቤተ ክርስቲያንን መሠረታዊ ትምህርቶች፣ ኦርቶዶክሳዊ መልሶች፣ ሃይማኖተ አበው፣ መዝሙራትና ጸሎታትን በዘመናዊ የቴክኖሎጂ አቀራረብ ለተማሪዎችና ለምእመናን የሚያቀርብ መንፈሳዊ መተግበሪያ ነው።
              </Text>

              <Text style={styles.aboutNote}>
                ማሳሰቢያ፦ ይህ መተግበሪያ ለሁሉም ያለ ክፍያ የቀረበ ነው። ግቢ ጉባኤውን በመደገፍ ለአገልግሎቱ መጠናከር የበኩልዎን አስተዋጽኦ ያድርጉ።
              </Text>
            </View>

            {/* 2. Media */}
            <Text style={[styles.contactSectionTitle, { color: dynamicStyles.textColor }]}>ሚዲያዎቻችን</Text>
            <Text style={[styles.mediaHandle, { color: dynamicStyles.greenText }]}>@wku_gebi_gubae</Text>
            <Text style={[styles.mediaIntro, { color: dynamicStyles.subTextColor }]}>
              ይህ የወልቂጤ ዩኒቨርሲቲ ግቢ ጉባኤ ሚድያ ነው።🏫✨
            </Text>

            {MEDIA_LINKS.map((m) => (
              <TouchableOpacity
                key={m.id}
                activeOpacity={0.8}
                style={[styles.mediaPill, { backgroundColor: dynamicStyles.cardBg }]}
                onPress={() => handleOpenUrl(m.url)}
              >
                <MaterialCommunityIcons name={m.icon} size={26} color={m.color} />
                <Text style={[styles.mediaLabel, { color: dynamicStyles.textColor }]}>{m.label}</Text>
                <MaterialCommunityIcons name="open-in-new" size={18} color="#888" />
              </TouchableOpacity>
            ))}

            {/* 3. Developers */}
            <Text style={[styles.contactSectionTitle, { color: dynamicStyles.textColor, marginTop: 26 }]}>ሊያናግሩን ከፈለጉ</Text>
            <Text style={[styles.mediaIntro, { color: dynamicStyles.subTextColor }]}>
              ስለ መተግበሪያው አስተያየት ሆነ ግልፅ ያልሆነ ነገር ካለ ለመጠየቅ እኛን ያግኙን።
            </Text>

            {DEVELOPERS.map((dev) => {
              const waDigits = (dev.whatsapp || '').replace(/\D/g, '');
              return (
                <View key={dev.id} style={{ marginBottom: 10 }}>
                  <Text style={[styles.devName, { color: dynamicStyles.greenText }]}>{dev.name}</Text>

                  {renderContactCard(`${dev.id}-tg`, {
                    title: 'Telegram',
                    subtitle: dev.telegram ? `@${dev.telegram}` : 'በቅርብ ቀን ይጨመራል',
                    icon: 'telegram',
                    color: '#229ED9',
                    tint: '#E3F2FD',
                    onPress: () => handleOpenUrl(dev.telegram ? `https://t.me/${dev.telegram}` : ''),
                  })}

                  {waDigits ? renderContactCard(`${dev.id}-wa`, {
                    title: 'WhatsApp',
                    subtitle: 'በቀጥታ መልዕክት ይላኩልን',
                    icon: 'whatsapp',
                    color: '#25D366',
                    tint: '#E8F5E9',
                    onPress: () => handleOpenUrl(`https://wa.me/${waDigits}`),
                  }) : null}

                  {dev.instagram ? renderContactCard(`${dev.id}-ig`, {
                    title: 'Instagram',
                    subtitle: `@${dev.instagram}`,
                    icon: 'instagram',
                    color: '#C13584',
                    tint: '#FCE4EC',
                    onPress: () => handleOpenUrl(`https://www.instagram.com/${dev.instagram}`),
                  }) : null}

                  {renderContactCard(`${dev.id}-mail`, {
                    title: 'Email',
                    subtitle: dev.email,
                    icon: 'email',
                    color: '#F44336',
                    tint: '#FFEBEE',
                    onPress: () => handleEmail(dev.email),
                  })}
                </View>
              );
            })}

            {renderContactCard('share-app', {
              title: 'Share App',
              subtitle: 'ከጓደኞችና ቤተሰብ ጋር ያካፍሉ',
              icon: 'share-variant',
              color: '#00796B',
              tint: '#E0F2F1',
              onPress: handleShareApp,
            })}

            <View style={styles.contactQrWrap}>
              <QRCode value={SHARE_URL} size={130} color="#000" backgroundColor="#FFF" />
            </View>
          </ScrollView>
        )}

        {/* 1.8 የቅጂ መብት (Copyright Page) */}
        {activeSubPage === 'copyright' && (
          <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
            <Text style={[styles.legalIntro, { color: dynamicStyles.legalBody }]}>{COPYRIGHT_INTRO}</Text>

            {COPYRIGHT_SECTIONS.map((section, index) => (
              <View key={section.title} style={styles.legalSection}>
                <Text style={[styles.legalHeading, { color: dynamicStyles.legalHeading }]}>
                  {index + 1}. {section.title}
                </Text>

                {section.paragraphs.map((p, i) => (
                  <Text key={`p-${i}`} style={[styles.legalBody, { color: dynamicStyles.legalBody }]}>{p}</Text>
                ))}

                {section.bullets && section.bullets.map((b, i) => (
                  <Text key={`b-${i}`} style={[styles.legalBullet, { color: dynamicStyles.legalBody }]}>• {b}</Text>
                ))}

                {section.links && section.links.map((l) => (
                  <TouchableOpacity key={l.url} style={styles.linkRow} onPress={() => handleOpenUrl(l.url)}>
                    <MaterialCommunityIcons name="open-in-new" size={16} color={dynamicStyles.legalHeading} />
                    <Text style={[styles.linkText, { color: dynamicStyles.legalHeading }]}>{l.label}</Text>
                  </TouchableOpacity>
                ))}

                {section.paragraphsAfter && section.paragraphsAfter.map((p, i) => (
                  <Text key={`pa-${i}`} style={[styles.legalBody, { color: dynamicStyles.legalBody }]}>{p}</Text>
                ))}

                {section.linksAfter && section.linksAfter.map((l) => (
                  <TouchableOpacity key={l.url} style={styles.linkRow} onPress={() => handleOpenUrl(l.url)}>
                    <MaterialCommunityIcons name="open-in-new" size={16} color={dynamicStyles.legalHeading} />
                    <Text style={[styles.linkText, { color: dynamicStyles.legalHeading }]}>{l.label}</Text>
                  </TouchableOpacity>
                ))}

                {section.email && CONTACT_EMAILS.map((address) => (
                  <TouchableOpacity key={address} style={styles.linkRow} onPress={() => handleEmail(address)}>
                    <MaterialCommunityIcons name="email-outline" size={16} color={dynamicStyles.legalHeading} />
                    <Text style={[styles.linkText, { color: dynamicStyles.legalHeading }]}>{address}</Text>
                  </TouchableOpacity>
                ))}
              </View>
            ))}

            <Text style={styles.lastUpdated}>Last updated: {LAST_UPDATED}</Text>
          </ScrollView>
        )}

        {/* 2. ዋናው Settings ገጽ */}
        {activeSubPage === null && (
          <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>

            <View style={styles.profileHeader}>
              <View style={styles.logoWrapper}>
                <Image
                  source={require('../assets/wku-logo.jpg')}
                  style={styles.logoImage}
                  resizeMode="contain"
                />
              </View>
              <Text style={[styles.churchName, { color: dynamicStyles.textColor }]}>ወልቂጤ ግቢ ጉባኤ</Text>
              <Text style={styles.motto}>አንዲት ሃይማኖት፤ አንዲት መንፈሳዊ ቤት::</Text>
            </View>

            <View style={styles.divider} />

            <TouchableOpacity
              style={[styles.settingRow, { backgroundColor: dynamicStyles.cardBg }]}
              onPress={() => setActiveSubPage('support')}
            >
              <View style={styles.rowLeft}>
                <View style={styles.iconBg}>
                  <MaterialCommunityIcons name="hand-heart" size={20} color="#004D40" />
                </View>
                <Text style={[styles.rowText, { color: dynamicStyles.textColor }]}>ግቢ ጉባኤውን ይደግፉ</Text>
              </View>
              <MaterialCommunityIcons name="chevron-right" size={22} color="#888" />
            </TouchableOpacity>

            {/* ማስተካከያዎች (ቅንብሮች) */}
            <TouchableOpacity
              style={[styles.settingRow, { backgroundColor: dynamicStyles.cardBg }]}
              onPress={() => setActiveSubPage('settings')}
            >
              <View style={styles.rowLeft}>
                <View style={styles.iconBg}>
                  <MaterialCommunityIcons name="tune" size={20} color="#004D40" />
                </View>
                <Text style={[styles.rowText, { color: dynamicStyles.textColor }]}>ማስተካከያዎች (ቅንብሮች)</Text>
              </View>
              <MaterialCommunityIcons name="chevron-right" size={22} color="#888" />
            </TouchableOpacity>

            <View style={[styles.settingRow, { backgroundColor: dynamicStyles.cardBg }]}>
              <View style={styles.rowLeft}>
                <View style={styles.iconBg}>
                  <MaterialCommunityIcons name="white-balance-sunny" size={20} color="#004D40" />
                </View>
                <Text style={[styles.rowText, { color: dynamicStyles.textColor }]}>ብርሁ ገጽታ</Text>
              </View>
              <Switch
                value={isDarkMode}
                onValueChange={(val) => setIsDarkMode(val)}
                trackColor={{ false: '#DDD', true: '#004D40' }}
                thumbColor={isDarkMode ? '#FFF' : '#F4F3F4'}
              />
            </View>

            <TouchableOpacity
              style={[styles.settingRow, { backgroundColor: dynamicStyles.cardBg }]}
              onPress={() => setActiveSubPage('contact')}
            >
              <View style={styles.rowLeft}>
                <View style={styles.iconBg}>
                  <MaterialCommunityIcons name="phone" size={20} color="#004D40" />
                </View>
                <Text style={[styles.rowText, { color: dynamicStyles.textColor }]}>ያግኙን</Text>
              </View>
              <MaterialCommunityIcons name="chevron-right" size={22} color="#888" />
            </TouchableOpacity>

            <TouchableOpacity
              style={[styles.settingRow, { backgroundColor: dynamicStyles.cardBg }]}
              onPress={handleShareApp}
            >
              <View style={styles.rowLeft}>
                <View style={styles.iconBg}>
                  <MaterialCommunityIcons name="share-variant" size={20} color="#004D40" />
                </View>
                <Text style={[styles.rowText, { color: dynamicStyles.textColor }]}>ለሌሎች ያጋሩ</Text>
              </View>
              <MaterialCommunityIcons name="chevron-right" size={22} color="#888" />
            </TouchableOpacity>

            {/* የቅጂ መብት (NEW) */}
            <TouchableOpacity
              style={[styles.settingRow, { backgroundColor: dynamicStyles.cardBg }]}
              onPress={() => setActiveSubPage('copyright')}
            >
              <View style={styles.rowLeft}>
                <View style={styles.iconBg}>
                  <MaterialCommunityIcons name="copyright" size={20} color="#004D40" />
                </View>
                <Text style={[styles.rowText, { color: dynamicStyles.textColor }]}>የቅጂ መብት</Text>
              </View>
              <MaterialCommunityIcons name="chevron-right" size={22} color="#888" />
            </TouchableOpacity>

            {/* Share with a friend (QR) */}
            <TouchableOpacity
              activeOpacity={0.85}
              onPress={handleShareApp}
              style={[styles.shareCard, { backgroundColor: dynamicStyles.shareCardBg }]}
            >
              <View style={styles.qrBox}>
                <QRCode value={SHARE_URL} size={92} color="#000" backgroundColor="#FFF" />
              </View>
              <View style={styles.shareTextWrap}>
                <MaterialCommunityIcons name="cellphone-arrow-down" size={34} color="#00796B" />
                <Text style={[styles.shareTitle, { color: dynamicStyles.greenText }]}>Share with a friend</Text>
                <Text style={styles.shareSub}>Scan to install</Text>
              </View>
            </TouchableOpacity>

            <Text style={styles.versionText}>Version {APP_VERSION}</Text>

          </ScrollView>
        )}

      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  headerBar: { paddingTop: 45, paddingBottom: 15, paddingHorizontal: 20, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  headerTitle: { color: '#FFF', fontSize: 18, fontWeight: 'bold' },
  closeBtn: { backgroundColor: '#E0F2F1', borderRadius: 20, padding: 4 },
  scrollContent: { padding: 16, paddingBottom: 40 },
  profileHeader: { alignItems: 'center', marginVertical: 15 },
  logoWrapper: {
    width: 90,
    height: 90,
    borderRadius: 45,
    backgroundColor: '#FFF',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: '#C5A059',
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    marginBottom: 10,
  },
  logoImage: {
    width: 75,
    height: 75,
  },
  churchName: { fontSize: 20, fontWeight: 'bold' },
  motto: { fontSize: 13, color: '#C5A059', marginTop: 4 },
  divider: { height: 1, backgroundColor: '#DDD', marginVertical: 15 },
  settingRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', padding: 14, borderRadius: 14, marginBottom: 10, elevation: 1 },
  rowLeft: { flexDirection: 'row', alignItems: 'center' },
  iconBg: { backgroundColor: '#E0F2F1', padding: 8, borderRadius: 50, marginRight: 12 },
  rowText: { fontSize: 15, fontWeight: '500' },
  sectionHeaderTitle: { fontSize: 15, fontWeight: 'bold', marginTop: 14, marginBottom: 8 },
  cardBox: { borderRadius: 16, padding: 14, marginBottom: 10, elevation: 1 },
  reminderRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 14 },
  prayerTapArea: { flex: 1, flexDirection: 'row', alignItems: 'center' },
  bellIconBg: { padding: 8, borderRadius: 10, backgroundColor: '#FBE9E7' },
  reminderTitle: { fontSize: 14, fontWeight: 'bold' },
  reminderSub: { fontSize: 11, color: '#777', marginTop: 2 },
  timeSubText: { fontSize: 10, color: '#004D40', fontWeight: 'bold', marginTop: 3 },
  timeRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingVertical: 10, borderTopWidth: 1, borderTopColor: '#EEE' },
  timeLabel: { fontSize: 13, fontWeight: '500' },
  timeBadge: { backgroundColor: '#E0F2F1', paddingHorizontal: 12, paddingVertical: 6, borderRadius: 8 },
  timeText: { color: '#004D40', fontWeight: 'bold', fontSize: 13 },
  langRow: { flexDirection: 'row', alignItems: 'center', paddingVertical: 12, borderBottomWidth: 1, borderBottomColor: '#EEE' },
  langText: { flex: 1, marginLeft: 12, fontSize: 14, fontWeight: 'bold' },

  // ---- Friday always-on reminder ----
  fridayBox: { borderWidth: 1, borderRadius: 14, padding: 12, marginTop: 6, marginBottom: -2 },
  fridayText: { fontSize: 12, lineHeight: 18, marginTop: 3 },

  // ---- Time picker ----
  pickerBox: { borderRadius: 16, padding: 12, marginBottom: 10, elevation: 1, alignItems: 'center' },
  pickerTitle: { fontSize: 14, fontWeight: 'bold', marginBottom: 6 },
  pickerDoneBtn: { backgroundColor: '#004D40', borderRadius: 10, paddingVertical: 10, paddingHorizontal: 36, marginTop: 6 },
  pickerDoneText: { color: '#FFF', fontWeight: 'bold', fontSize: 14 },

  // ---- Support page ----
  supportBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 20,
    padding: 16,
    marginBottom: 16,
  },
  supportBannerIcon: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: 'rgba(255,255,255,0.15)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  supportBannerTitle: { color: '#FFF', fontSize: 18, fontWeight: 'bold' },
  supportBannerSub: { color: '#D7EAE6', fontSize: 12, marginTop: 4, lineHeight: 17 },
  supportCard: {
    borderRadius: 20,
    padding: 18,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.06,
    shadowRadius: 3,
  },
  supportGreeting: { fontSize: 16, fontWeight: 'bold', lineHeight: 24, marginBottom: 12 },
  supportBody: { fontSize: 14, lineHeight: 24, marginBottom: 20 },
  bankBox: {
    borderWidth: 1,
    borderRadius: 16,
    padding: 16,
    marginBottom: 22,
  },
  bankHeaderRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 12 },
  bankHeaderText: { fontSize: 16, fontWeight: 'bold', marginLeft: 10 },
  bankLabel: { fontSize: 15, marginBottom: 8 },
  bankNumber: { fontSize: 17, fontWeight: 'bold', letterSpacing: 1 },
  bankName: { fontSize: 14, fontWeight: '600', marginBottom: 14 },
  copyBtn: {
    backgroundColor: '#004D40',
    borderRadius: 12,
    paddingVertical: 14,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  copyBtnText: { color: '#FFF', fontSize: 15, fontWeight: 'bold', marginLeft: 8 },
  supportRedText: {
    color: '#D84315',
    fontSize: 14,
    fontWeight: 'bold',
    textAlign: 'center',
    lineHeight: 24,
    marginBottom: 20,
  },
  supportClosing: {
    fontSize: 14,
    fontWeight: 'bold',
    textAlign: 'center',
    lineHeight: 24,
    marginBottom: 20,
  },
  backBtn: {
    borderRadius: 14,
    paddingVertical: 14,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 4,
  },
  backBtnText: { fontSize: 15, fontWeight: 'bold', marginLeft: 8 },

  // ---- Copyright page ----
  legalIntro: { fontSize: 15, lineHeight: 25, marginBottom: 8 },
  legalSection: { marginTop: 18 },
  legalHeading: { fontSize: 17, fontWeight: 'bold', marginBottom: 8 },
  legalBody: { fontSize: 14.5, lineHeight: 24, marginBottom: 10 },
  legalBullet: { fontSize: 14.5, lineHeight: 24, marginBottom: 6, paddingLeft: 4 },
  linkRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 10, marginTop: 2 },
  linkText: { fontSize: 14, marginLeft: 8, textDecorationLine: 'underline' },
  lastUpdated: { textAlign: 'center', color: '#999', fontSize: 12, marginTop: 28 },

  // ---- Share with a friend (QR) ----
  shareCard: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 18,
    borderWidth: 1.5,
    borderColor: '#C5A059',
    padding: 14,
    marginTop: 14,
    elevation: 2,
  },
  qrBox: {
    backgroundColor: '#FFF',
    padding: 8,
    borderRadius: 10,
  },
  shareTextWrap: { flex: 1, alignItems: 'center', paddingHorizontal: 8 },
  shareTitle: { fontSize: 15, fontWeight: 'bold', marginTop: 6 },
  shareSub: { fontSize: 12, color: '#888', marginTop: 2 },
  versionText: { textAlign: 'center', color: '#999', fontSize: 12, marginTop: 18 },

  // ---- Contact page ----
  aboutCard: {
    borderRadius: 28,
    padding: 22,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#D7ECE8',
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 4,
  },
  aboutLogoWrap: {
    width: 110,
    height: 110,
    borderRadius: 55,
    backgroundColor: '#FFF',
    borderWidth: 2,
    borderColor: '#C5A059',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 14,
  },
  aboutLogo: { width: 92, height: 92 },
  aboutName: { fontSize: 20, fontWeight: 'bold', textAlign: 'center' },
  versionBadge: {
    backgroundColor: '#FFF4D6',
    borderWidth: 1,
    borderColor: '#E8D28A',
    borderRadius: 20,
    paddingHorizontal: 18,
    paddingVertical: 7,
    marginTop: 12,
    marginBottom: 16,
  },
  versionBadgeText: { color: '#A87B00', fontWeight: 'bold', fontSize: 14 },
  aboutDesc: { fontSize: 14.5, lineHeight: 26, textAlign: 'center' },
  aboutNote: { fontSize: 12, lineHeight: 19, textAlign: 'center', color: '#999', fontStyle: 'italic', marginTop: 14 },
  contactSectionTitle: { fontSize: 19, fontWeight: 'bold', marginTop: 24, marginBottom: 8 },
  mediaHandle: { fontSize: 15, fontWeight: 'bold', marginBottom: 2 },
  mediaIntro: { fontSize: 13, marginBottom: 12 },
  mediaPill: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 30,
    paddingVertical: 16,
    paddingHorizontal: 18,
    marginBottom: 12,
    elevation: 1,
  },
  mediaLabel: { flex: 1, textAlign: 'center', fontSize: 15, fontWeight: '600' },
  devName: { fontSize: 15, fontWeight: 'bold', marginBottom: 8, marginTop: 6 },
  contactCard: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 18,
    borderWidth: 1.5,
    padding: 14,
    marginBottom: 12,
  },
  contactIconCircle: { width: 50, height: 50, borderRadius: 25, justifyContent: 'center', alignItems: 'center' },
  contactTitle: { fontSize: 16, fontWeight: 'bold' },
  contactSub: { fontSize: 12.5, marginTop: 3 },
  contactQrWrap: {
    alignSelf: 'center',
    backgroundColor: '#FFF',
    padding: 12,
    borderRadius: 16,
    marginTop: 18,
  },
});