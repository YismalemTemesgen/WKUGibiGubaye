import React from 'react';
import AnswerLayout, { P, B, Bullet } from './AnswerLayout';

export default function AtheistAnswer1Screen({ navigation }) {
  return (
    <AnswerLayout
      navigation={navigation}
      question="እግዚአብሔርን ማን ፈጠረው? ለፈጣሪስ ፈጣሪ አያስፈልገውም?"
    >
      <P>
        ይህ ጥያቄ በመንሥኤና በውጤት ሕግ ላይ ያለን የተሳሳተ መረዳት ያሳያል። ሕገ-መንሥኤ የሚሠራው
        መጀመሪያ ላላቸውና ለተፈጠሩ ነገሮች ብቻ ነው።
      </P>

      <Bullet>
        <B>መጀመሪያ የሌለው መጀመሪያ፦</B> እግዚአብሔር በባሕርዩ <B>አስፈላጊ ህልውና</B> ነው። ጊዜን፣
        ቦታንና ቁስን የፈጠረ አካል ራሱ በእነዚህ መለኪያዎች አይወሰንም። ጊዜ ከመፈጠሩ በፊት የነበረ
        በመሆኑ <B>መቼ ተፈጠረ?</B> ወይም <B>ማን ፈጠረው?</B> ተብሎ አይጠየቅም።
      </Bullet>

      <Bullet>
        <B>ከንቱ ድግግሞሽ፦</B> እያንዳንዱን ፈጣሪ ሌላ ፈጣሪ ፈጠረው ካልን፣ ሰንሰለቱ ማለቂያ
        ወደሌለው የክፍተት ጨለማ ይወስደናል። ስለዚህ በአመክንዮ ደረጃ ማንም ያልፈጠረው፣ የሁሉ ነገር
        መጀመሪያ የሆነ <B>ቀዳማዊ መንሥኤ</B> መኖር የግድ ነው።
      </Bullet>
    </AnswerLayout>
  );
}