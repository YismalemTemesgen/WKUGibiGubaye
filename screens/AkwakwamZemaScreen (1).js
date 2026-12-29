import React, { useState } from 'react';
import {
  ActivityIndicator,
  Alert,
  ImageBackground,
  Linking,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { getAbnetBackground } from '../data/abnetBackgrounds';
import { akwakwamZemaBooks } from '../data/akwakwamZemaBooks';

export default function AkwakwamZemaScreen() {
  const [loadingId, setLoadingId] = useState(null);

  const handleOpenBook = async (book) => {
    if (book.url && book.url.trim().length > 0) {
      try {
        await Linking.openURL(book.url.trim());
      } catch (_err) {
        Alert.alert('ስህተት', 'ሊንኩን መክፈት አልተቻለም። እባክዎ የኢንተርኔት ግንኙነትዎን ያረጋግጡ።');
      }
      return;
    }

    if (book.asset) {
      setLoadingId(book.id);
      try {
        const { Asset } = require('expo-asset');
        const Sharing = require('expo-sharing');
        const asset = Asset.fromModule(book.asset);
        await asset.downloadAsync();
        const localUri = asset.localUri || asset.uri;
        if (await Sharing.isAvailableAsync()) {
          await Sharing.shareAsync(localUri, {
            mimeType: 'application/pdf',
            dialogTitle: book.title,
          });
        } else {
          await Linking.openURL(localUri);
        }
      } catch (_err) {
        Alert.alert(
          'ማሳሰቢያ',
          'Local PDF ለመክፈት `expo-asset` እና `expo-sharing` መጫናቸውን ያረጋግጡ።'
        );
      } finally {
        setLoadingId(null);
      }
      return;
    }

    Alert.alert(
      book.title,
      `ይህን መጽሐፍ ለመክፈት በ data/akwakwamZemaBooks.js ውስጥ የ"${book.title}" ሊንክ (url) ወይም assets/zema/${book.fileName} ያስገቡ።`
    );
  };

  // downloadUrl ካለ ፋይሉን ያወርዳል፤ ከሌለ መጽሐፉን ይከፍታል
  const handleDownload = async (book) => {
    if (!book.downloadUrl) {
      handleOpenBook(book);
      return;
    }
    try {
      await Linking.openURL(book.downloadUrl.trim());
    } catch (_err) {
      Alert.alert('ስህተት', 'ፋይሉን ማውረድ አልተቻለም።');
    }
  };

  return (
    <SafeAreaView style={styles.container} edges={['bottom', 'left', 'right']}>
      <ImageBackground source={getAbnetBackground(3)} style={styles.bgImage} resizeMode="cover">
        <View style={styles.bgOverlay}>
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <Text style={styles.subtitle}>የአቋቋም ዜማ መጻሕፍት (PDF)</Text>

        {akwakwamZemaBooks.map((book, index) => {
          const isLoading = loadingId === book.id;
          return (
            <TouchableOpacity
              key={book.id}
              activeOpacity={0.8}
              style={styles.card}
              onPress={() => handleOpenBook(book)}
              disabled={isLoading}
              accessibilityRole="button"
            >
              <View style={styles.iconCircle}>
                <MaterialCommunityIcons name="file-pdf-box" size={26} color="#8B261D" />
              </View>
              <View style={styles.textWrap}>
                <Text style={styles.cardTitle}>{book.title}</Text>
                {!!book.subtitle && <Text style={styles.cardSubtitle}>{book.subtitle}</Text>}
              </View>
              <View style={styles.badge}>
                <Text style={styles.badgeText}>{index + 1}</Text>
              </View>
              {isLoading ? (
                <ActivityIndicator size="small" color="#004D40" />
              ) : (
                <View style={{ flexDirection: 'row' }}>
                <TouchableOpacity
                  onPress={() => handleOpenBook(book)}
                  accessibilityLabel={`${book.title} ተመልከት`}
                  hitSlop={8}
                  style={{ marginRight: 18 }}
                >
                  <MaterialCommunityIcons name="eye-outline" size={26} color="#004D40" />
                </TouchableOpacity>
                <TouchableOpacity
                  onPress={() => handleDownload(book)}
                  accessibilityLabel={`${book.title} አውርድ`}
                  hitSlop={10}
                >
                  <MaterialCommunityIcons name="download" size={26} color="#004D40" />
                </TouchableOpacity>
                </View>
              )}
            </TouchableOpacity>
          );
        })}
      </ScrollView>
        </View>
      </ImageBackground>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FAF8F5',
  },
  bgImage: {
    flex: 1,
  },
  bgOverlay: {
    flex: 1,
    backgroundColor: 'rgba(250, 248, 245, 0.78)',
  },
  content: {
    padding: 16,
    paddingBottom: 36,
  },
  subtitle: {
    fontSize: 14,
    color: '#4F6661',
    marginBottom: 14,
    marginHorizontal: 2,
  },
  card: {
    backgroundColor: 'rgba(255, 255, 255, 0.93)',
    borderRadius: 14,
    padding: 15,
    marginBottom: 12,
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#E5E9E6',
    borderLeftWidth: 4,
    borderLeftColor: '#004D40',
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.06,
    shadowRadius: 3,
  },
  iconCircle: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: '#FDECEA',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 13,
  },
  textWrap: {
    flex: 1,
    marginRight: 8,
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#1A2421',
  },
  cardSubtitle: {
    fontSize: 12,
    color: '#5F716C',
    marginTop: 3,
  },
  badge: {
    width: 26,
    height: 26,
    borderRadius: 13,
    backgroundColor: '#E8F3F1',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 8,
  },
  badgeText: {
    fontSize: 12,
    fontWeight: 'bold',
    color: '#004D40',
  },
});
