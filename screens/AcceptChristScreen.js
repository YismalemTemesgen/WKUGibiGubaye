import React from 'react';
import { StyleSheet, Text, View, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { themedCreate } from '../ThemeContext';

export default function AcceptChristScreen() {
  return (
    <SafeAreaView style={styles.container} edges={['bottom', 'left', 'right']}>
      <ScrollView contentContainerStyle={styles.scrollContainer} showsVerticalScrollIndicator={false}>
        
        {/* Header Title */}
        <Text style={styles.mainTitle}>እንደ ግል አዳኝ . . .</Text>

        {/* መግቢያ */}
        <View style={styles.sectionBox}>
          <Text style={styles.paragraph}>
            ጌታችንና መድኃኒታችን ኢየሱስ ክርስቶስ ለአለም ሁሉ የተሰጠ መለኮታዊ ስጦታ እንጂ፣ የዘመናዊው የግለሰባዊነት አስተሳሰብ ውጤት አይደለም። በኢትዮጵያ ኦርቶዶክስ ተዋሕዶ ቤተክርስቲያን ቀኖናዊ ሥነ መለኮት፣ ጌታ ኢየሱስን እንደ ግል አዳኝህ አድርገህ ተቀበለው የሚለው የውጭ አገላለጽ በሰዋሰዋዊ ትርጉሙና በነገረ ሃይማኖት አንድምታው ጥልቅ የሆነ ስህተት እንዳለበት ይታመናል። ይህ አባባል፣ የክርስቶስን የማዳን ሥራ ዓለም አቀፋዊነት የሚገድብ ከመሆኑም በላይ፣ ድኅነትን ከቤተክርስቲያን አካልነትና ከመንፈሳዊ ምሥጢራት አውጥቶ በግለሰብ ስሜታዊ ውሳኔ ላይ ብቻ የሚያተኩር አደገኛ ዝንባሌ አለው።
          </Text>

          <Text style={styles.paragraph}>
            የኦርቶዶክሳዊት ተዋሕዶ እምነት የክርስቶስን አዳኝነት በትክክል ለመረዳት የሚቻለው፣ እርሱን እንደ የግል አዳኝ በማሰብ ሳይሆን፣ እንደ መድኃኔዓለም እና የሰው ልጆች ሁሉ ብቸኛ አዳኝ አድርጎ በመቀበል ነው። የሰው ልጅ መዳን መሠረታዊ የሆነውን የኃጢአት ሥርየትን፣ በረከትንና የዘለዓለም ሕይወትን የሚያካትት ሰፊ ሂደት ሲሆን፣ ይህ ሂደት የሚከናወነው የክርስቶስ አካል ሆነችው በቤተክርስቲያን ውስጥ ብቻ ነው። በዚህ ዘመን የሰዎችን የግል ስሜት ለማርካት ሲባል የድኅነትን ምሥጢር ማጣመም፣ በሐዋርያዊው የቤተክርስቲያን ትውፊት ላይ መደረብ ነው።
          </Text>

          <Text style={styles.paragraph}>
            ይህንን ዘመናዊ አስተምህሮ በጥልቀት መመርመር፣ የክርስቶስን አዳኝነት ከዘለዓለማዊ ማንነቱ አንጻር መረዳትና የድኅነትን ምሥጢር በኦርቶዶክሳዊ አውድ ውስጥ ያለውን ቦታ በትክክል ማስቀመጥ ለቤተክርስቲያኒቱ ልጆች ሁሉ ቀኖናዊ ግዴታ ነው። ድኅነት በሰው ልጅ ፈቃድ ብቻ የሚገኝ ሳይሆን፣ በእግዚአብሔር ዘላለማዊ ምሕረት ለዓለም ሁሉ የተሰጠ ስጦታ ነው፤ ይህንን ስጦታ ግን እያንዳንዱ ሰው በግሉ በእምነት፣ በንስሐና በነጻ ፈቃዱ ተቀብሎ ከጸጋው ጋር በመተባበር ሊኖርበት ይገባል። የግለሰቡ ሚና ይህንን ዓለም አቀፋዊ ስጦታ በቤተክርስቲያን ምሥጢራት አማካኝነት በመንፈሳዊ ሕይወት መኖር ነው።
          </Text>
        </View>

        {/* ' እንደ ' የሚለው ቃል ፡ የሰዋስውና የነገረ መለኮት ስህተት */}
        <View style={styles.sectionBox}>
          <View style={styles.headingRow}>
            <View style={styles.verticalBar} />
            <Text style={styles.sectionHeading}>«እንደ» የሚለው ቃል ፡ የሰዋስውና የነገረ መለኮት ስህተት</Text>
          </View>

          <Text style={styles.paragraph}>
            ጌታ ኢየሱስ እንደ ግል አዳኝህ አድርገህ ተቀበለው በሚለው አገላለጽ ውስጥ እንደ የሚለው ማነጻጸሪያ ቃል፣ የክርስቶስን ማንነት ከምንነጻጽረው ነገር ጋር ተመሳሳይ ወይም የሚመስል አድርጎ የመቁጠር የሰዋሰው ስህተት ይፈጥራል። ይህ ቃል በቤተክርስቲያናችን ሥነ መለኮት ማንነታዊ ተብሎ ከሚጠራው የክርስቶስ ማንነት አንጻር ሲታይ እጅግ አደገኛ ነው። ክርስቶስ አዳኝ ሆኖ የምንቀበለው ነገር ሳይሆን፣ ከዘለዓለም ጀምሮ እርሱ ራሱ አዳኝ ነው፤ ይህ የማዳን ባሕርይ የመለኮታዊ ማንነቱ አካል ነው።
          </Text>

          <Text style={styles.paragraph}>
            ይህ ስውር ስህተት፣ ኢየሱስ ክርስቶስን የግል አዳኝ አድርገን የምንሾመው ወይም የምንፈጥረው ይመсላል። ነገር ግን፣ እኛ የማናደርገው እርሱን አዳኝ ማድረግ ሳይሆን፣ የእርሱን ዘላለማዊ አዳኝነት በእምነትና በሥራ መቀበል ነው። እርሱ አዳኝነቱን የሚቀበለው ከእኛ ሳይሆን፣ ከባሕርይው ነው። እንደ ብሎ መጠቀም ደግሞ፣ የክርስቶስን የማዳን ሥራ ብቸኛነት በማጉደል፣ እኛ የምንመርጣቸው ሌሎች አዳኞች ያሉ አስመስሎ የድኅነትን ምንጭ ከእግዚአብሔር የመለኮት ኃይል ወደ ሰው ተራ ውሳኔ ያወርዳል።
          </Text>

          <Text style={styles.paragraph}>
            እንደ የሚለው አገላለጽ የሚያሳየው፣ የእኛ ግላዊ ውሳኔ የክርስቶስን ማንነት እንደሚለውጥ ነው። ይህም በሐዋርያት የተሰበከውንና በአበው የተረጋገጠውን የክርስቶስን ዘለዓለማዊ, የማያወላውልና የማይለወጥ ማንነት የሚጻረር ነው። የኦርቶዶክስ ተዋሕዶ እምነት ክርስቶስን የምትቀበለው እንደ አዳኝ አድርጋ ሳይሆን፣ እርሱ አዳኝ ስለሆነ ብቻ ነው፤ ይህም ድኅነት የሚገኘው ደግሞ በቤተክርስቲያን አካልነት ውስጥ ነው።
          </Text>
        </View>

        {/* ' የግል አዳኝ ' የሚለው ጽንሰ ሐሳብ ፡ የመጽሐፍ ቅዱስና የአበው ትምህርት ምልከታ */}
        <View style={styles.sectionBox}>
          <View style={styles.headingRow}>
            <View style={styles.verticalBar} />
            <Text style={styles.sectionHeading}>«የግል አዳኝ» የሚለው ጽንሰ ሐሳብ ፡ የመጽሐፍ ቅዱስና የአበው ትምህርት ምልከታ</Text>
          </View>

          <Text style={styles.paragraph}>
            ቅዱስ መጽሐፍትን በጥንቃቄ ስንመረምር፣ የግል አዳኝ የሚል አገላለጽ በፍጹም አናገኝም። መጽሐፍ ቅዱስ የሚመሰክረው የክርስቶስ አዳኝነት ዓለም አቀፋዊና ሁለንተናዊ መሆኑን ነው። ዮሐንስ ወንጌላዊ፣ ክርስቶስ በዓለም እንዲፈርድ ሳይሆን ዓለም በእርሱ እንዲድን እንደተላከ ይነግረናል (ዮሐ. 3:17)። በዮሐንስ 4:42 ላይ የሳምራውያን ምስክርነትም እርሱም በእውነት በእውነት ክርስቶስ የዓለም መድኃኒት እንዲሆን እናውቃለን የሚል ሲሆን፣ ሐዋርያው ዮሐንስም አባት ልጁን የዓለም መድኃኒት ሊሆን እንደላከው ይመሰክራል (1ኛ ዮሐ. 4:14)።
          </Text>

          <Text style={styles.paragraph}>
            እነዚህ መለኮታዊ ማስረጃዎች የሚያረጋግጡት፣ የክርስቶስ መስዋዕትነትና የማዳን ሥራ በግለሰብ ፍላጎት የሚወሰን ወይም የሚገደብ ሳይሆን, የሰው ዘርን በሙሉ የሚመለከት መሆኑን ነው። የኢትዮጵያ ኦርቶዶክስ ተዋሕዶ ቤተክርስቲያን, ኢየሱስ ክርስቶስን መድኃኔዓለም ብላ የምትጠራውና የምትዘምረውም ለዚህ ዘለዓለማዊ, ሁለንተናዊ የማዳን ተልዕኮው ነው። የግል አዳኝ የሚለው ቃል የዚህን የመለኮታዊ ጸጋ ስፋት ያጠብባል፤ ይልቁንም, ድኅነት ለሁሉም ሰው የቀረበ ዓለም አቀፋዊ ግብዣ ሲሆን, እያንዳንዱ ሰው ይህንን ግብዣ በቅዱሳት ምሥጢራት አማካኝነት በቤተክርስቲያን ውስጥ ይቀበለዋል።
          </Text>

          <Text style={styles.paragraph}>
            በተጨማሪም፣ የቤተክርስቲያን አበው በሙሉ የክርስቶስን ዓለም አቀፋዊ አዳኝነት አጥብቀው አስተምረዋል። ቅዱስ ቆጵሪያኖስ ዘቀርጣግና ቤተክርስቲያን እናት ያልሆነችው፣ እግዚአብሔርን አባት ሊለው አይችልም የሚለው ታሪካዊ አባባል፣ ድኅነትን ከቤተክርስቲያን አካልነት ውጭ ማሰብ እንደማይቻል ያጎላል። ድኅነት የግለሰብ ብቻ ሳይሆን፣ በቤተክርስቲያን ውስጥ ያለ የጋራ ጉዞና ተሞክሮ ነው። የቅዱስ አትናቴዎስ ትምህርትም ቃል ሰው የሆነው እኛን በጸጋ አምላክ ለማድረግ እንደሆነ ይገልጻል፤ ይህ ደግሞ ግላዊ ሳይሆን፣ በክርስቶስ የማዳን ሥራ ተካፋይ በመሆን የሚገኝ መለኮታዊ ጸጋ ነው።
          </Text>
        </View>

        {/* የድኅነት ስፋትና ዓለም አቀፉዊነት ፡ ከግለሰባዊነት እስከ ቤተክርስቲያን አንድነት */}
        <View style={styles.sectionBox}>
          <View style={styles.headingRow}>
            <View style={styles.verticalBar} />
            <Text style={styles.sectionHeading}>የድኅነት ስፋትና ዓለም አቀፉዊነት ፡ ከግለሰባዊነት እስከ ቤተክርስቲያን አንድነት</Text>
          </View>

          <Text style={styles.paragraph}>
            ዘመናዊው የግል አዳኝ ጽንሰ ሐሳብ የመነጨው ከመንፈሳዊ አውድ ሳይሆን፣ በምዕራቡ ዓለም ከሰፈነው ሊበራሊዝም አስተምህሮ ነው። ይህ አስተምህሮ የግለሰብን መብትና ነጻነት ከማንኛውም ማኅበራዊ ወይም ሃይማኖታዊ ሥርዓት በላይ ያደርጋል። በነገረ ድኅነት ውስጥ ይህ አመለካከት ሲንጸባረቅ፣ የዓለምን ድኅነት ከግለሰቦች ድምር ውጤት ለማግኘት ይሞክራል፤ ይህም የኦርቶዶክስ ተዋሕዶን ቀኖናዊ እምነት ይቃረናል። የእኛ መሠረታዊ እምነት, እያንዳንዱ ሰው የሚድነው እግዚአብሔር ለዓለም በክርስቶስ በኩል ከሰጠው ሁለንተናዊ ጸጋ በመካፈል እንጂ, ከግል ውሳኔ በተገኘ አዳኝነት አይደለም።
          </Text>

          <Text style={styles.paragraph}>
            የኦርቶዶክስ ተዋሕዶ ቤተክርስቲያን ድኅነትን የምትመለከተው እንደ የቤተክርስቲያን አካል መሆን ነው። ሐዋርያው ቅዱስ ጳውሎስ ክርስቶስ የቤተክርስቲያን ራስ እንደሆነ (ቆላ. 1:18) ያስተምራል። አማኞች ደግሞ የዚህ አካል ሕዋሳት ናቸው፤ ስለዚህ፣ ድኅነት የሚገኘው ከራስ ወደ አካላት በሚተላለፍ መንፈሳዊ አንድነት ውስጥ ነው። የግል አዳኝ የሚለው አባባል ይህንን የቤተክርስቲያን አካልነትና የጋራ ምሥጢር ይሻገራል። የድኅነት መንገድ ከግለሰብ ነጻነት ይልቅ, በምሥጢራተ ቁርባን አማካኝነት በቤተክርስቲያን አንድነት ውስጥ ወደ በጸጋ አምላክ መሆን የሚደረግ ጉዞ ነው።
          </Text>

          <Text style={styles.paragraph}>
            ይህ የድኅነት የጋራ ተሞክሮ, አማኞችን ከኃጢአት ብቻ ሳይሆን, ከግለሰባዊነትና ከራስ ወዳድነትም ይፈውሳል። የቤተክርስቲያን ትምህርት የክርስቶስን የማዳን ሥራ ከቅዱስ ቁርባን, ከጥምቀት, ከንስሐ እና ከሌሎች ምሥጢራት መነጠል እንደማይቻል ያረጋግጣል። የድኅነት ጸጋ የሚሠራው በቤተክርስቲያን ሥርዓተ አምልኮ ሕይወት ውስጥ ሲሆን, ሰውም በጸጋ የመለኮት ባሕርይ ተካፋይ የሚሆነው በዚህ መንፈሳዊ ማኅበር ውስጥ ነው።
          </Text>
        </View>

        {/* የአዲስ ኪዳን ደም ለብዙዎች ፡ የሰማዕትነት ሁለተናዊነትና የቅዱስ ቁርባን ምሥጢር */}
        <View style={styles.sectionBox}>
          <View style={styles.headingRow}>
            <View style={styles.verticalBar} />
            <Text style={styles.sectionHeading}>የአዲስ ኪዳን ደም ለብዙዎች ፡ የሰማዕትነት ሁለተናዊነትና የቅዱስ ቁርባን ምሥጢር</Text>
          </View>

          <Text style={styles.paragraph}>
            ጌታችን ኢየሱስ ክርስቶስ የድኅነትን ሥርዓት በምሥጢረ ሐሙስ ሲመሠርት, ደሙ ስለ ብዙዎች ለኃጢአት ይቅርታ የሚፈስ የአዲስ ኪዳን ደሜ ይህ ነው (ማቴ. 26:28) ብሏል። ብዙዎች የሚለው አገላለጽ በሥነ መለኮት, የሰው ዘር በሙሉ ማለት ነው፤ ይህም የክርስቶስ መስዋዕትነት ለሁሉም በቂ መሆኑን ያመለክታል። መስዋዕቱ ዓለም አቀፋዊ ሲሆን, ፍጹም የኃጢአት ሥርየትን ያመጣል። የድኅነት ምንጭ አንዴ ለዘለዓለም ተሰጥቷል፤ ይህንንም የመስዋዕትነት ኃይል የምንካፈለው በየግል በሆነ የፈቃድ ምርጫ ሳይሆን, በቤተክርስቲያን ተቋማዊ ሥርዓት አማካኝነት ነው።
          </Text>

          <Text style={styles.paragraph}>
            የክርስቶስ ደም የፈሰሰው ለዓለም ሁሉ ነውና, የግል አዳኝ የሚለው ጽንሰ ሐሳብ የመስዋዕትነቱን ታላቅነት ይገድበዋል። እያንዳንዱ ሰው የዚህን ታላቅ ድኅነት ተካፋይ የሚሆነው በንስሐ, በጥምቀትና ከሁሉም በላይ ደግሞ በቅዱስ ቁርባን ምሥጢር ነው። ቅዱስ ቁርባን ከክርስቶስ ጋር ሕያው ግንኙነት የምንመሠርትበት, የሥጋውንና ደሙን ተካፋዮች የምንሆንበትና በዚህም አማካኝነት በመለኮታዊ ጸጋ የምንሞላበት እውነተኛ መንገድ ነው።
          </Text>

          <Text style={styles.paragraph}>
            የድኅነትን ሙሉነት የሚገልጸው የቅዱስ ቁርባን ምሥጢር, በምሥጢራዊው የክርስቶስ አካል ውስጥ ያለውን አንድነትና የጋራ መዳንን ያጠናክራል። በዚህ ምሥጢር, አንድ ሰው የግል ኃጢአቱ ይቅር ይባልለታል፤ ነገር ግን ይህ ይቅርታ የሚገኘው በክርስቶስ ቤተክርስቲያን ማኅበር ውስጥ ሆኖ ነው። ስለዚህ, የእኛ መዳን ከክርስቶስ መስዋዕትነት ጋር በመዋሐድ የሚገኝ እንጂ, የግለሰብ ስሜታዊ ምርጫ ውጤት አይደለም።
          </Text>
        </View>

        {/* ሐዋርያው ትምህርትና የድኅነት መንገድ ፡ የ ' ግል አዳኝ ' ቃል አለመኖር */}
        <View style={styles.sectionBox}>
          <View style={styles.headingRow}>
            <View style={styles.verticalBar} />
            <Text style={styles.sectionHeading}>ሐዋርያው ትምህርትና የድኅነት መንገድ ፡ የ «ግል አዳኝ» ቃል አለመኖር</Text>
          </View>

          <Text style={styles.paragraph}>
            የሐዋርያት ስብከትና የድኅነት መንገድ ጌታን እንደ ግል አዳኝ መቀበል ከሚለው ዘመናዊ ቃል ፈጽሞ የተለየና የተሟላ ነው። ሐዋርያው ቅዱስ ጴጥሮስ ለበዓለ ሃምሳ ተሰብስበው ለመዳን ምን ማድረግ እንዳለባቸው ለጠየቁት አይሁድ የመለሰው ንስሐ ግቡ፤ ኃጢአታችሁም ይሰረይ ዘንድ እያንዳንዳችሁ በኢየሱስ ክርስቶስ ስም ተጠመቁ (ሐዋ. 2:38) በማለት ነበር እንጂ, እንደ ግል አዳኝ አድርጋችሁ ተቀበሉ አላላቸውም። ይህ የሚያሳየው, የሐዋርያዊው የድኅነት መንገድ መሠረቶች ንስሐን, በክርስቶስ ስም መጠመቅንና የኃጢአት ሥርየትን የሚያካትቱ የቤተክርስቲያን ምሥጢራት መሆናቸውን ነው።
          </Text>

          <Text style={styles.paragraph}>
            ሐዋርያው ፊልጶስ ኢትዮጵያዊውን ጃንደረባ ሲያጠምቀውም ቢሆን, የጠየቀው የክርስቶስን መለኮታዊ ማንነት ማመን ነበር፤ ጃንደረባውም ኢየሱስ ክርስቶስ የእግዚአብሔር ልጅ እንደሆነ አምናለሁ (ሐዋ. 8:37) ብሎ የመጀመርያውን የሃይማኖት ምስክርነት ተናገረ። የመዳን መሠረቱ ይህ ምስክርነትና ጥምቀት እንጂ, በዘመናዊው አገላለጽ እንደ ግል አዳኝ መቀበል አልነበረም። ይህ የሚያረጋግጠው, በሐዋርያዊው ዘመን የድኅነት መንገድ ከሥርዓተ ቤተክርስቲያን ተነጥሎ በግል ፈቃድ ብቻ የሚፈጸም ክስተት እንዳልነበር ነው።
          </Text>

          <Text style={styles.paragraph}>
            በተመሳሳይ, ሐዋርያው ቅዱስ ጳውሎስና ሲላስ የእስር ቤቱ ጠባቂ እድን ዘንድ ምን ማድረግ ይገባኛል? ብሎ ሲጠይቅ, መልሱ በጌታ በኢየሱስ ክርስቶስ ስም እመን፤ አንተ እና ቤተሰቦችህ ትድናላችሁ (ሐዋ. 16:31) የሚል ነበር። ይህ ምላሽ የክርስቶስን ጌትነትና አዳኝነት በእምነት መቀበልን የሚያካትት እንጂ, የግል አዳኝ የሚለውን ቃል አይጠቀምም። በተጨማሪም, የድኅነት መልእክት ለግለሰቡ ብቻ ሳይሆን, ቤተሰቦችህ የሚለው አገላለጽ እንደሚያሳየው, ለቤተሰብና ለማኅበራዊ አካል ጭምር የሚሰጥ ዓለም አቀፋዊ ጸጋ መሆኑን ያጠናክራል።
          </Text>
        </View>

        {/* ማጠቃለያ */}
        <View style={styles.sectionBox}>
          <View style={styles.headingRow}>
            <View style={styles.verticalBar} />
            <Text style={styles.sectionHeading}>ማጠቃለያ</Text>
          </View>

          <Text style={styles.paragraph}>
            ጌታ ኢየሱስን እንደ ግል አዳኝህ አድርገህ ተቀበለው የሚለው ዘመናዊ አስተምህሮ, በሰዋሰዋዊ ትርጉሙ የክርስቶስን ዘለዓለማዊ አዳኝነት የሚቀንስ ከመሆኑም በላይ, በሥነ መለኮት አኳያም የድኅነትን ዓለም አቀፋዊነትና የቤተክርስቲያንን ወሳኝ ሚና የሚገድብ ነው። በኢትዮጵያ ኦርቶዶክስ ተዋሕዶ ቤተክርስቲያን ቀኖናዊ ትምህርት, ኢየሱስ ክርስቶስ መድኃኔዓለም (የዓለም አዳኝ) ሆኖ የድኅነትን በዓል ለሰው ዘር ሁሉ አዘጋጅቷል።
          </Text>

          <Text style={styles.paragraph}>
            የመዳን ጸጋ የተገኘው ከክርስቶስ ሁለንተናዊ መስዋዕትነት በመሆኑ, የእያንዳንዱ አማኝ ድኅነት የሚገኘው በዚህ የቤተክርስቲያን አካልነት ውስጥ ነው። የድኅነት መንገድም ሐዋርያትን ትውፊት ተከትሎ, በንስሐ, በጥምቀትና በቅዱስ ቁርባን ምሥጢራት አማካኝነት በክርስቶስ በጸጋ የመለኮት ባሕርይ የመካፈል (2ኛ ጴጥ 1:4) ሂደት ነው። ይህንን የቤተክርስቲያንን የድኅነት ምሥጢር በአክብሮት ጠብቆ መኖሩ, ለአማኙ ሁሉ መንፈሳዊ ግዴታ ነው።
          </Text>
        </View>

      </ScrollView>
    </SafeAreaView>
  );
}

const styles = themedCreate({
  container: { flex: 1, backgroundColor: '#FAF9F6' },
  scrollContainer: { padding: 16, paddingBottom: 30 },
  mainTitle: { 
    fontSize: 18, 
    fontWeight: 'bold', 
    color: '#004D40', 
    textAlign: 'center', 
    marginBottom: 20 
  },
  sectionBox: { 
    backgroundColor: '#FFFFFF', 
    borderRadius: 12, 
    padding: 16, 
    marginBottom: 16, 
    borderWidth: 1, 
    borderColor: '#E0E0E0', 
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
  },
  headingRow: { 
    flexDirection: 'row', 
    alignItems: 'center', 
    marginBottom: 12 
  },
  verticalBar: { 
    width: 4, 
    height: 18, 
    backgroundColor: '#004D40', 
    borderRadius: 2, 
    marginRight: 8 
  },
  sectionHeading: { 
    fontSize: 16, 
    fontWeight: 'bold', 
    color: '#004D40', 
    flex: 1 
  },
  paragraph: { 
    fontSize: 14.5, 
    color: '#333333', 
    lineHeight: 24, 
    marginBottom: 10,
    textAlign: 'justify'
  },
  boldText: { 
    fontWeight: 'bold', 
    color: '#004D40' 
  },
  quoteBox: { 
    backgroundColor: '#E0F2F1', 
    borderLeftWidth: 4, 
    borderLeftColor: '#00796B', 
    padding: 12, 
    marginVertical: 10, 
    borderRadius: 6 
  },
  quoteText: { 
    fontSize: 14, 
    fontStyle: 'italic', 
    color: '#004D40', 
    fontWeight: '600',
    textAlign: 'center'
  },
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