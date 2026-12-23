import React, { useRef, useState } from 'react';
import { Text, View, ScrollView, TouchableOpacity, StyleSheet } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useTheme } from '../ThemeContext';

// {{ ... }} = highlighted words, r = scripture references
const CHAPTERS = [
  {
    n: '፻፲፫',
    sections: [
      {
        n: '፩',
        verses: [
          { n: '፩', t: 'የአንጾኪያ ሊቀ ጳጳሳት አባታችን አባ ዮሐንስ ወደ እስክንድርያው ሊቀ ጳጳሳት ወደ አባ አክርስቶዶሎስ ከላከው መልእክት በአካላት በገጻት ሦስት በመለኮት አንድ የሚሆኑ የአብ የወልድ የመንፈስ ቅዱስ ገንዘብ በምትሆን ሃይማኖት እናምናለን፤ በአካል ልዩ ናቸው በሥራ ግን አንድ ናቸው፤ አንዲት ምስጋናን ይመሰገናሉ፤ አንዲት ስግደት ትሰገድላቸዋለች።' },
          { n: '፪', t: 'የማይደፈሩ የማይመረመሩ ናቸው፤ በጌትነት አንድ ናቸው ያልተፈጠሩ ናቸው፤ በጥንት በቅድምና የነበሩ ናቸው፤ በመዐርግ በክብር አንድ ናቸው፤ የሚታየውን የማይታየውን የሚዳሠሠውን የማይዳሠሠውን የፈጠሩ የሠሩ ናቸው፤ በአካል ልዩ ናቸው በባሕርይ በመለኮት በኀይል በሥልጣን አንድ ናቸው፤ ከመከፈል ከመቈጠር ውጪ ናቸው ማለት አንድ ሦስት ይባላሉ እንጂ አንድ ሁለት አይባሉም፤ ቅዱስ ባስልዮስ ለሥጋ ወንድሙ ወንድሜ ሆይ አንድነት በመለየት መለየት በአንድነት አሉ ብንል አታድንቅ ብሎ እንደነገረው።' },
          { n: '፫', t: 'ይህም ከመታሰብ የረቀቀ ነው አንድነት በመለየት፤ መለየት በአንድነት አለ፤ና በባሕርይ አንድ ናቸው በቃል በሥራም አንድ ናቸው፤ በመለኮት አንድ ሥልጣን አንድ ባሕርይ አንድ ምክር አንድ ጌትነት አንድ ከሀሊነት አንድ ምስጋና አንድ ሲሆን ልዩ ሦስት አካላት ብለን እናምናለን፤ እነዚህም አብ ወልድ መንፈስ ቅዱስ ናቸው።' },
          { n: '፬', t: 'ከሐዲ ሰባልዮስንም አንምሰለው ስለ ቅድስት ሥላሴም በስም ብቻ ሦስት ነው እንጂ በአካል አንድ ነው ብሎ የተናገረውን የተነቀፈ ነገሩንም አንቀበል፤ ዳግመኛም ብዙ አማልክትን ከማበጀት ይልቁንም ሦስቱን አካላት በስም ብቻ ሦስት ብሎ በአካል አንድ ከሚያደርግ የሕሊና ደንቆሮ ከሚሆን ከአይሁዳዊ ሰባልዮስ ነገር እንጠበቅ፤ አብ ብሎ የጠራበት ጊዜ አለ፤ ወልድም ብሎ የጠራበት ጊዜ አለ፤ መንፈስ ቅዱስም ብሎ የጠራበት ጊዜ አለ፤ ለአብ ለወልድ ለመንፈስ ቅዱስ የሚገባቸውን ስም ግብር ሰጥቶ አይናገርም።' },
          { n: '፭', t: 'እኛ ግን አብ አብ ነው ወልድም ወልድ ነው መንፈስ ቅዱስም መንፈስ ቅዱስ ነው እንላለን፤ አብ ወልድ መንፈስ ቅዱስ አይባልም፤ ወልድም አብ መንፈስ ቅዱስ አይባልም፤ መንፈስ ቅዱስም አብ ወልድ አይባልም፤ ያለ መለወጥ ያለ መናወጥ ያለ መለየት አካላት በገጻት ሦስት ሲሆኑ በባሕርይ በመለኮት አንድ ናቸው እንጂ፤ አምላክነታቸውም በስም ብቻ አይደለም፤ በሥራ ፍጥረትንም ሁሉ በመፍጠር ነው እንጂ፤ ዳግመኛም ዕድል ፈንታው ከአይሁድና ከጣኦታውያን ጋር ከሆነ ከመናፍቁ ከሰባልዮስ ንግግር እንጠበቅ ሰውን የሚያስት ሦስቱን አካላት ወደ ልዩ ልዩ ባሕርያት ወደ ትሑታት መዐርጋት የሚከፍል ጠማማ ከመጻሕፍት ከመምህራን የማይስማማ ነገሩ ጥፉ የሚሆን እውነተኛውን ሃይማኖት የሚቃወም ሐሰት የሚናገር አርዮስም ነቅፎ ሰድቦ ከሚናገረው ክሕደት እንጠበቅ።' },
          { n: '፮', t: 'እኛ ግን በቃላችን አውግዘን የቀናች ዕውነት የሚገኝባት አምላክ የገለጣት ከሆነች ሃይማኖታችን እንለያቸዋለን፤ ዳግመኛም አይሁዳዊ አንድ ገጽ ማለቱን ጣዖታዊውም ልዩ ልዩ አምላክ አለ ማለቱንም እንቃወማለን፤ አንድ ገጽ ብለው የሚያምኑ የመለኮትን የባሕርይን አንድነት የሚከፍሉ እነዚህ ናቸው፤ ሦስት አካላት ሦስት ገጻት አንድ መለኮት እንደሆኑ አያውቁም፤ በከንቱ አሳባቸው በየራሳቸው ልዩ ልዩ ባሕርያትን ያምናሉ፤ ከፍና ዝቅ ያለ መዐርግንም ያስተምራሉ እንጂ፤ ሃይማኖታችን የቀና እኛ ከእነሱ ፈጽመን ተለይተን ከዓለም አስቀድሞ ከተፈጠሩ ፍጥረታትም ደግሞ አስቀድሞ የነበረ ከአምላክ የተገኘ አምላክ ከአብ ከመንፈስ ቅዱስ ጋር በባሕርየ መለኮት አንድ የሚሆን በቅድምና የነበረ ወልድ {{እግዚአብሔር}} ቃል ስለ እኛ ስለ ሰዎች እኛን ስለማዳን ከሰማያት ወርዶ ከአምላካዊ ባሕርዩ ሳይለይ የተዋሐደው ሥጋም መለኮትን ወደ መሆን ምንም ምን ፈጽሞ ሳይለወጥ የምታውቅ የምትናገር ነፍስ ያለችውን እንደ እኛ ያለ ሥጋን ተዋሐደ እንላለን።' },
          { n: '፯', t: 'ከሁለት ባሕርያትም ያለ መለየት ባሕርዩን አንድ አደረገ፤ እነዚህ ፍጹማን የሚሆኑ መለኮትና ትስብእት ናቸው፤ አምላካችን አማኑኤል አንድ ነው በእውነት ፍጹም ሥጋን ነፍስን ነሥቶ ሰው የሆነ ቃል አንድ ወልድ በእውነት አንድ ገዥ አንድ አካል አንድ ገጽ አንድ ባሕርይ አንድ መልክ እንደሆነ እናምንበታለን፤ የሰው ሕሊና መርምሮ በማያገኘው ከልቡና በራቀ በማይነገር ድንቅ ሥራ መከፈል መለወጥ መደባለቅ መቀላቀል ሳይኖር ከተደረገ ከማይመረመር ከማይነገር ተዋሕዶ በኋላው ሁለት ባሕርይ ሁለት አካል ብለን አንከፍለውም ልቡና የማይመረምረው አንደበት የማይናገረው ረቂቅ ድንቅ የባሕርይ አምላክ ነው።' },
          { n: '፰', t: 'የመለኮት ባሕርይ ልዩ ልዩ ነው ማለትን እናርቅ፤ የአካላትን የገጸትን ሦስትነት እንጠብቅ የማይለይ እንደምንም እንደሆነ የማይነገር ከኃጢአት ብቻ በቀር በሥራ ሁሉ የመስለን አምላክ ቃል ከሥጋ መዋሐዱን እንናገር ሰው ሆነ፤ የእኛ የሆነውንም ሁሉ ፈጸመ፤ የሥጋ ባሕርይ መለኮትን ወደ መሆን የመለኮት ባሕርይም ሥጋን ወደመሆን አልተለወጠም፤ እሱ በፈቃዱ ከሰማይ ወርዶ በጊዜው ሁሉ ንጽሕት ከምትሆን ከእመቤታችን ከ{{ማርያም}} ሰው ሆነ እንጂ።' },
          { n: '፱', t: 'በሥጋ ታመመ ተራበ ተጠማ መንገድ በመሔድ ደከመ በጥፊ ተመታ ተገረፈ ተሰቀለ ሕይወትን የሚያድል እሱ በከበረ መስቀል ላይ እጆቹን እግሮቹን ተቸነከረ እሱ {{እግዚአብሔር}} ቃል የማይታመም ሲሆን ታመመ ፍጥረትን ሁሉ የፈጠረ ሲሆን የማይሞተው ሞተ።' },
          { n: '፲', t: 'ከዚህ ልዩ በሆነ ባሕርይ ሰው ከሆነ እኛን የሚመስል የሚተካከል የሚታመም የሚሞት ሥጋን ካልተዋሐደ ሕማማችንን ድካማችንን ገንዘብ ያደርግ ዘንድ እንደምን በተገባው ነበር? መከራም በተቀበለ ጊዜ መለኮቱ ከሥጋው አልተለየም፤ እሱ በተዋሕዶ ፍጹም አምላክ ፍጹም ሰው ነው፤ በሥጋው መከራን ተቀበለ ለሞት ከመገዛትም ስለ አዳነን ሲዖልን ስለ በዘበዘና ከጠላቶቻችን እጅ ስለ አወጣን እንመካለን፤ እነዚህም ሞትና ሰይጣን ናቸው፤ ለእነሱም ከመገዛት ነጻ አደረገን።' },
          { n: '፲፩', t: 'ከአምላካዊ ክብሩም ፈጽሞ አልተለየም በሐሰትም አልታመመም በእውነት ታመመ እንጂ፤ በእውነት ተራበ በእውነት ተጠማ ንጽሕት ድንግል ከምትሆን ከእናቱ ከእመቤታችን ከቅድስት {{ድንግል ማርያም}} ማሕፀን በነሣው በዚህ ሥጋ በእውነት ደከመ የማይታመመው ታመመ፤ የማይሞተው በፈቃዱ በሥጋ ሞተ።' },
          { n: '፲፪', t: 'ከዚህ ልዩ በሆነ ሃይማኖት ብናምንስ ከዚህ ሕማም ነፃ ባልሆንን ነበር፤ ከሞት ቍራኝነትም ባልተላቀቅንም ነበር፤ ከእውነተኛ ትንሣኤ ከሐዲስ ተፈጥሮ እንደራቁ እንደ ተለዩ በሆነ ነበር እንጂ {{ክርስቶስ}} የእኛን ኃጢአት ለማስተስረይ የእኛን ሞት ባይሞትስ ኖሮ በሥጋም እንደ እኛ ያለ ሕማም ባይታመም ኖሮ አባታችን አዳም ተይዞባት ከነበረችው ከኃጢአት ፍዳ ባልዳንም ነበር፤ ስለዚህም አምላክ ያደረበት ሐዋርያ እንደተናገረ በምታድን በምታከብር ትንሣኤው የሞትን ሥልጣን አጠፋ።' },
          { n: '፲፫', t: 'እሱ ጳውሎስ ልጆች ከሥጋ ከደም ተገኙ፤ እሱም እንዲሁ በሞቱ ሞትን የሞት ሥልጣን ያለው ሰይጣንንም ያጠፋ ዘንድ በዚህ መንገድ በዚህ አርአያ መሰላቸው፤ መምሰልን ከአብርሃም ባሕርይ ነሣ እንጂ ከመላእክት ባሕርይ አልነሣም፤ ስለዚህም የአብርሃም ልጆች የሆኑ ወንድሞቹን ይመስላቸው ዘንድ ተገባው እያለ በዕውቀት ይነግራቸው ነበር፤ የምታውቅ የምትናገር ነፍስ ያለችው እንደምንታመምም የሚታመም እኛን የሚመስል ሥጋን ነሣ።', r: 'ዕብ ፪፥፲፬-፲፯።' },
          { n: '፲፬', t: 'ይህም ወልድ ዋሕድ {{እግዚአብሔር}} ቃልን ከወለደችው ከእመቤታችን ከንጽሕት ከቅድስት {{ድንግል ማርያም}} የተገኘ ነው፤ ግድ ሰው ሁን ያለው ሳይኖር ከእሷ በፈቃዱ ሥጋን ነሣ፤ ለመለኮት ለትስብእት እንደሚገባ ያለ መከፈል የአምላክነት የሰውነትን ሥራ ሠራ፤ እንደ ሰው አነጋገር ይናገራል፤ አምላክ እንደ መሆኑም ሙት ያስነሣል፤ ድውይ ይፈውሳል፤ መከራም ይቀበላል፤ ግን ከማይነገር ከማይመረመር ተዋሕዶ በኋላ አምላካዊት ባሕርይ ከሰብአዊት ባሕርይ ተለይታ አይደለም፤ አነጋገሩን ሥራውን መከራውን ይህ ለመለኮት ይገባል ይህ ለትስብእት ይገባል እያልን በየራሳቸው አንለይ፤ አንድ ባሕርይ አንድ አካል አንድ ገጽ በመሆን ሠራው እንበል እንጂ።' },
          { n: '፲፭', t: 'ከሐዲዎች ተሳዳቢዎች የኬልቄዶን ጉባኤ እንደሚሉት አንልም፤ እንደ ሮም ሊቀ ጳጳሳት እንዶ ልዮን ሁለት ባሕርያት ሁለት አካላት ሁለት ገጻት ሁለት ግብራት ሁለት ፈቃዳት ብለን አናምንም፤ ስለዚህም ከዚህ ርቀን እነዚህን የተናቁ የተነቀፉ ቃላትን የሚናገሩ ሰዎችን እንቃወማለን፤ እኛስ በፈጣሪያችን በ{{ክርስቶስ}} ከአንድ ባሕርይ ከአንድ አካል ከአንድ ገጽ በቀር ሌላ አናውቅም፤ በኬልቄዶን የተሰበሰቡ እነዚህ መናፍቃን ግን እውነተኛውን ሃይማኖት ንቀው ከንቱ ነገርን ተናገሩ ከሕግም ወጡ {{እግዚአብሔርን}}ም ካዱ፤ ይህንንም ክሕደታቸውን የቀና ሃይማኖት ነው አሉት።' },
          { n: '፲፮', t: 'እኛ ግን በአንደበታችን በኀይለ ቃላችን ገልጠን በአፋችንም በልባችንም አምነን አውግዘን እንለያቸዋለን፤ አንድ {{ክርስቶስን}} ወደ ሁለት የሚከፍሉት የተረገሙ ሕዝቦች ናቸውና፤ ዳግመኛም የልዮንን ክሕደት በውግዘት እናርቃለን፤ በውግዘት ፍላጻ እንነድፋዋለን በመለኮት ሰይፍም እንቈራርጠዋለን፤ እንዲሁም በ{{እግዚአብሔር}} ቃል ሁለት ባሕርያት ሁለት አካላት ሁለት ገጸት ሁለት ፈቃዳት አለ ብለው የሚታመነትን አምላክ ያላደረባቸው ተከራካሪዎች መናፍቃንን ሁሉ አውግዘን እንለያቸዋለን፤ እነዚህም አፍሮጢኖስና ጢማ ጳውሎስ ሳምሳጢና አርዮስ ትያድርስ ንስጥሮስና ከምእመናን የተለየው እውነተኛውን ሃይማኖት ከማቅረብ የታወቀውንና ንጹሕ ምስጋናን ከማቅረብ የራቀው ያ እውነትን የሚቃወምና {{እግዚአብሔርን}} የሚሰድብ መናራቅ ዋሊጦስ ናቸው።' },
          { n: '፲፯', t: 'ዳግመኛም አንርያንና ታኦድሪጦስን የጣውና ሰው አቡሊናርዮስን ትዕቢተኛ እስክንድሮስን ፍሬ እንደሌለው እሾህ ነፍሳቸውን የጐዱ ላውቲኖስን ኑሪንና ዮልንዮስን የተናቁ የተዋረዱ ቆድንና ታሪብን ፈረሰኛ ዮልያኖስንም የቀናች ሃይማኖትን ያስተማረ የተወደደ የተመስገነ ቅዱስ ቄርሎስ በእውነት የተረዳች ሕግ አድርጎ የሠራላቸውን የቀኑ ለሰው ዕውቀት የሚሆኑ ዐሥራ ሁለቱን ግዘት የሚክዱ መናፍቃንን ሁሉ እናወግዛቸዋለን፤ ልበ ደንቆሮዎችም እነዚህ ርኩሳን አይሁድ ናቸው፤ እነዚህም ንስጥሮስና አነጋገራቸው {{እግዚአብሔርን}} የምታሳዝነው ወገኖቹ ናቸው፤ የሚተባበራቸውን በረከሰች ሃይማኖታቸውና በክፉ ትምህርታቸው ሃይማኖትን በምትቃወም ክሕደታቸውና ምትሀት በሆነች አእምሮ ማጣታቸው ከእነሱ ጋር አንድ የሚሆነው ሁሉ በክሕደት እንቀልፍ የተያዙትና የሚመስሏቸውም ሁሉ ናቸው።' },
          { n: '፲፰', t: 'እነዚህን መናፍቃን ባውጢኖስንና ባስሊድስን ዘይኑንና የፋርስ ማኒን አውሊናርዮስንና አእምሮ የሌለው ማወቅ ማስተማር የማይቻለው መናፍቀ አውጣኪን አውግዘን እንለያቸዋለን፤ ከእነዚህም ጋር ደግሞ አርዮስን መቅዶንዮስን አውናምዮስን በክሕደት የሚመስላቸውን አብነት አድርጎ የሚከተላቸውንም ሁሉ አናወግዛለን በቅድምና በመኖር አንድ የሚሆኑ ሦስቱን አካላት የሚክዱ እነዚህ ከእነዚያ ተምረዋልና የሚደፋፈሩ ጠላቶች እነዚህ በክሕደታቸው አውሬ ሆነዋል በመጥፎ ሥራቸው መለኮትን ከትስብእት የሚለዩ በአካላት በገጸት ሦስትነት አንድነትን በመለኮት ባሕርይም መከፈልን የሚያስተምሩ እነዚህ ዐላዋቂዎች ናቸው።' },
          { n: '፲፱', t: 'ኦርቶዶክሳውያን እኛ ግን እነዚህን የረከሱ እምነቶችን ከእኛ እናርቃለን፤ የማይለይ የማይከፈል የማይቀላቀል ተዋሕዶን እናምናለን፤ ሃይማኖታቸው የቀናች አባቶቻችን ሐዋርያት ላመኑባት ለተረዳች ሃይማኖት በቅን እናገለግላለን፤ በዚች በተመረጠች በከበረች ሃይማኖት አንድ ላደረገን ለፈጣሪያችን ለ{{ክርስቶስ}} እንገዛለን እንሰግዳለን የማይከፈል የማይለወጥ የሆነ የፈጣሪያችንን ባሕርይ እናምናለን፤ ዳግመኛ በሃይማኖት አንድ ሆነን ለዘላለሙ በወንጌል ጸንተን እንኖራለን ፈጽሞ ደስ ብሎን በአካል ሦስት በባሕርይ አንድ ብለን የምናምነው እምነት ይህ ነው።' },
          { n: '፳', t: 'ለታመኑ ነገሥታት ሥልጣንን ኃይልን ድል መንሣትን ይሰጣቸው ዘንድ ለዓለሙም ሁሉ ይቅርታን ቸርነትን ያደርግ ዘንድ ለአብያተ ክርስቲያናትም ለገዳማትም ጸጥታን ርካታን ፍቅርን አንድነትን በጌታችን በ{{ኢየሱስ ክርስቶስ}} ይሰጣቸው ዘንድ እንለምን አሜን።' },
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

export default function ZeyohannesScreen() {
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
        <Text style={styles.bannerTitle}>ሃይማኖተ አበው ዘቅዱስ ዘዮሐንስ</Text>
      </View>

      <View style={[styles.toolbar, { backgroundColor: c.bg, borderBottomColor: c.border }]}>
        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
          {CHAPTERS.map((ch) => ch.sections.map((s) => (
            <TouchableOpacity
              key={`${ch.n}-${s.n}`}
              onPress={() => jumpTo(`${ch.n}-${s.n}`)}
              style={[styles.chip, { backgroundColor: c.card, borderColor: c.gold }]}
            >
              <Text style={{ fontWeight: '700', color: c.accent }}>
                {s.n ? `ም.${ch.n} · ክፍል ${s.n}` : `ም.${ch.n}`}
              </Text>
            </TouchableOpacity>
          )))}
        </ScrollView>
        {sizeButton(-1, 13)}
        {sizeButton(1, 20)}
      </View>

      {CHAPTERS.map((ch) => (
        <React.Fragment key={ch.n}>
          <View style={styles.wrap}>
            {pill(`ምዕራፍ ${ch.n}።`, c.accentSoft, c.accent)}
          </View>
          {ch.sections.map((s) => (
            <View
              key={`${ch.n}-${s.n}`}
              style={styles.wrap}
              onLayout={(e) => {
                sectionY.current[`${ch.n}-${s.n}`] = e.nativeEvent.layout.y;
              }}
            >
              {s.n ? pill(`ክፍል ${s.n}።`, c.goldSoft, c.highlight) : null}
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