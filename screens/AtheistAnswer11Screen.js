import React from 'react';
import AnswerLayout, { P, B, Bullet } from './AnswerLayout';

export default function AtheistAnswer11Screen({ navigation }) {
  return (
    <AnswerLayout
      navigation={navigation}
      question="ሳይንስ ሁሉንም ክስተቶች ማብራራት ከቻለ፣ ለመለኮታዊ ኃይል ምን ቦታ ይተርፋል?"
    >
      <P>ሳይንስ የሚያጠናው በቤተ-ሙከራ ሊለኩና ሊታዩ የሚችሉ ቁሳዊ ነገሮችን ብቻ ነው።</P>

      <Bullet>
        <B>ከቁስ በላይ ያለ እውነት፦</B> እንደ ፍቅር፣ ሥነ-ምግባር፣ የሕይወት ትርጉም እና ውበት ያሉ እውነታዎች
        በሳይንስ መለኪያ ሊለኩ አይችሉም። ሳይንስ <B>እንዴት</B> የሚለውን ሒደት ሲያብራራ፣ ሃይማኖት ደግሞ{' '}
        <B>ለምን</B> የሚለውን ዓላማ ይገልጻል።
      </Bullet>

      <Bullet>
        <B>የተፈጥሮ ሕግጋት ምንጭ፦</B> ሳይንስ የተፈጥሮ ሕግጋትን <B>ያገኛል</B> እንጂ <B>አይፈጥርም</B>።
        እነዚህ ሕግጋት ለምን እንደዚያ ሆኑ? ለሚለው ጥያቄ ሳይንስ መልስ የለውም። ሕግ ካለ ሕግን የደነገገ መለኮታዊ
        ኃይል መኖሩ ግድ ነው።
      </Bullet>
    </AnswerLayout>
  );
}