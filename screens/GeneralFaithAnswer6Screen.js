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

export default function GeneralFaithAnswer6Screen({ navigation }) {
  return (
    <AnswerLayout
      navigation={navigation}
      question="እምነት በሕይወት ውስጥ ያለው ሚና ምንድነው?"
    >
      <P>
        እምነት የክርስትና ሕይወት መሠረት ፣ የጉዞው ብርሃንና መድረሻ ነው። ያለ እምነት የሰው ልጅ ሕይወት እንደ ነፋስ ወዲያ ወዲህ የሚባክን ፣ ዓላማ የሌለውና
        ተስፋ የቆረጠ ይሆናል። እምነት በሕይወት ውስጥ ያለው ሚና እጅግ ታላቅና ወሳኝ ነው። በመጀመሪያ ፣ እምነት የሕይወት ትርጉም ይሰጣል።
      </P>

      <Verse>እምነትም ተስፋ የምናደርገውን ነገር የሚያስረዳ የማይታየውንም ነገር የሚያስረግጥ ነው</Verse>

      <P>
        (ዕብ. 11:1)። እምነት ዓለምንና በውስጡ ያሉትን ነገሮች ሁሉ ማን እንደፈጠረ ለመረዳት ያስችላል ፤ የሰው ልጅ የተፈጠረበትን ዓላማና ወደፊት የሚሄድበትን
        የዘላለም መኖሪያ ያሳያል። ያለ እምነት ይህ ዓለም ድንገት የመጣ ፣ ሰውም እንዲሁ በዘፈቀደ የተገኘ ፍጡር ይመስላል ፤ በዚህ ጊዜ ሕይወት ትርጉም አልባ
        ትሆናለች። ሁለተኛ ፣ እምነት ከፈጣሪ ጋር የሚያገናኝ ዋነኛ ድልድይ ነው። እግዚአብሔርን ደስ ማሰኘት የሚቻለው በእምነት ብቻ ነው።
      </P>

      <Verse>ያለ እምነትም እግዚአብሔርን ደስ ማሰኘት አይቻልም ፤ ወደ እግዚአብሔር የሚቀርብም እግዚአብሔር እንዳለ ለሚፈልጉትም ዋጋ የሚሰጥ እንደሆነ ሊያምን ይገባዋልና</Verse>

      <P>
        (ዕብ. 11:6)። በጸሎት ወደ እግዚአብሔር የምንቀርበው ፣ ምሕረቱን የምንለምነውና የምስጋና ቍርባን የምናቀርበው በእምነት ነው።
      </P>

      <Verse>ስትለምኑ የፈለጋችሁትን ሁሉ እንዳገኛችሁ እመኑ ይሆንላችኋልም</Verse>

      <P>
        (ማር. 11:24)። ሦስተኛ ፣ እምነት በኃጢአት ፣ በፈተናና በዓለም ክፋት ላይ ድል መንሻ ኃይል ነው።
      </P>

      <Verse>ዓለምን የሚያሸንፈው እምነታችን ነውና</Verse>

      <P>
        (1ዮሐ. 5:4)። እምነት ሰይጣንን እንድንቃወም ፣ ከኃጢአት እንድንርቅና በጽድቅ ሕይወት እንድንኖር ያበረታታል። በሕይወት ውስጥ የሚያጋጥሙንን መከራዎችና
        ችግሮች በእምነት ጸንተን መቋቋም እንችላለን። አራተኛ ፣ እምነት የጽድቅና የበጎ ሥራ መሠረት ነው። ሐዋርያው
      </P>

      <Verse>ጻድቅ በእምነት ይኖራል</Verse>

      <P>
        (ሮሜ 1:17) ብሏል። እምነት በጎ ሥራን እንድንሠራ ያነሳሳል ፤ ሥራዎችም የእምነት መገለጫዎች ናቸው። አምስተኛ ፣ እምነት የዘላለም ሕይወት ተስፋ መሠረት ነው።
        በጌታችን በኢየሱስ ክርስቶስ ያመነ ሁሉ የዘላለም ሕይወት አለው (ዮሐ. 3:16)። እምነት ከሞት በኋላ ስላለው ሕይወት ፣ ስለ መንግሥተ ሰማያትና ስለ ዘላለማዊ
        ደስታ የማይናወጥ ተስፋ ይሰጣል። በአጠቃላይ ፣ እምነት የክርስትና ሕይወት መጀመርያ ፣ መካከለኛና ፍጻሜ ነው። በእምነት ወደ እግዚአብሔር እንቀርባለን ፣
        በእምነት እንኖራለን ፣ በእምነትም የዘላለምን ሕይወት እንወርሳለን። ያለ እምነት እውነተኛና ትርጉም ያለው ሕይወት መኖር አይቻልም።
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