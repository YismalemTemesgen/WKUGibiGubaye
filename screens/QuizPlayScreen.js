import React, { useMemo, useState } from 'react';
import { ScrollView, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { useTheme } from '../ThemeContext';
import { WEEKLY_QUIZ_SEED } from '../data/weeklyQuizSeed';

const LETTERS = ['ሀ', 'ለ', 'ሐ', 'መ'];

function shuffle(list) {
  const copy = [...list];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export default function QuizPlayScreen({ route, navigation }) {
  const { isDarkMode } = useTheme();
  const card = isDarkMode ? '#1E1E1E' : '#FFF';
  const text = isDarkMode ? '#FFF' : '#111';
  const part = WEEKLY_QUIZ_SEED.find((p) => p.partNumber === route.params.partNumber);

  const [attempt, setAttempt] = useState(0);
  const [index, setIndex] = useState(0);
  const [picked, setPicked] = useState(null);
  const [score, setScore] = useState(0);

  // New option order on each attempt
  const questions = useMemo(
    () => part.questions.map((item) => ({
      question: item.question,
      correct: item.options[item.correctIndex],
      options: shuffle(item.options),
    })),
    [part, attempt]
  );

  const button = (label, onPress) => (
    <TouchableOpacity style={styles.button} onPress={onPress}>
      <Text style={styles.buttonText}>{label}</Text>
    </TouchableOpacity>
  );

  if (index >= questions.length) {
    return (
      <ScrollView contentContainerStyle={styles.page}>
        <Text style={[styles.score, { color: text }]}>{score} / {questions.length}</Text>
        {button('እንደገና ሞክር', () => { setIndex(0); setScore(0); setPicked(null); setAttempt(attempt + 1); })}
        {button('ወደ ክፍሎች', () => navigation.goBack())}
      </ScrollView>
    );
  }

  const current = questions[index];

  const choose = (option) => {
    setPicked(option);
    if (option === current.correct) setScore(score + 1);
  };

  return (
    <ScrollView contentContainerStyle={styles.page}>
      <Text style={{ color: text }}>{index + 1} / {questions.length}</Text>
      <Text style={[styles.question, { color: text }]}>{current.question}</Text>
      {current.options.map((option, i) => {
        const isCorrect = picked !== null && option === current.correct;
        const isWrong = option === picked && option !== current.correct;
        return (
          <TouchableOpacity
            key={option}
            disabled={picked !== null}
            onPress={() => choose(option)}
            style={[styles.option, { backgroundColor: card }, isCorrect && styles.correct, isWrong && styles.wrong]}
          >
            <Text style={{ fontSize: 16, color: isCorrect || isWrong ? '#FFF' : text }}>
              {LETTERS[i]}. {option}{isCorrect ? '  ✓' : isWrong ? '  ✗' : ''}
            </Text>
          </TouchableOpacity>
        );
      })}
      {picked !== null && button('ቀጣይ', () => { setPicked(null); setIndex(index + 1); })}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  page: { padding: 16, paddingBottom: 48 },
  question: { fontSize: 18, fontWeight: '700', lineHeight: 28, marginVertical: 16 },
  option: { borderRadius: 14, padding: 16, marginBottom: 10, elevation: 2 },
  correct: { backgroundColor: '#2E7D32' },
  wrong: { backgroundColor: '#C62828' },
  button: { backgroundColor: '#004D40', borderRadius: 14, padding: 15, alignItems: 'center', marginTop: 12 },
  buttonText: { color: '#FFF', fontSize: 16, fontWeight: '700' },
  score: { fontSize: 44, fontWeight: '800', textAlign: 'center', marginVertical: 32 },
});