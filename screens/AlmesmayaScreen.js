import React, { useRef, useState } from 'react';
import { Text, View, ScrollView, TouchableOpacity, StyleSheet } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useTheme } from '../ThemeContext';

/* ------------------------------------------------------------------
   እልመስጦአግያ  (ሃይማኖተ አበው – የመጀመሪያው ንባብ)

   • Text is stored as data (CHAPTERS) so the layout stays clean.
   • Words wrapped in {{ ... }} are shown in highlight colour
     (ኢየሱስ ክርስቶስ, እግዚአብሔር ...).
   • `r` = scripture references, shown under each verse in a small
     muted line so the main text stays easy to read.
------------------------------------------------------------------- */

const CHAPTERS = [
  {
    n: '፩',
    verses: [
      {
        n: '፩',
        t: 'አንድ አምላክ በሚሆን በአብ በወልድ በመንፈስ ቅዱስ ስም አምነን ሐዋርያት የሰበሰቡዋት አንዲት ምእመናን (ቤተ ክርስቲያንን) ያስተማሩ የአበውን ሃይማኖት መጻፍን ድኅነታችን በተገኘበት በጌታችን በ{{ኢየሱስ ክርስቶስ}} አጋዥነት እንጀምራለን።',
      },
      {
        n: '፪',
        t: 'ስለከበረችው ሃይማኖት መንፈስ ቅዱስ በቃላቸው የተናገረውን ከእነርሱ ያንዱንም ያንዱን ሁሉ ሃይማኖት መናገርን እንጀምራለን።',
      },
      {
        n: '፫',
        t: 'ስለ ምሥጢረ ሥላሴ ከሦስቱ አካላት አንዱ አካል ቃል ሰው ስለመሆኑ፤ ከመናፍቃንም ጋር ስለተደረገው ክርክር።',
        r: '፪ ቆሮ ፲፫፥፲፬።',
      },
      {
        n: '፬',
        t: 'አስቀድመን {{ጌታችን መድኃኒታችን ኢየሱስ ክርስቶስ}} የተናገረውን ከመጽሐፈ ኪዳን እንጽፋለን።',
      },
      {
        n: '፭',
        t: 'የዓለም ብርሃናት የዓለም መምህራን ዐሥራ ሁለቱ ሐዋርያት ያስተማሩትን ተባባሪያቸው ምርጥ ዕቃ ጳውሎስም የተናገረውን እናስከትላለን።',
        r: 'መዝ ፲፰ (፲፱)፥፬። ማቴ ፭፥፲፬። ፲፱፥፳፰። ግብ ሐዋ ፱፥፲፭።',
      },
      {
        n: '፮',
        t: 'የጌታችን ወንድም የተባለ የኢየሩሳሌም ኤጲስ ቆጶስ ያዕቆብም የተናገረውን፤ ወንጌልን ያስተማሩ ሰባ ሁለቱ አርድእትና ሰባቱ ዲያቆናት ያስተማሩትን።',
        r: 'ሉቃ ፲፥፩። ግብ ሐዋ ፮፥፩-፮። ገላ ፩፥፲፱። ያዕ ፩፥፩።',
      },
      {
        n: '፯',
        t: 'ከእስክንድርያ ሊቃነ ጳጳሳት አንዱ አባ ክርስቶዶሉ እስከ ተሾመባት ፍጻሜ ዘመን ድረስ ከሐዋርያት በኋላ በተከታታዩ ትውልድ የተነሡ አባቶች ሊቃነ ጳጳሳትና የሚመስሏቸው ኤጲስ ቆጶሳት የተናገሩትን እንጽፋለን።',
      },
      {
        n: '፰',
        t: 'ካሙት ከተጠመቁት ወገን ሃይማኖትን በለወጡ ሰዎች ላይ ከእነርሱ በጉባዔ የታዘዘ ግዝት፤ ሃይማኖትን ለማጽናትም ከተናገሩት ብዙ ምስክር ይከተላል።',
      },
      {
        n: '፱',
        t: 'ከቅብጥ ወደ ዐረብ ተተረጐሙ፤ አሁንም በ{{እግዚአብሔር}} ፈቃድ በከሀሊነቱም ከዐረብ፤ ወደ ግዕዝ ተተረጐምነው።',
      },
      {
        n: '፲',
        t: 'ሁሉን ማድረግ የሚችለው፤ የሚሳነው የሌለ ለዘለዓለሙ አሜን።',
        r: 'ኤር ፴፪፥፲፯። ሉቃ ፩፥፴፯።',
      },
    ],
  },
  {
    n: '፪',
    verses: [
      {
        n: '፩',
        t: 'ዐሥራ ሁለቱ ሐዋርያት ምርጥ ዕቃ ጳውሎስ የጌታ ወንድም የተባለ የኢየሩሳሌም ኤጲስ ቆጶስ ያዕቆብ ፥ ሰባቱ ዲያቆናት ሰባ ሁለቱ አርድእት {{ጌታችን ፈጣሪያችን መድኃኒታችን ኢየሱስ ክርስቶስ}} ለእኛ ለሐዋርያት ያስተማረን ሃይማኖት ከመጽሐፈ ኪዳን የተገኘች ናት ይህቺን ሃይማኖት ምእመናን ከቅዳሴ በፊት ያንብቧት አሉ።',
      },
      {
        n: '፪',
        t: 'ይህቺውም ምእመናን ከቅዳሴ አስቀድመው የሚያነብቧት {{ጌታችን ፈጣሪያችን መድኃኒታችን ኢየሱስ ክርስቶስ}} ለደቀ መዛሙርቱ ያስተማራቸው ሃይማኖት ናት።',
      },
      {
        n: '፫',
        t: 'ቅድም ዓለም የነበረው ዓለምን አሳልፎ ለዘለዓለም የሚኖረው ለኩነተ ሥጋ የመጣው፤ ዳግመኛም ይህን ዓለም ለማሳልፍ የሚመጣው።',
        r: 'መዝ ፹፱ (፺)፥፪። ዮሐ ፩፥፩-፲፬።',
      },
      {
        n: '፬',
        t: 'የታመመው የሞተው የተቀበረው የተነሣው ከአብ የተገለጠው ፃዕሪ ሞትን ያስጠፋው ከሙታን ተለይቶ የተነሣው ነው።',
        r: 'መዝ ፲፭ (፲፮)፥፲። ኢሳ ፶፫፥፬-፲፪። ማቴ ፳፮፥፳፮። ፩ ጴጥ ፫፥፲፱። ዮሐ ፲፱፥፴፬። ፩ ቆሮ ፲፭፥፫-፬። ግብ ሐዋ ፪፥፳፬።',
      },
      {
        n: '፭',
        t: 'በመንፈስ ቅዱስ ሕይወትነት የአዳምን ባሕርይ ያከበረው የባሕርይ አምላክ ያደረገው እርሱ ነው።',
      },
      {
        n: '፮',
        t: 'መዋቲ ሥጋን የተዋሐደው ያስነሣው ወደ ሰማይ ያወጣው ሞትን በሥጋ ድል የነሣው ፭ሺ ፭፻ ዘመን ነግሦ ሥልጣኖ የነበረ ዲያብሎስን ያጠፋው እርሱ ነው።',
        r: 'ዮሐ ፲፥፲፯-፲፰። ፩ ጴጥ ፫፥፲፰፣ ፳፪።',
      },
      {
        n: '፯',
        t: 'ኃይሉ የሚገለጥባት ኃጢአትን ፍዳን አጥፍቶ ቍራኝነትን አጠፋ።',
        r: 'መዝ ፶፯ (፶፰)፥፲፩-፲፪። ፻፶፬ (፻፶፭)፥፯-፰። ቈላ ፪፥፲፭። ፩ ዮሐ ፫፥፰።',
      },
      {
        n: '፰',
        t: 'ፊቱ በጨለማ የተሸፈነ ዲያቢሎስ በልደት ሥልጣን ያለው ወልደ {{እግዚአብሔር}} ከድንግል ሥጋን ተዋሕዶ ወደ ሲኦል ወርዶ ባየው ጊዜ ፈራ ደነገጠ።',
        r: 'ሕዝ ፴፩፥፲፮-፲፯። ፩ ጴጥ ፫፥፲፱።',
      },
      {
        n: '፱',
        t: 'የማይለይ ምክር እርሱ በአንዲት ፈቃድ ከአባቱ ጋር ሰማያትን ፈጠረ።',
        r: 'ዘፍ ፩፥፩። ዮሐ ፩፥፩።',
      },
      {
        n: '፲',
        t: 'ከአባቱ ጋር ለመላእክት ዘውዳቸው ነው። ለመላእክት አለቆችም ኃይላቸው ነው። የኃያላን ፈቃዳቸው ነው። ለአጋዕዝት ርቀታቸው ነው።',
        r: 'መዝ ፺፮ (፺፯)፥፯። ፻፵፰ (፻፵፱)፥፪-፭።',
      },
      {
        n: '፲፩',
        t: 'ለዘለዓለም ጸንታ የምትኖር መንግሥት ያለቻት ገዥ እርሱ ነው። ለቅዱሳን ገዥ ነው።',
        r: 'መዝ ፻፵፫ (፻፵፬)፥፲፫። ዳን ፯፥፲፬። ሉቃ ፩፥፴፫።',
      },
      {
        n: '፲፪',
        t: 'የማይመረመር የአብ ሕሊናው እርሱ ነው። የአብ ጥበቡ እርሱ ነው። የአብ ኃይሉ እርሱ ነው። ቀኝ እጁ እርሱ ነው።',
      },
      {
        n: '፲፫',
        t: 'ምክሩ ሕሊናው እርሱ ነው። ቀኝ እጁ ክንዱ እርሱ ነው።',
        r: 'ኢሳ ፱፥፮። ፶፫፥፩። ዮሐ ፲፪፥፴፰። ሮሜ ፲፥፲፮።',
      },
    ],
  },
  {
    n: '፫',
    verses: [
      {
        n: '፩',
        t: 'የድኅነታችን መገኛ እርሱ እንደሆን እናምናለን የሚሠውር የሚረዳ።',
        r: 'መዝ ፳፯ (፳፰)፥፯። ግብ ሐዋ ፬፥፲፪።',
      },
      {
        n: '፪',
        t: 'ዋጋ የሚሰጥ መምህር የሚከራከርልን እርሱ ነው። አምባ መጠጊያችን በረድኤት የሚቀበለን ጠባቂያችን በሃይማኖት የሚያጸናን እርሱ ነው።',
        r: 'ማቴ ፲፰፥፳። ፩ ጢሞ ፬፥፲፮።',
      },
      {
        n: '፫',
        t: 'በር አማጋ (መሰማሪያ) የሕይወት መገኛ የሚያድን ምግባችን። የሚፈርድልን መጠጣችን ነው።',
        r: 'ዮሐ ፲፥፱-፲፭። ፮፥፵፰-፶፪። ፩ ቆሮ ፲፥፲፮-፲፯።',
      },
      {
        n: '፬',
        t: 'መከራ እንደተቀበለ የምናምንበት እርሱ ነው የተወለደ ያልተፈጠረ የሞተው እርሱ ሕያው ነው።',
        r: 'ሉቃ ፳፬፥፭። ዮሐ ፩፥፩። ፩ ቆሮ ፲፭፥፫።',
      },
      {
        n: '፭',
        t: 'የማይለይ የአብ ልጅ እርሱ ነው ኃጢአት ሳያኖርበት ኃጥእ የተባለ እርሱ ነው።',
        r: 'ኢሳ ፶፫፥፱-፲፪። ዮሐ ፰፥፵፮። ፪ ቆሮ ፭፥፳፩።',
      },
      {
        n: '፮',
        t: 'በልዕልና ካለ ከአብ አንድነት ሳይለይ ከሰማይ የወረደው በሥጋው በተቀበለው መከራ አዳነን።',
        r: 'ዮሐ ፲፮፥፳፰። ዕብ ፱፥፲፪።',
      },
      {
        n: '፯',
        t: 'ሀብተ ንጽሕ ሀብተ ሕይወት የሚሆን የሚያድን ሥጋውን ደሙን ያደለን እርሱ ነው። በማየ ጥምቀት ያነጻን እርሱ ነው።',
        r: 'ኤፌ ፭፥፳፮ እና ፳፱። ፩ ቆሮ ፮፥፲፩።',
      },
      {
        n: '፰',
        t: 'ለዘለዓለም አድሮባቸው የሚኖር ሲሆን በሚፈሩት ሰዎች ልቡና አድሮ ዕውቀትን የሚገልጽ እርሱ ነው።',
        r: 'ዘሌዋ ፳፮፥፲፩-፲፪። ኤር ፴፩፥፴፩-፴፫። ፪ ቆሮ ፮፥፲፮-፲፰።',
      },
      {
        n: '፱',
        t: 'ሰይጣን ከሚሔድበት ሁሉ እንድንለይ ያደረገን እርሱ ነው። ነፍሳትን ከኃጢአት የሚለይ የሚያነጻ እርሱ ነው። ሁላችን የምናምንበት እርሱ ከዘመናት ሁሉ በፊት የነበረ አምላክ ነው።',
        r: 'ቈላ ፩፥፲፫። ፩ ጴጥ ፪፥፳፭። ዮሐ ፩፥፩።',
      },
      {
        n: '፲',
        t: 'እርሱ ቅድመ ዓለም ከነበረ ከአብ ጋር ለዘለዓለም ጸንቶ የሚኖር ነው።',
        r: 'ዮሐ ፲፯፥፭።',
      },
      {
        n: '፲፩',
        t: 'እርሱ ከምትናደድ ሕሊና የተነሣ ስሕተት በአመጣው መባከንና አእምሮ በማጣት ዓለም በፍዳ ተይዞ ሲጎዳ ባየው ጊዜ ባሕርየ ሰብእን ሊያድን ወዶ በሰማይ ካሉ መላእክት ተሠውሮ በድንግል ማኅፀን ተወሰነ።',
        r: 'ዘፀአ ፫፥፯-፰። ግብ ሐዋ ፲፯፥፴።',
      },
      {
        n: '፲፪',
        t: 'ወደ እርሱ አቀረበን፤ ክፉ ሕሊናችንን ሁሉ አራቀ አጋንንትን፤ አደረጋቸው።',
        r: 'ዮሐ ፲፭፥፲፭። ኤፌ ፪፥፲፫።',
      },
      {
        n: '፲፫',
        t: 'የማይመረመር የማይለወጥ ቃል የሚለወጥ ሥጋን ተዋሐደ መለወጥ ይስማማው የነበረ ሥጋን የማይለወጥ አደረገው። ስለዚህም በተዋሐደው በመዋቲ አዳም ሥጋ ተገለጠ። የማይለወጥ ባሕርይ ያለው ቃል የሚለወጥ ባሕርይ ባለው ሥጋ ሞተ በፍዳ የተያዙትን በወንጌሉ አዳናቸው።',
        r: 'ዮሐ ፩፥፲፬። ፩ ጢሞ ፫፥፲፮። ፊልጵ ፪፥፮-፰። ፩ ጴጥ ፫፥፲፰።',
      },
      {
        n: '፲፬',
        t: 'እውነተኛ ትእዛዙን ሰጣቸው ይኸውም የጌትነቱን ነገር የምትናገር የወንጌል ቃል ነው። ከሰውም የሰይጣንን ቍራኝነት አጠፋ። በጌታችን ሞት ሕይወትን እናገኝ ዘንድ ካለማወቅም ዕውቀትን ገንዘብ እናደርግ ዘንድ በማታልፍ መንግሥተ ሰማያት ለመኖር ከንዋመ ሐኬት እንንቃ።',
        r: 'ማቴ ፮፥፲-፲፫። ዮሐ ፫፥፲፮፤ ፲፬፥፮። ዕብ ፱፥፲፭። ሮሜ ፲፫፥፲፩-፲፫።',
      },
      {
        n: '፲፭',
        t: 'ሰውም ቢሆን {{ክርስቶስ የእግዚአብሔር}} ልጅ ነው። ሥጋዊ ልደትን ለመወለድ የመጣ ቀዳማዊ እርሱ ለመወለድ ከአዳም የተገኘ መዋቲ ሥጋን ነሣ።',
        r: 'ገላ ፬፥፬።',
      },
      {
        n: '፲፮',
        t: 'ሰው የሆነው እርሱ እውነተኛ አምላክ ነው። አስቀድሞ በነቢያት የታወቀ በሐዋርያትም የተሰበከ።',
        r: 'ዮሐ ፩፥፲፬። ሮሜ ፱፥፭። ግብ ሐዋ ፭፥፴፩።',
      },
      {
        n: '፲፯',
        t: 'ሰዎች ሁሉ የሚያምኑበት በ{{እግዚአብሔር}} አብ ምስክርነት የተገለጠ ከመላእክት የተመሰገነ።',
        r: 'ሉቃ ፪፥፲፫ እና ፲፬።',
      },
    ],
  },
  {
    n: '፬',
    verses: [
      {
        n: '፩',
        t: 'ስለእኛ ተሰቀለ በመስቀሉም ጽናችን ቤዛችን ድኅነታችን ተደረገልን።',
        r: '፩ ጴጥ ፪፥፳፬።',
      },
      {
        n: '፪',
        t: 'ይኸውም ከ{{እግዚአብሔር}} የማትርቅ መቸም መች የማትለይ ሁልጊዜ የማትመጠን የቸርነቱን ብዛት በመናገር የማይፈጸም ደስታ ያለበት ረቂቅ ምሥጢር ነው።',
        r: '፩ ቆሮ ፩፥፲፰። ዕብ ፲፪፥፪።',
      },
      {
        n: '፫',
        t: 'በነዚህ በላይና በታች ከናፍር እሷን ጠንቅቆ መናገር አይቻልም ምእመናን መርምረው የማይደረሱበት ረቂቅ ምሥጢር ነው። ግን ምንም የማይመረመር ቢሆንም እነርሱ ያውቁታል። እናመሰግነው ዘንድ የምንመካ በት መስቀል ይህ ነው።',
        r: 'መዝ ፲፰ (፲፱)፥፩-፪። ገላ ፮፥፲፬። ማቴ ፲፩፥፳፭። ፪ ቆሮ ፲፩፥፴።',
      },
      {
        n: '፬',
        t: 'በእርሱ የምናምን ከተነገረው ሁሉ ፍጹማን የምንሆን እኛ ምእመናን ከምትጋለጥ ሕሊናችን ሁሉ ሰውነታችንን እንለይ። በእውነት እንደሌለች እናድርጋት በዚሁም በበጎ ሕሊና ጽኑዓን እንሆናለን።',
        r: 'ሮሜ ፮፥፲፩-፲፫። ፪ ቆሮ ፯፥፩።',
      },
      {
        n: '፭',
        t: 'ሰውነታችሁን ከኃላፊው ግብር ለዩ አፍአዊ ጐሮዋችሁን ከመስማት አፍአዊ ዓይናችሁን ከማየት ከልክሉ።',
        r: '፩ ጴጥ ፬፥፪-፫። መዝ ፻፲፰ (፻፲፱)፥፴፮-፴፯። ማቴ ፭፥፳፰ እና ፴።',
      },
      {
        n: '፮',
        t: '{{ኢየሱስ ክርስቶስ}} የሚወደውን ታውቁ ዘንድ የድኅነታችሁንም ምሥጢር ታስተውሉ ዘንድ።',
        r: '፩ ተሰ ፬፥፫-፯።',
      },
      {
        n: '፯',
        t: 'እናንተ በ{{ክርስቶስ}} የምትመኩ የከበራችሁ ወንዶችና ሴቶች የነፍስ ሥራ ሥሩ ሕጉን ያጸናላችሁ መንፈስ ቅዱስን ያሳደረባችሁ እናንተ ናችሁ።',
        r: '፪ ቆሮ ፭፥፲፯። ኤፌ ፬፥፴-፴፪። ኢሳ ፶፱፥፳፩። ዕብ ፮፥፬-፲፪።',
      },
      {
        n: '፰',
        t: 'ሰው ሆኖ መከራ ከተቀበለ በኋላ ወደ ሲኦል ወርዶ የሙታንን ነፍስ ለሕይወት የማረከ እርሱ ነው።',
        r: 'መዝ ፷፯ (፷፰)፥፲፰። ኤፌ ፬፥፰።',
      },
      {
        n: '፱',
        t: 'ሥጋን ከብልየቱ የአደሰው ከመለወት አድኖ የተዋሐደው ይህ ማነው?',
        r: 'ዮሐ ፩፥፲፬።',
      },
      {
        n: '፲',
        t: 'ያለመለወት የተወለደ ሕማም ሞትን ገንዘብ ያደረገ ይህ ማነው? እርሱ ግን አይለወጥም።',
        r: 'ዕብ ፲፫፥፰።',
      },
      {
        n: '፲፩',
        t: 'ምድራዊ ሥጋን የተዋሐደ ይህ ማነው? እርሱ ግን ሰማያዊ ነው።',
        r: '፩ ቆሮ ፲፭፥፵፯።',
      },
      {
        n: '፲፪',
        t: 'ከሕጌ (ከኃጢአት) የተለየ ይህ ማነው? ከእኔ ዘንድ የነበሩ አሕዛብን ከወገኖቼ ለይቶ የሚማርካቸው ይህ ማነው?',
        r: 'ኢሳ ፶፫፥፱። ፩ ጴጥ ፪፥፳፪። ዮሐ ፰፥፵፮። ፪ ቆሮ ፭፥፳፩።',
      },
      {
        n: '፲፫',
        t: 'ለነደ እሳት ለሞት ምግብ ሆኖ የነበረ ዛሬ ግን ድል የነሣቸው ይህ ማነው? ጨለማን የተመሉ መቃብር ሲኦል ይዘው ሊያስቀሩት ያልተቻላቸው ይህ ማነው?',
        r: 'ዘዳግ ፴፪፥፳፪። ሮሜ ፲፥፯። ኤፌ ፬፥፱-፲።',
      },
      {
        n: '፲፬',
        t: 'በዚህ እንግዳ መልክ በዚህ እንግዳ ክብር ያለ በርሱ ላደርገው የምወደውንም ሥልጣኑ የምትከለክልኝ ይህ ማነው? ያለኃጢአት የሞተ ይህ ማነው? በብርሃኑ ብዛት የጨለማውን አብጋዝ ዕወር ያደረገው ይህ ማነው?',
        r: 'ኢሳ ፷፩፥፩። ፩ ቆሮ ፲፭፥፶፬-፶፭። ዮሐ ፲፪፥፴፭። ሉቃ ፳፬፥፶፫።',
      },
      {
        n: '፲፭',
        t: 'ወገኖቹን ይገዛ ዘንድ ያልተወው ይህ ማነው? ተሰተተውኝ የነበሩ ነፍሳትን ሁሉ ወደሰማይ ያወጣል እንጂ በሕማም በሞት ከሚለወጥ ባሕርይ ጋር አንድ የሆነ እንዳልቈራኘው የሚከለክልኝ ይህ ሥልጣን ምንድር ነው? ልቈራኘው የማይቻለኝ ይህ ማነው? ሕፀፅ የሌለበት ይህ ብርሃን የሚከበው ይህ ማነው?',
        r: 'ዮሐ ፲፪፥፴፪። ግብ ሐዋ ፪፥፳፬ እና ፳፮። መዝ ፲፭ (፲፮)፥፰ እና ፲።',
      },
      {
        n: '፲፮',
        t: 'ወገኖቹን እንዳላጠፋ ከሹመቴ የሻረኝ ይህ ማነው? በርሱ ላይ ግን ሥልጣኔ ፥ የምጎዳው የለኝም።',
        r: 'ዮሐ ፲፬፥፴። ፲፮፥፲፩።',
      },
      {
        n: '፲፯',
        t: 'ይኸውም የተሰቀለው {{ኢየሱስ ክርስቶስ}} ነው። በግራ የነበረው ወደቀኝ ያለፈበት እርሱ ነው።',
        r: '፩ ቆሮ ፩፥፳፫።',
      },
      {
        n: '፲፰',
        t: 'በሲኦል የነበሩ ነፍሳትን በልዕልና ወዳለች ወደገነት ያወጣቸው ከክብራቸው ወጥተው የነበሩትን ወደልጅነት የመለሳቸው እርሱ ነው።',
        r: 'ማቴ ፳፯፥፶፪። ኤፌ ፬፥፱-፲።',
      },
    ],
  },
  {
    n: '፭',
    verses: [
      {
        n: '፩',
        t: 'ከሙታን ተለይቶ ተነሥቶ ሲኦልን ረግጦ በሞቱ ሞትን አጥፍቶ በሦስተኛው ቀንም ከሙታን ተለይቶ ከተነሣ በኋላ አባት ሆይ አመሰግንሃለሁ ብሎ ሥግው ቃል አመሰገነ።',
        r: 'መዝ ፳፩ (፳፪)፥፳፪። ማቴ ፲፩፥፳፭። ዕብ ፪፥፲፪።',
      },
      {
        n: '፪',
        t: 'የማመሰግንህም የምለው በኢሊህ ሥጋውያን ከናፍር አይደለም እውነትና ሐሰት በሚነገሩባት በዚች አንደበት አይደለም ከሥጋዊ ባሕርይ በሚገኝ በዚህ ቃልም አይደለም ንጉሥ ከአንተ ተገኝቶ በሁሉ ዘንድ በሚታወቅ በዚህ ቃል ነው እንጂ ይህ ቃል ከሥጋዊ ኪታራ ጋር የማይመሳሰል ነው።',
        r: 'መዝ ፵፬ (፵፭)፥፩ እና ፫። ዮሐ ፩፥፩-፫።',
      },
      {
        n: '፫',
        t: 'ወደ ሥጋዊ ጎሮ የማይገባ ነው በዚህ ዓለም ባለ በምድርም በሚነገር ቃል አይደለም።',
        r: 'ዘፍ ፳፰፥፲፯።',
      },
      {
        n: '፬',
        t: 'ከአንተ ተገኝታ ፍጥረት ሁሉ በተፈጠረባት ቃል ነው እንጂ በአንተና በእኔ ህልውና ባለ መንፈስ ቅዱስ ህልው ሆኖ የሚናገር ይህ ቃል ነው።',
        r: 'መዝ ፴፪ (፴፫)፥፮። ዮሐ ፩፥፫። ፲፭፥፳፮።',
      },
      {
        n: '፭',
        t: 'ራስህ የምትወደድ ራስህ የምትመሰገን አንተ አብ ነህና ፍጹማን ክቡራን የሚሆኑ የምእመናን ወገኖች ሁሉ ወደአንተ የሚጸልዩበት ነው።',
        r: 'ዘፀአ ፳፫፥፲፭። ፩ ቆሮ ፲፬፥፲፭።',
      },
      {
        n: '፮',
        t: 'ወዳጅ አንተን ይጠራሉ አንተን መጋቢ አንተን ረዳት አንተን ይጠራሉ።',
        r: 'መዝ ፴፱ (፵)፥፲፯። ማቴ ፮፥፱-፲፫።',
      },
      {
        n: '፯',
        t: 'የሁሉ ፈጣሪ ሁሉ ላንተ ይገዛልና ሁሉ በአንተ ቃል ተፈጥሯልና ቅድመ ዓለም የነበርክ አንተ ነህና ካንተ በቀር ሌላ አምላክና የለምና በእውነት ለዘላለም የምትኖር አንተ ብቻ ነህ።',
        r: 'መዝ ፹፱ (፺)፥፪። ፻፩ (፻፪)፥፳፭-፳፰። ኢሳ ፵፭፥፭።',
      },
      {
        n: '፰',
        t: 'ጠባቂው የምሥጢራትን ስልት ይገልጥ ዘንድ ወደአብ ከመጸለዩና ከመውጣቱ በፊት እንድታውቁ እንድትረዱ {{ኢየሱስ}} ጠባቂው እልመስጦአግያን ያውቅ ዘንድ ይገባዋል አለን ይህቺውም የመንግሥተ ሰማያት መግቢያ በር ማለት ናት።',
        r: 'ዮሐ ፲፯፥፲፯-፳፫። ማቴ ፯፥፲፫።',
      },
      {
        n: '፱',
        t: 'በሥጋ ወደሙ የተዘመዱት በጸሎተ ቅዳሴም ስሙን የሚጠሩት ማን እንደሆነ በእዝነ ልቡናቸው ቢያውቁ ቢረዱ ፤ ይጠቀማሉና።',
        r: 'ሉቃ ፳፪፥፲፱-፳። ፩ ቆሮ ፲፩፥፳፫-፳፮።',
      },
      {
        n: '፲',
        t: 'ዳግመኛም አዲሶች አማኞችን እናንተ ወንድሞች ወደ {{እግዚአብሔር}} ቀርባችኋል በእርሱ ብቻ አምናችሁ ጸንታችሁ እንዳላችሁ አውቃችኋል ይበላቸው።',
        r: 'ኤፌ ፪፥፲፫። ዮሐ ፲፯፥፲፯።',
      },
      {
        n: '፲፩',
        t: 'እርስዋን ይሰጣችሁ ዘንድ የተናገራት ሃይማኖትን ገንዘብ ታደርጓት ዘንድ።',
        r: 'ዮሐ ፮፥፳፱።',
      },
      {
        n: '፲፪',
        t: 'ይህቺውም ዓይን ያላት ጎሮ ያልሰማት በሰው ልቡና ያልታሰበች {{እግዚአብሔር}} ለሚወዱት ያዘጋጀት ናት።',
        r: 'ኢሳ ፷፬፥፬። ማቴ ፳፭፥፴፬። ፩ ቆሮ ፪፥፱-፲።',
      },
      {
        n: '፲፫',
        t: 'ሙሴ ሌሎቹም ቅዱሳን ነቢያት ሃይማኖት የእግዚአብሔር ገንዘብ መሆኗን እንደተናገሩ።',
        r: 'ዘዳግ ፯፥፱። ዳን ፫፥፲፮-፲፰። ዕንባቆም ፪፥፬።',
      },
      {
        n: '፲፬',
        t: 'ክብር ምስጋና ጽንዕ ለዘለዓለሙ የሚገባው። አሜን።',
      },
    ],
  },
];

/* ---------------- colours (light = warm parchment, dark = deep slate) ---------------- */
const LIGHT = {
  bg: '#FBF6EA',
  card: '#FFFDF8',
  border: '#E7DCC0',
  text: '#2B2118',
  muted: '#7A6A55',
  highlight: '#A31621',
  accent: '#1F2F5C', // midnight indigo
  accentSoft: '#E8ECF8',
  gold: '#B98A1F',
  goldSoft: '#F6EACB',
  refBg: '#F3EBD6',
  chipBg: '#FFFDF8',
  banner: '#1F2F5C',
  bannerSub: '#C9D3F0',
  bannerGold: '#FFD76A',
};
const DARK = {
  bg: '#12151B',
  card: '#1B2029',
  border: '#2B3240',
  text: '#F1E9D8',
  muted: '#A89E8B',
  highlight: '#FF8A80',
  accent: '#8FA8F0',
  accentSoft: '#232B44',
  gold: '#E6BE5A',
  goldSoft: '#2F2A1A',
  refBg: '#222835',
  chipBg: '#1B2029',
  banner: '#17203F',
  bannerSub: '#B7C3EA',
  bannerGold: '#FFD76A',
};

/* ---------------- text with highlighted words ---------------- */
function VerseText({ text, style, highlightColor }) {
  const parts = text.split(/(\{\{.*?\}\})/g).filter(Boolean);
  return (
    <Text style={style}>
      {parts.map((p, i) =>
        p.startsWith('{{') ? (
          <Text key={i} style={{ color: highlightColor, fontWeight: '800' }}>
            {p.slice(2, -2)}
          </Text>
        ) : (
          <Text key={i}>{p}</Text>
        )
      )}
    </Text>
  );
}

export default function AlmesmayaScreen() {
  const { isDarkMode } = useTheme();
  const c = isDarkMode ? DARK : LIGHT;

  const [fontSize, setFontSize] = useState(18);
  const lineHeight = Math.round(fontSize * 1.85);

  const scrollRef = useRef(null);
  const chapterY = useRef({});

  const jumpTo = (n) => {
    const y = chapterY.current[n];
    if (y !== undefined && scrollRef.current) {
      scrollRef.current.scrollTo({ y: Math.max(y - 56, 0), animated: true });
    }
  };

  return (
    <ScrollView
      ref={scrollRef}
      style={{ flex: 1, backgroundColor: c.bg }}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
      stickyHeaderIndices={[1]}
    >
      {/* 0: banner */}
      <View style={[styles.banner, { backgroundColor: c.banner, borderColor: c.gold }]}>
        <View style={[styles.bannerIcon, { borderColor: c.bannerGold }]}>
          <MaterialCommunityIcons name="book-cross" size={32} color={c.bannerGold} />
        </View>
        <Text style={styles.bannerTitle}>እልመስጦአግያ</Text>
        <View style={[styles.bannerLine, { backgroundColor: c.gold }]} />
        <Text style={[styles.bannerSub, { color: c.bannerSub }]}>
          ሃይማኖተ አበው · ምእመናን ከቅዳሴ በፊት የሚያነብቡት ሃይማኖት
        </Text>
      </View>

      {/* 1: sticky toolbar (chapter chips + font size) */}
      <View style={[styles.toolbar, { backgroundColor: c.bg, borderBottomColor: c.border }]}>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.chipRow}>
          {CHAPTERS.map((ch) => (
            <TouchableOpacity
              key={ch.n}
              activeOpacity={0.8}
              onPress={() => jumpTo(ch.n)}
              style={[styles.chip, { backgroundColor: c.chipBg, borderColor: c.gold }]}
            >
              <Text style={[styles.chipText, { color: c.accent }]}>ምዕራፍ {ch.n}</Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
        <View style={styles.sizeRow}>
          <TouchableOpacity
            onPress={() => setFontSize((s) => Math.max(14, s - 1))}
            style={[styles.sizeBtn, { borderColor: c.border, backgroundColor: c.chipBg }]}
          >
            <Text style={[styles.sizeBtnTextSmall, { color: c.accent }]}>አ</Text>
          </TouchableOpacity>
          <TouchableOpacity
            onPress={() => setFontSize((s) => Math.min(26, s + 1))}
            style={[styles.sizeBtn, { borderColor: c.border, backgroundColor: c.chipBg }]}
          >
            <Text style={[styles.sizeBtnTextBig, { color: c.accent }]}>አ</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* 2+: chapters (direct children so onLayout y is relative to the scroll content) */}
      {CHAPTERS.map((ch) => (
        <View
          key={ch.n}
          onLayout={(e) => {
            chapterY.current[ch.n] = e.nativeEvent.layout.y;
          }}
          style={styles.chapterWrap}
        >
          {/* chapter heading */}
          <View style={styles.chapterHeadRow}>
            <View style={[styles.chapterRule, { backgroundColor: c.gold }]} />
            <View style={[styles.chapterPill, { backgroundColor: c.accentSoft, borderColor: c.gold }]}>
              <Text style={[styles.chapterPillText, { color: c.accent }]}>ምዕራፍ {ch.n}።</Text>
            </View>
            <View style={[styles.chapterRule, { backgroundColor: c.gold }]} />
          </View>

          {/* verses */}
          <View style={[styles.card, { backgroundColor: c.card, borderColor: c.border }]}>
            {ch.verses.map((v, idx) => (
              <View
                key={v.n}
                style={[
                  styles.verseRow,
                  idx > 0 && { borderTopWidth: StyleSheet.hairlineWidth, borderTopColor: c.border },
                ]}
              >
                <View style={[styles.numBadge, { backgroundColor: c.goldSoft, borderColor: c.gold }]}>
                  <Text style={[styles.numText, { color: c.gold }]}>{v.n}</Text>
                </View>

                <View style={styles.verseBody}>
                  <VerseText
                    text={v.t}
                    highlightColor={c.highlight}
                    style={{ color: c.text, fontSize, lineHeight, letterSpacing: 0.2 }}
                  />
                  {v.r ? (
                    <View style={[styles.refBox, { backgroundColor: c.refBg }]}>
                      <MaterialCommunityIcons name="book-open-page-variant-outline" size={14} color={c.gold} />
                      <Text style={[styles.refText, { color: c.muted, fontSize: Math.max(12, fontSize - 4.5) }]}>
                        {v.r}
                      </Text>
                    </View>
                  ) : null}
                </View>
              </View>
            ))}
          </View>
        </View>
      ))}

      {/* end ornament */}
      <View style={styles.endWrap}>
        <Text style={[styles.endOrnament, { color: c.gold }]}>✥ ✥ ✥</Text>
        <Text style={[styles.endText, { color: c.accent }]}>ክብር ምስጋና ጽንዕ ለዘለዓለሙ የሚገባው። አሜን።</Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  content: { paddingBottom: 40 },

  banner: {
    marginHorizontal: 16,
    marginTop: 14,
    marginBottom: 12,
    paddingVertical: 22,
    paddingHorizontal: 18,
    borderRadius: 22,
    alignItems: 'center',
    borderWidth: 1.5,
    elevation: 4,
    shadowColor: '#000',
    shadowOpacity: 0.25,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 4 },
  },
  bannerIcon: {
    width: 62,
    height: 62,
    borderRadius: 31,
    borderWidth: 1.5,
    backgroundColor: 'rgba(255, 215, 106, 0.15)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  bannerTitle: { color: '#FFFFFF', fontSize: 26, fontWeight: '800', marginTop: 12, textAlign: 'center' },
  bannerLine: { width: 60, height: 2, borderRadius: 1, marginVertical: 8 },
  bannerSub: { fontSize: 12.5, textAlign: 'center', lineHeight: 19 },

  toolbar: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 8,
    paddingLeft: 12,
    paddingRight: 8,
    borderBottomWidth: StyleSheet.hairlineWidth,
  },
  chipRow: { alignItems: 'center', paddingRight: 8 },
  chip: {
    paddingHorizontal: 14,
    paddingVertical: 7,
    borderRadius: 18,
    borderWidth: 1,
    marginRight: 8,
  },
  chipText: { fontSize: 13.5, fontWeight: '700' },
  sizeRow: { flexDirection: 'row', alignItems: 'center', marginLeft: 'auto' },
  sizeBtn: {
    width: 36,
    height: 36,
    borderRadius: 10,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: 6,
  },
  sizeBtnTextSmall: { fontSize: 13, fontWeight: '800' },
  sizeBtnTextBig: { fontSize: 20, fontWeight: '800' },

  chapterWrap: { paddingHorizontal: 16, marginTop: 18 },
  chapterHeadRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 12 },
  chapterRule: { flex: 1, height: 1.5, borderRadius: 1, opacity: 0.6 },
  chapterPill: {
    paddingHorizontal: 18,
    paddingVertical: 7,
    borderRadius: 20,
    borderWidth: 1.5,
    marginHorizontal: 10,
  },
  chapterPillText: { fontSize: 17, fontWeight: '800' },

  card: {
    borderRadius: 20,
    borderWidth: 1,
    paddingHorizontal: 14,
    paddingVertical: 4,
    elevation: 2,
    shadowColor: '#000',
    shadowOpacity: 0.06,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 2 },
  },
  verseRow: { flexDirection: 'row', paddingVertical: 14 },
  numBadge: {
    minWidth: 34,
    height: 34,
    paddingHorizontal: 4,
    borderRadius: 17,
    borderWidth: 1.2,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
    marginTop: 3,
  },
  numText: { fontSize: 14, fontWeight: '800' },
  verseBody: { flex: 1 },

  refBox: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginTop: 8,
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 10,
  },
  refText: { flex: 1, marginLeft: 6, lineHeight: 20, fontWeight: '600' },

  endWrap: { alignItems: 'center', marginTop: 28, paddingHorizontal: 24 },
  endOrnament: { fontSize: 18, letterSpacing: 6 },
  endText: { fontSize: 16, fontWeight: '800', textAlign: 'center', marginTop: 8, lineHeight: 26 },
});