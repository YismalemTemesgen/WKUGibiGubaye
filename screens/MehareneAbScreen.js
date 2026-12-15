import React, { useState } from 'react';
import { StyleSheet, Text, View, ScrollView, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { themedCreate } from '../ThemeContext';

// Colors (dark teal background with gold text)
const BG = '#0F3340';
const BAR = '#0A222B';
const GOLD = '#F2D58A';

// Text shown in the footer of every slide (change it to your own group name if you like)
const FOOTER_TEXT = 'ወልቂጤ ዩኒቨርሲቲ ግቢ ጉባኤ';

const LABEL_ALT = 'በቀኝ እና በግራ (በቀብብል)';

// "መሐረነ አብ / ተሣሃለነ ወልድ / መንፈስ ቅዱስ" — repeated 3 times in the prayer
const CYCLE = [
  {
    label: LABEL_ALT,
    pairs: [
      { geez: 'መሐረነ አብ', amharic: 'አብ ሆይ! ማረን' },
      { geez: 'ሃሌ ሉያ', amharic: 'ሃሌ ሉያ' },
    ],
  },
  {
    label: LABEL_ALT,
    pairs: [
      { geez: 'ተሣሃለነ ወልድ', amharic: 'ወልድ ሆይ! ማረን' },
      { geez: 'ሃሌ ሉያ', amharic: 'ሃሌ ሉያ' },
    ],
  },
  {
    label: LABEL_ALT,
    pairs: [{ geez: 'መንፈስ ቅዱስ መሐሪ ተዘከረነ በሣህልከ', amharic: 'መሐሪ መንፈስ ቅዱስ ሆይ! በይቅርታህ አስበን።' }],
  },
];

// Each slide: one or more { geez, amharic } pairs
const SLIDES = [
  // ---------- መግቢያ (መሪ እና ተመሪ) ----------
  {
    label: 'መሪ እና ተመሪ (በመቀባበል)',
    lines: [
      { text: 'ሃሌ ሉያ፤' },
      { text: 'ዘበእንቲአሃ ለቤተ ክርስቲያን፤' },
      { text: 'ተጻፋዕከ በውስተ ዓውድ፤' },
      { text: 'ከመ ትቀድሳ በደምከ ክቡር።' },
    ],
  },
  {
    label: 'በኅብረት',
    pairs: [
      { geez: 'ሃሌ ሉያ', amharic: 'ቅድመ አለም የነበረ፤አሁንም ያለ፤ድኅረ ዓለም የሚኖር' },
      { geez: 'ዘበእንቲአሃ ለቤተ ክርስቲያን', amharic: 'ለቤተ ክርስቲያን ስትል' },
    ],
  },
  {
    label: 'በኅብረት',
    pairs: [
      { geez: 'ተጻፋዕከ በውስተ ዓውድ', amharic: 'በአደባባይ በጥፊ የተመታህ' },
      { geez: 'ከመ ትቀድሳ በደምከ ክቡር', amharic: 'አቤቱ ይህን ማድረግህ እርሷን በከበረ ደምህ ትቀደሳት ዘንድ ነው።' },
    ],
  },
  {
    label: LABEL_ALT,
    pairs: [
      {
        geez:
          'ዘበእንቲአሃ ዝግኅታት መዋቅሕት ጾረ ወተአገሰ ምራቀ ርኩሰ እንዘ አልቦ ዘአበሰ አምላክ ዲበ ዕጽ መስቀል ተሰቅለ ሃሌ ሃሌ ሉያ አርአየነ እግዚኦ ኅሀለከ ረዳኤ ኩነነ ወኢትግድፈነ መሐረነ መሐከነ እግዚኦ እግዚኦ ተሣሃለነ',
        amharic:
          'ለእርሷ ሲል ታሮ መጎተትን የቻለ፤የበደለው በደል ሳይኖር ርኩስ ምራቅን ሲተፋበት የታገሰ፤አምላክ በእንጨት መስቀል ላይ ተሰቀለ።ሃሌ ሉያ አቤቱ ይቅርታህን አሳየን፤ረዳት ሁነን አትተወን፤ ማረን ራራልን አቤቱ ይቅርም በለን።',
      },
    ],
  },
  ...CYCLE,
  ...CYCLE,
  ...CYCLE,
  [
    { geez: 'ለከ ንፌኑ ስብሐት ወለከ ናዐርግ አኰቴተ፤', amharic: 'ለአንተ ምስጋናን እንልካለን፥ ለአንተም ምስጋናን እናሳርጋለን፤' },
    { geez: 'መሐረነ መሐሪ ኃጢአተነ አስተሥሪ፤', amharic: 'ይቅር ባይ ሆይ ይቅር በለን፥ ኃጢአታችንንም አስተስርይልን፤' },
  ],
  [
    { geez: 'ወአድኅነነ፤', amharic: 'አድነንም፤' },
    { geez: 'ወተማኅፀን ነፍሰነ ወሥጋነ፤', amharic: 'ነፍሳችንንና ሥጋችንን ጠብቅ፤' },
  ],
  [
    { geez: 'ክርስቶስ ወልደ እግዚአብሔር፤', amharic: 'የእግዚአብሔር ልጅ ክርስቶስ ሆይ!' },
    { geez: 'አምላክነ፤', amharic: 'አምላካችን' },
  ],
  [
    { geez: 'ወመድኀኒነ', amharic: 'መድኃኒታችን' },
    { geez: 'ኢየሱስ ክርስቶስ ተሣሃለነ', amharic: 'ኢየሱስ ክርስቶስ ሆይ! ይቅር በለን፤' },
  ],
  [
    { geez: 'በብዝኃ ምሕረትከ', amharic: 'በምሕረትህ ብዛት፤' },
    { geez: 'ደምስስ አበሳነ', amharic: 'በደላችንን አጥፋልን፤' },
  ],
  [
    { geez: 'ወፈኑ ሣህለከ ላዕሌነ፤', amharic: 'ይቅርታህንም በእኛ ላይ ላክልን፤' },
    { geez: 'እስመ እምኅቤከ ውእቱ ሣህል፤', amharic: 'ይኸውም ይቅርታ ነው፤' },
  ],
  [
    { geez: 'ሃሌ ሉያ፥ መሐረነ አብ መሐሪ፤', amharic: 'ይቅር ባይ አባት ሆይ ማረን፤' },
    { geez: 'ወተሣሃለነ ፤', amharic: 'ይቅርም በለን፤' },
  ],
  [
    { geez: 'ሀብ ሣህለከ መሐሪ፤', amharic: 'ይቅር ባይ ሆይ! ይቅርታህን ስጥ፤' },
    { geez: 'ኢታጥፍአነ ተዘኪረከ ዘትካት፤', amharic: 'ያለፈው በደላችንን አስበህ አታጥፋን፤' },
  ],
  [
    { geez: 'በምሕረትከ፤', amharic: 'በይቅርታህ፤' },
    { geez: 'እስመ መሐሪ አንተ፤', amharic: 'አንተ ይቅር ባይ ነህና፤' },
  ],
  [
    { geez: 'ወብዙኅ ሣህልከ ለኩሎሙ እለ ይጼውዑከ፤', amharic: 'ለሚጠሩህ ሁሉ ይቅርታህ ብዙ ነው፤' },
    { geez: 'ይጼውዑከ በጽድቅ፤', amharic: 'በእውነት ለሚጠሩህ፤' },
  ],
  [
    { geez: 'ሰማዒ ወትረ፤', amharic: 'ሁልጊዜ ሰሚ ነህ፤' },
    { geez: 'ከሃሊ ዘውስተ አድኅኖ፤', amharic: 'በማዳን ጊዜ ቻይ ነህ፤' },
  ],
  [
    { geez: 'ከሃሊ፤', amharic: 'ቻይ፤' },
    { geez: 'ዘውስተ አድኅኖ፤', amharic: 'በማዳን ጊዜ፤' },
  ],
  [
    { geez: 'ለአምላክነ እስመ ጽድቅ ቃሉ፤', amharic: 'የአምላካችን ቃሉ እውነት ነዉ።' },
    { geez: 'ንስአሎ ለአብ፤', amharic: 'አብን እንለምነው፤' },
  ],
  [
    { geez: 'ይፈኑ ለነ ሣህሎ፤', amharic: 'ይቅርታውን ይልክልን ዘንድ' },
    { geez: 'እስመ አብ የአክል ለዘሰአሎ፤', amharic: 'አብ ለለመነው ሁሉ ይበቃልና፤' },
  ],
  [
    { geez: 'ሃሌ ሉያ፤', amharic: 'ሃሌ ሉያ (ቅድመ ዓለም የነበረ፥ አሁንም ያለ፥ ድኅረ ዓለም የሚኖር)፤' },
    { geez: 'ስብሐት ሎቱ ይደሉ፤', amharic: 'ለእርሱ ምስጋና ይገባል፤' },
  ],
  [
    { geez: 'ሃሌ ሉያ፥ አኰቴት ሎቱ ይደሉ፤', amharic: 'ሃሌ ሉያ፥ ለእርሱ ምስጋና ይገባል፤' },
    { geez: 'ሃሌ ሉያ፤ ለክርስቶስ ለእግዚአ ኵሉ፤', amharic: 'ሃሌ ሉያ፥ ለሁሉ ጌታ ለክርስቶስ፤' },
  ],
  [
    { geez: 'ሃሌ ሉያ፥ ሃሌ፥ ሃሌ ሉያ፤', amharic: 'ሃሌ ሉያ፥ ሃሌ፥ ሃሌ ሉያ፤' },
    { geez: 'ወይእዜኒ፤', amharic: 'አሁንስ (እንግዲህስ)' },
  ],
  [
    { geez: 'ሙኑ ተስፋየ ?', amharic: 'ተስፋዬ የማን ነው?' },
    { geez: 'አኮኑ፤', amharic: 'አይደለምን፤' },
  ],
  [
    { geez: 'እግዚአብሔር፤', amharic: 'እግዚአብሔር' },
    { geez: 'ውስተ እዴከ እግዚኦ አመኅጽን ነፍስየ፤', amharic: 'አቤቱ ነፍሴን በእጅህ አደራ እሰጣለሁ፤' },
  ],
  [
    { geez: 'ኅበ አምላከ ምሕረት፤', amharic: 'ወደ ምሕረት አምላክ' },
    { geez: 'አመኅጽን ነፍስየ፤', amharic: 'ነፍሴን አደራ እሰጣለሁ፤' },
  ],
  [
    { geez: 'ኅበ ንጉሠ ስብሐት፤', amharic: 'ወደ ምስጋና ንጉሥ፤' },
    { geez: 'አመኅጽን ነፍስየ፤', amharic: 'ነፍሴን አደራ እሰጣለሁ፤' },
  ],
  [
    { geez: 'በእግዚእየ ወአምላኪየ፤', amharic: 'በጌታዬና በአምላኬ፤' },
    { geez: 'አመኅጽን ነፍስየ፤', amharic: 'ነፍሴን አስጠብቃለሁ፤' },
  ],
  [
    { geez: 'እምኵሉ ምግባረ እኩይ አድኅና ለነፍስየ፤', amharic: 'ነፍሴን ከክፉ ሥራ ሁሉ አድናት፤' },
  ],
  [
    { geez: 'ሀቡ', amharic: 'ኑ (ልመና ለማቅረብ)' },
    { geez: 'ንስአሎ፤', amharic: 'እንለምነው፤' },
  ],
  [
    { geez: 'ንስአሎ፤', amharic: 'እንለምነው' },
    { geez: 'ናስተምህሮ፤', amharic: 'ራራልን እንበለው፤' },
  ],
  [
    { geez: 'ለአምላክነ ጻድቅ እስመ ጽድቅ ቃሉ፤', amharic: 'እውነተኛ የሆነው አምላካችን ቃሉ እውነት ነውና፤' },
  ],
  [
    { geez: 'ዘይክል ኩሎ ወአልቦ ዘይሰአኖ፤', amharic: 'ሁሉን የሚችል የሚሳነው ነገር የሌለ፤' },
    { geez: 'አምላከ ነዳያን ረዳኤ ምንዱባን፤', amharic: 'የድሆች አምላክ የችግረኞች ረዳት ሆይ' },
  ],
  [
    { geez: 'ንሕነ ኅቤከ ተማኅጸነ፤', amharic: 'እኛ ባንተ ተማጽነናል፤' },
  ],
  [
    { geez: 'ዘይክል ኩሎ ወአልቦ ዘይሰአኖ፤', amharic: 'ሁሉን የሚችል የሚሳነው ነገር የሌለ፤' },
    { geez: 'አምላከ ነዳያን ናዛዜ ኅዙናን፤', amharic: 'የድሆች አምላክ በኃዘን ላሉ አጽናኛቸው ሆይ' },
  ],
  [
    { geez: 'ንሕነ ኅቤከ ተማኅጸነ፤', amharic: 'እኛ ባንተ ተማጽነናል' },
  ],
  [
    { geez: 'ዘይክል ኩሎ ወአልቦ ዘይሰአኖ፤', amharic: 'ሁሉን የሚችል የሚሳነው ነገር የሌለ፤' },
    { geez: 'አምላከ ነዳያን ወተስፋ ቅቡፃን፤', amharic: 'የድሆች አምላክ ተስፋ ለቆጠሩ ተስፋቸው ሆይ' },
  ],
  [
    { geez: 'ንሕነ ኅቤከ ተማኅጸነ፤', amharic: 'እኛ ባንተ ተማጽነናል፤' },
  ],
  [
    {
      geez: 'ወበከመ ዐቀብከነ እምነግህ እስከ ሠርክ ዕቀበነ እግዚኦ እምሠርክ እስከ ነግህ፤',
      note: '(3 ጊዜ በቅብብል)',
      amharic: 'ከጧት ጀምሮ እስከ ማታ እንደጠበቅከን ከማታ እሰከ ጠዋት ጠብቀን።',
    },
  ],
  [
    {
      geez: 'አይቴ ውእቱ አምላኮሙ ከመ ኢይበሉነ አሕዛብ ምሕላነ ስማዕ ቃለአብ፤',
      amharic: 'አሕዛብ አምላካቸው የት ነው ? እንዳይሉ ቃለአብ ሆይ ምሕላችንን ስማ፤',
    },
  ],
  [
    {
      geez: 'አይቴ ይእቲ ትምክሕቶሙ ከመ ኢይበሉነ ውሉደ መርገም ምሕላነ ስምዒ ማርያም፤',
      amharic: 'የመርገም ልጆች መመኪያቸው የት አለች ? እንዳይሉ ማርያም ሆይ ምሕላችንን አሳርጊ፤',
    },
  ],
  [
    {
      geez: 'ኤሎሄ ኤሎሄ ዘአመ ትቤ በጽራሕከ ተማኅጸነ ምሕላነ ስማዕ አምላክነ፤',
      amharic: 'ኤሎሄ ኤሎሄ ብለህ በጮኸው ጩኸት እንለምንሃለን አምላካችን ሆይ ምሕላችንን ስማ፤',
    },
  ],
  [
    {
      geez:
        'ተሣሃልከ እግዚኦ ምድረከ፥ ሃሌ ሉያ፥ ስማዕ ጸሎተነ ወስእለተነ፥ ወሰረይ ኩሎ ኃጢአተነ፥ ስማዕ ጸሎተነ ወስእለተነ፥ ዘሰማዕኮ ጸሎቶ ወስእለቶ ለዕዝራ፥ ተወከፍ ምህላነ፥ ሰላመከ ሀበነ ወእማዕከሌነ ኢትርሐቅ።',
      amharic:
        'አቤቱ ርስትህን ይቅር በል፥ ሃሌ ሉያ፥ ጸሎታችንን እና ልመናችንን ስማ፥ ኃጢአታችንንም ሁሉ አስተስርይልን፥ የዕዝራን ጸሎትና ልመና የሰማህ ሆይ! ምህላችንን ተቀበል፥ ሰላምህን ስጠን፥ ከመካከለችንም አትራቅ።',
    },
  ],
  [
    {
      geez:
        'ወሚጥ መዓተከ እምኔነ፥ ሃሌ ሉያ፥ ንዒ ኅቤየ እንቲአየ፥ ሠናይት ርግብየ፥ መዓዛ አፉሃ ከመ ኮል ወኩሉ ነገራ በሰላም።',
      amharic:
        'አቤቱ ከእኛ መዓትህን መልስ፥ ሃሌ ሉያ፥ ያማረች ርግቤ የአፏ እስትንፋስ እንደ አንኮይ ያማረ ነው፥ ንግግሯም ሀሉ ሰላማዊ ነው፥ ርግቤ ሆይ! ወደእኔ ነይ።',
    },
  ],
  [
    {
      geez:
        'አርኣየነ እግዚኦ ሣህለከ ሃሌ ሉያ ሰአል ለነ ጊዮርጊስ ኅበ እግዚአብሔር ወጸሊ በእንቲእነ፥ሐረድዎ ወገመድዎ ወዘረዉ ሥጋሁ ከመ ሐመድ፥ ወወሰድዎ ኅበ ሰብዓ ነገሥት፥ ረገጸ ምድረአንሥአ ሙታነ አባ ጊዮርጊስ ፥ በሰላም አደወ መንግሥተ ክብር ወረሰ።',
      amharic:
        'ቅዱስ ጊዮርጊስ ሆይ! ወደ እግዚአብሔር ለምንልን፥ ስለ እኛም ጸልይ። አረዱት፥ ቆራረጡትም፥ ሥጋውን ፈጭተው እንደ ቱቢያ በተኑት። ወደ ሰባ ነገሥታትም ወሰዱት፥ ምድርን ተረገጠ፥ ሙታንን አስነሣ። አባታችን ጊዮርጊስ በሰላም ከሞት ወደ ሕይወት ተሻገረ፥ ርስት መንግሥተ ሰማያትንም ወረሰ።',
    },
  ],
  [
    {
      geez: 'መልአከ ሰላምነ ሊቀ መላእክት ሚካኤል፥ ሰአል ወጸሊ በእንቲእነ፥ አዕርግ ጸሎተነ ቅድመ መንበሩ ለንጉሥ ዐቢይ።',
      amharic:
        'የሰላማችን መልአክ የመላእክት አለቃ ቅዱስሚካኤል ሆይ! ስለ እኛ ለምን፥ ጸልይም፥ ጸሎታችንንም ከታላቁ ንጉሥ መንበር ፊት አሳርግልን።',
    },
  ],
  [
    {
      geez: 'ገብርኤል አብሠራ ለማርያም፥ ወይቤላ ትወልዲ ወልደ፥ ወይነግሥ ለቤተ ያዕቆብ ለዓለም ወአልቦ ማኅለቅት ለሰላሙ።',
      amharic:
        'ቅዱስ ገብርኤል ድንግል ማርያምን አበሠራት፥ እንዲህም አላት፥ ልጅን ትወልጃለሽ፥ ለዘለዓለሙ ለያዕቆብ ቤት ይነግሣል፥ ለመንግሥቱም ፍጻሜ የለውም።',
    },
  ],
  [
    {
      geez:
        'ሠረገላሆሙኒ ምሉዓ አዕይንት፤ ወዓዲ ዘባናቲሆሙ መልአከ ሰላም ቆመ ማዕከሎሙ ውእቱ ሚካኤል፤ ሊቆሙ ወመልአኮሙ ሠርዓሙ በበደወሎሙ፤',
      amharic:
        'ሠረገሎቻቸው ዓይንን የተመሉ ናቸው፤ ዳግመኛም ጀርባቸው ሁሉ ዓይንን የተመለ ነው፤ የሰላም መልአክ በመካከላቸው ቆመ፤ ይኸውም ሚካኤል ነው፤ አለቃቸውና መልአካቸው በየሥርዓታቸው ያሠማራቸዋል/ያቆማቸዋል።',
    },
  ],
  [
    {
      geez: 'ማኅደረ ሰላምነ ቅድስት ደብተራ፥ እሞሙ ለሰማዕት፥ ወእጎቱሙ ለመላእክት፥ ንዑ ንስግድ ኩልነ ኅበ ማርያም እምነ።',
      amharic:
        'የሰላማችን ማደሪያ የተቀደሰሽ ድንኳን፥ የሰማዕታት እናታቸው፥ የመላእክት እኅታቸው፥ ኑ! ሁላችንም ለእናታችን ለድንግል ማርያም እንስገድ።',
    },
  ],
  [
    {
      geez: 'ዮሐንስ ክቡር ነቢየ ልዑል ብእሴ ሰላም ዘንብረቱ ገዳም',
      amharic: 'የተከበረ የልዑል ነቢይ የሰላም ሰው ዮሐንስ መኖርያው በረሃ ነው።',
    },
  ],
  [
    {
      geez: 'ባርከነ አባ ንንሣእ በረከተከ፥ በእንተ ሰላማ ለቅድስት ቤተ ክርስቲያን፥ ሳሙኤል አባ ባርከነ ንንሣእ በረከተከ።',
      amharic:
        'አባ ሳሙኤል ሆይ! በረከትህን እንቀበል ዘንድ ባርከን፥ ስለ ቅድስት ቤተ ክርስቲያን ሰላትል ባርከን፤ በረከትህንም እንቀበል ዘንድ።',
    },
  ],
  [
    {
      geez:
        'ብፁዕ አባ አቡነ ተክለ ሃይማኖት፤ ዘዔለ ገዳማተ እምኅበ እግዚእ ይንሣእ ዕሴተ፥ ቦአ ገዳመ ደብረ ሊባኖስ በፍሥሓ ወበሰላም።',
      amharic:
        'ብፁዕ አባታችን አቡነ ተክለሃይማኖት፤ ከጌታው ዋጋን ያገኝ ዘንድ ወደ ገዳማት ገሰገሰ፤ በደስታና በሰላም ወደ ደብረ ሊባኖስ ገዳም ገባ።',
    },
  ],
  [
    {
      geez:
        'ጻድቅሰ ከመ በቀልት ይፈሪ፤ ወይበዝኅ ከመ ዘግባ ዘሊባኖስ፤ ገብረ መንፈስ ቅዱስ ኖመ ኖመ ኢየሩሳሌም በፍሥሐ ወበሰላም።',
      amharic:
        'ጻድቅ እንደ ዘንባባ ያፈራል እንደ ሊባኖስ ዘግባም ያድጋል፥ ገብረ መንፈስ ቅዱስ በተድላ እና በሰላም በኢያሩሳሌም ዐረፈ (አንቀላፋ)።',
    },
  ],
  [
    {
      geez:
        'ሣህል ወርትዕ ተራከባ ጽድቅ ወሰላም ተሳዐማ፤ አመ ተሰምዓ ዜናከ በዓለም፤ ዜና ማርቆስ ክቡር መምህረ ሰላም ዘህላዌከ ገዳም።',
      amharic:
        'መኖርያህ በበረሃ የሆነ የሰላም መምህር ዜና ማርቆስ ሆይ፤ ዜናህ በዓለም በተሰማ ጊዜ በጎ ስጦታ እና ቅንነት ተገናኙ፤ ጽድቅ እና ጽድቅም ሰላምሰላም ተባባሉ።',
    },
  ],
  [
    {
      geez: 'መስቀል ብርሃን ለኩሉ ዓለም፤ መሠረተ ቤተ ክርስቲያን ወሀቤ ሰላም መድኀኔዓለም፤ መስቀል ለእለ ነአምን መድኀን።',
      amharic:
        'መስቀል ለዓለም ሁሉ ብርሃን ነው። የቤተ ክርስቲያን መሠረትም እርሱ ነው፤ ሰላምን የሚሰጥ መድኀኔዓለም ነው፤ ለምናምን ለእኛ መስቀል መድኃኒት ነው።',
    },
  ],
  [
    {
      geez: 'ለዓለም ወለዓለመ ዓለም፥ ሃሌ ሉያ፤ ሰላመ አብ፡ ወሰላመ ወልድ፡ ወሰላመ መንፈስ ቅዱስ የሀሉ ማዕከሌክሙ አኃው።',
      amharic: 'የአብ ሰላም የወልድ ሰላም የመንፈስ ቅዱስ ሰላም ለዘለዓለም በመካከላችሁ ይኑር።',
    },
  ],
  [
    {
      geez: 'ሰላመ አብ፡ ወሰላመ ወልድ፡ ወሰላመ መንፈስ ቅዱስ የሀሉ ማዕከሌክሙ አኃው ።',
      amharic: 'የአብ ሰላም የወልድ ሰላም የመንፈስ ቅዱስ ሰላም በመካከላችሁ ይኑር።',
    },
  ],
  [
    {
      geez: 'ስብሐት ለእግዚአብሔር ኪያነ ዘፈጠረ ከመ ናምልኮ።',
      amharic: 'እናመልከው ዘንድ እኛን ለፈጠረ ለእግዚአብሔር ምስጋና ይሁን።',
    },
  ],
  [
    {
      geez: 'ስብሐት ለማርያም እመ አምላክ እግዝእትነ ወመድኃኒትነ።',
      amharic: 'እመቤታችንና መድኃኒታችን ለኾነች ለአምላክ እናት ማርያም ምስጋና ይሁን።',
    },
  ],
  [
    {
      geez: 'ስብሐት ለመስቀለ ክርሰቶስ ዕፀ መድኃኒት ኃይልነ ወፀወንነ።',
      amharic: 'ኃይላችንና መጠጊያችን ዕፀ መድኃኒት ለሚባል ለክርስቶስ መስቀል ምስጋና ይሁን።',
    },
  ],

  // ---------- ጸሎተ ሃይማኖት (The Orthodox Creed) ----------
  {
    heading: 'ጸሎተ ሃይማኖት',
    subheading: '(The Orthodox Creed)',
    note: 'በለሆሳስ የሚደገም',
    pairs: [
      {
        geez: 'ነአምን በአሐዱ አምላክ እግዚአብሔር አብ አኃዜ ኩሉ ገባሬ ሰማያት ወምድር። ዘያስተርኢ ወዘኢያስተርኢ።',
        english:
          'Truly we believe in One God, God the Father, the Almighty, creator of Heaven and earth, and of all things visible and invisible',
      },
    ],
  },
  [
    {
      geez:
        'ወነአምን በአሐዱ እግዚእ ኢየሱስ ክርስቶስ ወልደ አብ ዋሕድ። ዘህልው ምስሌሁ እምቅድመ ይፈጠር ዓለም። ብርሃን ዘእምብርሃን አምላክ ዘእምአምላክ ዘበአማን። ዘተወልደ ወአኮ ዘተገብረ ። ዘዕሩይ ምስለ አብ በመለኮቱ። ዘቦቱ ኩሉ ኮነ ። ወዘእንበሌሁሰ አልቦ ዘኮነ። ወኢእምንትኒ ዘበሰማይኒ ወዘበምድርኒ።',
      english:
        'We believe in one Lord, Jesus Christ, the only begotten Son of God, born of the Father before all ages. Light of Light; True God of True God; begotten, not made; consubstantial with the Father, by whom all things were made.',
    },
  ],
  [
    {
      geez:
        'ዘበእንቲአነ ለሰብእ ወበእንተ መድኃኒትነ ። ወረደ እምሰማያት። ተሰብአ ወተሠገወ እመንፈስ ቅዱስ እምማርያም እምቅድስት ድንግል። ኮነ ብእሴ ወተሰቅለ በእንቲአነ ። በመዋዕለ ጲላጦስ ጰንጤናዊ ሐመ ወሞተ ወተቀብረ ወተንሥአ እሙታን አመ ሣልስት ዕለት በከመ ጽሑፍ ውስተ ቅዱሳት መጻሕፍት።',
      english:
        'Who for us and for our salvation descended from Heaven, and was incarnate of the Holy Spirit and of the Virgin Mary, and became man. He was crucified for us during the reign of Pontius Pilate. He suffered and was buried. He arose from the dead on the third day, according to the Scriptures',
    },
  ],
  [
    {
      geez:
        'ዐረገ በስብሐት ውስተ ሰማያት ወነበረ በየማነ አቡሁ ። ዳግመ ይመጽእ በስብሐት ይኮንን ሕያዋነ ወሙታነ ። ወአልቦ ማኅለቅት ለመንግሥቱ።',
      english:
        'He ascended to the heavens, and sits at the right hand of His Father. He will come back in His glory to judge the living and the dead; and His Kingdom shall have no end.',
    },
  ],
  [
    {
      geez:
        'ወነአምን በመንፈስ ቅዱስ እግዚእ ማሕየዊ ዘሠረጸ እም አብ ። ንሰግድ ሎቱ ወንሰብሖ ምስለ አብ ወወልድ ዘነበበ በነቢያት።',
      english:
        'Truly we believe in the Holy Spirit, the Life-Giving Lord, who proceeds from the Father; we worship and glorify Him together with the Father and the Son, who speaks through the prophets.',
    },
  ],
  [
    {
      geez:
        'ወነአምን በአሐቲ ቅድስት ቤተ ክርስቲያን እንተ ላዕለ ኩሉ ጉባኤ ዘሐዋርያት። ወነአምን በአሐቲ ጥምቀት ለሥርየተ ኃጢአት። ወንሴፎ ትንሣኤ ሙታን ወሕይወተ ዘይመጽእ ለዓለመ ዓለም።',
      english:
        'We believe in one Holy, Universal and Apostolic Church, and we acknowledge one baptism for the remission of sins. We await the resurrection of the dead, and the life of the world to come.',
      note: 'Amen',
    },
  ],
  {
    heading: 'ይ.ካ.',
    pairs: [
      {
        geez:
          'ሰላመ አብ ወልድ ወመንፈስ ቅዱስ ወፍቅራ ለእግዝእትነ ማርያም ድንግል ወላዲተ አምላክ ሞገሰ መስቀሉ ወሀብተ ረድኤቱ የሀሉ ምስለ ኩልነ ሕዝበ ክርስቲያን ለዓለመ ዓለም።',
      },
    ],
  },

  // ---------- እግዚኦ መሐረነ ክርስቶስ ----------
  [
    {
      geez: 'እግዚኦ መሐረነ ክርስቶስ',
      amharic: 'አቤቱ ክርስቶስ ሆይ ማረን!',
      note: '(በመሪ 3 ጊዜ) (በተመሪ 3 ጊዜ) በቅብብል',
    },
  ],
  [
    {
      geez: 'በእንተ ማርያም መሐረነ ክርስቶስ',
      amharic: 'ስለ ማርያም ብለህ ክርስቶስ ሆይ ማረን!',
      note: '(በመሪ 3 ጊዜ) (በተመሪ 3 ጊዜ) በቅብብል',
    },
  ],
  [
    {
      geez: 'በእንተ ማርያም መሐረነ ክርስቶስ',
      amharic: 'ስለ ማርያም ብለህ ክርስቶስ ሆይ ማረን!',
      note: '(እና በተመሪ 1 ጊዜ)',
    },
  ],
  [
    {
      geez: 'ሰአሊ ለነ ማርያም ምሕረተ ወልድኪ የሐውጸነ እምአርያም፤',
      amharic: 'ማርያም ሆይ የልጅሽ ምሕረት ከአርያም ይጎበኘን ዘንድ ለምኚልን።',
    },
  ],
  [
    {
      geez:
        'ሰአሊ ለነ ማርያም ለለሰዓቱ ተግባረ እደዊሁ ለወልድኪ ኢንጥፋእ በከንቱ። ኩሉ መዓልተ ወኩሉ ሌሊተ ብዙኃ ኃጢአተ ዘገበርነ በእንተ ማርያም እምከ መሐሪ መሐረነ።',
      amharic:
        'ማርያም ሆይ የልጅሽ የእጆቹ ሥራዎች በከንቱ እንዳንጠፋ በየሰዓቱ ለምኚልን። ይቅር ባይ ሆይ በቀንም በሌሊትም ብዙ ኃጢአት ሠርተናልና ስለ እናትህ ድንግል ማርያም ይቅር በለን።',
    },
  ],
  [
    {
      geez: 'ሥመር እግዚኦ ከመ ታድኅነነ። ኢታርምም እግዚኦ ወኢትጸመመነ። ተዘከር እግዚኦ ከመ መሬት ንሕነ።',
      amharic: 'አቤቱ ታድነን ዘንድ ውደድ፥ አቤቱ ዝም አትበል ፤ አትናቀንም፥ አቤቱ መሬት መኾናችንን አስብ።',
    },
  ],
  {
    lines: [
      { text: 'እግዚኦ ዕቀቦ ለፓትርያርክነ አባ ማትያስ', accent: true },
      { text: 'እግዚኦ ዕቀቦ ለሊቀ ጳጳስነ አባ መልከ ጼዴቅ', accent: true },
      { text: 'እግዚኦ ዕቀባ ለማኅበርነ ማኅበረ ቅዱሳን', accent: true },
      { text: 'እግዚኦ ዕቀባ ለሀገሪትነ ኢትዮጵያ', accent: true },
      { text: 'እግዚኦ ዕቀባ ለቅድስት ቤተ ክርስቲያን', accent: true },
      { text: 'እግዚኦ አዕርፍ ነፍሳተ አግብርቲከ ወአማቲከ ኩሎሙ ክርስቶሳውያን።', accent: true },
    ],
  },

  // TODO: "የንስሐ መዝሙር" (the repentance hymn slides) — paste your own lines here, e.g.
  // { heading: 'የንስሐ መዝሙር', lines: [{ text: '...' }, { text: '...' }] },

  {
    lines: [
      { text: 'በደላችንን ደምስስልን' },
      { text: 'ኃጢአታችንን ይቅር በለን' },
      { text: 'ንጹሕ ልቡና ፍጠርልን' },
      { text: 'አቤቱ ከፊትህ አታርቀን' },
      { text: 'የመዳንን ተስፋ ዛሬ ስጠን ።' },
    ],
  },

  // ---------- አቡነ ዘበሰማያት ----------
  {
    heading: 'አቡነ ዘበሰማያት (አባታችን ሆይ)',
    lines: [
      { text: 'አቡነ ዘበሰማያት ይትቀደስ ስምከ።', plain: true },
      { text: 'ትምጻእ መንግሥትከ ።', accent: true },
      { text: 'ወይኩን ፈቃድከ በከመ በሰማይ ከማሁ በምድር ።', plain: true },
      { text: 'ሲሳየነ ዘለለ ዕለትነ ሀበነ ዮም።', accent: true },
      { text: 'ኅድግ ለነ አበሳነ ወጌጋየነ ።', plain: true },
      { text: 'ከመ ንሕነኒ ንኅድግ ለዘአበሰ ለነ።', accent: true },
    ],
  },
  {
    lines: [
      { text: 'ኢታብአነ እግዚኦ ውስተ መንሱት።', accent: true },
      { text: 'አላ አድኅነነ ወባልሐነ እምኩሉ እኩይ ።', plain: true },
      { text: 'እስመ ዚአከ ይእቲ መንግሥት ።', accent: true },
      { text: 'ኃይል ወስብሐት ለዓለመ ዓለም።', plain: true },
    ],
  },
  {
    lines: [
      { text: 'በሰላመ ቅዱስ ገብርኤል መልአክ', accent: true },
      { text: 'ኦ እግዝእትየ ማርያም ሰላም ለኪ።', accent: true },
      { text: 'ድንግል በሕሊናኪ ወድንግል በሥጋኪ።', accent: true },
      { text: 'እመ እግዚአብሔር ጸባዖት ሰላም ለኪ ።', accent: true },
    ],
  },
  {
    lines: [
      { text: 'ቡርክት አንቲ እምአንስት ወቡሩክ ፍሬ ከርሥኪ።', accent: true },
      { text: 'ተፈሥሒ ፍሥሕት ኦ ምልእት ጸጋ', accent: true },
      { text: 'እግዚአብሔር ምስሌኪ።', accent: true },
      { text: 'ሰአሊ ወጸልዩ ኅበ ፍቁር ወልድኪ', accent: true },
      { text: 'ኢየሱስ ክርስቶስ ከመ ይሥረይ ለነ ኃጣውኢነ።', accent: true },
    ],
  },
  {
    lines: [
      { text: 'ተማኅጸነ ብኪ ቃለ እግዚአብሔር ኅቤኪ', accent: true },
      { text: 'ስብሐት ለአብ', plain: true },
      { text: 'ስብሐት ለወልድ', accent: true },
      { text: 'ስብሐት ለመንፈስ ቅዱስ', accent: true },
      { text: 'ይእዜኒ ወዘልፈኒ ወለዓለመ ዓለም።', accent: true },
    ],
  },
  {
    lines: [
      { text: 'ስብሐት ለእግዚአብሔር፤', accent: true },
      { text: 'ወለወላዲቱ ድንግል፤', accent: true },
      { text: 'ወለመስቀሉ ክቡር።', accent: true },
      { text: 'አሜን', accent: true },
    ],
    footer: ['አዘጋጅ፦ ወ/ዩ/ግ/ጉባኤ', 'ትምህርት እና ሐዋሪያዊ አገልግሎት ክፍል፤', 'ጥቅምት ፳፻፲፮ ዓ.ም'],
  },
];

function SlideFooter({ scale }) {
  return (
    <View style={styles.footer}>
      <MaterialCommunityIcons name="church" size={26 * scale} color={GOLD} />
      <Text style={[styles.footerText, { fontSize: 11 * scale }]}>{FOOTER_TEXT}</Text>
    </View>
  );
}

function SlideShell({ label, scale, children }) {
  return (
    <View style={styles.slide}>
      {label ? <Text style={[styles.label, { fontSize: 15 * scale }]}>{label}</Text> : <View style={{ height: 10 }} />}
      <View style={styles.body}>{children}</View>
      <SlideFooter scale={scale} />
    </View>
  );
}

export default function MehareneAbScreen() {
  const [fontScale, setFontScale] = useState(1);

  const bigger = () => setFontScale((s) => Math.min(1.6, +(s + 0.1).toFixed(1)));
  const smaller = () => setFontScale((s) => Math.max(0.8, +(s - 0.1).toFixed(1)));

  return (
    <SafeAreaView style={styles.container} edges={['left', 'right', 'bottom']}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Cover */}
        <View style={styles.cover}>
          <MaterialCommunityIcons name="cross" size={64 * fontScale} color={GOLD} />
          <Text style={[styles.coverTitle, { fontSize: 30 * fontScale }]}>የመሐረነ አብ ጸሎት</Text>
          <MaterialCommunityIcons name="church" size={28 * fontScale} color={GOLD} style={{ marginTop: 28 }} />
          <Text style={[styles.footerText, { fontSize: 12 * fontScale }]}>{FOOTER_TEXT}</Text>

          <View style={styles.sizeRow}>
            <TouchableOpacity style={styles.sizeBtn} onPress={smaller}>
              <Text style={styles.sizeBtnText}>A−</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.sizeBtn} onPress={bigger}>
              <Text style={styles.sizeBtnText}>A+</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Slides */}
        {SLIDES.map((slide, i) => {
          // A slide is either an array of pairs, or an object with optional
          // label / heading / subheading / note / pairs / lines / footer
          const s = Array.isArray(slide) ? { pairs: slide } : slide;
          return (
            <SlideShell key={`slide-${i}`} label={s.label} scale={fontScale}>
              {s.heading ? (
                <Text
                  style={[
                    s.subheading ? styles.redHeading : styles.heading,
                    { fontSize: 22 * fontScale, marginBottom: s.subheading ? 2 : 14 },
                  ]}
                >
                  {s.heading}
                </Text>
              ) : null}
              {s.subheading ? (
                <Text style={[styles.redHeading, { fontSize: 19 * fontScale, marginBottom: 2 }]}>{s.subheading}</Text>
              ) : null}
              {s.note ? <Text style={[styles.noteRed, { fontSize: 12 * fontScale, marginBottom: 12 }]}>{s.note}</Text> : null}

              {(s.pairs || []).map((p, j) => (
                <View key={j} style={j > 0 ? styles.pairGap : null}>
                  <Text style={[styles.geez, { fontSize: 22 * fontScale, lineHeight: 32 * fontScale }]}>{p.geez}</Text>
                  {p.note ? <Text style={[styles.noteGold, { fontSize: 12 * fontScale }]}>{p.note}</Text> : null}
                  {p.amharic ? (
                    <Text style={[styles.amharic, { fontSize: 14 * fontScale, lineHeight: 21 * fontScale }]}>{p.amharic}</Text>
                  ) : null}
                  {p.english ? (
                    <Text style={[styles.english, { fontSize: 13 * fontScale, lineHeight: 20 * fontScale }]}>{p.english}</Text>
                  ) : null}
                </View>
              ))}

              {(s.lines || []).map((l, j) => (
                <Text
                  key={`l-${j}`}
                  style={[
                    l.plain ? styles.lineWhite : styles.geez,
                    { fontSize: 20 * fontScale, lineHeight: 30 * fontScale, marginBottom: 4 },
                  ]}
                >
                  {l.text}
                </Text>
              ))}

              {(s.bullets || []).map((line, j) => (
                <View key={`b-${j}`} style={styles.bulletRow}>
                  <Text style={[styles.bulletDot, { fontSize: 14 * fontScale }]}>•</Text>
                  <Text style={[styles.bulletText, { fontSize: 14 * fontScale, lineHeight: 22 * fontScale }]}>{line}</Text>
                </View>
              ))}

              {(s.footer || []).length > 0 && (
                <View style={styles.credit}>
                  {s.footer.map((f, j) => (
                    <Text key={`f-${j}`} style={[styles.creditText, { fontSize: 14 * fontScale }]}>
                      {f}
                    </Text>
                  ))}
                </View>
              )}
            </SlideShell>
          );
        })}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = themedCreate({
  container: { flex: 1, backgroundColor: BAR },
  cover: {
    backgroundColor: '#12404D',
    minHeight: 420,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 30,
    paddingHorizontal: 16,
    marginBottom: 6,
  },
  coverTitle: {
    color: '#F4F4F0',
    fontWeight: 'bold',
    textAlign: 'center',
    marginTop: 20,
    textShadowColor: 'rgba(255,255,255,0.35)',
    textShadowRadius: 8,
  },
  sizeRow: { flexDirection: 'row', marginTop: 26 },
  sizeBtn: {
    backgroundColor: 'rgba(242,213,138,0.15)',
    paddingVertical: 6,
    paddingHorizontal: 16,
    borderRadius: 8,
    marginHorizontal: 6,
  },
  sizeBtnText: { color: GOLD, fontWeight: 'bold', fontSize: 15 },

  slide: {
    backgroundColor: BG,
    minHeight: 330,
    paddingHorizontal: 16,
    paddingTop: 18,
    paddingBottom: 14,
    marginBottom: 6,
  },
  label: { color: GOLD, textAlign: 'center' },
  body: {
    flexGrow: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 18,
  },
  footer: { alignItems: 'center', marginTop: 6 },
  footerText: { color: GOLD, textAlign: 'center', marginTop: 4 },

  heading: { color: GOLD, fontWeight: 'bold', textAlign: 'center' },
  redHeading: { color: '#FF5A4F', fontWeight: 'bold', textAlign: 'center' },
  noteRed: { color: '#FF9A92', textAlign: 'center' },
  noteGold: { color: GOLD, textAlign: 'center', marginTop: 4 },

  pairGap: { marginTop: 22 },
  geez: { color: GOLD, textAlign: 'center' },
  amharic: { color: '#F4F4F0', textAlign: 'center', marginTop: 6 },
  english: { color: '#E3ECEE', textAlign: 'center', marginTop: 8 },
  lineWhite: { color: '#F4F4F0', textAlign: 'center' },

  bulletRow: { flexDirection: 'row', alignSelf: 'stretch', marginBottom: 8 },
  bulletDot: { color: GOLD, marginRight: 8 },
  bulletText: { color: '#F4F4F0', flex: 1 },

  credit: { marginTop: 20, alignItems: 'center' },
  creditText: { color: '#F4F4F0', textAlign: 'center', marginBottom: 2 },
});