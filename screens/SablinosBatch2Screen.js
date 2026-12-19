import React from "react";
import HaymanoteReaderTemplate from "../components/HaymanoteReaderTemplate";

// Text transcribed from the reader screenshots. [[..]] marks words shown in red in the source.
const SABLINOS_SECTIONS = [
  {
    id: "sablinos_1",
    bannerTitle: "ሃይማኖተ አበው ዘቅዱስ ሳዊርያኖስ።",
    chapterLabel: "ምዕራፍ ፵። - ክፍል ፩።",
    paragraphs: [
      "፩ ፤ በኤላ ኤጲስ ቆጶስነት የተሾመ በምግባር በሃይማኖት ፍጹም የሚሆን ቅዱስ ሳዊርያኖስ እንዲህ አለ፤ ይህችም አስቀሎና ናት።",
      "፪ ፤ በማይመረመር ልደት ከአብ እንደተወለደ በአካላዊ ቃል እናምናለን፤ ዓለም ሳይፈጠር የነበረ ዓለምን አሳልፎ ለዘለዓለም የሚኖር ቀዳማዊ ደኃራዊ እርሱ ነው። ዮሐ ፩፥፩-፲፬። ራእ፡ዮሐ ፩፥፲፯ እና ፲፰።",
      "፫ ፤ ዳግመኛ ከአምስት ሺህ አምስት መቶ ዘመን በኋላ በምድር ላይ ከእመቤታችን ከቅድስት [[ድንግል ማርያም]] እርሱ በሥጋ ተወለደ፤ በዚህ ዓለም ተወለደ ሰው ሁሉ ከዳግማዊ አዳም ዳግመኛ ይወለድ ዘንድ ይሽውም [[እግዚአብሔር]] ቃል ነው። ገላ ፬፥፬። ሮሜ ፯፥፬። ፩፡ቆሮ ፲፭፥፵፭-፵፯።",
    ],
  },
];

export default function SablinosBatch2Screen({ route, userId = "guest" }) {
  return (
    <HaymanoteReaderTemplate
      screenKey="sablinos"
      title="ሃይማኖተ አበው ዘቅዱስ ሳዊርያኖስ።"
      sections={SABLINOS_SECTIONS}
      userId={route?.params?.userId || userId}
    />
  );
}
