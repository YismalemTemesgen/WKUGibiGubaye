import React from 'react';
import AnswerLayout, { P, B, Bullet } from './AnswerLayout';

export default function AtheistAnswer8Screen({ navigation }) {
  return (
    <AnswerLayout
      navigation={navigation}
      question="የዘላለም ቅጣት (ገሃነም) ከአምላክ ፍጹም አፍቃሪነት ጋር እንዴት ይጣጣማል?"
    >
      <P>
        እግዚአብሔር ማንም እንዲጠፋ አይፈቅድም፤ ነገር ግን የሰውን ነጻ ምርጫ በግዳጅ አይቀይርም።
      </P>

      <Bullet>
        <B>የሰው ምርጫ ውጤት፦</B> ገሃነም ማለት ከአምላክ ተለይቶ መኖር ማለት ነው። አንድ ሰው በሕይወት ዘመኑ ሁሉ
        ከአምላክ ተለይቶ መኖርን ከመረጠ፣ አምላክ ያንን ምርጫውን አክብሮ ዘላለም ከእርሱ እንዲለይ ይተወዋል። ቅጣቱ
        የሚመጣው ከአምላክ ፍቅር ራስን በማግለል ነው።
      </Bullet>

      <Bullet>
        <B>የፍትህ አስፈላጊነት፦</B> አምላክ ፍጹም ጻድቅ ነው። ያለ ቅጣት ፍትህ ሊኖር አይችልም። ግፈኞችና ጨካኞች
        ካለ ምንም ቅጣት ከቅዱሳን ጋር እኩል የሚኖሩባት ዓለም ፍጹም ግፍ ያለባት ትሆን ነበር።
      </Bullet>
    </AnswerLayout>
  );
}