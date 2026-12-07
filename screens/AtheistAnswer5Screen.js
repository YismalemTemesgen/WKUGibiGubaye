import React from 'react';
import AnswerLayout, { P, B, Bullet } from './AnswerLayout';

export default function AtheistAnswer5Screen({ navigation }) {
  return (
    <AnswerLayout
      navigation={navigation}
      question="ሃይማኖት የሰው ልጅ በጭንቅ ጊዜ የፈጠረው ሥነ-ልቦናዊ መጽናኛ አይደለም?"
    >
      <P>ሰው አምላክን መፈለጉ አምላክ የለም ለማለት ማስረጃ ሊሆን አይችልም።</P>

      <Bullet>
        <B>ፍላጎትና እውነታ፦</B> የሰው ልጅ ረሃብ ስለሚሰማው <B>ምግብ የለም</B> አንልም፤ ይልቁንም ረሃቡ
        ምግብ የሚባል እውነታ መኖሩን ያረጋግጣል። በተመሳሳይ የሰው ልጅ መንፈሳዊ ጥማትና መጽናኛ ፍለጋ አምላክ
        የሚባል እውነተኛ ምንጭ መኖሩን ይጠቁማል።
      </Bullet>

      <Bullet>
        <B>ሐቅና ስሜት፦</B> ሃይማኖት ሰውን ከማጽናናት ባለፈ፣ ሰው የማይወዳቸውን ብዙ ከባድ ግዴታዎችንና
        የሥነ-ምግባር ሕጎችን ይጥላል። ሰው መጽናኛ ብቻ ቢፈልግ ኖሮ፣ ራሱን የሚወቅስበትንና የሚፈረድበትን ሃይማኖት
        ባልፈጠረ ነበር።
      </Bullet>
    </AnswerLayout>
  );
}