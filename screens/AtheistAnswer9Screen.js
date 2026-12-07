import React from 'react';
import AnswerLayout, { P, B, Bullet } from './AnswerLayout';

export default function AtheistAnswer9Screen({ navigation }) {
  return (
    <AnswerLayout
      navigation={navigation}
      question="እግዚአብሔር መኖሩን ለምን ለሁሉም በግልጽ አያሳይም? ለምን ይደበቃል?"
    >
      <P>
        አምላክ መኖሩን ለሚፈልጉት በቂ ማስረጃ ሰጥቷል፤ ለሚክዱት ደግሞ በቂ የመካድ ነጻነት ትቷል።
      </P>

      <Bullet>
        <B>ፍቅር ወይስ ፍርሃት፦</B> አምላክ በግርማውና በኃይሉ በግልጽ ቢታይ ኖሮ፣ ሰው በፍቅር ሳይሆን በፍርሃትና
        ተገዶ ያምን ነበር። እርሱ ግን የሚፈልገው በነጻነት የሚወዱትን ልቦች እንጂ በግርማው የተሸበሩ ባሪያዎችን
        አይደለም።
      </Bullet>

      <Bullet>
        <B>የልብ ዝግጁነት፦</B> እውነተኛ እውቀት የሚገኘው በትሕትና ለሚፈልጉት ነው። አምላክ ራሱን የሚገልጠው
        ለሚመራመሩ ሳይሆን ለሚጸልዩና ልባቸውን ለከፈቱለት ነው።
      </Bullet>
    </AnswerLayout>
  );
}