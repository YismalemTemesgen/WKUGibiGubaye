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

export default function GeneralFaithAnswer3Screen({ navigation }) {
  return (
    <AnswerLayout
      navigation={navigation}
      question="ሃይማኖት ለምን ያስፈልጋል? ለሰው ልጅ ሕይወት ያለው መሠረታዊ ጠቀሜታ ምንድነው?"
    >
      <P>
        አንዳንድ ሰዎች በዛሬው ጊዜ ሃይማኖት ያለፈበት ፣ ለዘመናዊው ዓለም የማይመጥን ወይም እንዲያውም ጎጂ ነው ብለው ይናገራሉ። ነገር ግን ይህ አመለካከት
        የሰውን ልጅ ተፈጥሮአዊ ማንነትና የሕይወትን ጥልቅ እውነታ አለመረዳት የመጣ ነው። ሃይማኖት ለሰው ልጅ ሕይወት ከሚያስፈልግ አልፎ መሠረታዊ አስፈላጊነት
        አለው። ያለ ሃይማኖት የሰው ልጅ ሕይወት እንደ ሥር እንደሌለው ተክል ነው። የመጀመሪያውና ዋነኛው ጠቀሜታ ፣ ሃይማኖት ሰውን ከፈጣሪው ከእግዚአብሔር
        ጋር ያገናኛል። የሰው ልጅ የተፈጠረው ለእግዚአብሔር ክብርና ከእርሱ ጋር ህብረት እንዲኖረው ነው። ኃጢአት ይህንን ግንኙነት አቋረጠው ፤ የሰው ልጅም
        ከፈጣሪው ተለየ። ሃይማኖት (በተለይ እውነተኛው በክርስቶስ ያለው) የጠፋውን ግንኙነት ወደነበረበት ለመመለስ የሚያስችል መንገድና ጸጋ ይሰጣል። ሐዋርያው
        ቅዱስ ጳውሎስ ፦-
      </P>

      <Verse>አንድ እግዚአብሔር አለና በእግዚአብሔርና በሰውም መካከል ያለው መካከለኛ ደግሞ አንድ አለ እርሱም ሰው የሆነ ክርስቶስ ኢየሱስ ነው</Verse>

      <P>
        (1ጢሞ. 2:5) በማለት የመለኮታዊ ግንኙነትን መመለስ አስፈላጊነት ያሳያል። ሁለተኛ ፣ ሃይማኖት ለሰው ልጅ ሕይወት ትርጉምና ዓላማ ይሰጣል።{' '}
        <Text style={local.highlight}>
          እኔ ማን ነኝ? ከየት መጣሁ? ለምንስ እኖራለሁ? ከሞትስ በኋላ ምን አለ?
        </Text>{' '}
        የሚሉ የህልውና ጥያቄዎች
        ያለ ሃይማኖት አጥጋቢ መልስ አያገኙም። ሃይማኖት ዓለምን ማን እንደፈጠረው ፣ ሰው ለምን እንደተፈጠረ ፣ በዚህ ምድር ያለው ሕይወት ጊዜያዊ መሆኑንና
        ከዚህም በኋላ የዘላለም ሕይወት እንዳለ በማስተማር ለሕይወት ትርጉም ይሰጣል። ያለ እግዚአብሔር ሕይወት ትርጉም አልባና ተስፋ የሌለው ይሆናል። ሦስተኛ
        ፣ ሃይማኖት የሞራልና የስነ ምግባር መሠረት ነው። እግዚአብሔር የሰጠው ሕግና ትእዛዛት የሰውን ልጅ ሕይወት የሚመሩ ፣ ትክክለኛውንና ስህተቱን
        የሚለዩበት መመሪያ ይሰጣሉ። ያለ መለኮታዊ ሕግ የሰው ልጅ ለራሱ ፍላጎትና ለኅብረተሰብ ግፊት ተገዥ ይሆናል። አራተኛ ፣ ሃይማኖት በሕይወት ውጣ ውረድና
        መከራ ውስጥ መጽናኛና ኃይል ይሰጣል። በጸሎት ፣ በቅዱሳት መጻሕፍት ንባብ ፣ በቤተ ክርስቲያን ማኅበርና በምሥጢራት አማካኝነት ከእግዚአብሔር የሚመጣ
        ሰላምን ፣ ብርታትንና መጽናናትን እናገኛለን።
      </P>

      <Verse>ሁሉንም ነገር በምችለው በክርስቶስ ኃይል እችላለሁ</Verse>

      <P>
        (ፊልጵ. 4:13)። አምስተኛ ፣ ሃይማኖት ማኅበረሰብዊ ህይወት ነው። በቤተ ክርስቲያን ውስጥ ምእመናን በአንድነት እግዚአብሔርን ያመልካሉ ፣ እርስ
        በእርሳቸው በፍቅር ይተጋገዛሉ ፣ ይበረታታሉ። በአጠቃላይ ፣ ሃይማኖት የሰው ልጅን መንፈሳዊ ፣ ሥነ ልቦናዊና ማኅበራዊ ፍላጎቶችን የሚመልስ ፣ የሕይወት
        መንገድን የሚያሳይ ፣ ለምድራዊና ለሰማያዊ ሕይወት የሚያዘጋጅ መሠረታዊ ምሰሶ ነው።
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
  highlight: {
    fontWeight: '700',
    fontStyle: 'italic',
    color: '#0F8B83',
  },
});