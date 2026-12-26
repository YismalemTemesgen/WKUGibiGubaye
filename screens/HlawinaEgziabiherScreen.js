import React, { useEffect } from 'react';
import { StyleSheet, Text, View, ScrollView, BackHandler } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { themedCreate } from '../ThemeContext';

export default function HlawinaEgziabiherScreen({ navigation }) {
  useEffect(() => {
    const backAction = () => {
      navigation.goBack();
      return true;
    };
    const backHandler = BackHandler.addEventListener('hardwareBackPress', backAction);
    return () => backHandler.remove();
  }, [navigation]);

  return (
    <SafeAreaView style={styles.container} edges={['bottom', 'left', 'right']}>
      <ScrollView contentContainerStyle={styles.scrollContainer} showsVerticalScrollIndicator={false}>
        <Text style={styles.mainTitle}>ሀልዎተ እግዚአብሔር
(የእግዚአብሔር መኖር)</Text>
        <Text style={styles.paragraph}>
        ኦርቶዶክሳውያን የእምነታችን መሠረት የእግዚአብሔር መገለጥ ነው፡፡ እግዚአብሔር አምላክ ከፍጥረታቱ የራቀ የማይገለጥ በርቀት በርእቀት ያለ አምላክ አይደለም፡፡ በእምነት ለሚፈልጉት የሚገለጥ ቅርብ አምላክ ነው እንጂ፡፡ ሐዋርያው ቅዱስ ጳውሎስ በመልዕክቱ  
        </Text>
        
        <View style={styles.quoteBox}>
          <Text style={styles.quoteText}>"ከጥንት ጀምሮ እግዚአብሔር በብዙ ዓይነትና ብዙ ጎዳና ለአባቶቻችን በነቢያት ተናግሮ ነበር"</Text>
        </View>
        <Text style={styles.paragraph}>(ዕብ 1:1) በማለት የመለኮታዊ መገለጥን ቀጣይነትና ሁለገብነት ያጎላል። ይህ የመገለጥ ባሕርይ፣ የእግዚአብሔርን ህልውና የምንረዳበት ዋነኛው መንገድ ሲሆን፣ ከየትኛውም የፍልስፍና አስተሳሰብ ወይም ሳይንሳዊ ምርምር ይበልጣል። የእምነት መሠረት ሀልዎተ ፈጣሪ ወይም በፈጣሪ መኖር ማመን ነው፡፡ ሀልዎተ ማለት ሀለወ ከሚለው የግዕዝ ቃል የወጣ ሲሆን ትርጉሙም መኖር ማለት ነው፡፡ ስለዚህ ሀልዎተ እግዚአብሔር ማለት የእግዚአብሔር መኖር፣ አኗኗርና ባሕርያትን የምንረዳበት ጥልቅ መንፈሳዊ ትምህርት ነው፡፡ ይህ መገለጥ ከእግዚአብሔር ወደ ሰው ልጆች የተዘረጋ ድልድይ ሲሆን፣ የሰው ልጅ በእግዚአብሔር ባሕርይ የመኖርንና የእውነትን ምንጭ እንዲያገኝ ያስችለዋል።</Text>
           
       <Text style={styles.paragraph}>አስቀድመን ሀልዎተ እግዚአብሔርን በሚመለከት ያሉ ሶስት ዋና ዋና እይታዎችን እንመለከታለን። እነዚህ እይታዎች የሰው ልጅ ስለፈጣሪ ያለውን አመለካከት በተለያዩ መነጽሮች የሚያንፀባርቁ ናቸው፡-</Text>
       <Text style={styles.paragraph}><Text style={styles.sectionHeader}>በፈጣሪ መኖር የሚያምኑ ፦ </Text>እነዚህ የፍጥረታት ሁሉ ፈጣሪ የሆነ አምላክ እንዳለ የሚያምኑ ናቸው። ኦርቶዶክሳዊት ቤተክርስቲያንም የምታስተምረው ይህንኑ አምላክ በመንፈስ ቅዱስ መሪነት የተገለጠውን እውነት ነው።</Text>
       <Text style={styles.paragraph}><Text style={styles.sectionHeader}>በፈጣሪ መኖር የማያምኑ ፦ </Text>እነዚህ ፈጣሪ የለም ብለው የሚከራከሩ ሲሆኑ፣ በተለያየ ዘመን የተነሱ ፈላስፎች፣ ሳይንቲስቶች፣ ፖለቲከኞችና የሥነ ልቦና ባለሙያዎች ይህንን እምነት አራምደዋል። የአመለካከታቸው ምንጭም የተለያየ ሲሆን፣ አንዳንዶቹ ይህችን ዓለም ፍትሕ አልባ፣ መከራና ችግር የበዛባት በመሆኑ ፈጣሪ የለም ይላሉ። ይህ የክፋት ችግር  በሚባለው የፍልስፍና ዘርፍ የሚታይ ክርክር ሲሆን፣ እግዚአብሔር ሁሉን ቻይ፣ ሁሉን አዋቂና ፍጹም ቸር ከሆነ ለምን ክፋትና ሥቃይ ፈቀደ በሚለው ጥያቄ ላይ የተመሠረተ ነው። ሌሎች ደግሞ ፈጣሪ በሰው አእምሮ ወይም በሰው ጭንቀትና ብቸኝነት (ፍርሃት) ምክንያት የተፈጠረ ሥነ ልቦናዊ ግንባታ ነው ይላሉ። ለምሳሌ ሲግመንድ ፍሮይድ የእግዚአብሔርን ሀሳብ የሰው ልጅ ለአባቱ ከነበረው ፍላጎትና ፍርሃት ጋር አያይዞታል። እነዚህ ሁሉ ክርክሮች፣ ምንም እንኳን ውስብስብ ቢሆኑም፣ በኦርቶዶክሳዊ አስተምህሮ መለኮታዊ መገለጥንና የእምነትን አስፈላጊነት በመረዳት ይመለሳሉ።</Text>
       <Text style={styles.paragraph}><Text style={styles.sectionHeader}>የፈጣሪ መኖር ግድ የማይሰጣቸው ፦ </Text>እነዚህ ስለፈጣሪ መኖር አለመኖር እርግጠኛ መሆን አይቻልም የሚሉ ወይም የፈጣሪ መኖር ዓለምን አይለውጣትም ብለው የሚያስቡ ናቸው። "ፈጣሪ ቢኖርም ባይኖርም ዓለም እንዲሁ ትቀጥላለች፤ ስለዚህም በዚህ ዙርያ መጨነቅና መከራከር የለብንም" የሚል አቋም ያራምዳሉ። ይህም ሐሳብ የፍልስፍናዊ ጥያቄዎችን አስፈላጊነት ከንቱ የሚያደርግ ሲሆን፣ የሰው ልጅ ለፍጥረትና ለራሱ ሕልውና ያለውን ጥልቅ ትርጉም የመሻት ውስጣዊ ፍላጎት ችላ ይላል።</Text>

      <Text style={styles.paragraph}>በዚህ  ሀልዎተ እግዚአብሔር  ክፍለ ትምህርት ውስጥ፣ በአጠቃላይ ስለ እግዚአብሔር መኖር ቅዱሳት መጻሕፍትንና ሌሎችን ማስረጃዎች በመጥቀስ በጥልቀት እንማማራለን፡፡ እግዚአብሔር የማይመረመር ረቂቅ፣ በዚህ ጊዜ ተገኘ የማይሉት ቀዳማዊ፣ በዚህ ጊዜ ያልፋል የማይሉት ድኃራዊ፣ ዓለምን ካለመኖር ወደ መኖር አምጥቶ የፈጠረ፣ ዳግመኛም ዓለምን ከመኖር ወደአለመኖር አሳልፎ የሚኖር ኃያል፣ ፈጥሮ የሚገዛ ጌታ ነው፡፡ ሰውን ጻድቅ ቢሉት ሐሰት፣ ሀብታም ቢሉት ድኅነት፣ ኃያል ቢሉት ድካም ይሰማዋል፡፡ እሱ ግን ሐሰት የሌለበት ጻድቅ፣ ድኅነት የሌለበት ባለጠጋ፣ ድካም የሌለበት ኃያል ነው፡፡ የእግዚአብሔር ባሕርይ ከሰው ልጅ ምድራዊ ግንዛቤ በላይ በመሆኑ፣ ማንነቱን በምድራዊ መመዘኛዎች መለካት አይቻልም፡፡</Text>
      <Text style={styles.paragraph}><Text style={styles.sectionHeader}>መጠኑ ይኽን ያክላል፤ መልኩ ይኽን ይመስላል </Text> ብሎ ልክና መልክ ሊሰጠው አይችልም፡፡ ከነቢያት እስከ ሐዋርያት፣ ከሐዋርያት እስከ ሊቃውንተ ቤተ ክርስቲያንም ይኽን እንደ አንድ ቃል ተናጋሪ እንደ አንድ ልብ መካሪ ኾነው ተናግረዉታል፡፡ ይህም የእግዚአብሔር መለኮታዊ ረቂቅነት  ተብሎ የሚታወቅ ሲሆን፣ የፍጡር አእምሮ የፈጣሪውን ፍጹም ባሕርይ ሊረዳው ወይም ሊይዘው እንደማይችል ያመለክታል። የእግዚአብሔር ህልውና ከቦታ፣ ከጊዜና ከቁስ በላይ ነውና፣ በምድራዊ መመዘኛዎች ሊገደብ አይችልም።</Text>
        <View style={styles.quoteBox}>
          <Text style={styles.quoteText}>"የእግዚአብሔርን ጥልቅ ነገር ልትመረምር ትችላለኽን? ወይስ ኹሉን የሚችል አምላክ ፈጽመኽ ልትመረምር ትችላለኽን? ከሰማይ ይልቅ ከፍ ይላል፤ ምን ልታደርግ ትችላለኅ? ከሲኦልም ይልቅ ይጠልቃል፤ ምን ልታውቅ ትችላለኅ? ርዝመቱ ከምድር ይልቅ ይረዝማል፥ ከባሕርም ይልቅ ይሰፋል፤" (ኢዮብ 11:7-11)፡፡</Text>
        </View>
        <Text style={styles.paragraph}>ይህ ጥቅስ የእግዚአብሔርን ወሰን የለሽነትና የሰው ልጅ የማወቅ ውስንነት በሚገባ ያሳያል።</Text>
          <View style={styles.quoteBox}>
          <Text style={styles.quoteText}>"የእስራኤል አምላክ መድኃኒት ሆይ! በእውነት አንተ ራስኽን የምትሰውር አምላክ ነኅ" (ኢሳ 45:15)፡፡</Text>
        </View>
          <Text style={styles.paragraph}>ይህ የሚያሳየው እግዚአብሔር ራሱን የሚገልጥ ቢሆንም፣ ፍጹም ማንነቱን ግን ከሰው ልጅ አእምሮ በላይ እንደሚያደርግ ነው።</Text>
        <View style={styles.quoteBox}>
          <Text style={styles.quoteText}>"የእግዚአብሔር ባለ ጠግነትና ጥበብ ዕውቀቱም እንዴት ጥልቅ ነው፤ ፍርዱ እንዴት የማይመረመር ነው፥ ለመንገዱም ፍለጋ የለውም። የጌታን ልብ ያወቀው ማን ነው? ወይስ አማካሪው ማን ነበር? ወይስ ብድራቱን ይመልስ ዘንድ ለርሱ አስቀድሞ የሰጠው ማን ነው? ኹሉ ከርሱና በርሱ ለርሱም ነውና፤ ለርሱ ለዘለዓለም ክብር ይኹን፤ አሜን፤" (ሮሜ 11:33-36)፡፡</Text>
        </View>

        <Text style={styles.paragraph}>ቅዱስ ጳውሎስ እግዚአብሔር በፍጡራን ዘንድ ፍጹም የማይደረስበት በሆነ ጥበቡና እውቀቱ መኖሩን ያጎላል።</Text>

            <View style={styles.quoteBox}>
          <Text style={styles.quoteText}>"ብቻውን አምላክ ለሚኾን ለማይጠፋው ለማይታየውም ለዘመናት ንጉሥ ምስጋናና ክብር እስከ ዘላለም ድረስ ይሁን፤ አሜን፤" (1 ጢሞ 1:17)፡፡</Text>
        </View>
          <Text style={styles.paragraph}>የእግዚአብሔር አለመታየት የባሕርይው ረቂቅነትና ፍጹምነት እንጂ፣ አለመኖሩን ወይም መራቁን አያሳይም።</Text>
              <View style={styles.quoteBox}>
          <Text style={styles.quoteText}>"ርሱ ብቻ የማይሞት ነው፤ ማንም ሊቀርበው በማይችል ብርሃን ይኖራል፤ አንድ ሰው እንኳ አላየውም ሊያይም አይቻለውም፤ ለእርሱ ክብርና የዘላለም ኃይል ይኹን፤ አሜን፤" (1 ጢሞ 6:16)፡፡</Text>
        </View>
          <Text style={styles.paragraph}>እግዚአብሔር በብርሃን እንደሚኖር መነገሩ፣ ክብሩና ልዕልናው ከሰው ልጅ አቅም በላይ መሆኑን ያመለክታል።</Text>
              <View style={styles.quoteBox}>
          <Text style={styles.quoteText}>"ሕሊናት የማይመረምሩትና (የሚረቅና) ያልተፈጠረ የፈጣሪን ምሥጢር እንደምን ማወቅ ይቻለናል?" (ጐርጐርዮስ ገባሬ መንክራት፣ ሃይ.አበ.13:16)፡፡</Text>
          </View>

          <Text style={styles.paragraph}>ይህ የቤተክርስቲያን አባት የእግዚአብሔርን መለኮታዊ ምሥጢር የሰው ልጅ አእምሮ ሊደርስበት እንደማይችል ያብራራል።</Text>
            <View style={styles.quoteBox}>
          <Text style={styles.quoteText}>"መላዕክትና የመላዕክት አለቆች ኹሉ በየወገናቸው በየሥርዓታቸው ፍጡራን ከኾኑት ኹሉ ጋር አንድ ላይ በአንድነት ቢሰበሰቡ የእግዚአብሔርን ህላዌ በጥቂቱ ስንኳ ሊያገኙት አይችሉም" (ባስልዮስ ዘቂሣርያ፣ ሃይ.አበ.33:14)፡፡</Text>
        </View>
          <Text style={styles.paragraph}>ይህ የሚያሳየው የእግዚአብሔር ረቂቅነት ፍጡራንን ሁሉ የሚያልፍ መሆኑን ነው።</Text>
            <View style={styles.quoteBox}>
          <Text style={styles.quoteText}>"እግዚአብሔር በሰው ልጅ ሕሊና አይመረመርም፡፡ የሰው አስተሳሰብ መለኮትንና ህላዌ መለኮትን መርምሮ ማወቅ አይችልም፡፡ የመለኮት ህላዌ ከሰው ልጅ አስተሳሰብ የራቀ ነውና፡፡ ከሐሳቦች ኹሉ ይልቅ በጣም ከፍ ከፍ ያለ ነውና፤" (ቴዎዶጦስ ዘዕንቆራ፣ ሃይ.አበ.53:2)፡፡</Text>
        </View>
          <Text style={styles.paragraph}>የሰው አእምሮ ውስንነት የእግዚአብሔርን ፍጹምነት ለመረዳት እንቅፋት እንደሆነ ያብራራል።</Text>
            <View style={styles.quoteBox}>
          <Text style={styles.quoteText}>"አንደበት የርሱን ነገር እንደሚገባ አድርጐ መናገር አይቻለውም፡፡ አፈ ሕሊና (የሕሊና አንደበት) ሊጠራው እዝነ ልቡናም (የልቡና ዦሮ) ሊሰማው አይቻለውም፡፡ አንደበትስ ተወውና ከርሱ የሚበልጥ ሕሊና ልብ እንኳ ከጌታ ነገር ማናቸውንም ማወቅ መረዳት አይቻለውም፤" (ቅዱስ ዮሐንስ አፈወርቅ፣ የዕብራውያን መልዕክት ትርጓሜ፣ ድርሳን 2:6-9)፡፡</Text>
        </View>
          <Text style={styles.paragraph}>ቅዱስ ዮሐንስ አፈወርቅ የእግዚአብሔርን የማይገለጽ ታላቅነት በግልጽ አስቀምጧል።</Text>
            <View style={styles.quoteBox}>
          <Text style={styles.quoteText}>"ሰው ሆይ! ፍጥረታት ለማይመስሉት በምን ታመሳስለዋለኽ? የማይታሰበውንስ እንዴት አድርገኽ ልታስበው ትቃጣለኽ? በፍጡራን ሊያስተካክሉት የሚገባ አይደለም፡፡ በምንም በማናቸውም ስለ ግርማው በመብረቅ፣ ከፍተኛ ስለኾነው ብርሃኑ በፀሐይ፣ ስለ ልዕልናው በሰማይ፣ ስለ ስፋቱ በምድር፣ ስለ ጥልቀቱ በባሕር፣ እሳት ስለማቃጠሉ በእሳት፣ ስለ ርቀቱና (ረቂቅነቱና) ስለ ፍጥነቱ በነፋስ፣ ወይም በማናቸውም ቢኾን የእውነት አምላክን መለኮትነት ሊያስረዳ ይችላል ተብሎ አይታሰብም፡፡ ይኽ ለፍጥረት ያልተሰጠውና፣ በምንም በማናቸውም ኹኔታውን ለመረዳት አይቻልም፡፡ ስለዚኽም ኹኔታውን ለመመርመር አይቻልም፤" (ርቱዐ ሃይማኖት)፡፡</Text>
        </View>
          <Text style={styles.paragraph}>ይህ ጥቅስ እግዚአብሔርን በምድራዊ ነገሮች ለማመሳሰል የሚደረጉ ሙከራዎች ከንቱ መሆናቸውን ያብራራል።</Text>
            <View style={styles.quoteBox}>
          <Text style={styles.quoteText}>"በመመርመር ያገኘው የለም፤ መርምሮ የሚያገኝኽ የለም፡፡ በባሕርይኽ መርምሮ የሚያውቅኽ የለም፡፡ በረቂቅነትኽ አንተን ማየት የሚቻለው የለም፤ ባሕርይኽን አንተ ታውቀዋለኽ እንጂ፤" </Text>
        </View>
          <Text style={styles.paragraph}>(ቅዳሴ ዮሐንስ ወልደ ነጐድጓድ፣ 1:4-5)፡፡</Text>
            <View style={styles.quoteBox}>
          <Text style={styles.quoteText}>"በሕሊና ተመርምሮ የማይገኝ ረቂቅ ነው፤ በልቡና ተመርምሮ የማይገኝ ምጡቅ ነው፡፡ በተልዕኮ የሚኖሩ መላዕክት የማይመረምሩት በተሰጥሞ (በተመስጦ) የሚኖሩ ጻድቃን የማይመረምሩት ረቂቅ ነው፤" (ቅዳሴ ኤጲፋንዮስ፣ 1:6)፡፡</Text>
        </View>

          <Text style={styles.paragraph}>የእግዚአብሔር ረቂቅነት የመላእክትንና የጻድቃንንም እንኳ የማወቅ አቅም እንደሚያልፍ ያጎላል።</Text>
            <View style={styles.quoteBox}>
          <Text style={styles.quoteText}>"ፍጡር አስቦ ሊደርስበት አይችልም፤ መርምሮም ሊያውቀው አይችልም፤"</Text>
        </View>
          <Text style={styles.paragraph}> ማለት ግን እግዚአብሔር የለም ማለት አይደለም፡፡ ወይም ደግሞ እግዚአብሔር ለሰዎች መገለጥን የማይወድ ዐይነ አፋር ነው ማለት አይደለም፡፡ ይልቁንም እግዚአብሔር ህላዌውን (መኖሩን) እንዲኽ የሰወረው ስለ ብዙ ምክንያቶች ሲሆን ይህም መለኮታዊ ፔዳጎጂ ተብሎ ሊገለጽ ይችላል። እርሱ ለፍጥረቱ ባለው ፍቅርና ጥበብ፣ እራሱን የሚገልጽበትን መንገድ የሚወስነው እርሱ ራሱ ነው። ጥቂቶቹን ለመግለጥ ያኽል፦</Text>
          <Text style={styles.sectionHeader}>1. እግዚአብሔር በእግዚአብሔርነቱ የማይወሰን፥ የፍጡራን የተፈጥሮ አቋም፣ ዐቅምና ችሎታ ግን የተወሰነ ወይም የተመጠነ ስለኾነ፤ </Text>
          <Text style={styles.paragraph}>በግዘፍ ያለና በችሎታው ውሱን የኾነው የሰው አቋም የማይታየውንና የማይወሰነውን መለኮታዊ ባሕርይን መጨበጥና መወሰን አይችልም፡፡ በፈጣሪና በፍጡር መካከል ያለው ኦንቶሎጂያዊ ልዩነት እጅግ ጥልቅ ነው። ፍጡር የፈጠረውን ፈጣሪ ፍጹም በሆነ መልኩ ሊገነዘብ አይችልም። ይኸውም ሊቁ አባ ሕርያቆስ፦ </Text>
            <View style={styles.quoteBox}>
          <Text style={styles.quoteText}>"ይኽን ባሰብኍ ጊዜ ሕሊናዬ ወደ ላይ ሊወጣና ተሠውሮም ወጥቶ ሕያው የኾነ ጌታ የሚሠወርበት መጋረጃን ሊገልጥ ይፈቅዳል፡፡ ወዲያውም ከሚነድ እሳት ይፈራና የአየራት ግማሽ እንኳ ሳያጋምስ (ሳይደርስ) ይቀራል፡፡ ይኽን ባሰብኍ ጊዜም ሕሊናዬ በነፋስ ትከሻ ሊጫንና ወደ ምሥራቅና ወደ ምዕራብ፣ ወደ ሰሜንና ወደ ደቡብ፣ ወደ ዳርቻዎችም ኹሉ ሊበር ይፈልጋል፡፡ በኹሉም አከባቢና በኹሉም ዘንድ ሊጋልብ ይፈቅዳል፡፡ ዳሩ ግን መቀጠል ይሳነውና መዠመሪያ ወደነበረበት አቋም ይመለሳል"</Text>
        </View>
          <Text style={styles.paragraph}> በማለት እንደመሰከረው ከዐቅምና ከችሎታ ማነስ የሚመጣ መሳን (አለመቻል) ነው (ቅዳሴ ማርያም፣ ቁ.85-88)፡፡</Text>
          <Text style={styles.paragraph}>ይህ የሚያሳየው የሰው ልጅ አእምሮ የቱንም ያህል ቢጥር የእግዚአብሔርን ማንነት በራሱ አቅም ሊመረምርና ሊረዳ እንደማይችል ነው። ካለመቻላችን የተነሣ እግዚአብሔርን ስላላወቅነው ግን፥ አስቀድመን እንደተናገርን የለም አንለውም፡፡ ይኸውም አንድ ማየት የተሳነው ሰው ፀሐይን ስላላያት የለችም እንደማይላት ማለት ነው፡፡ የእግዚአብሔርስ ይቅርና የፍጡራንን ህላዌ ጨርሶ ሊመርምር የቻለ የለም፤ ደግሞም አይችልም፡፡ ስለ ፀሐይ ማን ያውቃል? ስለ ከዋክብት ማን ያውቃል? ሰው ስለነዚኽ ማወቅ ካልተቻለውማ ስለ ፈጣሪያቸው እንደምን ማወቅ ይችላል? ስለነዚኽስ ይቅርና ስለ ገዛ ሕሊናው ምን ያውቃል? ስለ ገዛ ሕሊናው ማወቅ ካልቻለ ሕሊናን ስለ ፈጠረማ እንደምን ይችላል? ይህ ሁሉ የሰው ልጅ ውስንነትና የእግዚአብሔር ታላቅነት አንዱን ከሌላው የሚለይ፣ ፍጡር ፈጣሪውን በራሱ አቅም ሊያገኘው እንደማይችል የሚያረጋግጥ ነው።</Text>
          <Text style={styles.sectionHeader}>2. ሰዎች ወድደውና ፈቅደው እንዲፈልጉት ፈቃዱ ስለኾነ፤ </Text>
            <Text style={styles.paragraph}>እግዚአብሔር ሰውን በነፃ ፈቃድ  ስለፈጠረው፣ በፍቅር እንዲቀርበውና በውዴታ እንዲፈልገው ይሻል። ለዚኽም ኹላችንም ርሱን እንድንፈልግ የምንገደድበት አዕምሮአዊ ሕግ ወይም የተፈጥሮ ሕግ በልቡናችን ውስጥ አሳድሯል (ሮሜ 2:14-16)፡፡ የሥነ ፍጥረት ውበትና ሥርዓት እንዲኹም አቀማመጥ እየተመለከትን ይኽን ያደረገ ማን እንደኾነ እንድንመራመር የአዕምሮ ሕግ ሰጥቶናል፡፡ ለምሳሌ አንድ ሰው</Text>
            <View style={styles.quoteBox}>
          <Text style={styles.quoteText}> "አካላዊ አቋሜን ካለ መኖር ወደ መኖር ያመጣኹት እኔ ነኝ፤ እኔው ራሴ ራሴን ፈጠርኩ፤ ከሌላ ቦታ ይልቅ አኹን ባለኹበት ቦታ ለመኖር ራሴ መረጥኩ" </Text>
        </View>
          <Text style={styles.paragraph}>ለማለት እስካልደፈረ ድረስ ፈጣሪውን ለመፈለግ ይገደዳል፡፡ ይህ የፍጥረታዊ ሥርዓት (Cosmological Argument) እያንዳንዱ ነገር በራሱ ሊኖር እንደማይችልና ከመኖር በፊት ያለ ምክንያት  እንደሚያስፈልገው ያመላክታል።</Text>
          <Text style={styles.paragraph}>እያንዳንዳችን ለአካላዊ አቋማችን አየር፣ ምግብ፣ ልብስ፣ ብርሃን፣ ጤና ማግኘት አለብን፡፡ ነገር ግን "እነዚኽን አስፈላጊ ነገሮች ካለመኖር ወደ መኖር ያመጣኋቸው እኔ ነኝ" ለማለት እስካልደፈርን ድረስ ፈጣሪያችንን ለመመርመር እንገደዳለን፡፡ ዳግመኛም በሥጋችን የጤና ጕድለት፣ ረሃብ፣ ጥም፣ እርዛት፣ የተፈጥሮ መዛባት (ለምሳሌ ድርቅ፣ ውርጭ፣ በረዶ…)፣ እኛን የሚያጠቁ አውሬዎች ሲያስፈራሩንና ሲያሰቃዩን እናያለን፡፡ በደመ ነፍሳችንም ኀዘን፣ ጭንቀት፣ መከራ, ሥቃይ፣ ፍርሐት, ኃፍረት፣ ውርደት, ጥቃት ይደርስብናል፡፡ በመንፈሳችንም የኃጢአተኝነት፣ የበደለኝነት፣ ለኃጢአታችን የሚከፈል ዕዳ እንዳለብን እናስባለን፡፡ "ከዚኽ ኹሉ ማን ያስመልጠኛል? ማን ይታደገኛል?" ስንል ፈጣሪያችንን እንድንፈልግ እንገደዳለን፡፡ ይህ የሰው ልጅ ውስጣዊ ፍላጎትና የችግሮች መኖር የሰው ልጅ ከአቅሙ በላይ የሆነ ረዳት እንደሚፈልግ ያሳያል፡፡</Text>
            <Text style={styles.paragraph}>እነዚኽ ከላይ የጠቀስናቸው ምሳሌዎች በጭራሽ የማንክዳቸው እውነቶች ናቸው፡፡ ለዚኽም ነው ሐዋርያው ጳውሎስ፦</Text>
            <View style={styles.quoteBox}>
          <Text style={styles.quoteText}> "ምናልባትም እየመረመሩ ያገኙት እንደ ኾነ፥ እግዚአብሔርን ይፈልጉ ዘንድ በምድር ኹሉ ላይ እንዲኖሩ የሰውን ወገኖች ኹሉ ከአንድ ፈጠረ፥ የተወሰኑትንም ዘመኖችና ለሚኖሩበት ስፍራ ዳርቻ መደበላቸው። ቢኾንም ከእያንዳንዳችን የራቀ አይደለም" </Text>
        </View>
          <Text style={styles.paragraph}>ያለው (ሐዋ 17:26-27)፡፡ ነገር ግን ኹሉም ሰው ፈጣሪውን አግኝቶታል ማለት አንችልም፡፡ ለዚኽ ዋና ምክንያቱ ደግሞ ብዙዎች አስተሳሰባቸውን ከትክክለኛው መንገድ ይልቅ በአሳሳችና ቅያስ ጐዳና ስለለወጡ ነው፡፡ አንዳንዶች ምንም ማድረግ በማይችሉ ፍጥረታት ይደገፋሉ፡፡ አንዳንዶች በአዕምሮአቸው በፈጠሩት ሌላ ፈጣሪ ይደገፋሉ፡፡ </Text>
            <View style={styles.quoteBox}>
          <Text style={styles.quoteText}> "እግዚአብሔር ስለ ገለጠላቸው፥ ስለ እግዚአብሔር ሊታወቅ የሚቻለው በነርሱ ዘንድ ግልጥ ነውና። የማይታየው ባሕርይ ርሱም የዘለዓለም ኃይሉ ደግሞም አምላክነቱ ከዓለም ፍጥረት ዠምሮ ከተሠሩት ታውቆ ግልጥ ኾኖ ይታያልና፤ ስለዚኽም እግዚአብሔርን እያወቁ እንደ እግዚአብሔርነቱ መጠን ስላላከበሩትና ስላላመሰገኑት የሚያመካኙት አጡ፤ ነገር ግን በአሳባቸው ከንቱ ኾኑ የማያስተውለውም ልባቸው ጨለመ" (ሮሜ 1:19-20)። </Text>
        </View>
          <Text style={styles.paragraph}>ይህ የኃጢአት በሰው አእምሮ ላይ ያሳደረው ተፅዕኖ የሰው ልጅ እግዚአብሔርን በተገቢው መንገድ እንዳይረዳው እንቅፋት እንደሆነ ያብራራል።</Text>
          <Text style={styles.sectionHeader}>3. ሰው ኹሉ በአዳም በደል ምክንያት ትክክለኛ የማሰብ ችሎታው ስለተበላሸበትና ስለወደቀበት፥ ራሱም ከሰይጣን ገዢነት ሙሉ ለሙሉ ስላልተላቀቀ በተጣራ አዕምሮ እግዚአብሔርን ሊፈልግና ሊመረምር ዐቅም የለውም፡፡ </Text>
            <Text style={styles.paragraph}>የአዳም ውድቀት በሰው ልጅ ላይ ያሳደረው ተፅዕኖ በሁሉም የሕይወት ዘርፎች ተንጸባርቋል፡፡ በተለይ የሰው ልጅ አእምሮአዊ ብቃት (Intellectual Capacity) በኃጢአት ምክንያት ደብዝዟል፡፡ ይህም ማለት፣ ምንም እንኳን የአምላክን መኖር የመፈለግ ውስጣዊ ፍላጎት ቢኖረውም፣ በኃጢአት ጨለማ የተሸፈነ አእምሮ የእግዚአብሔርን ባሕርይ በትክክል ለመረዳት ይቸገራል፡፡ ኃጢአት በመንፈሳዊ ግንኙነት ውስጥ ግርዶሽ ስለሚፈጥር፣ የሰው ልጅ የእግዚአብሔርን ድምጽና መገለጥ ለመቀበል ይቸገራል፡፡</Text>
            <Text style={styles.sectionHeader}>ታድያ የእግዚአብሔርን መኖር የምናውቀው እንዴት ነው?</Text>
            <Text style={styles.paragraph}>ምንም እንኳን ነባቤ መለኮት ቅዱስ ዮሐንስ</Text>
            <View style={styles.quoteBox}>
          <Text style={styles.quoteText}> "ጌትነትኅ በአንተ ዘንድ የተሠወረ ነው፤ አንተ በአንተ አለኽ፤ ራስኽን ለራስኽ መጋረጃ አድርገኽ ትኖራለኽ፡፡ ራስኽን በራስኽ ትሠውራለኽ"</Text>
        </View>
          <Text style={styles.paragraph}>እንዳለው እግዚአብሔር ከሕሊናት በላይ ቢኾንም፥ ጭራሽ ልናገኘው አንችልም ማለት ግን አይደለም (ቅዳሴ ዮሐንስ ወልደ ነጐድጓድ፣ 1:13)፡፡ አስቀድመን እንደተናገርን ሰው ልቡናው ውስጥ በተቀመጠለት የመሻት አዕምሮው ተመርቶ ፈጣሪውን ቢፈልግ ያገኟል፡፡ ሊቃውንቱ</Text>
            <View style={styles.quoteBox}>
          <Text style={styles.quoteText}> "እግዚአብሔር በመሔድ አይገኝም፤ ቢፈልጉት ደግሞ አይታጣም" ያሉትም ስለዚኹ ነው (ቅዳሴ ሠለስቱ ምዕት፣ ቁ.11)</Text>
        </View>
          <Text style={styles.paragraph}>በመሔድ አይገኝም ማለት በሳይንስ፣ በመመራመር፣ በፍልስፍና፣ በሙከራ፣ በዳሰሳ አይገኝም ሲሉ ነው፡፡ የእግዚአብሔርን መኖር የምንረዳውና የምናውቀው እርሱ ራሱ በሚመርጣቸው መንገዶች ሲገለጥልን ነው።</Text>
        <Text style={styles.sectionHeader}>እግዚአብሔር ራሱ ለሰው ከሚሰጠው የራሱን መገለጥ፦</Text>
            <View style={styles.quoteBox}>
          <Text style={styles.quoteText}>ይኸውም "ሥጋና ደም ይኽን አልገለጸልኽም፤ ነገር ግን በሰማያት የሚኖር አባቴ ይኽን ገልፆልኻልና" እንዳለው ነው (ማቴ 16:17)፡፡ </Text>
        </View>
          <Text style={styles.paragraph}>ይህ የሚያመለክተው የእግዚአብሔር እውቀት በመለኮታዊ ተነሳሽነት የሚሰጥ እንጂ፣ በሰው ልጅ ጥረት ብቻ የሚገኝ አለመሆኑን ነው። አዳም (ዘፍ 3:9-10)፣ ኖኅ (ዘፍ 7:1)፣ አብርሃም (ዘፍ 22:27)፣ ሙሴ (ዘጸ 3:6)፣ ነቢያት (ኢሳ 6:1-6)፣ ሐዋርያት የእግዚአብሔርን መኖር ያወቁት በዚኹ መንገድ ነው፤ ራሱ ከሰጣቸው የራሱ መገለጥ፤ ቃል በቃል አነጋግሯቸዋል፡፡ የዚህ መገለጥ ፍጻሜ ደግሞ በጌታችን በመድኃኒታችን በኢየሱስ ክርስቶስ ሥጋዌ (Incarnation) ነው፡፡ ጌታ ራሱ ሲናገር፦ </Text>
            <View style={styles.quoteBox}>
          <Text style={styles.quoteText}>"እኔን ያየ አብን አይቷል" (ዮሐ 14:9) </Text>
        </View>
          <Text style={styles.paragraph}>በማለት፣ አብ በወልድ፣ ወልድም በመንፈስ ቅዱስ በኩል ራሱን ፍጹም በሆነ መንገድ እንደገለጠ ያረጋግጣል።</Text>
          <Text style={styles.sectionHeader}>ከእግዚአብሔር ቃል፦</Text>
            <Text style={styles.paragraph}>ሌላው እግዚአብሔርን የምናውቅበት መንገድ የራሱ እስትንፋስ የኾኑና ፈቃዱን የገለጠባቸው ቅዱሳት መጻሕፍትን በማንበብ ነው፡፡ መጽሐፍ ቅዱስ ገና ሲዠምር</Text>
            <View style={styles.quoteBox}>
          <Text style={styles.quoteText}>"በመዠመሪያ እግዚአብሔር ሰማይንና ምድርን ፈጠረ"</Text>
        </View>
          <Text style={styles.paragraph}> በማለት የእግዚአብሔርን መኖር በመናገር ነው (ዘፍ 1:1)፡፡ ቅዱስ ኤፍሬም ሶርያዊ፦</Text>
            <View style={styles.quoteBox}>
          <Text style={styles.quoteText}>"ሊቀ ነቢያት ሙሴ በመጽሐፉ ስለ ሥነ ፍጥረት ይናገራል፤ ይኸውም ሥነ ፍጥረትና መጽሐፍ ቅዱስ የእግዚአብሔር ምስክሮች ስለኾኑ ነው፡፡ ሥነ ፍጥረት ስለምንጠቀምበት መጽሐፍ ቅዱስ ደግሞ ስለምናነበው ስለ እግዚአብሔር መኖር ይመሰክሩልናል" (St. Ephrem the Syrian, Hymns on Paradise 5:2)፡፡</Text>
        </View>
        <Text style={styles.sectionHeader}>በሃይማኖት (በእምነት)፦</Text>
          <Text style={styles.paragraph}>ሐዋርያው ቅዱስ ጳውሎስ፦ </Text>
            <View style={styles.quoteBox}>
          <Text style={styles.quoteText}>"ያለ እምነትም ደስ ማሰኘት አይቻልም፤ ወደ እግዚአብሔር የሚደርስ እግዚአብሔር እንዳለ ለሚፈልጉትም ዋጋ እንዲሰጥ ያምን ዘንድ ያስፈልጓልና" እንዳለው (ዕብ 11:6)</Text>
        </View>
          <Text style={styles.paragraph}> እግዚአብሔር መንፈስ ስለኾነ፥ በመንፈሳዊ እጅ እንጂ በሥጋዊና ደማዊ እጅ (በሳይንሳዊ ምርምር) ልናውቀውና ልንዳስሰው አንችልም፡፡ እምነት ለእግዚአብሔር ዕውቀት ቁልፍ ነው። ቅዱስ ያሬድ፦</Text>
            <View style={styles.quoteBox}>
          <Text style={styles.quoteText}> "አንተ ግን ታውቅ ዘንድ የምትፈልግ ከኾንኅ የምድር አኗኗርኽን ተው፤ ከዋክብትንና የሥርዓታቸውን አቀማመጥ ተሻገር፡፡ ከዚኽ ኹሉ በላይም ከፍ ከፍ ካልኅ በኋላ የማይጨፈለቀውን አንዱን ልዩ ሦስትን በልቡናኽ አስብ" (ቅዱስ ያሬድ፣ ድጓ ስብከት መኃትው)፡፡</Text>
        </View>
        <Text style={styles.sectionHeader}>በራዕይ፦</Text>
          <Text style={styles.paragraph}>ይኸውም ለሐዋርያት በደብረ ታቦር፣ ለዮሐንስ ወንጌላዊ በፍጥሞ ደሴት፣ ለቅዱስ ጳውሎስ በደማስቆ መንገድ እንደታያቸው ማለት ነው፡፡ እነዚህ መለኮታዊ መገለጦች (Theophanies) የእግዚአብሔርን ማንነት የሚያሳዩት በሰው ልጅ አቅም ሊገለጽ በሚችል ምሳሌያዊ መንገድ እንጂ፣ የእርሱን ፍጹም ባሕርይ ሙሉ በሙሉ ገልጸው አይደለም።</Text>
        <Text style={styles.sectionHeader}>በሥነ ፍጥረት፦</Text>
          <Text style={styles.paragraph}>ከትንኟ ዠምሮ እስከ ዝሆኑ፥ አዕምሮ ከሌለው ዠምሮ ከፍተኛ አዕምሮ እስካለው ፍጥረት ድረስ ኹሉም የእግዚአብሔርን መኖር ይመሰክራሉ፡፡ </Text>
            <View style={styles.quoteBox}>
          <Text style={styles.quoteText}>"እንስሶችን ጠይቅ ያስተምሩህማል፡፡ የሰማይ ወፎችን ጠይቅ ይነግሩህማል፡፡ ወይም ለምድር ተናገር ርሷም ታስተምርሃለች፡፡ የባሕር ዓሣዎችም ይነግሩሃል፡፡ የእግዚአብሔር እጅ ይኽን እንዳደረገ ከእነዚኽ ኹሉ የማያውቅ ማን ነው?" (ኢዮብ 12:7-9)፡፡</Text>
        </View>
          <Text style={styles.paragraph}> ይህ የፍጥረት ምስክርነት (Teleological Argument) የዓለምን ውስብስብነትና ሥርዓት በማየት ሁሉን የፈጠረ አምላክ መኖር እንዳለበት ያመላክታል።</Text>
            <Text style={styles.sectionHeader}>በታሪክ አስረጂነት፦</Text>
          <Text style={styles.paragraph}>የሰው ልጅ ወደዚኽች ምድር ከመጣበት ዘመን አንሥቶ በፈጣሪ የማያምን እንደሌለ የተረጋገጠ ነው፡፡ ምናልባት ፈጣሪውን በትክክል ላያውቀው ይችል እንደኾነ እንጂ፤ ከርሱ ውጪ ሌላ ኃይል እንዳለ ግን ያምናል፡፡ ይህ የሰው ልጅ ሁለንተናዊ ሃይማኖታዊ ፍላጎት (Universal Religious Impulse) የሰው ልጅ ውስጣዊ ተፈጥሮ አካል መሆኑን ያመለክታል። በየትኛውም ዓይነት ኹኔታ ውስጥ ይኹን ሰው አደጋ ሲደርስበት ፍርሐት ይይዟል፤ ረዳት ይፈልጋል፡፡ ይኽ ርዳታ እንዲያደርግለት የሚፈልገው ኃይልም እግዚአብሔር ነው፡፡</Text>
        
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = themedCreate({
  container: { flex: 1, backgroundColor: '#FAF9F6' },
  scrollContainer: { padding: 16, paddingBottom: 30 },
  mainTitle: { fontSize: 20, fontWeight: 'bold', color: '#004D40', marginBottom: 16, textAlign: 'center' },
  paragraph: { fontSize: 14.5, color: '#333333', lineHeight: 22, marginBottom: 10 },
  quoteBox: { backgroundColor: '#E0F2F1', padding: 12, borderRadius: 8, borderLeftWidth: 4, borderLeftColor: '#004D40', marginVertical: 8 },
  quoteText: { fontSize: 14, fontStyle: 'italic', color: '#004D40', lineHeight: 20 },
  sectionHeader: { fontSize: 14, fontWeight: 'bold', color: '#FFFFFF', backgroundColor: '#00796B', paddingHorizontal: 8, paddingVertical: 2, borderRadius: 10 },
  /* salvation-fonts */
  container: { flex: 1, backgroundColor: '#FFFFFF' },
  scrollContainer: { paddingHorizontal: 16, paddingTop: 24, paddingBottom: 48 },
  mainTitle: { fontSize: 24, lineHeight: 46, fontWeight: '600', color: '#1FA394', textAlign: 'center',
    paddingBottom: 16, marginBottom: 30, borderBottomWidth: 1, borderBottomColor: '#E3E6E8' },
  sectionBox: { marginBottom: 8 },
  headingRow: { flexDirection: 'row', alignItems: 'stretch', marginTop: 18, marginBottom: 14 },
  verticalBar: { width: 5, backgroundColor: '#1FA394', marginRight: 14 },
  sectionHeading: { flex: 1, fontSize: 21, lineHeight: 42, fontWeight: 'bold', color: '#1B1B1B' },
  paragraph: { fontSize: 17, lineHeight: 34, color: '#1B1B1B', textAlign: 'justify', marginBottom: 18 },
  boldText: { fontWeight: 'bold', color: '#00796B', textDecorationLine: 'underline',
    textDecorationStyle: 'dotted', textDecorationColor: '#00796B' },
  quoteBox: { backgroundColor: '#E0F2F1', borderLeftWidth: 4, borderLeftColor: '#1FA394', padding: 14, marginBottom: 18 },
  quoteText: { fontSize: 17, lineHeight: 34, fontWeight: 'bold', color: '#00796B', textAlign: 'center' },
  bulletRow: { flexDirection: 'row', alignItems: 'flex-start', paddingLeft: 6, marginBottom: 16 },
  diamond: { width: 28, fontSize: 17, lineHeight: 34, color: '#00796B' },
  bulletText: { flex: 1, fontSize: 17, lineHeight: 34, color: '#1B1B1B' },
});