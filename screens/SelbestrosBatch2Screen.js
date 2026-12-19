import React from "react";
import HaymanoteReaderTemplate from "../components/HaymanoteReaderTemplate";

// Text transcribed from the reader screenshots. [[..]] marks words shown in red in the source.
const SELBESTROS_SECTIONS = [
  {
    id: "selbestros_1",
    bannerTitle: "ሃይማኖተ አበው ዘቅዱስ ሰለባስትርዮስ።",
    chapterLabel: "ምዕራፍ ፵፭። - ክፍል ፩።",
    paragraphs: [
      "፩ ፤ የሮም ሊቀ ጳጳሳት ሰለባስትርዮስ ስለ ጌታችን ስለ መድኃኒታችን [[ኢየሱስ ክርስቶስ]] ስለ ሕማሙ ከአይሁድ ጋር ካደረገው ክርክር።",
      "፪ ፤ ሰለባስትርዮስ ዛፍ ቢኖር ብርሃን ፀሐይ በቀትር ጊዜ ወድቆበት ሳለ በምሳር እንቆርጣለን ቢሉ ዛፉን በምሳር በመቱት ጊዜ ፀሐይ ወድቆበት ሳለ የብረቱ ኃይል በግንዱ ላይ የሚወድቅ አይደለም አለ፤ አይሁዳዊው ኖኅም እውነት ነው አለው።",
      "፫ ፤ ሰለባስትርዮስም ፀሐይ በምሳሩና በዛፉ ላይ ወድቆባቸው ሳለ ምሳር ፀሐይን ይቀርጠው ወይም ክርክራት ፍልቃት ያደርግበት ይቻለዋልን አለ፤ ኖኅም አይቻለውም አለ።",
      "፬ ፤ ሰለባስትርዮስም ስለ [[ክርስቶስ]] ሕማም ሞት የምንናገረው እንዲህ ነው፤ ሥጋው በዛፍ ሕማሙ በምሳር፤ መለኮትም በፀሐይ ይመሰላል፤ ጌታችን [[ኢየሱስ ክርስቶስ]] መለኮቱን ከሕማም ወገን ምንም ሳያገኘው እንዲሁ በሥጋ ታመመ አለው።",
    ],
  },
];

export default function SelbestrosBatch2Screen({ route, userId = "guest" }) {
  return (
    <HaymanoteReaderTemplate
      screenKey="selbestros"
      title="ሃይማኖተ አበው ዘቅዱስ ሰለባስትርዮስ።"
      sections={SELBESTROS_SECTIONS}
      userId={route?.params?.userId || userId}
    />
  );
}
