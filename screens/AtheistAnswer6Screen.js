import React from 'react';
import AnswerLayout, { P, B, Bullet } from './AnswerLayout';

export default function AtheistAnswer6Screen({ navigation }) {
  return (
    <AnswerLayout
      navigation={navigation}
      question="አምላክ ካለ፣ በዓለም ላይ ይህ ሁሉ ግፍና ስቃይ ለምን ይፈቀዳል?"
    >
      <P>
        ክፋት የፈጣሪ ሥራ ሳይሆን፣ ፍጥረታት ከፈጣሪ በጎነት ሲለዩ የሚፈጠር <B>የመልካም ነገር ጉድለት</B> ነው።
      </P>

      <Bullet>
        <B>የነጻ ፈቃድ ስጦታ፦</B> አምላክ ሰውን እንደ ግዑዝ መሣሪያ አላደረገውም። እውነተኛ መልካምነትና ፍቅር
        የሚገኘው በነጻ ምርጫ ነው። ሰው ክፉን የመምረጥ ነጻነት ባይኖረው ኖሮ የሥነ-ምግባር ዋጋ ባልኖረው ነበር።
        በዓለም ያለው ግፍ የሰው ልጅ ነጻነቱን አላግባብ የመጠቀሙ ውጤት ነው።
      </Bullet>

      <Bullet>
        <B>ዘላለማዊ ፍትህ፦</B> ይህ ዓለም የፈተና እንጂ የፍርድ ቦታ አይደለም። አምላክ ክፋትን ዝም የሚለው
        ለንስሐ ጊዜ ለመስጠት ነው፤ በመጨረሻ ግን እያንዳንዱ ግፈኛ የሚገባውን ዋጋ ያገኛል፣ ተበዳዮችም ዘላለማዊ
        ካሳ ይኖራቸዋል።
      </Bullet>
    </AnswerLayout>
  );
}