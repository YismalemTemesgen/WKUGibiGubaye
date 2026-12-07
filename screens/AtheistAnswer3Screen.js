import React from 'react';
import AnswerLayout, { P, B, Bullet } from './AnswerLayout';

export default function AtheistAnswer3Screen({ navigation }) {
  return (
    <AnswerLayout
      navigation={navigation}
      question="እግዚአብሔር ሁሉን ቻይ ከሆነ፣ ሊያነሳው የማይችለውን ድንጋይ መፍጠር ይችላል?"
    >
      <P>
        ሁሉን ቻይነት ማለት አምላክ ባሕርዩንና አመክንዮን የሚቃረኑ ነገሮችን ያደርጋል ማለት አይደለም።
      </P>

      <Bullet>
        <B>የአመክንዮ ቅራኔ፦ አራት ማዕዘን የሆነ ክብ</B> መፍጠር እንደማይቻል ሁሉ፣{' '}
        <B>ሁሉን ቻይ ሆኖ ሳለ አቅም የሌለው መሆን</B> በራሱ የቃላት ቅራኔ ነው። አምላክ የማይቻሉ ነገሮችን
        (ለምሳሌ ራሱን መዋሸት ወይም መካድ) አያደርግም፤ ምክንያቱም ይህ አምላክነቱን የሚቃረን ድክመት እንጂ
        ጥንካሬ አይደለም።
      </Bullet>

      <Bullet>
        <B>ፍጹምነት፦</B> አምላክ ድንጋዩን የመፍጠርም ሆነ የማንሳት ብቃት አለው። ነገር ግን አቅም ቢስ
        የሚያደርገውን ድርጊት እንዲፈጽም መጠየቅ፣ የሁሉን ቻይነትን ትርጉም ካለመረዳት የሚመጣ የቃላት ስህተት ነው።
      </Bullet>
    </AnswerLayout>
  );
}