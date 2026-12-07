import React from 'react';
import AnswerLayout, { P, B, Bullet } from './AnswerLayout';

export default function AtheistAnswer7Screen({ navigation }) {
  return (
    <AnswerLayout
      navigation={navigation}
      question="መጽሐፍ ቅዱስ ከሳይንስ ግኝቶች ጋር የሚጋጩ ታሪኮችን አልያዘም?"
    >
      <P>
        መጽሐፍ ቅዱስ የተጻፈው ስለ ፍጥረት ዝርዝር የቁስ አካል ጥናት (ፊዚክስ) ለማስተማር ሳይሆን፣ ፈጣሪን ለሰው ልጅ
        ለማስተዋወቅ ነው።
      </P>

      <Bullet>
        <B>እንደ ሰው እይታ፦</B> መጽሐፍ ቅዱስ ነገሮችን የሚገልጸው ከሰው እይታ አንጻር ነው። ለምሳሌ{' '}
        <B>ፀሐይ ወጣች</B> ሲል የፀሐይን እንቅስቃሴ ሳይሆን በሰው ዓይን የሚታየውን ክስተት ነው። ይህ መገለጫ
        በሳይንስም ሆነ በማንኛውም ቋንቋ ስህተት ተብሎ አይቆጠርም።
      </Bullet>

      <Bullet>
        <B>መሠረታዊ እውነታ፦</B> ዓለም መጀመሪያ እንዳላት፣ በደረጃ እንደተገኘችና ሰው የመጨረሻው ክቡር ፍጥረት
        መሆኑን መጽሐፍ ቅዱስ ቀድሞ ተናግሯል። ይህም ከዘመናዊ ሳይንስ ዋና ዋና መደምደሚያዎች ጋር የተጣጣመ ነው።
      </Bullet>
    </AnswerLayout>
  );
}