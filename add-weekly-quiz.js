// Run from the project folder: node add-weekly-quiz.js
const fs = require('fs');

const source = fs.readFileSync('App.js', 'utf8');
const eol = source.includes('\r\n') ? '\r\n' : '\n';
let code = source.replace(/\r\n/g, '\n');

if (code.includes('WeeklyQuizScreen')) {
  console.log('App.js already has the weekly quiz. Nothing changed.');
  process.exit(0);
}

function replaceOnce(anchor, replacement) {
  if (code.split(anchor).length !== 2) {
    console.error('Stopped, App.js not changed. Expected exactly one: ' + anchor);
    process.exit(1);
  }
  code = code.replace(anchor, () => replacement);
}

// 1. Imports
const stack = 'const Stack = createNativeStackNavigator();';
replaceOnce(stack,
  "import WeeklyQuizScreen from './screens/WeeklyQuizScreen';\n" +
  "import QuizPlayScreen from './screens/QuizPlayScreen';\n" + stack);

// 2. Home card
const menu = 'const menuItems = [';
replaceOnce(menu,
  menu + "\n  { id: '15', title: 'የሳምንቱ መንፈሳዊ ጥያቄዎች', icon: 'head-question-outline', screen: 'WeeklyQuiz' },");

// 3. Navigation from the card
const about = "if (screen === 'About') {";
replaceOnce(about,
  "if (screen === 'WeeklyQuiz') {\n      navigation.navigate('WeeklyQuiz');\n    } else " + about);

// 4. Routes
const route = '<Stack.Screen name="About" component={AboutScreen}';
replaceOnce(route,
  '<Stack.Screen name="WeeklyQuiz" component={WeeklyQuizScreen} options={{ title: \'የሳምንቱ መንፈሳዊ ጥያቄዎች\' }} />\n' +
  '          <Stack.Screen name="QuizPlay" component={QuizPlayScreen} options={({ route }) => ({ title: `ክፍል ${route.params.partNumber}` })} />\n' +
  '          ' + route);

fs.writeFileSync('App.backup.js', source);
fs.writeFileSync('App.js', code.replace(/\n/g, eol));
console.log('App.js updated. The old version is in App.backup.js.');