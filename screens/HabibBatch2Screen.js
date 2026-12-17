import React from "react";
import HaymanoteReaderTemplate from "../components/HaymanoteReaderTemplate";

// Text transcribed from the reader screenshots. [[..]] marks words shown in red in the source.
const HABIB_SECTIONS = [
  {
    id: "habib_1",
    bannerTitle: "ሃይማኖተ አበው ዘቅዱስ ሐቢብ።",
    chapterLabel: "ምዕራፍ ፸። - ክፍል ፩።",
    paragraphs: [
      "፩ ፤ ይኸውም የተወደደ ማለት ነው በተክሪት በወይከኒና በአበሪዳ ኤኢስ ቆፅስነት የተሾመ ሐቢብ ለደቡብና ለምዕራብ ቤተ ክርስቲያን በጸፈው መልእክቱ እንዲህ አለ፤ [[እግዚአብሔርስ]] በባሕርይ አንድ ነው፤ አንድ ሲሆን ሦስት፤ ሦስት ሲሆን አንድ ነው፤ [[የእግዚአብሔር]] ቃሉ ጥበቡ የባሕርዩ መታወቂያ ከሦስቱ አካላት አንዱ አካል [[እግዚአብሔር]] ወልድ ጊዜው ሲደርስ በአባቱ ፈቃድ በራሱ ፈቃድ ከሰማይ ወርዶ በግብረ መንፈስ ቅዱስ ከቅድስት [[ድንግል ማርያም]] ነፍስን ሥጋን ነሥቶ ሰው ሆነ፤ በነሣው ሥጋም በመካከላችን ተገለጠ፤ ስለ እሱ የተናገሩት የነቢያት ቃል በእሱ ሰው መሆን ተፈጸመ።",
      "፪ ፤ ከእሷ የነሣው ሥጋ ግን በሐሰት አይደለም፤ የካዱ ሰዎች እንደ ተናገሩት በኅድረት አይደለም፤ እሱ ፍጹም ሥጋን ነሣ እንጂ፤ የእውነት መምህር ወንጌላዊ ዮሐንስ በመጽሐፉ መጀመሪያ ቃል ሥጋ ሆነ በእኛም አደረ ለአባቱ አንድ እንደሆነ ልጅ ያለ ክብሩን አየንለት ብሎ እንደ አስተማረን። ዮሐ ፳፥፲9።",
    ],
  },
  {
    id: "habib_2",
    bannerTitle: "ሃይማኖተ አበው ዘቅዱስ ሐቢብ።",
    chapterLabel: "ክፍል ፪።",
    paragraphs: [
      "፫ ፤ ዳግመኛ በዚህ ድርሳን ጥቂት እልፍ ብሎ፤ [[ክርስቶስስ]] መለኮትን ተገልጦ አየን ማለት ነው፤ ይኸውም ከእኛ የነሣው ሥጋ ነው።",
    ],
  },
  {
    id: "habib_3",
    bannerTitle: "ሃይማኖተ አበው ዘቅዱስ ሐቢብ።",
    chapterLabel: "ክፍል ፫።",
    paragraphs: [
      "፬ ፤ ዳግመኛም ከሦስቱ መልእክታት ምሥጢረ ሥላሴንና ምሥጢረ ሥጋዌን በተናገረበት በሦስተኛው መልእክት እንዲህ አለ፤ እኛ ክብር ይግባውና ሰው እንደሆነ ከዚህ መጽሐፍ በሌላ አንቀጽ ተናግረናል፤ ነገር ግን በመለኮቱ ያይደለ በሥጋው ሞተ ተብሎ ተነገረ በሥጋው ሞተ መባሉም ነፍሱ ከተፈጠረች ከሥጋው መለየቷ ነው፤ መለኮት ግን ከሥጋውም ከነፍሱም አልተለየም፤ እንደ ተናገርን ከሥጋ ከነፍስ ጋር ተዋሕዶ ይኖራል እንጂ።",
    ],
  },
];

export default function HabibBatch2Screen({ route, userId = "guest" }) {
  return (
    <HaymanoteReaderTemplate
      screenKey="habib"
      title="ሃይማኖተ አበው ዘቅዱስ ሐቢብ።"
      sections={HABIB_SECTIONS}
      userId={route?.params?.userId || userId}
    />
  );
}
