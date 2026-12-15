import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import AnswerLayout, { P } from './AnswerLayout';
import { themedCreate } from '../ThemeContext';

/* Highlighted Bible verse box (teal bar on the left) */
function Verse({ children }) {
  return (
    <View style={local.verseBox}>
      <Text style={local.verseText}>{children}</Text>
    </View>
  );
}

export default function GeneralFaithAnswer4Screen({ navigation }) {
  return (
    <AnswerLayout
      navigation={navigation}
      question="ሃይማኖት ሳይኖር እምነት ይቻላል? በተቃራኒው እምነትስ ያለ ሃይማኖት?"
    >
      <P>
        ይህ እምነትና ሃይማኖትን በተመለከተ ከሚነሱ ወሳኝ ጥያቄዎች አንዱ ነው። በኢትዮጵያ ኦርቶዶክስ ተዋሕዶ ቤተ ክርስቲያን አስተምህሮ መሠረት ፣ እውነተኛ
        ፣ ሕያውና ለድኅነት የሚያበቃ እምነት ከሃይማኖት ማለትም ከቅድስት ቤተ ክርስቲያን ሕይወት ፣ ሥርዓትና ምሥጢራት ተነጥሎ በብቸኝነት መቆም አይችልም።
        ለምን? እምነት የልብ ውሳኔና በእግዚአብሔር ላይ ያለ መታመን ቢሆንም ፣ ልክ ነፍስ ለመኖርና ለመንቀሳቀስ አካል እንደሚያስፈልጋት ፣ እምነትም ለመገለጥ
        ፣ ለማደግ ፣ ለመጽናትና ፍሬ ለማፍራት መኖሪያና መጋቢ ይፈልጋል። ያ መኖሪያ ቅድስት ቤተ ክርስቲያን ናት። ጌታችን ኢየሱስ ክርስቶስ
      </P>

      <Verse>እኔ ቤተ ክርስቲያኔን በዚህች ዓለት ላይ እሠራለሁ</Verse>

      <P>
        (ማቴ. 16:18) በማለት የገነባት ቤተ ክርስቲያን የእውነተኛ እምነት ማዕከልና የእውነት ዓምድ ናት (1ጢሞ. 3:15)። ድኅነት የሚገኘው በዚህች
        በክርስቶስ አካል በሆነች ቤተ ክርስቲያን ውስጥ ነው። ሐዋርያት
      </P>

      <Verse>የሚድኑትንም በየቀኑ ወደ ቤተ ክርስቲያን ይጨምር ነበር</Verse>

      <P>
        (ሐዋ. 2:47) በማለት በግልጽ ጽፈዋል። በቤተ ክርስቲያን ውስጥ ባሉ ምሥጢራት (ጥምቀት ፣ ቊርባን...) ነው እምነት የሚጸናው ፣ የሚመገበውና በጸጋ
        የሚያድገው። ያለ ጥምቀት ወደ መንግሥተ ሰማያት መግባት አይቻልም (ዮሐ. 3:5) ፤ ያለ ቊርባንም የዘላለም ሕይወት የለም (ዮሐ. 6:53)። እነዚህ
        ደግሞ የሃይማኖት ሥርዓቶች ናቸው። ስለዚህ እምነት ያለ ሃይማኖት እንደ ሥር ያለ ተክል ውኃ አጥቶ ይደርቃል። በተቃራኒው ፣ ሃይማኖት ያለ እምነት ደግሞ
        ትርጉም የለሽ ባዶ ሥርዓት ነው። አንድ ሰው በሃይማኖታዊ ሥርዓቶች ውስጥ በአካል ቢገኝ ፣ ነገር ግን በልቡ እውነተኛና ሕያው እምነት ባይኖረው ፣ የዚያ
        ሃይማኖት ሥርዓት ብቻውን ሊያድነው አይችልም። ሐዋርያው ቅዱስ ያዕቆብ
      </P>

      <Verse>አንተ ታምናለህ መልካም አደረግህ ፤ አጋንንትም ያምናሉ ይንቀጠቀጡማል</Verse>

      <P>
        (ያዕ. 2:19) በማለት የእውቀት እምነት ብቻውን በቂ አለመሆኑን ያሳያል። የሚያስፈልገው እምነት በሃይማኖት ውስጥ ሆኖ በሥራ የሚገለጥ ሕያው እምነት
        ነው። በማጠቃለያም ፣ እምነትና ሃይማኖት (ቤተ ክርስቲያን) አብረው ሲሄዱ ነው ድኅነት የሚገኘው። አንዱ ያለሌላው ሙሉ አይደለም።
      </P>
    </AnswerLayout>
  );
}

const local = themedCreate({
  verseBox: {
    backgroundColor: '#F0FBFA',
    borderLeftWidth: 5,
    borderLeftColor: '#0F8B83',
    borderRadius: 10,
    paddingVertical: 18,
    paddingHorizontal: 18,
    marginVertical: 22,
    elevation: 1,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 3,
  },
  verseText: {
    fontSize: 17,
    lineHeight: 34,
    fontWeight: '700',
    fontStyle: 'italic',
    color: '#0B6F69',
  },
});