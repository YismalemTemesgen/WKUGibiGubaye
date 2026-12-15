import React, { useRef, useState } from 'react';
import { Text, View, ScrollView, TouchableOpacity, StyleSheet } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useTheme } from '../ThemeContext';

/* ------------------------------------------------------------------
   ሃይማኖተ አበው ዘቅዱስ ጎርጎርዮስ

   • Text is stored as data (CHAPTERS) so the layout stays clean.
   • Words wrapped in {{ ... }} are shown in highlight colour.
   • `r` = scripture references, shown under each verse in a small
     muted line.
   • Layout: ምዕራፍ → ክፍል (chips jump to each ክፍል).
     This father has three chapters, so chips read "ም.፲፫ · ክፍል ፩".
------------------------------------------------------------------- */

const CHAPTERS = [
  {
    n: '፲፫',
    sections: [
      {
        n: '፩',
        verses: [
          {
            n: '፩',
            t: 'የቀጰዶቅያ አውራጃ በምትሆን በቂሣርያ ኤጲስ ቆጶስነት የተሾመ ተአምራት ያደረገ ጎርጎርዮስ የምሥጢረ ሥላሴ ነገር በተናገረበት ድርሳኑ እንዲህ አለ።',
          },
          {
            n: '፪',
            t: 'ከሦስቱ ግብራት የተነሣ ሥራውን ሁሉ ዕወቅ ግብራትም የተባሉ ስሞች ናቸው ይኸውም ፍጥረት፣ ስም፣ ዘመድ ነው፤ ሰው ተገዥ ሹም ይባላል።',
          },
          {
            n: '፫',
            t: 'ሰው መባሉ ስለ ባሕርዩ መገኘት ገብር መባሉም ስለተገዥነቱ ነው፤ መጋቢ መባሉም ስለተገዥነቱ ነው፤ መጋቢ መባሉም ስለተሾመ ነው።',
            r: 'ዘፍ ፩፥፳፯። ፪፥፲፭-፲፰። ፭፥፩-፪። መዝ ፰፥፭-፮።',
          },
          {
            n: '፬',
            t: 'አሁን ደግሞ አብ ወልድ መንፈስ ቅዱስ ግን አካላት ተቀድመው ተገኝተው እሊህ ስሞች ኋላ የተጠሩባቸው አይደለም።',
          },
          {
            n: '፭',
            t: 'ሰው ማለትም ኋላ የወጣ ስም አይደለም። ባሕርዩ ነው እንጂ ለሰዎች ሁሉ ከእነርሱ ለእያንዳንዱ የተለየ ስም አላቸውና፤ እነዚህም አዳም አብርሃም ይስሐቅ ያዕቆብ ናቸው፤ የሰዎቹ ስማቸውም ይህ ነው።',
            r: 'ዘፍ ፭፥፩-፪። ፲፯፥፭። ፳፭፥፳፭። ፴፭፥፲።',
          },
          {
            n: '፮',
            t: '{{የእግዚአብሔር}} አቃኒም ስሞች ናቸው፤ ስሞችም አቃኒም ናቸው፤ የአቃኒም ትርጓሜው በገጽ፣ በመልክ ፍጹማን የሚሆኑ፣ ባለመለወት ጸንተው የሚኖሩ አካላት ማለት ነውና፤ ባሕርዩ አንድ ሲሆን ሦስት አካላት ጸንተው በሚኖሩ በእሊህ ስሞች ይጠራሉ፤ ሦስት አካላት አንድ መለኮት ናቸው።',
            r: 'ዘፍ ፲፰፥፩-፲፫። ዮሐ ፲፯፥፩-፭። ራእ ዮሐ ፲፬፥፩።',
          },
          {
            n: '፯',
            t: 'የወልድ አካል ግን ከእኛ ጋር ተዛምዶአል፤ ከተዋሐዱ ከመለኮትና ከትስብእት ከሁለት አንድ ሆኖዋልና ሁለቱንም አንድ አድርጎቸዋልና።',
            r: 'ሉቃ ፩፥፴፭። ዕብ ፪፥፲፬። ፩ ቆሮ ፰፥፮።',
          },
          {
            n: '፰',
            t: 'በመለኮት የአካል አራተኛ የባሕርይ ሁለተኛ ሆኖ የተጨመረ አይደለም፤ በአካል ሦስት ናቸው እንጂ የሥላሴ አካላቸው ተቀድሞ ስማቸው ከአካላቸው በኋላ የተገኘ አይደለም፤ ጥንት ሳይኖራቸው ዘመን ሳይቀድማቸው ከዘመን አስቀድሞ የነበሩ ናቸው እንጂ።',
            r: 'መዝ ፺፪ (፺፩)፥፪። ኢሳ ፵፩፥፬። ራእ ዮሐ ፳፪፥፲፫።',
          },
          {
            n: '፱',
            t: 'ነገር ግን ከሰው ወገን ማንም አያውቃቸውም ነበር {{የእግዚአብሔር}} ልጅ ወልድ ዋሕድ ሰው ሆኖ አባቴ እነሆ ስምህን ለሰው ሁሉ ገለጥኩ፤ እኔንም የባሕርይ ልጅህ እንደሆንኩ ያውቁ ዘንድ ዓለም ሳይፈጠር በነበረ ጌትነትህ ግለጠኝ ብሎ ከአስረዳ በኋላ ነው እንጂ።',
            r: 'ዮሐ ፭፥፲፯። ፲፯፥፭-፮። ፭-፮።',
          },
          {
            n: '፲',
            t: 'አብም እንዲሁ በደብረ ታቦር የምወደው ልጄ ይህ ነው ብሎ ከመሰከረ በኋላ እንዲሁም ሦስቱ በቅድምና የነበሩ ቀዳማውያን መበላለት የሌለባቸው ዕራያን እንደሆኑ ያስረዱን ዘንድ በዮርዳኖስ መንፈስ ቅዱስን ከሰደደ በኋላ ነው እንጂ።',
            r: 'ማቴ ፫፥፲፮-፲፯። ፲፯፥፭። ፩ ዮሐ ፭፥፯ እና ፱። ፪ ጴጥ ፩፥፲፯-፲፰።',
          },
          {
            n: '፲፩',
            t: 'የወልድ ከአብ መወለዱ የማይመረመር ሊናገሩትም የማይቻል ነው፤ የማይመረመር ረቂቅ ስለሆነ ግዙፉ ረቂቁን መርምሮ ማወቅ የማይቻለው ነውና የእነርሱንም ነገር ይመረምር ዘንድ አይቻለውምና።',
            r: 'መዝ ፲፰ (፲፯)፥፱-፲፭። ፻፵፬ (፻፵፫)፥፫። ማቴ ፲፩፥፳፯። ዮሐ ፩፥፲፰።',
          },
          {
            n: '፲፪',
            t: 'ከሰው ባሕርይ ጋር አይመሳሰልምና ልደቱም እንደ ሰው ልደት አይደለምና ረቂቅ ምሥጢር ነው አይመረመርም።',
            r: 'ኢሳ ፶፫፥፰። መዝ ፹፱ (፹፰)፥፮። ግብ ሐዋ ፰፥፴፫።',
          },
          {
            n: '፲፫',
            t: 'በሰው አባለ ዘር የሚሆን ልደታችንን ግን ዐውቀናል የረቂቅ አምላክ ልደት ከሰው ባሕርይ የራቀ ነውና በሰው ሕሊና ተመርምሮ አይገኝም፤ እርሱስ አይለወጥም አያልፍም የእኛ ባሕርይ ግን ይጠፋል ይለወጣል ፈጥኖም ያልፋል።',
            r: 'መዝ ፻፪ (፻፩)፥፳፭-፳፯። ፻፲፱ (፻፲፰)፥፺፮። ፻፵፭ (፻፵፬)፥፫። ኢሳ ፵፥፰ እና ፳፰። ዮሐ ፫፥፮-፲። ፩ ጴጥ ፩፥፳፬-፳፭።',
          },
          {
            n: '፲፬',
            t: 'ከሰማይ በታች ከምድር በላይ በአራቱ መዓዝን በምሥራቅ በምዕራብ በሰሜን በደቡብ ተከቦ የሚጨነቅ ሰው እንደምን ያለ ነው።',
          },
          {
            n: '፲፭',
            t: 'በሰማይ በምድርም በታች ያለ ከሰሜን ከደቡብም በአፍአ የሚሆን በቦታው ሁሉ የሚገኝ በሁሉ የመላ ሁሉ የተፈጠረበት የእርሱን ባሕርይ መርምሮ ማወቅ ይቻለዋልን።',
            r: 'መዝ ፻፴፰ (፻፴፱)፥፯-፲፪። ፻፵፫ (፻፵፪)፥፰። ዮሐ ፩፥፲፰። ፩ ጢሞ ፮፥፲፮።',
          },
          {
            n: '፲፮',
            t: 'እርሱን መመርመር ከቻልንና ካወቅንስ ረቂቅ የሚሆን የእርሱን ገናናነት በአጕደልን ነበር፤ ነገር ግን ከቻልን የሥጋዊውን ምሥጢር እናውቅ ዘንድ እንመርምር፤ ይህም ከልብ የሕሊና መገኘት ነው፤ እንደምን ነው? ወይም የፍጡራንን ተፈጥሮ እናውቅ ዘንድ እንመርምር ከአንደበት የቃል መገኘትስ ምን ይመስላል? በእኛ ባሕርይ ያሉ እሊህን ማወቅ ከአልተቻለን ሕሊናት የማይመረምሩት ያልተፈጠረ የፈጣሪን ምሥጢር እንደምን እናውቃለን?',
            r: 'ኢሳ ፵፥፲፰-፳፭። ሮሜ ፲፩፥፴፫-፴፮።',
          },
          {
            n: '፲፯',
            t: 'ይህን ምሥጢር ያውቅ ዘንድ ለሰው ቢገባው ኖሮስ አንድነቱን ሦስትነቱን የተናገረ ወንጌላዊ ዮሐንስ {{እግዚአብሔርን}}ስ ፈጽሞ ያየው የለም ባላለም ነበር፤ ማንም ፈጽሞ የማያየውን በማን እንመስለዋለን? ከአብ የተወለደውን ልደትሰ ዛሬ እናውቅ ዘንድ እንደምን እንመረምራለን?',
            r: 'ኢሳ ፵፥፲፰-፳፭። ዮሐ ፩፥፲፰። ግብ ሐዋ ፲፯፥፳፱።',
          },
          {
            n: '፲፰',
            t: 'እኛስ ነፍሳችን ከሥጋችን አንድ ሆና እንድትኖር ፈጽመን እናውቃለን፤ ግን ነፍሱን ፈጽሞ ያየ ማነው? ከሥጋ ጋር የተዋሐደች ነፍሱን ልይ ብሎ በዓይነ ሥጋ ያያትስ ማነው?',
          },
          {
            n: '፲፱',
            t: 'ይህንንም ባልን ጊዜ የነፍስን ከሥጋ ተዋሕዶ መኖርን የምንክድ አይምሰላችሁ፤ የምታውቀው ለባዊት ነፍስ ከሥጋችን ጋር አንድ ሆና በሥጋችን እንዳለች ዐውቀን እናምናለን እንጂ፤ ተግቶ ተፈጥሮውን የመረምረ ከሥጋውም ጋር ተዋሕዳ ያለች ነፍሱን ያየ ማን ነው። አናኗሯስ እንደምን እንደሆነ ያወቀ ማነው?',
          },
          {
            n: '፳',
            t: 'ነገር ግን ነፍስ ተዋሕዳን እንዳለች ይህን ብቻ እናውቃለን፤ በባሕርያችን ያለውን ያላወቅን ምሥጢሩንም ያልተረዳን ወልድ ከአብ እንደምንም እንደተወለደ እናውቅ ዘንድ እንዴት ይቻለናል? እንዲሁ እንደምን ይሆናል? ሳንል ቃል ከአብ እንደተወለደ ዐውቀን እንመን እንጂ።',
          },
          {
            n: '፳፩',
            t: 'ልደቱ እንደምንም እንደሆነ ለማወቅ አያስተላልፈንም፤ ከነቅዕ እንደሚገኝ ነቅዕ ከብርሃን እንደሚገኝ ብርሃን፤ ከቀዳማዊ አብ የተገኘ ቀዳማዊ ወልድ ከፍጡራን ሁሉ አስቀድሞ የነበረ ነውና።',
            r: 'መዝ ፻፱ (፻፰)፥፫። ዮሐ ፩፥፩-፲፬። ፲፯፥፭። ፩ ዮሐ ፩፥፩-፪። ቈላ ፩፥፲፭-፲፯።',
          },
          {
            n: '፳፪',
            t: 'ይህንንም ቃል የተባለውን ስም አተርጋዎን ቦርፎሪኮን አአተሪኮን ከተባሉት ከሦስቱ ቃላት ከሦስቱ ግብራት ለይተን እናውቃለን እሊህ {{እግዚአብሔር}} የፈጠራቸው ቃላት ናቸው፤ በመጽሐፍ እንደተጻፈ በአካል ያሉ አይደሉም።',
          },
          {
            n: '፳፫',
            t: 'አተርጋዎን (የመላእክት ቃል ነው) በአካላዊነት ያለ አይደለም፤ ቦርፎሪኮንም ነቢያት {{ከእግዚአብሔር}} ዘንድ የሰሙት ቃል ነው ይኸውም የትንቢት ቃል ነው። በአካል ተለይቶ ያለ አይደለም። አአተሪኮን በአየር የሚፈስሰው ቃላችን ነው ከእርሱም ድምፅ ይገኛል፤ በአካላዊነት ያለ አይደለም።',
            r: 'ዘፍ ፲፰፥፲፫። ፩ ቆሮ ፲፬፥፮-፲። ዕብ ፩፥፩-፪። ፬፥፲፪።',
          },
          {
            n: '፳፬',
            t: '{{የእግዚአብሔር}} ቃል ግን የማይለወጥ ረቂቅ ከሆነ ከአብ ባሕርይ ተገኝቶ በአካላዊነት ያለ ነው። ይኸውም ከአብ ጋር በቅድምና የነበረ ከዘመን የሚቀድም ቀዳማዊ ነው ከእርሱም አይለይም። ልደቱ ከእርሱ አያልቅም ያለመለየት በጊዜው ሁሉ ከእርሱ ጋር ከዘመን አስቀድሞ የነበረ ነው እንጂ።',
            r: 'ዳን ፯፥፱-፲፬። ራእ ዮሐ ፩፥፲፭-፲፯።',
          },
          {
            n: '፳፭',
            t: 'ይህ ቃል አካል ባሕርይ የላቸውም ብለን እንደተናገርናቸው ቃላት አካል ባሕርይ የሌለው አታስመስሉት እንደ አብ እንደ መንፈስ ቅዱስ በአካል በገጽ ፍጹም ነው እንጂ።',
          },
          {
            n: '፳፮',
            t: 'ይህ ቃል ሰማያትን ምድርን የፈጠረ ነው፤ ሁሉ በእርሱ ቃልነት ተፈጠረ እንጂ ያለ እርሱ ምንምን የተፈጠረ የለም፤ ይህ {{የእግዚአብሔር}} ኃይል ከአባቱ የማይለይ {{የእግዚአብሔር}} ክንድ መለኮት ከሌለበት ባሕርይ ከአብ ጋር ጥንት የሌለው እርሱ ነው።',
            r: 'መዝ ፴፫ (፴፪)፥፮ እና ፱። ፺፪ (፺፩)፥፬-፭። ኢሳ ፶፫፥፩። ዮሐ ፩፥፫-፲፬። ፩ ቆሮ ፩፥፳፬። ዕብ ፩፥፫ እና ፲፪።',
          },
          {
            n: '፳፯',
            t: 'ከእመቤታችን ከንጽሕት {{ድንግል ማርያም}} ሥጋችንን ነሥቶ የተዋሐደው እርሱ ነው፤ ሥጋ ከመሆን በቀር ያለመለየት ያለመለወት ከአብ ጋር አንድ ነው፤ በሥጋም ያለመለየት ከእኛ ጋር አንድ ነው።',
          },
          {
            n: '፳፰',
            t: 'እንዲሁ ሥጋ ከመሆን በቀር ያለመለየት ያለመለወት ከመንፈስ ቅዱስ ጋር አንድ ነው።',
          },
          {
            n: '፳፱',
            t: 'ቃል ሰው ስለመሆኑ በሦስቱ ላይ የአካል አራተኛ የባሕርይ ሁለተኛ የሚጨምር ከእኛ ሐዋርያት የሰበሰቡዋት ቅድስት ቤተ ክርስቲያን ከምታስተምረው ትምህርትም የተለየ ነው።',
          },
          {
            n: '፴',
            t: 'ረቂቅ ገዥር {{እግዚአብሔር}} የሾማቸው ሐዋርያት ያስተማሩት የከበረች ሃይማኖት ፍጻሜ ይህ ነው።',
            r: 'ዮሐ ፳፫፥፳፮። ፪ ቆሮ ፭፥፲፯-፭። ግብ ሐዋ ፳፥፳፰።',
          },
          {
            n: '፴፩',
            t: 'ለዘለዓለሙ ለሥላሴ ክብር ምስጋና በእውነት ይገባል።',
          },
        ],
      },
    ],
  },
  {
    n: '፲፬',
    sections: [
      {
        n: '፩',
        verses: [
          {
            n: '፩',
            t: 'ተአምራት ያደረገ ይህ ቅዱስ ጎርጎርዮስ የሃይማኖትን ምሥጢር በተናገረበት መጽሐፉ ዳግመኛ እንዲህ አለ።',
          },
          {
            n: '፪',
            t: 'ጥንቱን ሥጋ የሌለው አምላክ በእውነተኛ ባሕርዩ ረቂቅ ሲሆን ዛሬ በሥጋ ተገለጠ፤ እርሱ ሁለት ባሕርይ ሁለት አካል አይደለም።',
            r: '፩ ዮሐ ፭፥፳። ፩ ጢሞ ፫፥፲፮። ሮሜ ፲፮፥፳፮።',
          },
          {
            n: '፫',
            t: 'ዳግመኛም እኛ {{እግዚአብሔርና}} {{የእግዚአብሔር}} ልጅ ሰውና መንፈስ ቅዱስ እያልን አራት ብለን እናመልካን አንልም፤ ስለዚህ ይህንን የሚናገሩ የተፈጠረ ሰውንም ወደ አምላክነት ክብር በጎድረት የሚያቈራኙ መናፍቃንን ሁሉ እናወግዛለን።',
            r: 'ገላ ፩፥፰-፱። ፪ ዮሐ ፩፥፱-፲፩።',
          },
          {
            n: '፬',
            t: 'እኛ ግን {{የእግዚአብሔር}} ቃል እኛን ለማዳን ሥጋን እንደተዋሐደ እንናገራለን ሰማያዊ {{ክርስቶስን}} መምሰልን ገንዘብ እናደርግ ዘንድ {{የእግዚአብሔር}} የባሕርይ ልጅ በሥጋም የአዳም ልጅ የሚሆን በእውነት የዛላለም ገዢያችን ጌታችን {{ኢየሱስ ክርስቶስን}} መምሰሉ የጸጋ አማልክት ያደርገን ዘንድ።',
            r: 'መዝ ፸፪ (፸፩)፥፰። ዮሐ ፩፥፲፬። ፭፥፳፮። (ግእዙን ተመልከት) ፩ ቆሮ ፲፭፥፵፱-፶፪።',
          },
        ],
      },
    ],
  },
  {
    n: '፲፭',
    sections: [
      {
        n: '፩',
        verses: [
          {
            n: '፩',
            t: 'ያለደም ሰማዕት የሆነ የአርማንያ ኤጲስ ቆጶሳት አለቃ ቅዱስ ጎርጎርዮስ በሚጸልየው ጸሎቱ እንዲህ አለ።',
          },
          {
            n: '፪',
            t: 'ከብርሃን የተገኘ ብርሃን ከሕይወት የተገኘ ሕይወት ተቀዳሚ ተከታይ የሌለው ልጁን ወደዚህ ዓለም የላከው ከእመቤታችን ከቅድስት {{ድንግል ማርያም}} የእኛን ባሕርይ ይዋሐድ ዘንድ ጌትነቱንም ወደማወቅ ያደርሰን ዘንድ ነው።',
            r: 'ዮሐ ፯፥፳፰። ፲፫፥፲፮። ገላ ፬፥፬-፭። ኤፌ ፩፥፲፯። ግብ ሐዋ ፬፥፲፪።',
          },
          {
            n: '፫',
            t: 'እንደእኛ ሰው የሆነ ከቅድስት {{ድንግል ማርያም}} ያለዘርአ ብእሲ የተወለደ ይህ ነው፤ ሰው ከሆነም በኋላ አሁንም በጌትነቱ ጸንቶ ያለ ነው፤ ባሕርየ መለኮቱም ሰው ወደመሆን አልተለወጠም፤ ሥጋን ስለተዋሐደ ሕፀፅ አላገኘውም።',
          },
          {
            n: '፬',
            t: 'ከቸር አባቱ ከመንፈስ ቅዱስም ጋር ከዘመን አስቀድሞ የነበረ ለዘለዓለሙም የሚኖር ነው እንጂ እኛንም ስለወደደ እንደእኛ ሰው ሆነ የጸጋ ገዢዎች ያደርገን ዘንድ ፈቃዱ ይህቺ ናትና።',
            r: 'መዝ ፺ (፺፩)፥፪-፮። ፩ ዮሐ ፫፥፩።',
          },
          {
            n: '፭',
            t: 'እርሱ ለቅዱሳኑ ትዕግሥትን ሰጠ መከራን ሽሙጥን ሞትን ይቀበሉ ዘንድ።',
            r: 'መዝ ፺፮ (፺፭)፥፩-፲፫። ማቴ ፲፥፲፰-፴፰። ሉቃ ፳፩፥፲፮-፲፱። ፪ ቆሮ ፬፥፲-፲፱። ራእ ዮሐ ፲፪፥፲ እና ፲፰።',
          },
          {
            n: '፮',
            t: 'ስለዚህ አክብራቸው አናጢዎች ከጠረቡት ዕንጨት ምስልን ጣዖትን ወደዋልና ስለዚህ እርሱ በእውነት በሰው ባሕርይ ተገለጠ ምስልን ጣዖትን የሚሠሩ ሰዎች ሁሉ ያዩት ዘንድ የአምላክን መልኩን አይተው ይገዙ ዘንድ።',
            r: 'ኢሳ ፵፬፥፲፫-፳፫። ሮሜ ፩፥፳፫-፳፭። ፪ ኤጥ ፩፥፲፭።',
          },
          {
            n: '፯',
            t: 'ዳግመኛም በዚህ ጸሎት እንዲህ አለ ስለዚህ ተቀዳሚ ተከታይ የሌለው ልጅህ ሥጋ ሆነ፤ የሰውንም ባሕርይ ተዋሐደ።',
            r: 'ዮሐ ፩፥፩-፲፬።',
          },
        ],
      },
      {
        n: '፪',
        verses: [
          {
            n: '፩',
            t: 'ዳግመኛ በዚች ጸሎት ነገሩን ወደአብ መልሶ ለአንተ ብቻ ክብር ምስጋና ይገባል አለ።',
          },
          {
            n: '፪',
            t: 'በቸርነትህ በጌትነትህ ይህችን ሀገረ አርማንያን ይቅር በላት፤ አንተን ያውቁህ ዘንድ ወደዓለም የላክሽው ሥጋችንን የተዋሐደ በቃሉ የፈጠረውን ባሕርያችንን ገንዘብ ያደረገ አንድ ልጅህን ጌታችን {{ኢየሱስ ክርስቶስን}}ም ያውቁት ዘንድ።',
            r: 'ዮሐ ፲፯፥፫። ፩ ጢሞ ፪፥፬-፮።',
          },
          {
            n: '፫',
            t: 'የሰውን ባሕርይ እስኪዋሐድ ዘመዳችውም ሆኖ ሰውን ሁሉ ወደእርሱ እስኪያቀርብ ድረስ ሰው ፊትህን አይቶ ሕያው መሆን አይቻለውም ነበርና።',
            r: 'ዘጸአ ፴፫፥፳። ዮሐ ፲፬፥፱። ፩ ጢሞ ፮፥፲፮።',
          },
          {
            n: '፬',
            t: 'ሰዎች መለኮትን ያዩት ዘንድ የበቁ እስኪሆኑ ድረስ በሰው ባሕርይ ተገለጠ በሥጋ ዘመዳችን ሆኖ ባየነው ጊዜ በአብ ቸርነት የወልድን ጌትነት እናመሰግነዋለንና።',
            r: 'ግብ ሐዋ ፲፯፥፳፱። ዕብ ፪፥፲፬-፲፭።',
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

export default function GergoriosScreen() {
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
        <Text style={styles.bannerTitle}>ሃይማኖተ አበው ዘቅዱስ ጎርጎርዮስ</Text>
        <View style={[styles.bannerLine, { backgroundColor: c.gold }]} />
        <Text style={[styles.bannerSub, { color: c.bannerSub }]}>
          ሃይማኖተ አበው · የቅዱስ ጎርጎርዮስ ትምህርት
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
                <Text style={[styles.chipText, { color: c.accent }]}>
                  {multi ? `ም.${ch.n} · ክፍል ${s.n}` : `ክፍል ${s.n}`}
                </Text>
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
              <View style={styles.sectionHeadRow}>
                <View style={[styles.sectionRule, { backgroundColor: c.gold }]} />
                <View style={[styles.sectionPill, { backgroundColor: c.goldSoft, borderColor: c.gold }]}>
                  <Text style={[styles.sectionPillText, { color: c.highlight }]}>ክፍል {s.n}።</Text>
                </View>
                <View style={[styles.sectionRule, { backgroundColor: c.gold }]} />
              </View>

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