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

/* Bold teal inline highlight */
function B({ children }) {
  return <Text style={local.bold}>{children}</Text>;
}

export default function GeneralFaithAnswer11Screen({ navigation }) {
  return (
    <AnswerLayout
      navigation={navigation}
      question="እምነት እንደ በጎነት ሲገለጽ ትርጉሙ ምንድነው?"
    >
      <P>
        ከመደበኛ ማመን ጋር ያለው ልዩነትስ? እምነት በክርስትና ሕይወት ውስጥ እጅግ መሠረታዊ ነው። መጽሐፍ ቅዱስ እምነትን በተለያዩ መንገዶች ይገልጸዋል። አንደኛው መንገድ እምነትን እንደ <B>ሥነ-መለኮታዊ በጎነት</B> መመልከት ነው። ታዲያ ይህ ሲባል ምን ማለት ነው? ከመደበኛ የሆነ ነገርን እንደ እውነት ከመቀበል በምን ይለያል? መደበኛ ማመን ማለት በአንድ ሃሳብ ፣ መረጃ ወይም ሰው ላይ እውነትነት ወይም ትክክለኛነት እንዳለው አድርጎ መቀበል ነው። ለምሳሌ ፣ የምንሰማውን ዜና ማመን ፣ የአንድን ሰው ቃል ማመን ፣ ወይም ሳይንሳዊ እውነታን ማመን። ይህ በአብዛኛው በአእምሮ ላይ የተመሠረተ ነው። ሥነ-መለኮታዊ በጎነት የሚባሉት ግን ምንጫቸውና ዓላማቸው እግዚአብሔር የሆኑ ናቸው። ዋናዎቹ ሥነ-መለኮታዊ በጎነቶች እምነት ፣ ተስፋና ፍቅር ናቸው (1ቆሮ. 13:13)። እነዚህ በጎነቶች ከእግዚአብሔር ዘንድ በጸጋ የሚሰጡ ፣ የሰውን ልጅ መንፈስ የሚያጸኑና ከእግዚአብሔር ጋር ህብረት ለመፍጠር የሚያስችሉ ናቸው። እምነት እንደ ሥነ-መለኮታዊ በጎነት ሲገለጽ ፣ ከምድራዊ ወይም ከመደበኛ ማመን ይለያል። ይህ ማለት በአእምሮ ብቻ የእግዚአብሔርን መኖር እንደ እውነት መቀበል ብቻ አይደለም። ይልቁንም ፣ እግዚአብሔር ራሱን በመገለጥ የገለጣቸውን እውነቶች (ስለ ሥላሴ ፣ ስለ ክርስቶስ ፣ ስለ ድኅነት) በልብ ፣ በአእምሮና በመንፈስ ሙሉ በሙሉ መቀበል ነው። ይህ እምነት በእግዚአብሔር ላይ ሙሉ መታመን ፣ ራስን ለእርሱ አሳልፎ መስጠት ፣ በቃሉ ላይ መደገፍ ነው። ይህ ከእግዚአብሔር የሚሰጥ ፣ የዓለምን ፈተና ለመቋቋም የሚያስችል ፣ የድኅነት ጉዞን ለመጀመር የሚያስችል መንፈሳዊ ኃይል ነው። ስለዚህ ሥነ-መለኮታዊ እምነት ከመደበኛ አእምሯዊ እውቀት ያለፈ ፣ ልብን የሚለውጥ ፣ ሕይወትን በእግዚአብሔር ላይ የሚያስመሠርት ጥልቅ የመንፈስ ስጦታ ነው። ይህም እምነት የፍቅርና የተስፋ መሠረት ሲሆን ፣ ያለ እርሱ እውነተኛ የክርስትና ሕይወት መኖር አይቻልም።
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
  bold: {
    fontWeight: '800',
    color: '#0F8B83',
  },
  bulletRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginVertical: 8,
    paddingLeft: 6,
  },
  bulletMark: {
    fontSize: 18,
    lineHeight: 34,
    color: '#0F8B83',
    marginRight: 10,
  },
  bulletBody: {
    flex: 1,
    fontSize: 17,
    lineHeight: 34,
    color: '#1B2430',
  },
});