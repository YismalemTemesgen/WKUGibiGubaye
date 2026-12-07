import React from 'react';
import AnswerLayout, { P, B, Bullet } from './AnswerLayout';

export default function AtheistAnswer4Screen({ navigation }) {
  return (
    <AnswerLayout
      navigation={navigation}
      question="ዓለም በዝግመተ ለውጥ ሂደት ከተገኘች፣ ፈጣሪ ለምን ያስፈልጋል?"
    >
      <P>
        ተፈጥሯዊ ሂደቶች የነገሮችን የአመጣጥ <B>መንገድ</B> እንጂ <B>ምንጭ</B> ሊሆኑ አይችሉም።
      </P>

      <Bullet>
        <B>የመረጃ ምንጭ፦</B> በሕያው ፍጥረት ውስጥ የሚገኘው ውስብስብ የዘረ-መል መረጃ (ዲኤንኤ) ያለ አንዳች
        አስተዋይ አእምሮ ሊገኝ አይችልም። የኮምፒውተር ሥርዓት ያለ ባለሙያ እንደማይገኝ ሁሉ፣ እጅግ ረቂቅ
        የሆነው የሕይወት መረጃም ያለ ፈጣሪ ሊገኝ አይችልም።
      </Bullet>

      <Bullet>
        <B>ከምንም ምንም አይገኝም፦</B> ሳይንስ ሕይወት ከሌለው ቁስ አካል እንዴት ሕይወት ያለው ነገር ሊገኝ
        እንደቻለ እስካሁን ማብራሪያ የለውም። ዝግመተ ለውጥ ሕይወት ካለ በኋላ ስላለው ለውጥ ይናገራል እንጂ ስለ
        መጀመሪያው የሕይወት እስትንፋስ መልስ አይሰጥም።
      </Bullet>
    </AnswerLayout>
  );
}