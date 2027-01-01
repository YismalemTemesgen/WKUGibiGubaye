import { useEffect, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { qaSupabase as supabase } from '../qaSupabase';

export function useBibleContent(table, bookId) {
  const [items, setItems] = useState(null); // null = nothing loaded yet
  const [failed, setFailed] = useState(false);
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    let active = true;
    const key = `bible:${table}:${bookId}`;
    setItems(null);
    setFailed(false);

    (async () => {
      // 1. Show the saved copy first
      try {
        const saved = await AsyncStorage.getItem(key);
        if (saved && active) setItems(JSON.parse(saved));
      } catch (e) {
        console.warn('Cache read failed', e);
      }

      // 2. Then get the latest from Supabase
      const { data, error } = await supabase
        .from(table)
        .select('*')
        .eq('book_id', bookId)
        .eq('published', true)
        .order('sort')
        .order('id');

      if (!active) return;
      if (error) {
        console.warn('Supabase error', error.message);
        setFailed(true);
        return;
      }
      setItems(data);
      AsyncStorage.setItem(key, JSON.stringify(data)).catch(() => {});
    })();

    return () => {
      active = false;
    };
  }, [table, bookId, attempt]);

  return { items, failed, reload: () => setAttempt((n) => n + 1) };
}