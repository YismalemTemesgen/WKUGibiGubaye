import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  FlatList,
  ActivityIndicator,
  StyleSheet,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { qaSupabase as supabase } from "../qaSupabase";
import { themedCreate, tc } from '../ThemeContext';

export default function AnnouncementsScreen() {
  const [announcements, setAnnouncements] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  const load = async () => {
    const { data, error } = await supabase
      .from("announcements")
      .select("*")
      .eq("deleted", false)
      .order("created_at", { ascending: false })
      .limit(50);

    if (error) console.warn("Announcements:", error.message);
    else setAnnouncements(data);
    setError(!!error);
    setLoading(false);
  };

  useEffect(() => {
    load();
  }, []);

  const onRefresh = () => {
    setLoading(true);
    load();
  };

  const formatDate = (value) => {
    if (!value) return "";
    const date = new Date(value);
    if (isNaN(date.getTime())) return "";
    return date.toLocaleString();
  };

  const renderItem = ({ item }) => (
    <View style={styles.card}>
      <View style={styles.cardHeader}>
        <Text style={styles.badge}>
          {item.urgent ? "አስቸኳይ" : "ማስታወቂያ"}
        </Text>
        <Text style={styles.date}>{formatDate(item.created_at)}</Text>
      </View>

      {item.title ? <Text style={styles.title}>{item.title}</Text> : null}
      {item.body ? <Text style={styles.body}>{item.body}</Text> : null}
    </View>
  );

  if (loading && announcements.length === 0) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color={tc('#004D40')} />
        <Text style={styles.loadingText}>ማስታወቂያዎችን በመጫን ላይ...</Text>
      </View>
    );
  }

  return (
    <SafeAreaView style={styles.container} edges={["bottom", "left", "right"]}>
      <Text style={styles.header}>የግቢ ጉባኤ ማስታወቂያዎች</Text>
      <FlatList
        data={announcements}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        contentContainerStyle={styles.listContent}
        refreshing={loading}
        onRefresh={onRefresh}
        ListEmptyComponent={
          <Text style={styles.emptyText}>
            {error
              ? "መጫን አልተቻለም። ለመሞከር ወደታች ይሳቡ።"
              : "እስካሁን ምንም ማስታወቂያ የለም።"}
          </Text>
        }
      />
    </SafeAreaView>
  );
}

const styles = themedCreate({
  container: {
    flex: 1,
    backgroundColor: "#F3F4F6",
  },
  center: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#F3F4F6",
  },
  loadingText: {
    marginTop: 10,
    fontSize: 15,
    color: "#4B5563",
  },
  header: {
    fontSize: 22,
    fontWeight: "bold",
    color: "#111827",
    paddingHorizontal: 16,
    paddingTop: 16,
    paddingBottom: 10,
  },
  listContent: {
    flexGrow: 1,
    paddingHorizontal: 16,
    paddingBottom: 24,
  },
  card: {
    backgroundColor: "#FFFFFF",
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    elevation: 2,
    shadowColor: "#000",
    shadowOpacity: 0.08,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 2 },
  },
  cardHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 8,
  },
  badge: {
    backgroundColor: "#E0F2F1",
    color: "#004D40",
    fontSize: 12,
    fontWeight: "600",
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 6,
  },
  date: {
    fontSize: 12,
    color: "#6B7280",
  },
  title: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#1F2937",
    marginBottom: 6,
  },
  body: {
    fontSize: 14,
    color: "#374151",
    lineHeight: 20,
  },
  emptyText: {
    textAlign: "center",
    marginTop: 40,
    fontSize: 15,
    color: "#6B7280",
  },
});