// TEMPORARY styles: replace with your original file if you find it.
import { StyleSheet } from 'react-native';

export default StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F7F6F2' },
  header: { padding: 16, backgroundColor: '#004D40', alignItems: 'center' },
  headerTitle: { color: '#fff', fontSize: 18, fontWeight: '700', textAlign: 'center' },
  chapterTitle: { color: '#fff', fontSize: 14, marginTop: 4 },
  contentContainer: { flex: 1, paddingHorizontal: 18 },
  verseText: { fontSize: 16, lineHeight: 28, color: '#202624', marginTop: 12 },
  buttonContainer: { flexDirection: 'row', justifyContent: 'space-between', padding: 12 },
  button: { backgroundColor: '#004D40', borderRadius: 10, paddingVertical: 12, paddingHorizontal: 18 },
  disabledButton: { opacity: 0.4 },
  buttonText: { color: '#fff', fontWeight: '600' },
});
