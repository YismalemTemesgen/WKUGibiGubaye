import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { ActivityIndicator, ScrollView, Text, TouchableOpacity, View, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation, useRoute } from '@react-navigation/native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import haymanoteAbewReaderStyles from './haymanoteAbewReaderStyles';
import HAYMANOTE_MENU_ITEMS from '../data/haymanoteMenuItems';

const STORAGE_PREFIX = '@wku_gg_haymanote_reader_v2';
const SAVE_DEBOUNCE_MS = 400;
const EMPTY_TEXT = 'የዚህ አባት ጽሑፍ ገና አልተጨመረም።';

// Text wrapped in [[double brackets]] is shown in red (the source highlights divine names in red).
function renderMarked(text) {
  const value = String(text);
  if (value.indexOf('[[') === -1) return value;
  return value.split(/(\[\[.*?\]\])/g).map((part, index) =>
    part.startsWith('[[') && part.endsWith(']]') ? (
      <Text key={index} style={extraStyles.redName}>
        {part.slice(2, -2)}
      </Text>
    ) : (
      part
    )
  );
}

/**
 * Props
 *  - screenKey : unique id of the father screen (used in the storage key)
 *  - title     : default banner title
 *  - sections  : [{ id, bannerTitle?, chapterLabel?, paragraphs: string[] }]
 *  - userId    : active user id (defaults to "guest")
 */
export default function HaymanoteReaderTemplate({
  screenKey,
  title,
  sections = [],
  userId = 'guest',
}) {
  const navigation = useNavigation();
  const route = useRoute();

  const activeUserId = String(route?.params?.userId || userId || 'guest');
  const safeSections = useMemo(
    () => (Array.isArray(sections) && sections.length > 0 ? sections : [{ id: `${screenKey}_empty`, paragraphs: [] }]),
    [sections, screenKey]
  );
  const storageKey = `${STORAGE_PREFIX}:${activeUserId}:${screenKey}`;

  const [sectionIndex, setSectionIndex] = useState(0);
  const [isReady, setIsReady] = useState(false);

  const scrollRef = useRef(null);
  const stateRef = useRef({ sectionIndex: 0, scrollY: 0 });
  const pendingScrollRef = useRef(0);
  const saveTimerRef = useRef(null);
  const readyRef = useRef(false);

  const persist = useCallback(async () => {
    if (!readyRef.current) return;
    try {
      await AsyncStorage.setItem(
        storageKey,
        JSON.stringify({ ...stateRef.current, updatedAt: Date.now() })
      );
    } catch (_err) {
      // Ignore storage write errors
    }
  }, [storageKey]);

  // Restore saved position for this user + screen
  useEffect(() => {
    let active = true;
    readyRef.current = false;
    setIsReady(false);

    (async () => {
      let index = 0;
      let offset = 0;
      try {
        const raw = await AsyncStorage.getItem(storageKey);
        const saved = raw ? JSON.parse(raw) : null;
        if (Number.isInteger(saved?.sectionIndex)) {
          index = Math.max(0, Math.min(saved.sectionIndex, safeSections.length - 1));
        }
        if (Number.isFinite(saved?.scrollY)) {
          offset = Math.max(0, saved.scrollY);
        }
      } catch (_err) {
        // Ignore storage read errors
      }
      if (!active) return;
      stateRef.current = { sectionIndex: index, scrollY: offset };
      pendingScrollRef.current = offset;
      readyRef.current = true;
      setSectionIndex(index);
      setIsReady(true);
    })();

    return () => {
      active = false;
    };
  }, [storageKey, safeSections.length]);

  // Flush the latest position when leaving the screen
  useEffect(
    () => () => {
      if (saveTimerRef.current) clearTimeout(saveTimerRef.current);
      persist();
    },
    [persist]
  );

  const handleScroll = useCallback(
    (event) => {
      if (!readyRef.current) return;
      stateRef.current.scrollY = Math.max(0, Math.round(event.nativeEvent.contentOffset.y));
      if (saveTimerRef.current) clearTimeout(saveTimerRef.current);
      saveTimerRef.current = setTimeout(persist, SAVE_DEBOUNCE_MS);
    },
    [persist]
  );

  const handleContentSizeChange = useCallback(() => {
    const offset = pendingScrollRef.current;
    if (offset > 0) {
      pendingScrollRef.current = 0;
      scrollRef.current?.scrollTo({ y: offset, animated: false });
    }
  }, []);

  // Neighbouring fathers in menu order (used at the first/last section)
  const menuIndex = HAYMANOTE_MENU_ITEMS.findIndex((item) => item.routeName === route?.name);
  const prevFather = menuIndex > 0 ? HAYMANOTE_MENU_ITEMS[menuIndex - 1] : null;
  const nextFather =
    menuIndex >= 0 && menuIndex < HAYMANOTE_MENU_ITEMS.length - 1
      ? HAYMANOTE_MENU_ITEMS[menuIndex + 1]
      : null;

  const goToSection = useCallback(
    (nextIndex) => {
      stateRef.current = { sectionIndex: nextIndex, scrollY: 0 };
      pendingScrollRef.current = 0;
      setSectionIndex(nextIndex);
      persist();
    },
    [persist]
  );

  const goToFather = useCallback(
    (father) => {
      if (!father) return;
      if (saveTimerRef.current) clearTimeout(saveTimerRef.current);
      persist();
      navigation.replace(father.routeName, {
        topicId: father.id,
        title: father.title,
        userId: activeUserId,
      });
    },
    [activeUserId, navigation, persist]
  );

  const handlePrev = () => {
    if (sectionIndex > 0) goToSection(sectionIndex - 1);
    else goToFather(prevFather);
  };

  const handleNext = () => {
    if (sectionIndex < safeSections.length - 1) goToSection(sectionIndex + 1);
    else goToFather(nextFather);
  };

  const section = safeSections[Math.min(sectionIndex, safeSections.length - 1)];
  const paragraphs = Array.isArray(section?.paragraphs) ? section.paragraphs : [];
  const prevDisabled = sectionIndex === 0 && !prevFather;
  const nextDisabled = sectionIndex >= safeSections.length - 1 && !nextFather;

  return (
    <SafeAreaView style={haymanoteAbewReaderStyles.container} edges={['bottom']}>
      <View style={haymanoteAbewReaderStyles.header}>
        <Text selectable style={haymanoteAbewReaderStyles.headerTitle}>{section?.bannerTitle || title}</Text>
        {section?.chapterLabel ? (
          <Text selectable style={haymanoteAbewReaderStyles.chapterTitle}>{section.chapterLabel}</Text>
        ) : null}
      </View>

      {!isReady ? (
        <View style={extraStyles.centerBox}>
          <ActivityIndicator size="large" color="#004D40" />
        </View>
      ) : (
        <ScrollView
          key={`${screenKey}_${sectionIndex}`}
          ref={scrollRef}
          style={haymanoteAbewReaderStyles.contentContainer}
          showsVerticalScrollIndicator={false}
          scrollEventThrottle={64}
          onScroll={handleScroll}
          onContentSizeChange={handleContentSizeChange}
        >
          {paragraphs.length === 0 ? (
            <Text style={extraStyles.emptyText}>{EMPTY_TEXT}</Text>
          ) : (
            paragraphs.map((paragraph, index) => (
              <Text selectable key={`${section.id || screenKey}_${index}`} style={haymanoteAbewReaderStyles.verseText}>
                {renderMarked(paragraph)}
              </Text>
            ))
          )}
        </ScrollView>
      )}

      <View style={haymanoteAbewReaderStyles.buttonContainer}>
        <TouchableOpacity
          style={[haymanoteAbewReaderStyles.button, prevDisabled && haymanoteAbewReaderStyles.disabledButton]}
          onPress={handlePrev}
          disabled={prevDisabled}
        >
          <Text style={haymanoteAbewReaderStyles.buttonText}>‹ ቀደመ (Prev)</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[haymanoteAbewReaderStyles.button, nextDisabled && haymanoteAbewReaderStyles.disabledButton]}
          onPress={handleNext}
          disabled={nextDisabled}
        >
          <Text style={haymanoteAbewReaderStyles.buttonText}>ቀጣይ (Next) ›</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const extraStyles = StyleSheet.create({
  centerBox: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  redName: {
    color: '#D32F2F',
  },
  emptyText: {
    fontSize: 15,
    lineHeight: 26,
    color: '#6B7280',
    textAlign: 'center',
    marginTop: 24,
  },
});
