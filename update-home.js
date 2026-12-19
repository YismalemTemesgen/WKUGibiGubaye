// Run from the project root:  node update-home.js
// Updates App.js in place: new HomeScreen + new styles. Everything else (imports, routes) is untouched.
// A backup is saved as App.js.bak first.
const fs = require('fs');

const FILE = 'App.js';
if (!fs.existsSync(FILE)) {
  console.error('App.js not found. Run this from the project root (WKUGibiGubaye).');
  process.exit(1);
}

let src = fs.readFileSync(FILE, 'utf8');
const hasBom = src.charCodeAt(0) === 0xfeff;
if (hasBom) src = src.slice(1);
const eol = src.includes('\r\n') ? '\r\n' : '\n';
src = src.replace(/\r\n/g, '\n');

const NEW_HOME = String.raw`function HomeScreen({ navigation, userId }) {
  // Dark mode comes from the shared theme context
  const { isDarkMode, setIsDarkMode } = useTheme();
  const [modalVisible, setModalVisible] = useState(false);

  const dynamicStyles = {
    bgContainer: isDarkMode ? '#121212' : '#FAF9F6',
    cardBg: isDarkMode ? '#1E1E1E' : '#FFF',
    textColor: isDarkMode ? '#FFF' : '#111',
    iconCircleBg: isDarkMode ? '#2A3A38' : '#E0F2F1',
    iconColor: isDarkMode ? '#80CBC4' : '#004D40',
  };

  const handlePress = (screen, title) => {
    if (screen === 'About') {
      navigation.navigate('About', { userId });
    } else if (screen === 'Register') {
      navigation.navigate('Register', { userId });
    } else if (screen === 'CaseForm') {
      navigation.navigate('CaseForm', { userId });
    } else if (screen === 'Support') {
      navigation.navigate('Support', { userId });
    } else if (screen === 'Feedback') {
      navigation.navigate('Feedback', { userId });
    } else if (screen === 'HaymanoteAbew') {
      navigation.navigate('HaymanoteAbew', { userId });
    } else if (screen === 'OrthodoxAnswers') {
      navigation.navigate('OrthodoxAnswers', { userId });
    } else if (screen === 'Books') {
      navigation.navigate('BasicTeachings', { userId });
    } else if (screen === 'Departments') {
      navigation.navigate('Departments', { userId });
    } else if (screen === 'Announcements') {
      navigation.navigate('Announcements', { userId });
    } else if (screen === 'AboutMahibereKidusan') {
      navigation.navigate('AboutMahibereKidusan');
    } else if (screen === 'Hymns') {
      navigation.navigate('Hymns', { userId });
    } else if (screen === 'Abnet') {
      navigation.navigate('AbnetMenu', { userId });
    } else if (screen === 'MelkeaIyesus') {
      navigation.navigate('MelkeaIyesus', { userId });
    } else if (screen === 'MelkeaMariam') {
      navigation.navigate('MelkeaMariam', { userId });
    } else if (screen === 'AnqetseBirhan') {
      navigation.navigate('AnqetseBirhan', { userId });
    } else if (screen === 'WudasieMariam') {
      navigation.navigate('WudasieMariam', { userId });
    } else {
      alert(title + ' ገጽ በቅርብ ቀን ይዘጋጃል!');
    }
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: dynamicStyles.bgContainer }]} edges={['top', 'left', 'right']}>
      <StatusBar barStyle="light-content" backgroundColor="#004D40" />

      {/* Top Header Bar */}
      <View style={styles.headerBar}>
        <TouchableOpacity style={styles.menuButton} onPress={() => setModalVisible(true)}>
          <MaterialCommunityIcons name="menu" size={28} color="#FFF" />
        </TouchableOpacity>
        <Text style={styles.headerBarTitle}>ወልቂጤ ዩኒቨርሲቲ ግቢ ጉባኤ</Text>
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Welcome Banner */}
        <View style={styles.welcomeBanner}>
          <Image
            source={require('./assets/abune-melketsedek.jpg')}
            style={styles.bgImageAbsolute}
            resizeMode="cover"
          />

          <View style={styles.bannerContent}>
            <View style={styles.logoWrapper}>
              <Image
                source={require('./assets/wku-logo.jpg')}
                style={styles.logoImage}
                resizeMode="contain"
              />
            </View>

            <Text style={styles.amharicWelcome}>ወልቂጤ ዩኒቨርሲቲ ግቢ ጉባኤ</Text>

            <Text style={styles.englishWelcome}>
              WELCOME TO WOLKITE UNIVERSITY GIBI GUBAYE SERVICE
            </Text>
          </View>
        </View>

        {/* Grid Container */}
        <View style={styles.patternContainer}>
          <View style={styles.gridContainer}>
            {menuItems.map((item) => (
              <TouchableOpacity
                key={item.id}
                style={[styles.cardHalf, { backgroundColor: dynamicStyles.cardBg }]}
                activeOpacity={0.7}
                onPress={() => handlePress(item.screen, item.title)}
              >
                <View style={[styles.iconContainer, { backgroundColor: dynamicStyles.iconCircleBg }]}>
                  <MaterialCommunityIcons name={item.icon} size={28} color={dynamicStyles.iconColor} />
                </View>
                <Text style={[styles.cardTitle, { color: dynamicStyles.textColor }]} numberOfLines={2}>
                  {item.title}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>
      </ScrollView>

      <SettingsModal
        visible={modalVisible}
        onClose={() => setModalVisible(false)}
        isDarkMode={isDarkMode}
        setIsDarkMode={setIsDarkMode}
      />
    </SafeAreaView>
  );
}

`;

const NEW_STYLES = String.raw`const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FAF9F6',
  },
  headerBar: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#004D40',
    paddingHorizontal: 14,
    paddingVertical: 14,
  },
  menuButton: {
    width: 40,
    height: 40,
    borderRadius: 12,
    backgroundColor: 'rgba(255, 255, 255, 0.15)',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  headerBarTitle: {
    color: '#FFF',
    fontSize: 20,
    fontWeight: 'bold',
  },
  welcomeBanner: {
    height: 285,
    overflow: 'hidden',
    justifyContent: 'flex-end',
  },
  // Pinned to the top so the face stays visible
  bgImageAbsolute: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: 460,
  },
  bannerContent: {
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingBottom: 14,
  },
  logoWrapper: {
    width: 84,
    height: 84,
    borderRadius: 42,
    backgroundColor: '#FFF',
    borderWidth: 3,
    borderColor: '#FFF',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 8,
    overflow: 'hidden',
  },
  logoImage: {
    width: 78,
    height: 78,
  },
  amharicWelcome: {
    color: '#FFF',
    fontSize: 25,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 2,
    textShadowColor: 'rgba(0, 0, 0, 0.9)',
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 6,
  },
  englishWelcome: {
    color: '#FFD600',
    fontSize: 12,
    fontWeight: 'bold',
    textAlign: 'center',
    letterSpacing: 0.4,
    textShadowColor: 'rgba(0, 0, 0, 0.9)',
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 5,
  },
  patternContainer: {
    padding: 14,
  },
  gridContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  cardHalf: {
    width: '48.5%',
    minHeight: 132,
    borderRadius: 20,
    paddingVertical: 18,
    paddingHorizontal: 12,
    marginBottom: 14,
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  iconContainer: {
    width: 52,
    height: 52,
    borderRadius: 26,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 10,
  },
  cardTitle: {
    fontSize: 14,
    fontWeight: '600',
    textAlign: 'center',
  },
});
`;

const homeStart = src.indexOf('function HomeScreen(');
const navStart = src.indexOf('function AppNavigator()');
const stylesStart = src.indexOf('const styles = StyleSheet.create({');

if (homeStart === -1 || navStart === -1 || stylesStart === -1 || !(homeStart < navStart && navStart < stylesStart)) {
  console.error('Could not find HomeScreen / AppNavigator / styles in App.js. Nothing was changed.');
  process.exit(1);
}

fs.writeFileSync('App.js.bak', (hasBom ? '\ufeff' : '') + src.replace(/\n/g, eol), 'utf8');

let out = src.slice(0, homeStart) + NEW_HOME + src.slice(navStart, stylesStart) + NEW_STYLES;
out = out.replace(/\n/g, eol);
fs.writeFileSync(FILE, (hasBom ? '\ufeff' : '') + out, 'utf8');

console.log('Done. App.js updated (backup: App.js.bak).');