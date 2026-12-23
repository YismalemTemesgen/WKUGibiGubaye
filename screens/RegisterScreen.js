import React, { useState, useEffect } from 'react';
import { View, Text, TouchableOpacity, Keyboard } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { themedCreate } from '../ThemeContext';
import MemberForm from '../components/register/MemberForm';
import BegenaForm from '../components/register/BegenaForm';

const TABS = [
  { key: 'member', label: 'ለአባላት ምዝገባ' },
  { key: 'begena', label: 'ለበገና ምዝገባ' },
];

export default function RegisterScreen({ navigation }) {
  const [activeTab, setActiveTab] = useState('member');
  const [busy, setBusy] = useState({ member: false, begena: false });
  const [keyboardOpen, setKeyboardOpen] = useState(false);
  const insets = useSafeAreaInsets();

  useEffect(() => {
    const show = Keyboard.addListener('keyboardDidShow', () => setKeyboardOpen(true));
    const hide = Keyboard.addListener('keyboardDidHide', () => setKeyboardOpen(false));
    return () => {
      show.remove();
      hide.remove();
    };
  }, []);

  const switchTab = (key) => {
    Keyboard.dismiss();
    setActiveTab(key);
  };

  return (
    <View style={styles.screen}>
      {/* ሁለቱም ፎርሞች mounted ይቆያሉ፤ ስለዚህ የተጻፈው አይጠፋም */}
      <View style={[styles.page, activeTab !== 'member' && styles.hidden]}>
        <MemberForm navigation={navigation} onBusyChange={(v) => setBusy((b) => ({ ...b, member: v }))} />
      </View>
      <View style={[styles.page, activeTab !== 'begena' && styles.hidden]}>
        <BegenaForm navigation={navigation} onBusyChange={(v) => setBusy((b) => ({ ...b, begena: v }))} />
      </View>

      {!keyboardOpen && (
        <View style={[styles.bar, { paddingBottom: insets.bottom + 8 }]}>
          <View style={styles.track}>
            {TABS.map((t) => {
              const selected = activeTab === t.key;
              return (
                <TouchableOpacity
                  key={t.key}
                  style={[styles.tab, selected && styles.tabActive]}
                  onPress={() => switchTab(t.key)}
                  disabled={busy.member || busy.begena}
                  accessibilityRole="tab"
                  accessibilityState={{ selected }}
                >
                  <Text style={[styles.tabText, selected && styles.tabTextActive]}>{t.label}</Text>
                </TouchableOpacity>
              );
            })}
          </View>
        </View>
      )}
    </View>
  );
}

const styles = themedCreate({
  screen: { flex: 1, backgroundColor: '#FAF9F6' },
  page: { flex: 1 },
  hidden: { display: 'none' },
  bar: { paddingHorizontal: 16, paddingTop: 8, backgroundColor: '#FFFFFF', borderTopWidth: 1, borderColor: '#E8DFC8' },
  track: { flexDirection: 'row', backgroundColor: '#F0F0F0', borderRadius: 24, padding: 4 },
  tab: { flex: 1, alignItems: 'center', paddingVertical: 11, borderRadius: 20 },
  tabActive: { backgroundColor: '#004D40' },
  tabText: { fontSize: 13, fontWeight: 'bold', color: '#444' },
  tabTextActive: { color: '#FFFFFF' },
});