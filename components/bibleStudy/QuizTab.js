import React, { useState } from 'react';
import { TouchableOpacity, View, Text } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useTheme, themedCreate, tc } from '../../ThemeContext';
import quiz from '../../data/bibleStudy/quiz.json';

const LETTERS = ['ሀ', 'ለ', 'ሐ', 'መ'];

// Makes "ኦሪት ዘጸአት" and "ኦሪት ዘፀአት" (and similar spellings) match.
const normalize = (name) =>
  name
    .replace(/ኦሪት|መጽሐፈ|ትንቢተ|ወልደ\s*ነዌ/g, '')
    .replace(/ሣ/g, 'ሳ')
    .replace(/አንደኛ|፩ኛ|1ኛ|ቀዳማዊ/g, '1')
    .replace(/ሁለተኛ|፪ኛ|2ኛ|ካልዕ|ካልእ/g, '2')
    .replace(/ሦስተኛ|ሶስተኛ|፫ኛ|3ኛ/g, '3')
    .replace(/[ሐኀሃሓኃ]/g, 'ሀ')
    .replace(/[ሑኁኍ]/g, 'ሁ')
    .replace(/ሠ/g, 'ሰ')
    .replace(/ሦ/g, 'ሶ')
    .replace(/[ዐዓኣ]/g, 'አ')
    .replace(/ፀ/g, 'ጸ')
    .replace(/[ቊቍ]/g, 'ቁ')
    .replace(/[\s፣፡።.]/g, '')
    .replace(/^(.*?)([123])(.*)$/, '$2$1$3'); // number first, wherever it was written

const findQuestions = (bookName) => {
  const key = normalize(bookName);
  const section = quiz.sections.find((s) => s.books.some((b) => normalize(b) === key));
  return section ? section.questions : [];
};

export default function QuizTab({ bookName }) {
  useTheme(); // re-render when the theme changes
  const questions = findQuestions(bookName);
  const [index, setIndex] = useState(0);
  const [picked, setPicked] = useState(null);
  const [score, setScore] = useState(0);
  const [done, setDone] = useState(false);

  if (questions.length === 0) {
    return (
      <View style={styles.card}>
        <MaterialCommunityIcons name="clock-outline" size={30} color={tc('#004D40')} style={styles.center} />
        <Text style={styles.info}>በቅርብ ቀን ይዘጋጃል!</Text>
      </View>
    );
  }

  const restart = () => {
    setIndex(0);
    setPicked(null);
    setScore(0);
    setDone(false);
  };

  if (done) {
    return (
      <View style={styles.card}>
        <MaterialCommunityIcons name="trophy-outline" size={40} color="#D4A82C" style={styles.center} />
        <Text style={styles.score}>{score} / {questions.length}</Text>
        <Text style={styles.info}>ፈተናውን ጨርሰዋል!</Text>
        <TouchableOpacity style={styles.button} onPress={restart} accessibilityRole="button">
          <Text style={styles.buttonText}>እንደገና ይሞክሩ</Text>
        </TouchableOpacity>
      </View>
    );
  }

  const item = questions[index];
  const answered = picked !== null;
  const isLast = index === questions.length - 1;

  const choose = (i) => {
    setPicked(i);
    if (i === item.answer) setScore((s) => s + 1);
  };

  const next = () => {
    if (isLast) {
      setDone(true);
      return;
    }
    setIndex(index + 1);
    setPicked(null);
  };

  return (
    <View>
      <View style={styles.card}>
        <Text style={styles.progress}>
          ጥያቄ {index + 1} / {questions.length}   •   ውጤት {score}
        </Text>
        <Text style={styles.question}>{item.q}</Text>

        {item.options.map((option, i) => {
          const correct = answered && i === item.answer;
          const wrong = answered && i === picked && i !== item.answer;
          return (
            <TouchableOpacity
              key={`${item.id}-${i}`}
              style={[styles.option, correct && styles.correct, wrong && styles.wrong]}
              onPress={() => choose(i)}
              disabled={answered}
              accessibilityRole="button"
            >
              <Text style={styles.letter}>{LETTERS[i]}.</Text>
              <Text style={styles.optionText}>{option}</Text>
              {correct && <MaterialCommunityIcons name="check-circle" size={22} color="#2E7D32" />}
              {wrong && <MaterialCommunityIcons name="close-circle" size={22} color="#C62828" />}
            </TouchableOpacity>
          );
        })}

        {answered && (
          <TouchableOpacity style={styles.button} onPress={next} accessibilityRole="button">
            <Text style={styles.buttonText}>{isLast ? 'ውጤቱን ይመልከቱ' : 'ቀጣይ ጥያቄ'}</Text>
          </TouchableOpacity>
        )}
      </View>
      <Text style={styles.source}>{quiz.source}</Text>
    </View>
  );
}

const styles = themedCreate({
  card: { backgroundColor: '#FFFFFF', borderRadius: 18, padding: 18 },
  center: { alignSelf: 'center' },
  info: { fontSize: 15, color: '#4F6661', marginTop: 10, textAlign: 'center' },
  score: { fontSize: 32, fontWeight: '800', color: '#111111', textAlign: 'center', marginTop: 10 },
  progress: { fontSize: 13, color: '#4F6661', marginBottom: 10 },
  question: { fontSize: 16, fontWeight: '800', lineHeight: 26, color: '#111111', marginBottom: 14 },
  option: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: '#E4F2F1',
    borderRadius: 14,
    padding: 12,
    marginBottom: 10,
  },
  correct: { borderColor: '#2E7D32' },
  wrong: { borderColor: '#C62828' },
  letter: { fontSize: 15, fontWeight: '800', color: '#111111', marginRight: 8 },
  optionText: { flex: 1, fontSize: 15, lineHeight: 23, color: '#111111', marginRight: 6 },
  button: {
    backgroundColor: '#004D40',
    borderRadius: 14,
    paddingVertical: 13,
    alignItems: 'center',
    marginTop: 8,
  },
  buttonText: { color: '#FFFFFF', fontSize: 15, fontWeight: '800' },
  source: { fontSize: 12, color: '#4F6661', textAlign: 'center', marginTop: 12 },
});