import React from 'react';
import AnswerLayout, { P, B, Bullet } from './AnswerLayout';

export default function AtheistAnswer10Screen({ navigation }) {
  return (
    <AnswerLayout
      navigation={navigation}
      question="ሃይማኖት የጦርነትና የጥላቻ መንስኤ አይደለምን?"
    >
      <P>
        ጦርነትና ጥላቻ የሚመነጨው ከሰው ልጅ የሥልጣን ጥምና ስግብግብነት እንጂ ከእውነተኛ መንፈሳዊ ትምህርት
        አይደለም።
      </P>

      <Bullet>
        <B>የታሪክ ምስክርነት፦</B> በሰው ልጅ ታሪክ እጅግ ደም አፋሳሽ የሆኑት ጦርነቶችና ጭፍጨፋዎች የተካሄዱት
        አምላክ የለም በሚሉና ሃይማኖትን በሚቃወሙ ርዕዮተ-ዓለሞች (ለምሳሌ ኮሙኒዝም) አማካኝነት ነው።
      </Bullet>

      <Bullet>
        <B>የእምነት በጎ ተጽእኖ፦</B> እውነተኛ ሃይማኖት ሰላምን፣ ምሕረትንና ሰብአዊነትን ያስተምራል። በታሪክ
        የታዩት የሃይማኖት ጦርነቶች ሃይማኖትን ለፖለቲካ መጠቀሚያ ለማድረግ የተደረጉ እንጂ የመንፈሳዊነት
        ውጤቶች አይደሉም።
      </Bullet>
    </AnswerLayout>
  );
}