import React, { useRef, useState } from 'react';
import { Text, View, ScrollView, TouchableOpacity, StyleSheet } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useTheme } from '../ThemeContext';

// {{ ... }} = highlighted words, r = scripture references
const CHAPTERS = [
  {
    n: '፳፫',
    sections: [
      {
        n: '፩',
        verses: [
          { n: '፩', t: 'ሐዋርያትን የመሰለ የተመሰገነ የእስክንድርያ ሊቀ ጳጳሳት አትናቴዎስ ስለ {{እግዚአብሔር}} ቃል ሰው መሆን ነገሩን ከኒቅያ ማኅበር ሦስት መቶ አሥራ ስምንት ሊቃውንት ጋር አስተባብሮ በተናገረበት ድርሳኑ እንዲህ አለ።' },
          { n: '፪', t: 'ለመወለዱ ጥንት በሌለው አስቀድሞ ዓለም ሳይፈጠር በመለኮቱ ከአብ በተወለደ ዳግመኛም እኛን ለማዳን በኋላ ዘመን ከቅድስት {{ድንግል ማርያም}} በተወለደ በ{{እግዚአብሔር}} ልጅ እናምናለን፤ የቀኑ ቀጠሮ ሲደርስ {{እግዚአብሔር}} ልጁን ላከ፤ ከድንግልም ተወለደ ያለ ብፁዕ ሐዋርያ እንዳስተማረን።', r: 'ሮሜ ፩፥፫። ገላ ፬፥፬።' },
          { n: '፫', t: 'ይህ አንዱ አምላክ ነው፤ በመለኮት {{የእግዚአብሔር}} ልጅ በሥጋ የአዳም ልጅ ነው፤ {{የእግዚአብሔር}} ልጅ የአዳም ልጅ ስለሆነም ለወልድ ዋሕድ ለአንዱ የምንሰግድለት ለአንዱ የማንሰግድለት ሁለት አካል ሁለት ባሕርይ አለው የምንል አይደለም፤ ሰው የሆነ {{የእግዚአብሔር}} አካሉ ባሕርዩ አንድ ነው እንጂ፤ ከሥጋው ሳንለይ አንድ አድርገን አንዲት ስግደትን እንሰግድለታለን እንጂ።' },
          { n: '፬', t: 'ሁለት ነው፤ አንዱ {{ከእግዚአብሔር}} የተገኘ የባሕርይ አምላክ ነው ለእርሱ እንሰግዳለን፤ ሁለተኛው ከ{{ማርያም}} የተገኘ ሰው ነው ለእርሱ እንሰግድም አንልም፤ እርሱ ከሰው ቢወለድም በጸጋ {{የእግዚአብሔር}} ልጅ አይደለምና፤ አስቀድሜ እንደተናገርኩ {{ከእግዚአብሔር}} የተገኘ {{እግዚአብሔር}} ነው እንጂ።' },
          { n: '፭', t: 'እርሱ {{የእግዚአብሔር}} አንድ ልጅ ነው፤ ዳግመኛም በኋላ ዘመን በሥጋ ከእመቤታችን ከቅድስት {{ድንግል ማርያም}} የተወለደ ያው እርሱ ነው ሌላ አይደለም።', r: 'ዮሐ ፩፥፩-፲፰።' },
          { n: '፮', t: 'ወንድ ሳላውቅ መውለድ እንደምን ይቻለኛል? ብላ በጠየቀችው ጊዜ መንፈስ ቅዱስ ያድርብሻል የአብ ኃይሉ ከኃጢአት ይካለክልሻል። ይህም የምትወልጂው ምስጉን የባሕርይ አምላክ ነው፤ {{የእግዚአብሔር}} አብ የባሕርይ ልጁም ይባላል ብሎ መልአክ አምላክን ለወለደች ለእመቤታችን ቅድስት {{ማርያም}} እንደ ነገራት።', r: 'ሉቃ ፩፥፳፮-፴፱።' },
          { n: '፯', t: 'ከእመቤታችን ከቅድስት {{ድንግል ማርያም}} የተወለደው {{የእግዚአብሔር}} የባሕርይ ልጅ ነው። እርሱም የባሕርይ አምላክ ነው፤ መለኮት ቢያድርበት በጸጋ የከበረ አይደለም። ሥጋን በመንሣት ሰው የሆነ እርሱ ብቻ ነው፤ በመለኮት {{የእግዚአብሔር}} ልጅ ነው። አምላክም ነው፤ እርሱ ወልድ አንድ ብቻ ነው።', r: 'ይሁ ፩፥፬።' },
          { n: '፰', t: 'የእኛን መከራ ተቀበለ፤ በመለኮቱ መከራ ሳይኖርበት {{ክርስቶስ}} ስለ እኛ በሥጋ መከራ ተቀበለ ተብሎ እንደ ተጻፈ። ዳግመኛም ስለ እኛ ስለ ሁላችን ቤዛ አድርጎ ለሕማም ለሞት ሰጠው እንጂ {{እግዚአብሔር}} ላንዱ ልጁስ እንኳን አላዘነም ብሎ እንደ ተናገረ።', r: '፩ ጴጥ ፫፥፲፰ እና ፲፱። ሮሜ ፰፥፴፪።' },
          { n: '፱', t: 'እንደ ቀድሞው መታመም መለወጥ የሌለበት ሁኖ ኖረ። በነቢይ አድሮ የማይለወጥ አምላክ እኔ ነኝ ብሎ እንደተናገረ በመለኮቱ መለወጥ የለበትም።', r: 'ሚል ፫፥፮።' },
          { n: '፲', t: 'ኃጢአታችንን ለማስተስረይ ለእኛ የሚገባ ሞትን ሞተ፤ ቤዛችን በሚሆን ሞቱ ሞትን ያጠፋው ዘንድ ሞት በመሸነፍ ባሕር ተሰጠመ፤ ሞት ጽናትህ የት አለ? መቃብርስ ማሸነፍህ የት አለ? ብሎ ሐዋርያ እንደተናገረ።', r: 'ኢሳ ፳፭፥፰። ሆሴ ፲፫፥፲፬። ፩ ቆሮ ፲፭፥፶፬-፶፰።' },
          { n: '፲፩', t: 'እንደ ተጻፈ ኃጢአታችንን ለማስተሥረይ ጌታችን {{ኢየሱስ ክርስቶስ}} ሞተ፤ በመለኮቱ ሞት ሳይኖርበት ቀድሞ እንደነበረ ለዘለዓለሙ ይኖራል፤ በሞትም አይያዝም የማይታመም {{የእግዚአብሔር}} አብ ኃይሉ ነውና።', r: 'ራእ፡ ዮሐ ፩፥፲፰።' },
          { n: '፲፪', t: 'ሐዋርያ ጴጥሮስ እንደ ተናገረ ሞት ሊይዘው አልቻለምና ወደ ሰማይ ዐረገ፤ በአብ ዕሪና ተቀመጠ ይኸውም (ዕርገት ነቢር) ቃል ከአዳም ነሥቶ በተዋሐደው ሥጋ የፈጸመው ነው።', r: 'ግብ፡ ሐዋ ፪፥፳፬። ፩ ጴጥ ፫፥፳፪።' },
          { n: '፲፫', t: '{{የእግዚአብሔርን}} ቃል ሲያመለክት ጌታ (አብ) ጌታዬን (ወልድ) በቀኜ ተቀመጥ አለው ብሎ ነቢዩ ዳዊት በመጽሐፉ እንደ ተናገረ።', r: 'መዝ ፲፮ (፲፭)፥፯-፲፩። ፻፲ (፻፱)፥፩። ግብ፡ ሐዋ ፪፥፳፭፥፳፱። ማቴ ፳፪፥፵፩-፵፮።' },
          { n: '፲፬', t: 'ቃል በመለኮቱ አይወሰንምና እርሱ ከአብ ከመንፈስ ቅዱስ ጋር ሰማይን ምድርን ይወስናል እንጂ፤ ከቀዳማዊ አብ የተገኘ እርሱ ከዘመን አስቀድመው ከነበሩ ከአብ ከመንፈስ ቅዱስ ጋር የነበረ ቀዳማዊ ነው።', r: 'መዝ ፺፭(፺፬)፥፩-፯። ኢሳ ፷፮፥፩። ዮሐ ፩፥፩-፬።' },
          { n: '፲፭', t: '{{ክርስቶስ የእግዚአብሔር}} ኀያሉ ነው፤ {{የእግዚአብሔር}} ጥበቡ ነው ብሎ ሐዋርያ ጳውሎስ እንደተናገረ የማይመረመር {{የእግዚአብሔር}} አብ ኀያሉ ነውና።', r: '፩ ቆሮ ፩፥፳፬።' },
          { n: '፲፮', t: 'በሙታን በሕያዋን ይፈርድ ዘንድ ይህ አንድ አምላክ ተቀዳሚ ተከታይ የሌለው {{የእግዚአብሔር}} ልጅ ይመጣል፤ እመጣለሁ ብሎ እንደተናገረ በስውር የተሠራውን መርምሮ የሚፈርድ የልቡናን ሐሳብ የሚገልጥ እርሱ በክብር ይመጣል፤ ለሁሉም እንደ ሥራው ይከፍለዋል ብሎ ሐዋርያው ጳውሎስ እንደ ተናገረ።', r: 'ማቴ ፳፭፥፩-፵፮። ፩ ቆሮ ፬፥፭።' },
          { n: '፲፯', t: '{{እግዚአብሔር}} ከአጻፋቸው መጻሕፍት ከተገኘ ከዚህ ትምህርት ሌላ የሚያስተምረውን {{የእግዚአብሔር}} ልጅ ከ{{ማርያም}} ከተወለደው ልዩ ነው የሚለውን አንዱ አካል {{የእግዚአብሔር}} ልጅ አንዱ ከ{{ማርያም}} የተወለደ በጸጋ የከበረ ዕሩቅ ብእሲ ነው ብሎ ሁለት እስከ ማለት ደርሶ እንደእኛ በጸጋ የከበረ የጸጋ ልጅ ነው የሚለውን።' },
          { n: '፲፰', t: 'የጌታችን የነሣው ሥጋ ከሰማይ እንደተገኘ ከ{{ድንግል ማርያም}} እንዳልተኘ አድርጎ የሚናገረውን ወይም መለኮት ሥጋ ወደ መሆን ተለወጠ ወይም ከእርሱ ጋር ተቀላቀለ ወይም ተለወጠ ወይም ወልድ በባሕርዩ ታመመ የሚለውን ወይም መለኮት ያልተዋሐደው የዕሩቅ ብእሲ ሥጋ ነውና ጌታችን ለተዋሐደው ሥጋ አልሰግድለትም የሚለውን የጌታችን ሥጋ አምላክ ነውና እሰግድለታለሁ የማይለውን እንዲህ እንዲህ የሚሉትን {{የእግዚአብሔር}} ልጅ የሾመው ሐዋርያ እኛ ካስተማርናችሁ ትምህርት የሚያስተምራችሁ ሁሉ የተወገዘ የተለየ ይሁን ያለውን ቃል ይዛ ቅድስት ቤተ ክርስቲያን ታወግዛቸዋለች ትለያቸዋለች።', r: 'ገላ ፩፥፮-፲።' },
        ],
      },
      {
        n: '፪',
        verses: [
          { n: '፲፱', t: 'ይህ ሐዋርያዊ ቅዱስ አትናቴዎስ የሃይማኖትንነገር በተናገረበት ድርሳኑ ዳግመኛ እንዲህ አለ፤ እሊህ ሌሎችም ወደ ሃይማኖት ጕድለት ገቡ። በምን አርአያ በምን አምሳል {{እግዚአብሔር}} ሰው ይሆናል? ብለው ስለመመራመራቸው ስለመከራከራቸው።' },
          { n: '፳', t: 'ሰው ሆነ ስለማለት ፈንታም ሬሳቸውን ለመጒዳት ልበ ወልድ ነገርን ፈጥረው {{እግዚአብሔር}} በሰው አደረ አሉ፤ መለኮትና ትስብእት እርስ በርሳቸው አንድ ሆነው ተዋሐዱ ስለማለት ፈንታ ሰው ሠራሽ ነገርን ፈጥረው ተናገሩ፤ የጌታችን የ{{ኢየሱስ ክርስቶስ}} አካል አንድ ነው ስለማለት ፈንታ ሁለት አካል ሁለት ባሕርይ ሁለት ገጽ ብለው አመኑ፤ በሦስቱ አካላት ስለማመን ፈንታም ሊያምኑበት ሊያስተምሩት በማይገባ ሥራ አራት ብለው አመኑ።' },
          { n: '፳፩', t: 'ይህም የማይገባ የማይጠቅም ክሕደት ነው፤ ፍጡርን ከፈጣሪ ጋር አቈራኝተዋልና ተገዥንም ከገዥ ጋራ አንድ አድርገዋልና ካልተፈጠሩ አካላት ጋር ልዩ አራተኛ አካል ብለዋልና።' },
          { n: '፳፪', t: 'በክሕደታቸው በሦስቱ አካላት ላይ ከመላእክት በኋላ የተፈጠረ ሌላ አንድ አካል ይጨምራሉና ሦስት ስለማለት ፈንታ አራት ብለው ይሰግዳሉ።', r: '፩ ጢሞ ፩፥፲፱ እና ፳። ፬፥፩። ፪ ጢሞ ፪፥፲፮-፲፱። ፪ ጴጥ ፪፥፩-፲፫።' },
          { n: '፳፫', t: 'እነዚህም የተረገሙ ናቸው ትምህርታቸውንም የያዘ የተረገመ ነው።', r: 'ማቴ ፳፭፥፵፩። ፪ ጴጥ ፪፥፲፬-፳፪።' },
        ],
      },
    ],
  },
  {
    n: '፳፬',
    sections: [
      {
        n: '፫',
        verses: [
          { n: '፩', t: 'ይህ የጳጳሳት አለቃ ደገኛ አባት ሐዋርያዊ አትናቴዎስ ዳግመኛ እንዲህ አለ፤ አንተ በሚገባ መላልሰህ ብትመረምር፤ ግብራቸውንም ልታውቅ ልትረዳ ብትወድ ፍጡር፤ ተገዥ አድርገው ጌታችን {{ኢየሱስ ክርስቶስ}}ን ከሦስተኛ አካልነት አውጥተውት ታገኛቸዋለህ።' },
          { n: '፪', t: 'ከሐድያን ጳውሎስ ሳምሳጢና መርቅልስ (መርቅያን) እንደተረጐሙላቸው መጠን ይልቁንም እርሱ እንደሰው ሁሉ ለሥላሴ ይሰግዳል፤ ያገለግላል፤ ይገዛላቸዋል ይላሉ እንጂ ለርሱ አያሰግዱም፤ ሐዋርያት ያስተማሯቸው አምላክ አዝዞ ያጻፋቸው መጻሕፍት ያልተናገሩትን የማይገባ ነገርንም ይናገራሉ አሉ።' },
          { n: '፫', t: 'ከመምህራን ተለይተው በምክር አንድ ሆነው ሥጋን ሳይዋሐድ ሰው ከመሆን አስቀድሞ በጌትነት በምልአት የነበረ ሰው በሆነ ጊዜም በጌትነት በምልአት ያለ ሲሆን በሁሉ ለሁሉ ገዥ ይሆን ዘንድ ሁሉን ባስገዛለት ጊዜ ሁሉን እንዲገዛለት ላደረገ ለአብ ወልድም ይገዛል እያሉ እንደ ወደዱ ይተረጕሟቸዋል።', r: '፪ ጴጥ ፫፥ ፲፮-፲፰።' },
          { n: '፬', t: 'ያደረበት ሰው ግን ከፍጡራን ከእሱ እንደ አንዱ ነው፤ {{ለእግዚአብሔር}} ይሰግዳል ይገዛል አሉ፤ እንዲህ ባለ ድንቊርና እንደተያዙ ዕወቁ፤ ራሳቸው ዐዋቆች እንደሆኑ ያስባሉ፤ የወደቁበትን ይህን የአእምሮ ማጣትና የስንፍና ብዛትን እዩ፤ በመጻሕፍት የሌለውን ከመጻሕፍት የማይገኘውን ከልቡናቸው አንቅተው እስከመናገር ደርሰው።', r: 'ኢሳ ፭፥፲፰-፳፩። ዮሐ ፰፥፵፬ እና ፵፭።' },
          { n: '፭', t: 'ዳግመኛ ብዙ ክሕደትን ተናገሩ፤ እነዚያ ብቻ ከደው የቀሩ አይደለም በክፋታቸው ለሌላው እንቅፋት የሚሆን ክሕደትን ጽፈው አኖሩ እንጂ፤ ሰውን ያስቱ ዘንድ አምላካዊ ትምህርትን ያይደለ ሰይጣናዊ ድርሰትን ደረሱ።', r: 'መዝ ፶ (፵፱)፥፲፮-፳፪። ሮሜ ፩፥፴፪። ፪ ቆሮ ፮፥፫። ፩ ጢሞ ፬፥፩ እና ፪።' },
          { n: '፮', t: 'በመጽሐፍ በሌለ በተነቀፈ ሃይማኖት አመኑ፤ ይደረግ ዘንድ ያለውን ተስፋ የለም አሉ፤ ይደረግ ዘንድ ባለው ተስፋ አምነውስ ቢሆን በወልደ {{እግዚአብሔር}} በፍርዱም በአመኑ ነበር፤ ክፉ ሕሊናንም ከመከተል ይልቅ ሐዋርያትን በመሰሉ ነበር።', r: 'ሮሜ ፩፥፳፩-፳፭። ኤፌ ፬፥፲፰-፳፩። ፪ ጴጥ ፫፥፫-፯።' },
          { n: '፯', t: 'አባቶቻችን ሐዋርያት ግን እርስ በርሳቸው እየተከታተሉ በጌታችን በ{{ኢየሱስ ክርስቶስ}} ስም ለማስተማር በወጡ ጊዜ አንድ ሁነው እርሱ የአብ የባሕርይ ልጁ እንደሆነ፤ በሥጋም ከዳዊት ባሕርይ በቤተልሔም እንደተወለደ፤ የሠላሳ ዓመት ጐልማሳ እንደሆነ ስለእኛም፤ በጳንጦሱ ሰው በጲላጦስ ዘመን እንደ ተሰቀለ ተናገሩ', r: 'ማቴ ፲፥፩-፲፭። ፲፮፥፲፮። ሮሜ ፩፥፫። ፩ ጢሞ ፮፥፲፫።' },
          { n: '፰', t: '{{የእግዚአብሔር}} የባሕርይ ልጅ ሲሆን ሰው ይበላል፤ ዳግመኛም የአዳም ልጅ ይባላል፤ ሰማያዊ ሲሆን በፈቃዱ ምድራዊ ሆነ፤ በመለኮቱ መከራ መቀበል ሳይኖርበት ሰው በመሆኑ መከራ ተቀበለ፤ ፈጽሞ አንዱ በአንዱ ያደረ ነው አይባልምና፤ ለአንዱ {{ለእግዚአብሔር}} ልጅ ሁለት አካል ሁለት ገጽ ሁለት ባሕርይ የለውም።', r: 'ዮሐ ፫፥፲፪ እና ፲፫። ፭፥፳፯። ሮሜ ፭፥፲-፲፩። ፪ ቆሮ ፭፥፲፬።' },
          { n: '፱', t: 'አንድ አካል አንድ ባሕርይ ብለው አምነውስ ቢሆን መመራመርን መከራከርን ባልወደዱም ነበር፤ ሁለት አካል ሁለት ባሕርይ ከማለት በመራቅ አንድ አካል፤ አንድ ባሕርይ እንደሆነ በማወቅ ያለመከራከር ሊገዙ ሊሰግዱ፤ አንድ ባሕርይ ብለው ሊያምኑ በተገባቸው ነበር፤ እኛ አንድ አካል አንድ ባሕርይ ብለን እንደታመን።', r: '፩ ዮሐ ፪፥፲፰-፳።' },
          { n: '፲', t: 'እኛ ግን የማይታመም ሰማያዊ አምላክ እንደ ሆነ እናውቀዋለን፤ ዳግመኛም በሥጋ ከዳዊት ባሕርይ የተገኘ የሚታመም ምድራዊ ሰው እንደሆነ አናውቀዋለን፤ እንደምን ባለ ሥራ እንደምን ባለ ነገር የሚታመም የማይታመም ሆነ? ብለን አንጠራጠር፤ አንድ እርሱ ብቻ አምላክ ነው፤ ሰውም ነው።', r: 'ም ፫ ቍ ፭-፯። ም ፬ ቍ ፲፬-፲፮።' },
          { n: '፲፩', t: 'የመለኮትና የትስብእት ተዋሕዶ እንደምን እንደ ሆነ ምሳሌ በመሻት አንመራመር፤ አንሳት፤ አንጠራጠር፤ ተዘጋጅቶልን ካለ ከመንግሥተ ሰማያት ክብር እንዳንለይ።', r: 'ዕብ ፪፥፩-፬። ፫፥፲፪ እና ፲፱።' },
          { n: '፲፪', t: 'ከሁሉ የሚበልጥ በዚች ሃይማኖት በልቡናህ ታምን ትድን ዘንድ ይገባል፤ ዳግመኛም በዚህ ሃይማኖት ትጸና ዘንድ በአርያም ያለ {{እግዚአብሔርን}} ለምነው፤ ከሥጋዊ ከደማዊ ከምድራዊ ፈላስፋ ይህን ልትማር ለአንተ አይገባም፤ በአርያም ካለ ከእግዚአብሔር ዘንድ ነው እንጂ።', r: 'ማቴ ፯፥፯-፲፱። ያዕ ፩፥፭። ፫፥፲፭-፲፰።' },
          { n: '፲፫', t: 'እርሱ ራሱ ጌታችን ሰማያዊ አባቴ ነው እንጂ ይሀን ሥጋዊ ደማዊ መምህር የገለጠልህ አይደለምና አንተ የዮና ልጅ ስምዖን ብፁዕ ነህ፤ አንተ መሠረት ነህ፤ በአንተ መሠረትነት ቤተ ክርስቲያንን አንፃታለሁ የሲዖል አበጋዞች አጋንንትም ድል አይነሷትም ብሎ እንዲህ ተናግሯልና።', r: 'ማቴ ፲፮፥፲፯-፲፱።' },
        ],
      },
    ],
  },
  {
    n: '፳፭',
    sections: [
      {
        n: '፬',
        verses: [
          { n: '፩', t: 'ይህ ሐዋርያዊ መምህር አትናቴዎስ የአንድነትን የሦስትነትን፤ ጌታችን {{ኢየሱስ ክርስቶስ}} ሰው የመሆኑን ነገር በተናገረበት ድርሳኑ ዳግመኛ እንዲህ አለ።' },
          { n: '፪', t: 'ወንድሞቻችን እኛስ እንዲህ እናምናለን፤ ያልተወለደ {{እግዚአብሔር}} አብ በተለየ አካሉ አንድ ነው፤ የተወለደ {{እግዚአብሔር}} ወልድ ዋሕድ {{ኢየሱስ ክርስቶስ}}ም በተለየ አካሉ አንድ ነው፤ በወደደው የሚያድር የአብ የወልድ እስትንፋስ {{እግዚአብሔር}} መንፈስ ቅዱስም በተለየ አካሉ አንድ ነው እንላለን።', r: 'ማቴ ፳፰፥፲፱። ዮሐ ፩፥፩-፲፰። ፫፥፰-፲፬።' },
          { n: '፫', t: 'አብ አልተወለደም፤ ዓለም ሁሉ ሳይፈጠር ወልድን የወለደ ነው፤ እንጂ ወልድም ዓለም ሁሉ ሳይፈጠር {{ከእግዚአብሔር}} አብ ተወለደ፤ መንፈስ ቅዱስም ዓለም ሁሉ ሳይፈጠር {{ከእግዚአብሔር}} አብ ሠረፀ።' },
          { n: '፬', t: 'አብ አምላክ ነው፤ ወልድም አምላክ ነው፤ መንፈስ ቅዱስም አምላክ ነው፤ ግን ሦስት አማልክት አይባሉም አንድ አምላክ እንጂ።' },
          { n: '፭', t: 'ወልድ የአብ ቀኝ እጅ ክንዱ ነው፤ መንፈስ ቅዱስም ምክሩ ነው፤ የሦስቱ አካላት መለኮት አንድ እንደሆነ ቅዱሳት መጻሕፍት ያስረዳሉ፤ እነዚህም አብ ወልድ መንፈስ ቅዱስ ናቸው፤ መለኮት አንድ ነውና።', r: 'ዘፍ ፲፰፥፩-፲። ዘዳ ፮፥፬። መዝ ፴፫ (፴፪)፥፭ እና ፮። ፻፲፰ (፻፲፯)፥፲፮። ኢሳ ፶፫፥፩። ኤፌ ፬፥፭ እና ፮። ዮሐ ፲፭፥፳፮።' },
          { n: '፮', t: 'የአብ የወልድ የመንፈስ ቅዱስ የባሕርይ አንድነታቸው ነው፤ የሦስቱ አካላት መለኮት አንድ አንደሆነ በዚህ ዐወቅን።' },
        ],
      },
    ],
  },
];

const LIGHT = { bg: '#FBF6EA', card: '#FFFDF8', border: '#E7DCC0', text: '#2B2118', muted: '#7A6A55', highlight: '#A31621', accent: '#1F2F5C', accentSoft: '#E8ECF8', gold: '#B98A1F', goldSoft: '#F6EACB', refBg: '#F3EBD6', banner: '#1F2F5C' };
const DARK = { bg: '#12151B', card: '#1B2029', border: '#2B3240', text: '#F1E9D8', muted: '#A89E8B', highlight: '#FF8A80', accent: '#8FA8F0', accentSoft: '#232B44', gold: '#E6BE5A', goldSoft: '#2F2A1A', refBg: '#222835', banner: '#17203F' };

function VerseText({ text, style, color }) {
  return (
    <Text style={style}>
      {text.split(/(\{\{.*?\}\})/g).filter(Boolean).map((p, i) =>
        p.startsWith('{{')
          ? <Text key={i} style={{ color, fontWeight: '800' }}>{p.slice(2, -2)}</Text>
          : p
      )}
    </Text>
  );
}

export default function AtnatewosScreen() {
  const { isDarkMode } = useTheme();
  const c = isDarkMode ? DARK : LIGHT;
  const [fontSize, setFontSize] = useState(18);
  const scrollRef = useRef(null);
  const sectionY = useRef({});

  const jumpTo = (key) => {
    const y = sectionY.current[key];
    if (y !== undefined) scrollRef.current?.scrollTo({ y: Math.max(y - 56, 0), animated: true });
  };

  const sizeButton = (step, textSize) => (
    <TouchableOpacity
      onPress={() => setFontSize((s) => Math.min(26, Math.max(14, s + step)))}
      style={[styles.sizeBtn, { borderColor: c.border, backgroundColor: c.card }]}
    >
      <Text style={{ fontSize: textSize, fontWeight: '800', color: c.accent }}>አ</Text>
    </TouchableOpacity>
  );

  const pill = (label, bg, color) => (
    <View style={styles.headRow}>
      <View style={[styles.rule, { backgroundColor: c.gold }]} />
      <View style={[styles.pill, { backgroundColor: bg, borderColor: c.gold }]}>
        <Text style={[styles.pillText, { color }]}>{label}</Text>
      </View>
      <View style={[styles.rule, { backgroundColor: c.gold }]} />
    </View>
  );
  return (
    <ScrollView
      ref={scrollRef}
      style={{ flex: 1, backgroundColor: c.bg }}
      contentContainerStyle={{ paddingBottom: 40 }}
      showsVerticalScrollIndicator={false}
      stickyHeaderIndices={[1]}
    >
      <View style={[styles.banner, { backgroundColor: c.banner, borderColor: c.gold }]}>
        <MaterialCommunityIcons name="book-cross" size={40} color="#FFD76A" />
        <Text style={styles.bannerTitle}>ሃይማኖተ አበው ዘቅዱስ አትናቴዎስ</Text>
      </View>

      <View style={[styles.toolbar, { backgroundColor: c.bg, borderBottomColor: c.border }]}>
        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
          {CHAPTERS.map((ch) => ch.sections.map((s) => (
            <TouchableOpacity
              key={`${ch.n}-${s.n}`}
              onPress={() => jumpTo(`${ch.n}-${s.n}`)}
              style={[styles.chip, { backgroundColor: c.card, borderColor: c.gold }]}
            >
              <Text style={{ fontWeight: '700', color: c.accent }}>ም.{ch.n} · ክፍል {s.n}</Text>
            </TouchableOpacity>
          )))}
        </ScrollView>
        {sizeButton(-1, 13)}
        {sizeButton(1, 20)}
      </View>

      {CHAPTERS.map((ch) => (
        <React.Fragment key={ch.n}>
          <View style={styles.wrap}>{pill(`ምዕራፍ ${ch.n}።`, c.accentSoft, c.accent)}</View>
          {ch.sections.map((s) => (
            <View
              key={`${ch.n}-${s.n}`}
              style={styles.wrap}
              onLayout={(e) => { sectionY.current[`${ch.n}-${s.n}`] = e.nativeEvent.layout.y; }}
            >
              {pill(`ክፍል ${s.n}።`, c.goldSoft, c.highlight)}
              <View style={[styles.card, { backgroundColor: c.card, borderColor: c.border }]}>
                {s.verses.map((v) => (
                  <View key={v.n} style={styles.verseRow}>
                    <View style={[styles.badge, { backgroundColor: c.goldSoft, borderColor: c.gold }]}>
                      <Text style={{ fontWeight: '800', color: c.gold }}>{v.n}</Text>
                    </View>
                    <View style={{ flex: 1 }}>
                      <VerseText
                        text={v.t}
                        color={c.highlight}
                        style={{ color: c.text, fontSize, lineHeight: Math.round(fontSize * 1.85) }}
                      />
                      {v.r ? (
                        <Text style={[styles.ref, { color: c.muted, backgroundColor: c.refBg, fontSize: Math.max(12, fontSize - 4.5) }]}>
                          {v.r}
                        </Text>
                      ) : null}
                    </View>
                  </View>
                ))}
              </View>
            </View>
          ))}
        </React.Fragment>
      ))}

      <Text style={[styles.end, { color: c.gold }]}>✥ ✥ ✥</Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  banner: { marginHorizontal: 16, marginTop: 14, marginBottom: 12, padding: 22, borderRadius: 22, borderWidth: 1.5, alignItems: 'center' },
  bannerTitle: { color: '#FFF', fontSize: 21, fontWeight: '800', marginTop: 10, textAlign: 'center', lineHeight: 32 },
  toolbar: { flexDirection: 'row', alignItems: 'center', paddingVertical: 8, paddingLeft: 12, paddingRight: 8, borderBottomWidth: StyleSheet.hairlineWidth },
  chip: { paddingHorizontal: 14, paddingVertical: 7, borderRadius: 18, borderWidth: 1, marginRight: 8 },
  sizeBtn: { width: 36, height: 36, borderRadius: 10, borderWidth: 1, alignItems: 'center', justifyContent: 'center', marginLeft: 6 },
  wrap: { paddingHorizontal: 16, marginTop: 16 },
  headRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 6 },
  rule: { flex: 1, height: 1, opacity: 0.5 },
  pill: { paddingHorizontal: 16, paddingVertical: 6, borderRadius: 18, borderWidth: 1.2, marginHorizontal: 10 },
  pillText: { fontSize: 16, fontWeight: '800' },
  card: { borderRadius: 20, borderWidth: 1, paddingHorizontal: 14, paddingVertical: 4, marginTop: 6 },
  verseRow: { flexDirection: 'row', paddingVertical: 14 },
  badge: { minWidth: 34, height: 34, paddingHorizontal: 4, borderRadius: 17, borderWidth: 1.2, alignItems: 'center', justifyContent: 'center', marginRight: 12 },
  ref: { marginTop: 8, padding: 8, borderRadius: 10, lineHeight: 20, fontWeight: '600' },
  end: { textAlign: 'center', marginTop: 28, fontSize: 18, letterSpacing: 6 },
});
