import React, { useRef, useState } from 'react';
import { Text, View, ScrollView, TouchableOpacity, StyleSheet } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useTheme } from '../ThemeContext';

/* ------------------------------------------------------------------
   ሃይማኖተ አበው ዘሠለስቱ ምዕት

   • Text is stored as data (CHAPTERS) so the layout stays clean.
   • Words wrapped in {{ ... }} are shown in highlight colour.
   • `r` = scripture references, shown under each verse in a small
     muted line.
   • Layout: ምዕራፍ → ክፍል (chips jump to each ክፍል).
     Some chapters in the source have no ክፍል heading (n: ''), so no
     ክፍል pill is drawn for them and the chip reads just "ም.፲፰".
------------------------------------------------------------------- */

const CHAPTERS = [
  /* ===================== ምዕራፍ ፲፯ ===================== */
  {
    n: '፲፯',
    sections: [
      {
        n: '፩',
        verses: [
          {
            n: '፩',
            t: 'ስለሃይማኖት በኒቅያ የተሰበሰቡ ሦስት መቶ አሥራ ስምንት ሊቃውንት የሃይማኖትን ነገር ተናገሩ ሦስት መቶ አሥራ ስምንቱ ሊቃውንት አርዮስን አውግዘው ከለዩ በኋላ የቀናች ሃይማኖትን ለክርስቲያን ወገኖች ሁሉ ወሰኑ {{እግዚአብሔር}} በሰጠን ዕውቀት ተረድተን የሦስቱ አካላት የአብ የወልድ የመንፈስ ቅዱስ ባሕርይ አንድ መሆኑን፤ እናምን ዘንድ።',
          },
          {
            n: '፪',
            t: 'ከአባቶች ሐዋርያት ስትያያዝ የመጣች ከዚህ አትለፍ ከዚህ አትተረፍ ብለው የወሰኑዋት ሰውን ሁሉ ከአራት ማዕዘን የሰበሰበች ሃይማኖት በእውነት የቀናች ናት።',
            r: 'ም ፩፥፪-፲። ም ፲፥፩-፲፬። ፩ ቆሮ ፲፬፥፴። ኤፌ ፬፥፭። ቲቶ ፩፥፩። ዕብ ፲፩፥፩ እና ፪።',
          },
          {
            n: '፫',
            t: 'ሦስት መቶ አሥራ ስምንቱ ሊቃውንት አንድ ሆነው ሁሉን በሚገዛ ሰማይን ምድርን የሚታየውንና የማይታየውን በፈጠረ በአንድ አምላክ በ{{እግዚአብሔር}} አብ እናምናለን አሉ።',
          },
          {
            n: '፬',
            t: 'ዓለም ሳይፈጠር ከርሱ ጋር በነበረ ተቀዳሚ ተከታይ በሌለው በአብ ልጅ በአንድ ገዥ በ{{ኢየሱስ ክርስቶስ}} እናምናለን።',
          },
          {
            n: '፭',
            t: 'ከብርሃን የተገኘ ብርሃን፤ ከባሕርይ አምላክ የተገኘ የባሕርይ አምላክ፤ የተወለደ እንጂ የተፈጠረ ያይደለ፤ ባሕርዩ ከአባቱ ጋር በመለኮቱ አንድ የሚሆን።',
          },
          {
            n: '፮',
            t: 'ሁሉ የተፈጠረበት ያለርሱ ግን ምንምን የተፈጠረ የሌለ በሰማይ በምድርም ያለው ቢሆን።',
            r: 'ዮሐ ፩፥፩-፲፬።',
          },
          {
            n: '፯',
            t: 'እኛን ስለማዳን ከሰማየ ሰማያት ወርዶ በግብረ መንፈስ ቅዱስ ከቅድስት {{ድንግል ማርያም}} ሰው ሆኖ።',
            r: 'ማቴ ፩፥፲፰-፳፭። ሉቃ ፩፥፳፯-፴፭።',
          },
          {
            n: '፰',
            t: 'የሥላሳ ዘመን ጉልማሳ ሆነ በጶንጦስ ሰው በኢላጦስ ዘመን ስለእኛ ተሰቀለ፤ ስለእኛ ታመመ፤ ሞተ፤ ተቀበረ።',
            r: 'ዮሐ ፲፱፥፩-፴፰።',
          },
          {
            n: '፱',
            t: 'በሦስተኛው ቀን ከሙታን ተለይቶ ተነሣ በቅዱሳት መጻሕፍት እንደተጻፈ በምስጋና በክብር ወደሰማይ ዐረገ በአባቱ ዕሪና ተቀመጠ።',
            r: 'ዘፍ ፵፱፥፱። መዝ ፫፥፭። ፲፪ (፲፩)፥፭ እና ፯። ማቴ ፳፰፥፩-፯። ዮሐ ፪፥፲፱-፳፪። ፩ ቆሮ ፲፭፥፫-፭።',
          },
          {
            n: '፲',
            t: 'ዳግመኛ በጌትነት ይመጣል፤ በሕያዋን በሙታን፤ ይፈርድ ዘንድ ለመንግሥቱ ፍጻሜ የለውም።',
            r: 'ማቴ ፳፭፥፴፩-፵፮። ግብ ሐዋ ፩፥፲፩። ፩ ተሰሎ ፬፥፲፭-፲፯። ራእ ዮሐ ፳፥፲፩-፲፭።',
          },
          {
            n: '፲፩',
            t: 'ከአብ አህሎ መስሎ በተገኘ የባሕርይ ገዥ የባሕርይ ሕይወት በሚሆን በመንፈስ ቅዱስም እናምናለን፤ ከአብ ከወልድ ጋር እንስግድለት፤ እናመስግነው፤ በነቢያት አድሮ የተናገረ እርሱ ነው።',
            r: 'ዘፍ ፩፥፪። መዝ ፴፫ (፴፪)፥፮ እና ፯። ፻፬ (፻፫)፥፲፬። ፻፵፫ (፻፵፪)፥፲። ኢሳ ፮፥፩-፱። ማቴ ፳፰፥፲፱። ዮሐ ፲፭፥፳፮። ግብ ሐዋ ፳፰፥፳፭።',
          },
          {
            n: '፲፪',
            t: 'ሐዋርያት በሰበሰቡዋት ከሁሉ በላይ በምትሆን በአንዲት ቤተ ክርስቲያን እናምናለን፤ ኃጢአት የሚሰረይባት ጥምቀት አንዲት እንደሆነች እናምናለን።',
            r: 'ግብ ሐዋ ፲፭፥፳፭ እና ፳፯። ፪፥፴፰። ኤፌ ፬፥፭። ዕብ ፮፥፬-፮።',
          },
          {
            n: '፲፫',
            t: 'የሙታን መነሣት የሚመጣውን የዘላለም ሕይወትንም በእውነት ተስፋ እናደርጋለን።',
            r: 'ማቴ ፲፫፥፵፫። ፳፪፥፴፩-፴፪። ዮሐ ፫፥፲፭። ግብ ሐዋ ፳፫፥፮። ፳፬፥፲፭። ፪ ጴጥ ፫፥፲፫። ራእ ዮሐ ፳፩፥፩-፭።',
          },
          {
            n: '፲፬',
            t: 'ወልድ ከመወለዱ አስቀድሞ እርሱ ሳይኖር ዘመን ቀን ነበረ የሚል ቢኖር፤ ከዕለት ከዘመን በኋላ ከአልተፈጠረ ከአብ ተገኘ የሚል፤ ወይም ከሌላ አካል ወይም ከሌላ ባሕርይ የተገኘ የሚል፤ ወይም ያልፋል ይለወጣል የሚል ሰው ቢኖር ሐዋርያት የሰበሰቡዋት ቤተክርስቲያን ክብርት ናትና ታወግዛቸዋለች ትለያቸዋለች።',
          },
          {
            n: '፲፭',
            t: 'እንዲሁ መንፈስ ቅዱስ ሕፁፅ የሚሉትንም ታወግዛቸዋለች ትለያቸዋለች።',
            r: 'መዝ ፯ (፻፱)፥፪-፫። (ግእዙን ተመልከት) ዮሐ ፩፥፩-፲፬። ፲፥፴። ፲፯፥፳፪ እና ፳፫። ቲቶ ፫፥፭ እና ፲፭። ፩ ቆሮ ፪፥፲-፲፭።',
          },
          {
            n: '፲፮',
            t: 'ቅዱሳን አባቶቻችን ኤጲስ ቆጶሳት በኒቅያ ሀገር የወሰኑዋት ሃይማኖት ይህች ናት።',
          },
        ],
      },
    ],
  },

  /* ===================== ምዕራፍ ፲፰ ===================== */
  {
    n: '፲፰',
    sections: [
      {
        n: '',
        verses: [
          {
            n: '፩',
            t: 'የመሰብሰባቸው ምክንያትም የ{{እግዚአብሔር}} ልጅ ፍጡር ነው ያለ አርዮስን መናፍቃንንም ሁሉ ፎቲኖስን (ደኃራዊ ስላለ) ጳውሎስ ሳምሳጢን (ኅድረት ስላለ) ዋሊጦንና ማኪን (ምትሐት ስላሉ) መርቅያንን (ዝርው ስላለ) ሐዋርያት የሰበሰቧት የከበረች ቤተ ክርስቲያንን ይወጅት ዘንድ የተነሡ መናፍቃንን ሁሉ ስለማውገዝ።',
          },
          {
            n: '፪',
            t: 'እነዚህ ሦስት መቶ ዐሥራ ስምንት ኤጲስ ቆጶሳት በኒቅያ ተሰብስበው አውግዘው ለዩዋቸው መንፈስ ቅዱስም አብሯቸው ነበርና፤ እንደ አንድ ልብ መካሪ እንደ አንድ ቃል ተናጋሪ ሆነው በሥሉስ ቅዱስ ፈቃድ ለዩዋቸው።',
            r: 'መዝ ፶፬ (፶፭)፥፲፬። ዮሐ ፲፯፥፩-፲፭። ግብ ሐዋ ፲፭፥፳፰። ፩ ቆሮ ፲፪፥፬-፲፫።',
          },
          {
            n: '፫',
            t: 'ይህን የሃይማኖትና የቀኖና ሥርዓትን እስክንድር በነገሠ በስድስት መቶ ሥላሳ ስድስት ዓመት በኅዳር ወር በዘጠኝኛው ቀን ጻፉልን።',
          },
          {
            n: '፬',
            t: 'በኒቅያ የተሰበሰቡ በሃይማኖት የጸኑ የቅዱሳን አባቶቻችን የሦስት መቶ ዐሥራ ስምንቱ ኤጲስ ቆጶሳት የከበረ ዜናቸው እነሆ ዛሬ ለእኛ ታወቀ፤ ዓለሙን ሁሉ በሃይማኖት ያበሩ እሊህ ናቸው።',
          },
          {
            n: '፭',
            t: 'ያውም ከአራቱ ማዕዘን የጣዖት ማምለክ ሥሩን ንቃቅሎ ያጠፋ ሰውን ሁሉ ለጌታችን ለ{{ኢየሱስ ክርስቶስ}} እንዲያገለግል ያደረገ {{እግዚአብሔርን}} የሚወድ ደገኛ ንጉሥ ቆስጠንጢኖስ በነገሠ ጊዜ ነው።',
          },
          {
            n: '፮',
            t: 'ያን ጊዜ ከሐዲው አርዮስ ለዘላለሙ የሚመሰገን ጌታችን {{ኢየሱስ ክርስቶስን}} ነቅፎ ፍጡር ነው ብሎ የክህደት መጽሐፍን ጽፎ ወደ ቆስጠንጢኖስ ሔደ።',
            r: 'መዝ ፩፥፩-፭። ፻፲፯ (፻፲፮)፥፲፯-፳፫። ሮሜ ፩፥፲፰-፳፭። ፱፥፭።',
          },
          {
            n: '፯',
            t: '{{እግዚአብሔርን}} የሚወድ ንጉሥ ቆስጠንጢኖስ ይህን መላልሶ ሲናገር ከቃሉ በሰማ ጊዜ የረከሰች የዚህ ከሐዲ አርዮስ ሃይማኖትና ከአርጌንስና ከቦርፎሪስ ክህደት የማትርቅ መሆኗን አውቆ የዚህ ከሐዲ አርዮስ ክህደት ኅልቆ ስለተሰማ በ{{እግዚአብሔር}} ትእዛዝ ኤጲስ ቆጶሳት ይሰበሰቡ ዘንድ ንጉሥ አዘዘ።',
            r: 'መዝ ፻፱ (፻፰)፥፩-፲፬። ማቴ ፲፰፥፲፭-፳፪።',
          },
          {
            n: '፰',
            t: 'የእስክንድርያው ሊቀ ጳጳሳት ቅዱስ እለእስክንድሮስ ዐዋጁን በሰማ ጊዜ በሊቃውንት መሰብሰብ እጅግ ደስ አለው፤ ደጉ ንጉሥም ጉባዔው የጽርዕ ክፍል በምትሆን በታላቂቱ ሀገር በኒቅያ ይሁን ብሎ አዘዘ።',
          },
          {
            n: '፱',
            t: 'የ{{እግዚአብሔር}} ኃይል ያደረባቸው ከኃጢአት ከክህደት የተለዩ ሦስት መቶ ዐሥራ ስምንቱ ኤጲስ ቆጶሳትም በዚያ ተሰበሰቡ።',
          },
          {
            n: '፲',
            t: 'በጉባዔው መካከልም አራት መንበር ዘረጉ አንዱ መንበር ለሮም ሊቀ ጳጳሳት ነው። (አውሳንዮስ ወይም ዮናክንዲኖስ)፤ ሁለተኛው መንበር ለእስክንድርያ ሊቀ ጳጳሳት ነው። (እለ እስክንድሮስ)፤ ሦስተኛው መንበር ለኤፌሶን ሊቀ ጳጳሳት ነው። (ሶል ኤጥሮስ)፤ አራተኛው መንበር ለአንጾኪያው ሊቀ ጳጳሳት ነው። (ኤዎስጣቴዎስ)',
            r: 'መዝ ፻፲፯ (፻፲፮)፥፫። ፻፳፪ (፻፳፩)፥፩-፱። ማቴ ፲፱፥፳፰። ግብ ሐዋ ፮፥፳፰።',
          },
          {
            n: '፲፩',
            t: 'ንጉሥ ቆስጠንጢኖስ እነርሱ ወዳሉበት ገብቶ ከመካከላቸው በዙፋኑ ተቀመጠ፤ በምድር የነገሠ እርሱ ደግ ንጉሥ ነውና።',
          },
          {
            n: '፲፪',
            t: 'የሚያጸና የሚያነጻ መንፈስ ቅዱስም በጉባኤያቸው ነበረ የ{{እግዚአብሔር}} ኃይል ያደረባቸው ቅዱሳን አባቶቻችን ኤጲስ ቆጶሳትም እስኪጽፉልን ድረስ በአንድ ስምምነት በበጎ ጽጥታ ከ{{እግዚአብሔር}} በሚሰጥ ትዕግሥትና መመረጥ ነበሩ።',
            r: 'ግብ ሐዋ ፲፭፥፳፰። ፩ ቆሮ ፲፪፥፳፯-፴፩። ሮሜ ፲፭፥፲፬-፲፮።',
          },
          {
            n: '፲፫',
            t: 'እሊህ ሦስት መቶ ዐሥራ ስምንቱ ኤጲስ ቆጶሳት {{እግዚአብሔር}} አብ ልጁ ወዳጁ ጌታችን {{ኢየሱስ ክርስቶስ}} የሚያድን የሚያጸና የሚያነጻ መንፈስ ቅዱስ ስለገለጠላቸው በኅዳር ወር በዘጠኝኛው ቀን ይህን የሃይማኖት ሥርዓት ይህንም የሐዋርያት ትምህርት ወሰኑልን።',
            r: 'ማቴ ፲፰፥፲፱-፳፩። ዮሐ ፮፥፵፭-፵፯። ፩ ቆሮ ፲፪፥፬-፲፫።',
          },
          {
            n: '፲፬',
            t: 'የጻፏት የወሰኗት ሃይማኖትም ይህች ናት፤ ሁሉን በሚገዛ የሚታየውን የማይታየውን ፍጥረትን ሁሉ በፈጠረ በአንድ አምላክ በ{{እግዚአብሔር}} አብ እናምናለን።',
          },
          {
            n: '፲፭',
            t: 'ከአብ በተወለደ ተቀዳሚ ተከታይ በሌለው በ{{እግዚአብሔር}} ልጅ በጌታችን በ{{ኢየሱስ ክርስቶስ}} እናምናለን አሉ።',
          },
          {
            n: '፲፮',
            t: 'ይሽውም ከአብ ባሕርይ የተገኘ ነው፤ ከባሕርይ አምላክ የተገኘ የባሕርይ አምላክ፤ ከብርሃን የተገኘ በርሃን።',
          },
          {
            n: '፲፯',
            t: 'የተወለደ እንጂ ፍጡር ያይደለ ከአብ ጋር በጌትነቱ፤ ከብርሃን የተገኘ በርሃን።',
          },
          {
            n: '፲፰',
            t: 'የተወለደ እንጂ ፍጡር ያይደለ ከአብ ጋር በጌትነቱ የተካከለ ሁሉ በእርሱ ቃልነት የተፈጠረ ያለእርሱ ምንም ምን የተፈጠረ የሌለ በሰማይ በምድር ያለውም ቢሆን።',
          },
          {
            n: '፲፱',
            t: 'ሰው ሆነ ስለእኛም ተሰቀለ ታመመ ሞተ ተቀበረ በሦስተኛውም ቀን ከሙታን ተለይቶ ተነሣ።',
          },
          {
            n: '፳',
            t: 'በምስጋና ወደሰማይ ዐረገ በሕያዋን በሙታን ይፈርድ ዘንድ በጌትነት ዳግመኛ ይመጣል በመንፈስ ቅዱስም እናምናለን አሉ።',
          },
          {
            n: '፳፩',
            t: 'ወልድ ከመወለዱ አስቀድሞ እርሱ ሳይኖር ዘመን ቀን ነበረ ስለዚህም ካልተፈጠረ ከአብ ተገኘ የሚል ወይም ከሌላ አካል ወይም ከሌላ ባሕርይ ተገኘ የሚል ወይም እርሱ እንዲለወት የሚናገር ቢኖር ሐዋርያት የሰበሰቡዋት ቤተ ክርስቲያን ክብርት ናትና ትለያቸዋለች።',
          },
        ],
      },
    ],
  },

  /* ===================== ምዕራፍ ፲፱ ===================== */
  {
    n: '፲፱',
    sections: [
      {
        n: '',
        verses: [
          {
            n: '፩',
            t: 'ሕያው ጥበብ ኃይል የሚሆን የአካላዊ ቃል አባቱ በአካላዊነት ያለ ከፍጹም አባት የተገኘ ፍጹም ልጅ ያለው {{እግዚአብሔር}} (አብ) አንድ ነው አሉ፤ አብም አንድ ወልድን የወለደ ነው።',
          },
          {
            n: '፪',
            t: 'ከአንድ ከአብ ብቻ የተገኘ {{እግዚአብሔር}} ቃል አንድ ነው። {{እግዚአብሔር}} ቃል አብን በመልክ የሚመስለው በባሕርይ የሚተካከለው ነው፤ ያ ቃል ሥራውን ሁሉ የሚገልጽ ጥበብን ኃይልን ፍጡራንንም ሁሉ የፈጠረ ነው።',
            r: 'ዮሐ ፩፥፩-፲፬። ፊልጵ ፪፥፮ እና ፯። ዕብ ፩፥፩-፲፬። ያዕ ፫፥፲፯።',
          },
          {
            n: '፫',
            t: 'ከእውነተኛ የባሕርይ አባት የተገኘ እውነተኛ የባሕርይ ልጅ ነው፤ ከማይታይ የተገኘ የማይታይ፤ ከማይለወጥ የተገኘ የማይለወጥ ከማይሞት የተገኘ የማይሞት ከቀዳማዊ የተገኘ ቀዳማዊ ነው።',
            r: '፩ ዮሐ ፭፥፳። ሮሜ ፩፥፳።',
          },
          {
            n: '፬',
            t: '{{እግዚአብሔር}} አብ በሁሉ ላይ በሁሉም በምልአት ያለ ነው፤ {{እግዚአብሔር}} ወልድም በሁሉ ላይ በሁሉም በምልአት ያለ ነው፤ {{እግዚአብሔር}} መንፈስ ቅዱስም ከአብ የሠረፀ አንድ አካል ነው፤ ሕይወትንም የሚያድል ነው፤ በሁሉ ላይ በሁሉም በምልአት ያለ ነው፤ ሥሉስ ቅዱስ ለዘላለሙ በአንድ መለኮት ፍጹም ነው።',
            r: 'ዮሐ ፲፬፥፰-፲፫። ፲፭፥፳፮። ፩ ጴጥ ፩፥፩-፪። ፩ ዮሐ ፭፥፯።',
          },
          {
            n: '፭',
            t: '{{እግዚአብሔር}} አንድ ነው፤ የማትከፈል የማትፋለስ መንግሥትም አንዲት ናት፤ ከሥላሴ ምንም ምን ፍጡር ደኃራዊ የለም፤ በእነርሱ አንዱ ለአንዱ መገዛት የለም።',
            r: 'ዮሐ ፲፯፥፲፩።',
          },
          {
            n: '፮',
            t: 'አብ ከወልድ ተለይቶ የኖረበት ዘመን የለም፤ ወልድም ከመንፈስ ቅዱስ ተለይቶ የኖረበት ዘመን የለም፤ መንፈስ ቅዱስም ከአብ ከወልድ ተለይቶ የኖረበት ዘመን የለም፤ ሥሉስ ቅዱስ በዘመኑ በቀኑ ሁሉ በግብርም በስምም ሳይለወጥ ሳይፋለስ ጸንቶ ያለ ነው እንጂ።',
          },
          {
            n: '፯',
            t: 'ጥንት የሌለው ቀዳማዊ ልጅ ያለው {{እግዚአብሔር}} አብ ብቻ ነው፤ ዳግመኛ እርሱ ወልድም አይመረመርም፤ ማንም መርምሮ አያገኘውም።',
          },
          {
            n: '፰',
            t: 'አብ ከዘመን በኋላ አልወለደውም እርሱ ቀዳማዊ ወልድ ከአብ ጋር በቅድምና የነበረ ነው እንጂ፤ የማይሞት ነው ከማይሞት ከአብ ጋር ፈጣሪ ነው፤ እንደ አብም ሁሉን የፈጠረ ነው።',
          },
          {
            n: '፱',
            t: 'እንዲሁ መንፈስ ቅዱስም ከአብ ከወልድ ጋር በቅድምና የነበረ ቀዳማዊ ነው፤ በሥራውም ሁሉ ከአብ ከወልድ ጋር አንድ ነው።',
            r: 'መዝ ፴፫ (፴፪)፥፮-፯። ኢሳ ፵፩፥፬። ራእ ዮሐ ፳፪፥፲፫።',
          },
          {
            n: '፲',
            t: 'ጉባኤ የቆመለት ቤተ ክርስቲያን የተቀበለችው ሐዋርያት ያስተማሩት እውነተኛ ትምህርት ይህ ነው።',
            r: 'ማቴ ፳፰፥፲፱። ግብ ሐዋ ፱፥፴፭።',
          },
          {
            n: '፲፩',
            t: 'አምነውበት ጸንተውበት ይኖሩ ዘንድ የተነገረው ነገር ሁሉ በየክፍሉ ያለው ምክንያቱ ምን እንደሆነ ያውቁ ዘንድ ላልተማሩት ዕውቀት እንድትሆን አባቶቻችን በኒቅያ የወሰኗት የደነገጓት የከበረች ሃይማኖት ይህቺ ናት።',
            r: 'ሕዝ ፫፥፩። ዮሐ ፳፥፴፩። ሮሜ ፲፭፥፬። ፩ ቆሮ ፲፬፥፲፱። ፪ ተሰሎ ፪፥፲፭። ራእ ዮሐ ፲፥፲።',
          },
          {
            n: '፲፪',
            t: 'በውስጡም ያመኑበት የኤጲስ ቆጶሳት ዜና ተጽፏል፤ ቍጥራቸውም ሦስት መቶ ዐሥራ ስምንት ነው፤ ይህም ማኅበር ከአራት ማዕዘን በብዛት ተሰበሰበ።',
            r: 'መዝ ፷፱ (፷፰)፥፭። ማቴ ፲፰፥፲፰።',
          },
          {
            n: '፲፫',
            t: 'ዳግመኛም ይህን ግዝት ሊጽፉ ዠመሩ የነሰባልዮስን የረከሰች ሃይማኖት እናወግዛለን እንረግማለን አሉ፤ አብ ወልድ ነው፤ መንፈስ ቅዱስም ነው፤ ወልድም አብ ነው፤ መንፈስ ቅዱስም ነው፤ መንፈስ ቅዱስም አብ ነው፤ ወልድም ነው፤ ብለው የሥላሴ አካል ነው፤ ስም ግን ሦስት ነው የሚሉ የነሰባልዮስን የረከሰች ሃይማኖት እናወግዛለን አሉ።',
            r: 'ገላ ፬፥፫ እና ፱።',
          },
          {
            n: '፲፬',
            t: 'አንድ አካል ሦስት ስም የሚሉ እነዚህ ከኛ የተለዩ የሃይማኖታችን የወጡ ናቸው።',
          },
          {
            n: '፲፭',
            t: 'እኛ ግን አብን አብ እንደሆነ እናውቀዋለን፤ ወልድንም ወልድ እንደሆነ እናውቀዋለን፤ መንፈስ ቅዱስንም መንፈስ ቅዱስ እንደሆነ እናውቀዋለን፤ አንድ አገዛዝ አንድ መንግሥት አንድ ባሕርይ ናቸው።',
            r: 'ዘፍ ፲፰፥፩-፲። ኢሳ ፮፥፩። ማቴ ፳፰፥፲፱። ኤፌ ፬፥፭።',
          },
          {
            n: '፲፮',
            t: 'የወልድ መገኘት ከ{{ማርያም}} ወዲህ ነው፤ ከዚህ አስቀድሞ አልነበረም፤ በመለኮቱ ከ{{ማርያም}} ወዲህ የተገኘ ነውና የሚሉ፤ የነፎጢኖስን ሃይማኖት የያዙትን እናወግዛለን፤ እነዚህም ከሃይማኖት የተለዩ እንደሆኑ እናውቃለን።',
          },
          {
            n: '፲፯',
            t: 'እኛስ ከአብ ጋር የነበረ በአብም ህልው የሚሆን የ{{እግዚአብሔር}} ልጅ በዘመኑ በቀኑ ሁሉ ቀዳማዊ እንደሆነ እንናገራለን።',
          },
          {
            n: '፲፰',
            t: 'ሐዋርያት አስቀድመው እንደጻፉ ወልድ ከአብ ጋር ሳይኖር ዘመን ቀን የለም፤ በዘመኑ በቀኑ ሁሉ ነበር እንጂ፤ ለአብ በዘመኑ በቀኑ ሁሉ ልጅ አለውና ለወልድም የማይለወጥ አባት አለውና።',
          },
          {
            n: '፲፱',
            t: 'አብ ከወልድ ተለይቶ የኖረበት አለ፤ ኖሮ ኖሮ አባት ተባለ ይሉ ዘንድ አይገባም፤ ይሽውም መራባት ነው፤ አብ በዘመኑ ሁሉ በአባትነት የኖረ ነው እንጂ፤ ወልድም በዘመኑ ሁሉ በልጅነት የኖረ ነው እንጂ።',
            r: 'ዮሐ ፩፥፩-፲፫። ፲፭፥፲፰። ፲፱፥፭-፯። ገላ ፬፥፬። ዕብ ፲፫፥፰።',
          },
          {
            n: '፳',
            t: 'እርሱ እንደተወለደ እንጂ እንዳልተፈጠረ አስቀድመን እንደተናገርን እንደ አብ በቅድምና የነበረ ቀዳማዊ ነው።',
            r: 'ም ፲፯፥፭-፲፮።',
          },
          {
            n: '፳፩',
            t: 'ሐዋርያት ስለአብ ስለወልድ ስለመንፈስ ቅዱስ አስቀድመው እንደጻፉ፤ መንፈስ ቅዱስ የ{{እግዚአብሔር}} እስትንፋስ ያልተፈጠረ ፍጹም አካላዊ እስትንፋስ እንደሆነ እንዲህ እናምናለን።',
            r: 'መዝ ፴፫ (፴፪)፥፮ እና ፯። ሉቃ ፩፥፴፭። ዮሐ ፲፬፥፲፮ እና ፳፮። ሮሜ ፰፥፱-፲፭። ፩ ቆሮ ፪፥፲። ፲፪፥፩-፲፪።',
          },
          {
            n: '፳፪',
            t: 'ይህን የሠራ በነቢያት አድሮ የተናገረ በሐዋርያት አድሮ ያስተማረ ወልድ ፍጹም ሰው ስለመሆኑ በወንጌል እንደተጻፈ በዮርዳኖስ በርግብ አምሳል በመድኃኒታችን ራስ ላይ የተቀመጠ እርሱ ነው።',
            r: 'ማቴ ፫፥፲፮ እና ፲፯። ፩ ጴጥ ፩፥፱-፲፪። ፪ ጴጥ ፩፥፳-፳፩።',
          },
          {
            n: '፳፫',
            t: 'ወልድ በዘርአ ብእሲ ያይደለ በግብረ መንፈስ ቅዱስ አምላክን ከወለደች ከእመቤታችን ከቅድስት {{ድንግል ማርያም}} ፍጹም ሥጋን እንደተዋሐደ እንዲህ እናምናለን፤ በዘርአ ብእሲ አይደለም፤ በእውነት ነፍስንና ሥጋን የተዋሐደ ነው። አስቦ የቀረ አይደለም።',
            r: 'ማቴ ፩፥፲፰-፳፭። ሉቃ ፩፥፳፯-፴፭።',
          },
          {
            n: '፳፬',
            t: 'እንዲህ ሰው ሆኖም ሰውን ፈጥሮ ያድን ዘንድ ታመመ፤ ሞተ፤ ተቀበረ፤ በሦስተኛውም ቀን ከሙታን ተለይቶ ተነሣ።',
          },
          {
            n: '፳፭',
            t: 'ወደሰማይ ዐረገ፤ አንድ አካል አንድ ባሕርይ ሆኖ በአባቱ ዕሪና ተቀመጠ፤ ዳግመኛም በሕያዋን በሙታን ይፈርድ ዘንድ ባረገበት በክበበ ትስብእት ይመጣል።',
            r: 'መዝ ፻፲ (፻፱)፥፩። ማቴ ፳፮፥፷፬-፷፮። ግብ ሐዋ ፩፥፱-፲፩።',
          },
          {
            n: '፳፮',
            t: 'በአጭር ቁመት በጠባብ ደረት መወሰኑ በሚነገርባቸው አምላክ በአጻፋቸው መጻሕፍት እንደተፈጠረ በሚናገሩ አናቅጽ ነገሩን ሰው ስለመሆኑ የተነገረ ፍጹም ሆኖ እናገኘዋለን።',
            r: 'ኢሳ ፯፥፲፬። ኤፌ ፬፥፲፫።',
          },
          {
            n: '፳፯',
            t: 'ዳግመኛም የሥጋን መነሣት የማያምነውን እናወግዛለን፤ እንረግማለን፤ ይህችንም ሃይማኖት የማያምኑ መናፍቃንንም ሁሉ አውግዘናል፤ ረግመናል፤ የረከሰች የአርዮሳውያንን ሃይማኖት አስቀድመው የጻፉትን አውግዘናል፤ ረግመናል።',
            r: '፩ ቆሮ ፭፥፱-፲፫። ፲፭፥፲፪-፵፬።',
          },
          {
            n: '፳፰',
            t: 'እኛስ ቃል ወልደ {{እግዚአብሔር}} እንደ ተወለደ፤ እንዳልተፈጠረ አምነን እንናገራለን፤ እነዚያ መናፍቃን ግን የ{{እግዚአብሔር}} ልጅ አካላዊ ቃል ፍጡር እንደሆነ ተናገሩ።',
            r: '፩ ቆሮ ፲፪፥፫። ፩ ዮሐ ፭፥፱-፲፫።',
          },
          {
            n: '፳፱',
            t: 'ዳግመኛ በብዙ ወገን ሃይማኖትን ፍጹም እናደርግ ዘንድ በዚህ እናምናለን ጥምቀት አንዲት እንደሆነች፤ የሥጋ ትንሣኤ መንግሥተ ሰማያት የዘለዓለም ሕይወት የዘለዓለም ኩነኔ እንዳለ እናምናለን እንላለን።',
            r: 'ማቴ ፳፮፥፳፰-፳፱። ዮሐ ፫፥፭-፯። ኤፌ ፬፥፭-፮። ዕብ ፮፥፩-፪። ራእ ዮሐ ፳፩፥፲፬-፲፭።',
          },
          {
            n: '፴',
            t: 'በ{{እግዚአብሔር}} አብ፤ በ{{እግዚአብሔር}} ወልድ፤ በ{{እግዚአብሔር}} መንፈስ ቅዱስ እናምናለን፤ አብ አይመረምርምና፤ ወልድም አይመረመርምና፤ መንፈስ ቅዱስም አይምረርምና፤ አይታወቅምና፤ አይወሰንምና፤ ቦታም አይወስነውምና።',
          },
          {
            n: '፴፩',
            t: 'የ{{እግዚአብሔር}} የባሕርይ እስትንፋስ ነው። አስቦ ወዶ የቀረ አይደለም፤ በአምሳለ እሳት ታየ፤ በነቢያት በጻድቃንም አድሮ ተናገረ።',
          },
          {
            n: '፴፪',
            t: 'እሊህም አዳም፤ ኖኅ፤ አብርሃም፤ ሙሴ፤ ኢያሱ፤ ሳሙኤል፤ ዳዊት፤ ኢሳይያስ፤ ኤርምያስ የቀሩ ነቢያትም ናቸው፤ ብሉይንና ሐዲስን የሠራ አምላክ እርሱ ነው።',
            r: 'ሉቃ ፫፥፳፫-፴፰። ማቴ ፲፫፥፲፯ እና ፵፪።',
          },
          {
            n: '፴፫',
            t: 'ለ{{እግዚአብሔር}} ዓይኖች ዦሮች እንዳሉት መጻሕፍት የተናገሩት የቀሩትም እንዳሉት ስለ{{እግዚአብሔር}} የተነገረው ሁሉ የታመነ እውነተኛ እንደሆነ እናምናለን፤ ነገር ግን አይመረምርም፤ አይታሰብም፤ ሰዎችም ሁሉ በ{{እግዚአብሔር}} አርአያ በ{{እግዚአብሔር}} አምሳል የተፈጥሩ ናቸው።',
            r: 'መዝ ፴፬ (፴፫)፥፲፭ እና ፲፯። ፩ ጴጥ ፫፥፲፪። ዳን ፯፥፱-፲፬። ራእ ዮሐ ፩፥፲፫-፲፯።',
          },
          {
            n: '፴፬',
            t: 'ሐዋርያት ለሰበሰቡዋት ለቤተክርስቲያን ልጆች ይልቁንም በውስጧ ለሚኖሩ ተጋዳልያን መነኮሳት ሕይወታቸው ይህ ነው፤ እንዲህ አምነው ይኖሩ ዘንድ ለልጆቻቸው ሊያስተምሩ ይገባቸዋል፤ እንዲህ ካላደረጉ ክርስቲያን ነን እንድናለን አይበሉ።',
            r: 'መዝ ፶፫ (፶፪)፥፩-፭። ኤፌ ፭፥፭-፮።',
          },
          {
            n: '፴፭',
            t: 'ነገን ግን ጸጋን የሚያድል የ{{እግዚአብሔር}} ፈቃዱ የሥጋ ሕይወት በምትሆን በነፍስ ዓዋቆች እንሆን ዘንድ ነው፤ ዕውቀን ብናምንበት የ{{እግዚአብሔር}} ልጆች ለበጎ ሥራ ማደሪያ መሣሪያ በጎውን የምንወድ ክፉውን የምንጠላ እንዲህ ለሕጉ የምንቀና እንሆናለን።',
          },
        ],
      },
    ],
  },

  /* ===================== ምዕራፍ ፳ ===================== */
  {
    n: '፳',
    sections: [
      {
        n: '፩',
        verses: [
          {
            n: '፩',
            t: 'ለዚች ሃይማኖት የተገባህ ሆነህ ልትገኝ ከወደድክ ወዳጄ ሆይ ይህነን ትጠብቅ ዘንድ ተዘጋጅ፤ ከሁሉ አስቀድሞ ፈጣሪህ {{እግዚአብሔርን}} ውደደው፤ በፍጹም ልቡናህ፤ በፍጹም ሰውነትህ፤ በፍጹም አሳብህ፤ ባላንጀራህንም እንደ ራስህ አድርገህ ውደድ።',
            r: 'ማር ፲፪፥፳፰-፴፬። ዘሌዋ ፲፱፥፲፰።',
          },
          {
            n: '፪',
            t: 'ነፍስ አትግደል፤ ወደጐልማሳ ሚስት አትሂድ፤ አትሴስን፤ ፅንስ አታስወርድ፤ ሥራየኛ አትሁን፤ አትስረቅ፤ የሐሰት አትመስክር፤ አትበድል።',
            r: 'ዘጸአ ፳፥፲፫-፲፯። ማቴ ፭፥፳፩-፳፯። ያዕ ፪፥፲-፲፩። ራእ ዮሐ ፳፪፥፲፭።',
          },
          {
            n: '፫',
            t: 'ሳይባረክ የሞተውን ከመብላት ተከልከል፤ በአሽክላ በወተመድ ታንቆ የሞተውንም ከመብላት ተከልከል።',
            r: 'ዘፍ ፱፥፬። ዘሌዋ ፫፥፲፯። ግብ ሐዋ ፲፭፥፳።',
          },
          {
            n: '፬',
            t: 'ከዚች ሃይማኖት ትወጣ ዘንድ ማንም ማን እንዳያስትህ ዕወቅ፤ አስተውል፤ ያለዚያ ግን ከ{{እግዚአብሔር}} የተለየህ ትሆናለህ።',
            r: 'ማቴ ፯፥፲፭። ቈላ ፪፥፰-፱።',
          },
          {
            n: '፭',
            t: 'የታወቁ ኃጣውእ እሊህ ናቸው፤ ያልታወቁ ጥቃቅን ትእዛዛትም አሉ፤ እኛም እነርሱን እንናራለን።',
          },
          {
            n: '፮',
            t: 'ወጣንያንና ፍጹማን መነኮሳት ከሴቶች ይራቁ ወደ እነርሱም አይቅረቡ፤ ከእነርሱም ጋር አይነጋገሩ፤ ምንም ምን መልስ እንዳይሰጣቸው ፈጽመው ከእነርሱ ይራቁ።',
            r: 'ማቴ ፲፱፥፲፪። ፩ ቆሮ ፯፥፩-፬።',
          },
          {
            n: '፯',
            t: 'ይልቁንም ትጋታቸውን ሁሉ ተገልጸው እንዳያዩዋቸው ያድርጉ፤ በዚህ በማየቱም ፆር እንዳይነሣባቸው ዓይን ከማየቱ የተነሣ ልብ ያስባልና።',
            r: 'ዘጸአ ፳፥፲፯። ኢዮ ፴፩፥፩። ማቴ ፭፥፳፯-፴፩። ፪ ጴጥ ፪፥፲፬።',
          },
          {
            n: '፰',
            t: 'ነገሩ ሁለት እንደሆነ ሰው እንዳትሆን ወይም ግብሩ ሁለት እንደሆነ ሰው እንዳትሆን ተጠበቅ ሐሰተኛ እንዳትባል ነገረ ሥሪ ምላሰኛ እንዳትሆን ሁለት ነገር የምትናገር እንዳትሆን ተጠበቅ።',
          },
          {
            n: '፱',
            t: 'ተዐቅቦ የሌለበት አካሔድ አትሒድ፤ አውታታ አትሁን፤ የማታፍር ደፋር አትሁን፤ ፊት አይተህ የምታዳላ አትሁን፤ ክፉ ነገርን የምትናገር አትሁን።',
          },
          {
            n: '፲',
            t: 'አትሳደብ፤ ዋዛ ፈዛዛ ነገርን አትናገር፤ አትራገም፤ ፈጽመህም አትማል፤ ነገርህ እውነቱን እውነት ሐሰቱን ሐሰት ይሁን እንጂ።',
            r: 'ምሳ ፳፬፥፳፮። ማቴ ፭፥፴፫-፴፯። ሮሜ ፲፪፥፲፬-፳፩። ያዕ ፭፥፲፪።',
          },
          {
            n: '፲፩',
            t: 'ግድ ተነገር ቢሉህ እውነት እንድነግርህ ሐሰት እንዳልናገር ዕወቅ በል፤ የፈጣሪህን ስም ግን ሰመሐላ አታንግ፤ በሌላም መሐላ አትማል፤ ቅዱስ ወንጌል እንደተናገረ፤ ይህ ሁሉ ስሕተት ነውና፤ ሊሠሩትም አይገባምና፤ ደስም አያሰኝምና፤ ቅድስት ቤተ ክርስቲያን ትለያቸዋለች እንጂ፤ ከእነርሱም በውግዘት የምትለያቸው አሉ።',
            r: 'ዘጸአ ፳፥፯። ዘሌዋ ፲፱፥፲፪። ማቴ ፭፥፴፫-፴፯። ያዕ ፭፥፲፪።',
          },
          {
            n: '፲፪',
            t: 'ዳግመኛም በማንም ፊት ከልብስህ ራቁትህን እንዳትሆን ተጠበቅ፤ የምትራቆትበት ምክንያት ቢያገኝህ ነው እንጂ።',
            r: 'ራእ ዮሐ ፲፮፥፲፭።',
          },
          {
            n: '፲፫',
            t: 'ወንድምህን ጨርቅ ለባሽ ደንቆሮም አትበለው፤ ከአሕዛብ ጋር በዓላቸው አንድ አትሁን፤ ቀዳሚት ሰንበትን እንደ ክርስቲን እንጂ እንደ አይሁድ ልማድ (በጥንቃቄ) አከብራለሁ አትበል።',
            r: 'ዘሌዋ ፲፱፥፲፮ እና ፲፯። ማቴ ፭፥፳፪። ቈላ ፪፥፲፮ እና ፲፯።',
          },
          {
            n: '፲፬',
            t: 'ጠንቋይ ሥር ማሽ ቅጠል በጣሽ አትሁን፤ ደዌ ባገኘህ ጊዜ አውሬ በነከሰህ ጊዜ፤ ምች በመታህ ጊዜ፤ ታመህ ሳለህ ማንም ማን ይህንን ያደርግልህ ዘንድ አትውደድ።',
          },
          {
            n: '፲፭',
            t: 'የአጋንንትን ስም እየጠሩ ወደሚረጩ ሰዎች አትሒድ፤ ደግመው ይረጩህ ዘንድ ክታብ ጽፋችሁ ስጡኝ አትበል፤ ቅጠሉን ነክረው ዘፍዝፈው የሚጠመቁበትን አጥምቁኝ አትበል፤ ለራስህም ለሌላም ቢሆን አንተ አትሥራቸው።',
            r: 'ዘኍል ፳፪፥፯-፴፭። ፳፫፥፭-፴፭። ማቴ ፳፫፥፭። ግብ ሐዋ ፳፥፲፯-፳፭። ፲፰፥፮-፲፮። ፲፱፥፲፬-፲፭።',
          },
          {
            n: '፲፮',
            t: 'ሰውነትህን ከክፋ ሥራ ሁሉ ከርኩስም ነገር ሁሉ ጠብቅ፤ ወደአንተ ትገባ ዘንድ ሴትን አታሰናብት፤ አስቀድሞ ወዳጅ አድርገዋቸው ኋላ ጠላት ሆነው ስለሚገኙ።',
            r: '፩ ቆሮ ፯፥፩-፬። ማቴ ፭፥፳፭ እና ፳፮።',
          },
          {
            n: '፲፯',
            t: 'በሰው ቂም አትያዝ፤ በሰው ላይ ያለውን ቂም በልቡናው የሚያሳድር ሰው ጸሎት ቅድመ {{እግዚአብሔር}} አትደርስምና፤ ከአርሲሳን ጋር አትጸልይ፤ እሊህም መናፍቃን ናቸው፤ ከአሕዛብ ጋርም ቢሆን።',
            r: 'መዝ ፩፥፩። ፴፯ (፴፮)፥፰-፲፪። ማቴ ፭፥፳፫-፳፬። ሮሜ ፲፪፥፲፱-፳፩። ኤፌ ፬፥፳፮ እና ፴፩።',
          },
          {
            n: '፲፰',
            t: 'ጌታ ያዘዘውን ጾም አትሻር፤ እነዚህም ረቡዕ ዐርብ ናቸው፤ ደዌ ከላገኘህ በቀር፤ በበዐለ ሐምሳ፤ ልደት፤ ጥምቀት በዋሉባቸው ዕለታት (ረቡዕ ዐርብ) በቀር ይሽውም ኤጲፋንያ (ጥምቀት) ነው።',
          },
          {
            n: '፲፱',
            t: 'ምእመናን የሚጾሙዋት ጾም አርብዓ (ዐቢይ ጾም) ከፋሲካ የሚቀድሙ ሰባቱን ዕለታት (ሰሙነ ሕማማትን) ጾምነታቸውን በፍጹም ጥንቃቄ ጠብቅ።',
            r: 'ኢዩ ፪፥፲፪-፲፫። ኢሳ ፶፰፥፭-፯። ማቴ ፮፥፲፮-፲፰። ፱፥፲፭። ሉቃ ፭፥፴፫-፴፭። ፩ ቆሮ ፯፥፭።',
          },
          {
            n: '፳',
            t: 'አንተ ሰውነትህን ለማደከም በምትጾምባቸው ዕለታት ወንድምህ ሊጠይቅህ ቢመጣ {{እግዚአብሔርን}} ደስ በምታሰኝ በበጎ ሕሊና በፍቅር ሆነህ ከርሱ ጋር ተመገብ፤ ይህንንም የምነግርህ የጌታ ጾም በሆኑበት ዕለታት ትበላ ዘንድ አይደለም፤ እሊህም ረቡዕና ዐርብ አርባውም (ዐቢይ) ቀን ናቸው፤ አንተ ብቻ በራስህ ፈቃድ በምትጾምት ቀን ነው እንጂ፤ ይሽውም ሰኖ ማክሰኖ ጎሙስ ነው።',
            r: 'ዳን ፲፥፪-፫። ማቴ ፮፥፲፮-፲፰።',
          },
          {
            n: '፳፩',
            t: 'በቅዳሜ ቀን ግን መጾም አይገባም፤ በቅዳሜ ቀን ፀሐይ እስኪገባ መጾም የሚገባ ሥራ አይደለም፤ የሚገባ ጊዜ አለ እንጂ፤ እስከ ስድስት ያም ባይሆን እስከ ሰባት።',
          },
          {
            n: '፳፪',
            t: 'እሑድ ቀን በጢት እጅግ ማልደህ ከሌሊቱ ወደ ቤተክርስቲያን ሒድ፤ ስትሔድም ልቡናህን በማባከን ወዲያና ወዲህ አትይ፤ በንጹሕ ቅዳሴም ጊዜ ሕማሙን ሞቱን ትንሣኤውን እያሰብከ በፍጹም ፍርሃት ቁም።',
            r: 'መዝ ፷፫ (፷፪)፥፩-፱። ሉቃ ፳፬፥፩-፱። ራእ ዮሐ ፭፥፱ እና ፲።',
          },
          {
            n: '፳፫',
            t: 'የዐርብና የረቡዕ ጾም ከቀኑ እስከ ፱ ሰዓት',
          },
        ],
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
  accent: '#1F2F5C',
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

export default function SelesTuMietScreen() {
  const { isDarkMode } = useTheme();
  const c = isDarkMode ? DARK : LIGHT;

  const [fontSize, setFontSize] = useState(18);
  const lineHeight = Math.round(fontSize * 1.85);

  const scrollRef = useRef(null);
  const sectionY = useRef({});

  const jumpTo = (key) => {
    const y = sectionY.current[key];
    if (y !== undefined && scrollRef.current) {
      scrollRef.current.scrollTo({ y: Math.max(y - 56, 0), animated: true });
    }
  };

  const multi = CHAPTERS.length > 1;

  const chipLabel = (ch, s) => {
    if (!multi) return `ክፍል ${s.n}`;
    return s.n ? `ም.${ch.n} · ክፍል ${s.n}` : `ም.${ch.n}`;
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
        <Text style={styles.bannerTitle}>ሃይማኖተ አበው ዘሠለስቱ ምዕት</Text>
        <View style={[styles.bannerLine, { backgroundColor: c.gold }]} />
        <Text style={[styles.bannerSub, { color: c.bannerSub }]}>
          ሃይማኖተ አበው · የሠለስቱ ምዕት ትምህርት
        </Text>
      </View>

      {/* 1: sticky toolbar (section chips + font size) */}
      <View style={[styles.toolbar, { backgroundColor: c.bg, borderBottomColor: c.border }]}>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.chipRow}>
          {CHAPTERS.map((ch) =>
            ch.sections.map((s) => (
              <TouchableOpacity
                key={`${ch.n}-${s.n}`}
                activeOpacity={0.8}
                onPress={() => jumpTo(`${ch.n}-${s.n}`)}
                style={[styles.chip, { backgroundColor: c.chipBg, borderColor: c.gold }]}
              >
                <Text style={[styles.chipText, { color: c.accent }]}>{chipLabel(ch, s)}</Text>
              </TouchableOpacity>
            ))
          )}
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

      {/* 2+: chapters → sections (direct children so onLayout y is relative to the scroll content) */}
      {CHAPTERS.map((ch) => (
        <React.Fragment key={ch.n}>
          <View style={styles.chapterWrap}>
            <View style={styles.chapterHeadRow}>
              <View style={[styles.chapterRule, { backgroundColor: c.gold }]} />
              <View style={[styles.chapterPill, { backgroundColor: c.accentSoft, borderColor: c.gold }]}>
                <Text style={[styles.chapterPillText, { color: c.accent }]}>ምዕራፍ {ch.n}።</Text>
              </View>
              <View style={[styles.chapterRule, { backgroundColor: c.gold }]} />
            </View>
          </View>

          {ch.sections.map((s) => (
            <View
              key={`${ch.n}-${s.n}`}
              onLayout={(e) => {
                sectionY.current[`${ch.n}-${s.n}`] = e.nativeEvent.layout.y;
              }}
              style={styles.sectionWrap}
            >
              {s.n ? (
                <View style={styles.sectionHeadRow}>
                  <View style={[styles.sectionRule, { backgroundColor: c.gold }]} />
                  <View style={[styles.sectionPill, { backgroundColor: c.goldSoft, borderColor: c.gold }]}>
                    <Text style={[styles.sectionPillText, { color: c.highlight }]}>ክፍል {s.n}።</Text>
                  </View>
                  <View style={[styles.sectionRule, { backgroundColor: c.gold }]} />
                </View>
              ) : null}

              <View style={[styles.card, { backgroundColor: c.card, borderColor: c.border }]}>
                {s.verses.map((v, idx) => (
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
        </React.Fragment>
      ))}

      {/* end ornament */}
      <View style={styles.endWrap}>
        <Text style={[styles.endOrnament, { color: c.gold }]}>✥ ✥ ✥</Text>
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
  bannerTitle: {
    color: '#FFFFFF',
    fontSize: 22,
    fontWeight: '800',
    marginTop: 12,
    textAlign: 'center',
    lineHeight: 32,
  },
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
  chapterHeadRow: { flexDirection: 'row', alignItems: 'center' },
  chapterRule: { flex: 1, height: 1.5, borderRadius: 1, opacity: 0.6 },
  chapterPill: {
    paddingHorizontal: 18,
    paddingVertical: 7,
    borderRadius: 20,
    borderWidth: 1.5,
    marginHorizontal: 10,
  },
  chapterPillText: { fontSize: 17, fontWeight: '800' },

  sectionWrap: { paddingHorizontal: 16, marginTop: 16 },
  sectionHeadRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 12 },
  sectionRule: { flex: 1, height: 1, borderRadius: 1, opacity: 0.45 },
  sectionPill: {
    paddingHorizontal: 16,
    paddingVertical: 6,
    borderRadius: 18,
    borderWidth: 1.2,
    marginHorizontal: 10,
  },
  sectionPillText: { fontSize: 15.5, fontWeight: '800' },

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
});