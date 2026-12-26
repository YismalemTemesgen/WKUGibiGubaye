import React from 'react';
import { StyleSheet, Text, View, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { themedCreate } from '../ThemeContext';

export default function ChristReconciliationScreen() {
  return (
    <SafeAreaView style={styles.container} edges={['bottom', 'left', 'right']}>
      <ScrollView contentContainerStyle={styles.scrollContainer} showsVerticalScrollIndicator={false}>
        
        {/* Header Title */}
        <Text style={styles.mainTitle}>የክርስቶስ የማስታረቅ አገልግሎት</Text>
        
        {/* መግቢያ */}
        <View style={styles.sectionBox}>
          <Text style={styles.paragraph}>
            የክርስትና ሥነ መለኮት ማዕከላዊ ምሰሶ ከሆኑት እውነቶች አንዱ የጌታችን የኢየሱስ ክርስቶስ የማስታረቅ አገልግሎት ነው። ይህ አገልግሎት፣ በአዳም ውድቀት ምክንያት በእግዚአብሔርና በሰው ልጅ መካከል የተፈጠረውን የጥል ግድግዳ በማፍረስ፣ የዘለዓለም ሰላምንና አንድነትን የመለሰ ነው። ሐዋርያትና ሊቃውንተ ቤተ ክርስቲያን የክርስቶስን ፍጹም አምላክነትና ፈራጅ ጌትነት በማያወላውል እምነት ሲሰብኩ፣ በመጽሐፍ ቅዱስ ውስጥ እርሱን በሚመለከት የምልጃ ቃላት መነገራቸው ጥልቅ ሥነ መለኮታዊ ትርጉም አለው።
          </Text>

          <Text style={styles.paragraph}>
            የማስታረቅ አገልግሎቱ መሠረቱ የኢየሱስ ክርስቶስ አካላዊ ተዋሕዶ ነው። በአንድ አካል ውስጥ ያለው ፍጹም አምላክነትና ፍጹም ሰውነት፣ በመለኮት በኩል የፍጹምነት ኃይልን፣ በሰውነት በኩል ደግሞ ወሰን የለሹን የኃጢአት ዕዳ የመክፈል ብቃትን ፈጥሯል። ስለዚህ እርቅ በሁለት እኩል ባልሆኑ ወገኖች መካከል የተደረገ ድርድር ሳይሆን፣ የጥል ግድግዳውን አፍርሶ፣ ፍጹም የሆነ ዘለዓለማዊ ሰላምን የመለሰ፣ በአንድ አካል የተከናወነ የመለኮታዊ ፍትሕና የፍቅር ፍጻሜ ነው።
          </Text>

          <Text style={styles.paragraph}>
            የኢትዮጵያ ኦርቶዶክስ ተዋሕዶ ቤተ ክርስቲያን የምትሰብከው የማስታረቅ ሚስጢር፣ የፈጣሪን ወሰን የሌለው ክብርና የኃጢአትን ወሰን የሌለው ክብደት የሚመጥን ነው። ይህ አገልግሎት በቀላሉ በይቅርታ የሚታለፍ ጉዳይ ሳይሆን፣ የመለኮታዊ ፍትሕንና የፍጥረትን አጠቃላይ ሕልውና የነካ ድርጊት ነው። ክርስቶስ ይህን አገልግሎት የመራው፣ በዘመናት ሁሉ በክብርና በሥልጣን ከአብና ከመንፈስ ቅዱስ ጋር አንድ ሆኖ፣ በታላቅ የቤዛነት ዕቅድ መሠረት ነው።
          </Text>
        </View>

        {/* የጥል ምንጭና የመለኮታዊ እርቅ አስፈላጊነት */}
        <View style={styles.sectionBox}>
          <View style={styles.headingRow}>
            <View style={styles.verticalBar} />
            <Text style={styles.sectionHeading}>የጥል ምንጭና የመለኮታዊ እርቅ አስፈላጊነት</Text>
          </View>

          <Text style={styles.paragraph}>
            በአዳም ውድቀት ምክንያት፣ የሰው ልጅ ከእግዚአብሔር ጋር የነበረው ፍጹም ግንኙነት ተቋርጦ፣ በኃጢአትና በሞት ባርነት ሥር ወደቀ። ይህ ውድቀት፣ የሰው ልጅን ባሕርይ በማጎሳቆል፣ ከእግዚአብሔር ፊት ርቆ፣ የመለኮታዊ ፍትሕ ዕዳ ውስጥ ከተተው። ይህ ዕዳ፣ በሰው ልጅ ሊከፈል የማይችል ወሰን የሌለው ዕዳ ነበር፤ ምክንያቱም የኃጢአት ክብደት ከፈጣሪ ታላቅነት ጋር የሚመጣጠን በመሆኑ፣ ፍጡር የሆነ ሰው የፈጣሪን ክብር በመዳፈሩ የመጣውን ወሰን የለሽ ዕዳ መክፈል አይችልም።
          </Text>

          <Text style={styles.paragraph}>
            የሰው ልጅ ውድቀት ሕጋዊ ብቻ ሳይሆን ህልውናዊ ነበር። ኃጢአት የሰውን ባሕርይ አጎሳቁሎታልና፣ መዳን ደግሞ የተጎሳቆለውን ባሕርይ መልሶ ወደ መለኮት ተካፋይነት ከፍ ማድረግን ይጠይቃል። ስለዚህ እርቅ ማለት የቅጣት ስረዛ ብቻ ሳይሆን፣ የሰው ልጅ መለኮትን ለመቀበል የሚችልበትን የቀድሞ የማይጠፋ ባሕርይ መልሶ ማግኘት ማለት ነው። የመለኮታዊ እርቅ አስፈላጊነት የሚመነጨውም ከዚህ የሰው ልጅ መሠረታዊ የህልውና መበላሸት ነው።
          </Text>

          <Text style={styles.paragraph}>
            የመለኮታዊ ፍትሕ እና የመለኮታዊ ፍቅር በክርስቶስ የማስታረቅ ሥራ ላይ ተገናኝተው የቆሙ ናቸው። እግዚአብሔር በቸርነቱ ምክንያት ኃጢአትን እንዲሁ ዝም ብሎ ማለፍ አይችልም ነበር፤ ምክንያቱም እርሱ ፍጹም ቅዱስ ነው። ፍቅር ደግሞ የሰው ልጅን አጥብቆ ስለፈለገ፣ ፍትሕን በሚያከብር መንገድ የእዳውን ክፍያ ሊፈጽም ግድ ሆነበት። የክርስቶስ መስቀል የመለኮታዊ ጽድቅና የምሕረት መሳሳሚያ ሆኖ በመገኘቱ፣ የማስታረቅ አገልግሎቱ ለሰው ልጅ መዳን ፍጹም አስፈላጊ ሆነ።
          </Text>
        </View>

        {/* የፍጡራን ውስንነትና የመቤዠት አቅም ማነስ */}
        <View style={styles.sectionBox}>
          <View style={styles.headingRow}>
            <View style={styles.verticalBar} />
            <Text style={styles.sectionHeading}>የፍጡራን ውስንነትና የመቤዠት አቅም ማነስ</Text>
          </View>

          <Text style={styles.paragraph}>
            የአዳምን ዕዳ ለመክፈል፣ ከእግዚአብሔር በስተቀር ሌላ ፍጡር አቅም አልነበረውም። መላእክትም ሆኑ ነቢያት፣ ወይም የኦሪት መሥዋዕቶች፣ የኃጢአትን ሥርና የሞትን ሥልጣን ለመንቀል የሚያስችል ዘለዓለማዊ ኃይል አልነበራቸውም። የእንስሳት ደም የሰውን ኃጢአት ሊያነጻ አይችልምና (ዕብራውያን 10:4)። የፍጡር መስዋዕትነት ወሰን የለሽ ዕዳን መክፈል አይችልም።
          </Text>

          <Text style={styles.paragraph}>ቅዱስ አትናቴዎስ፣ በመጽሐፉ በእንተ ተሰግዎቱ እንዲህ ሲል አስተምሯል፦</Text>

          <View style={styles.quoteBox}>
            <Text style={styles.quoteText}>«ቃሉ ሰው ካልሆነ በቀር፣ የሰው ልጅ ሊድን አይችልም ነበር። እርሱ እኛ የሆንነውን ሆነ፣ እኛ እርሱ የሆነውን እንሆን ዘንድ።»</Text>
          </View>

          <Text style={styles.paragraph}>
            የሰው ልጅ ውድቀት የህልውና በመሆኑ፣ መቤዠቱም የህልውና መሆን ነበረበት። ይህ የሚያሳየው፣ የመለኮታዊው ቃል ሥጋን የመልበሱ ፍጹም አስፈላጊነት ነው።
          </Text>

          <Text style={styles.paragraph}>
            ኦሪታዊው ሥርዓት ጊዜያዊና ምሳሌያዊ ብቻ ነበር። በየዓመቱ ይቀርቡ የነበሩት የእንስሳት መሥዋዕቶች በሰው ሕሊና ላይ ፍጹም የሆነ መንጻትን ሊያመጡ አልቻሉም፤ ምክንያቱም እነዚያ መሥዋዕቶች የኃጢአትን ፍጹም ስርየት ለመስጠት የሚችል መለኮታዊ ዋጋ አልነበራቸውም። የሰው ልጅ የሞተው በኃጢአት ምክንያት ሲሆን፣ የሕይወት ምንጭ የሆነው መለኮታዊ ባሕርይ ኃጢአትን ለማሸነፍና ሞትን ለመግደል በሰውነት ውስጥ መገኘት ነበረበት። ይህን ደግሞ ሊያደርግ የሚችለው አምላክ-ሰው ብቻ ነው።
          </Text>
        </View>

        {/* የሥጋዌ አስፈላጊነት */}
        <View style={styles.sectionBox}>
          <View style={styles.headingRow}>
            <View style={styles.verticalBar} />
            <Text style={styles.sectionHeading}>የሥጋዌ አስፈላጊነት</Text>
          </View>

          <Text style={styles.paragraph}>
            በመለኮታዊ ፍትሕ መሠረት፣ የአዳምን ዕዳ መክፈል ያለበት አዳም ራሱ ነው። ነገር ግን አዳም ዕዳውን ለመክፈል ከአቅሙ በላይ ነበር። ስለዚህ አዳም እንዲድን የግድ እግዚአብሔር ሰው መሆን ነበረበት። በዚህም መሠረት ጌታችን መድኃኒታችን ኢየሱስ ክርስቶስ የአዳምን ሥጋ ተዋሕዶ ሰው ሆነ፤ በዚህም ወሰን የለሽ የሆነው አምላክ ወሰን የለሽ የሆነውን የኃጢአት ዕዳ በሰውነቱ ከፍሎ፣ የሰው ልጅን ከሞትና ከኃጢአት ባርነት ነፃ አወጣ።
          </Text>

          <Text style={styles.paragraph}>
            ይህ የሥጋዌ ምሥጢር፣ መለኮት ፍጡርን በመዋሐዱ፣ ፍጡር የፈጸመውን ወሰን የለሽ ዕዳ ለመክፈል ብቁ የሆነ መሥዋዕትነት እንዲቀርብ አስችሏል። ይህ አካላዊ ተዋሕዶ፣ የክርስቶስን ፍጹም አምላክነትና ፍጹም ሰውነት በአንድ አካል ውስጥ ያለመቀላቀል፣ ያለመለወጥ፣ ያለመለያየትና ያለመከፋፈል መዋሐዳቸውን ያረጋግጣል። እርሱ አምላክ-ሰው በመሆኑ፣ የመለኮትን ፍትሕና የሰውን ዕዳ በአንድነት መወጣት ችሏል።
          </Text>

          <Text style={styles.paragraph}>ቅዱስ ጎርጎርዮስ ዘናዚያንዙስ እንዲህ ሲል አጽንቷል፦</Text>

          <View style={styles.quoteBox}>
            <Text style={styles.quoteText}>«ያልተነሣው (ያልተዋሐደው) ሁሉ አልዳነም።»</Text>
          </View>

          <Text style={styles.paragraph}>
            ይህ አባባል የክርስቶስን ሙሉ ሰውነት የመውሰድ አስፈላጊነትን ያጎላል፤ የሰው ልጅ ሙሉ በሙሉ እንዲድን፣ መለኮት የሰውን ባሕርይ ሙሉ በሙሉ መዋሐድ ነበረበት። ቅዱስ ቄርሎስ ዘእስክንድርያ ደግሞ የሥጋዌው ዓላማ የሰው ልጅን መለኮት ተካፋይ ማድረግ መሆኑን አስረድቷል።
          </Text>
        </View>

        {/* የክርስቶስ የማስታረቅ አገልግሎት ፡ የመስቀሉ ፍጻሜያዊነትና የሥላሴ አንድነት */}
        <View style={styles.sectionBox}>
          <View style={styles.headingRow}>
            <View style={styles.verticalBar} />
            <Text style={styles.sectionHeading}>የክርስቶስ የማስታረቅ አገልግሎት ፡ የመስቀሉ ፍጻሜያዊነትና የሥላሴ አንድነት</Text>
          </View>

          <Text style={styles.paragraph}>
            ጌታችን ዓለምን ያዳነበት መንገድ የማስታረቅ አገልግሎት ይባላል። እርቅ ጥል ባላቸው በሁለት አካላት መካከል አስፈላጊው ድርድር ከተከናወነ በኋላ የሚፈጸም ሲሆን፤ የጥሉን ግድግዳ ለማስወገድ የሚቻለው እርሱ ራሱ እግዚአብሔር ካልሆነ በቀር ፍጹምነት ያለው እርቅ የለም ነበር። ክርስቶስ በራሱ አካልና ደም በመስቀል ላይ ባቀረበው መሥዋዕት፣ የሰው ልጅን ከእግዚአብሔር ጋር ለዘለዓለም አስታርቋል።
          </Text>

          <Text style={styles.paragraph}>
            ይህ የማስታረቅ ሥራ በሥላሴ አንድነት የተፈጸመ ታላቅ የፍቅር ዕቅድ ነው። ወልድ በመስቀል ላይ የሠራው ሥራ፣ ከአብና ከመንፈስ ቅዱስ ጋር ባለው የባሕርይ አንድነት ምክንያት፣ የሥላሴ ሁሉ ሥራ ነው። አብ ዓለምን በመውደድ ወልድን ለመስዋዕትነት የሰጠ ሲሆን፣ መንፈስ ቅዱስ ደግሞ በኃይሉ ሥጋዌውንና የክርስቶስን የቤዛነት ሥራ አከናውኗል። ስለዚህ እርቅ አንድ አካል በተዋሕዶው ኃይል የፈጸመው ፍጹም የድኅነት ተግባር ነው።
          </Text>

          <Text style={styles.paragraph}>
            የመስቀሉ መሥዋዕትነት ፍጻሜያዊነት የማስታረቅ አገልግሎት ዋና መገለጫ ነው። ይህ ማለት ክርስቶስ በሕይወቱ አንድ ጊዜ ያቀረበው መሥዋዕት ለዘለዓለም በቂ ነው። የኦሪት ሥርዓት በየጊዜው መሥዋዕት ማቅረብ የሚያስፈልገው ነበር፤ የክርስቶስ ግን የአማላጅነትን፣ የካህንነትን፣ የመስዋዕትንና የመቤዠትን ሥራዎች በአንዴ ለዘለዓለም አጠናቋል።
          </Text>
        </View>

        {/* ክርስቶስ፦ መሰዋዕት ፣ መሰዋዕት አቅራቢ ፣ መሰዋዕት ተቀባይ */}
        <View style={styles.sectionBox}>
          <View style={styles.headingRow}>
            <View style={styles.verticalBar} />
            <Text style={styles.sectionHeading}>ክርስቶስ፦ መሥዋዕት ፣ መሥዋዕት አቅራቢ ፣ መሥዋዕት ተቀባይ</Text>
          </View>

          <Text style={styles.paragraph}>
            በአምላክነቱ አምላክ እንደ ሰውነቱ ደግሞ ፍጹም ሰው የሆነው ክርስቶስ የማስታረቅ ሥራውን ሠርቷል። ስለዚህ ሰው የሆነው አምላክ ኢየሱስ ክርስቶስ ሁለት አካል ሳይሆን አንድ አካል አንድ ባሕርይ ሆኖ፣ ራሱ መሥዋዕት አቅራቢ (ሊቀ ካህናት)፣ ራሱ መሥዋዕት ተቀባይ (እግዚአብሔር)፣ ራሱ መሥዋዕት (የበግ ጠቦት) ሆኖ በመስቀል ላይ ውሎ ከባሕርይ አባቱ ከአብ፣ ከባሕርይ ሕይወቱ ከመንፈስ ቅዱስና ራሱ ጋር አስታረቀን። ሐዋርያው፦
          </Text>

          <View style={styles.quoteBox}>
            <Text style={styles.quoteText}>«በመስቀሉ ደም ሰላም አድርጎ በምድር ወይም በሰማያት ያሉትን ሁሉ ለራሱ እንዲያስታርቅ ፈቅዷል» (ቆላስይስ 1:20)</Text>
          </View>

          <Text style={styles.paragraph}>ያለውም ለዚህ ነው።</Text>

          <Text style={styles.paragraph}>
            ይህ የመስቀል ሥራ ፍጹም ዋጋን ያገኘው የሥጋ ገንዘብ ለቃል፣ የቃል ገንዘብ ለሥጋ በሚባለው ሥነ መለኮታዊ ኅብረት ምክንያት ነው። መከራው በክርስቶስ ሰውነት ላይ የደረሰ ቢሆንም፣ ይህ ሰውነት ከመለኮት አካል ጋር በአንድነት ስለተዋሐደ፣ መከራው መለኮታዊ ዋጋን አገኘ። በዚህም ምክንያት የማይታመም አምላክ በሰውነቱ ታመመ፣ የማይሞት አምላክ በሰውነቱ ሞተ፣ የሰውም ኃጢአት በወሰን በሌለው የቃል ክፍያ ተሰረየለት።
          </Text>

          <Text style={styles.paragraph}>ቅዱስ ጳውሎስ፦</Text>

          <View style={styles.quoteBox}>
            <Text style={styles.quoteText}>«የሆነው ሁሉ በክርስቶስ ከራሱ ጋር ካስታረቀን የማስታረቅም አገልግሎት ከሠጠን ከእግዚአብሔር ነው... በእኛም የማስታረቅን ቃል አኖረ» (2ኛ ቆሮንቶስ 5:18)</Text>
          </View>

          <Text style={styles.paragraph}>
            ሲል፣ እርቅ ፍጹም በሆነ መንገድ ተፈጸመ የሚለውን ያለፈ ጊዜ ግስ ተጠቅሟል። አሁን ቤተ ክርስቲያን የምትሠራው የማስታረቅ ሥራ፣ የክርስቶስን የተፈጸመውን ተግባር ለዓለም መግለጥ ነው። ሐዋርያት ስለ ክርስቶስ መልዕክተኞች ሆነው፣ የድኅነትን ዜና በመስበክ፣ በክርስቶስ የተገኘውን እርቅ ለግለሰቦች የማዳረስ ሥልጣን ተሰጥቷቸዋል።
          </Text>
        </View>

        {/* የክርስቶስ ልዩ ሊቀ ካህናትነት ፡ የዘለዓለም ቤዛነትና የኦሪት ፍጻሜ */}
        <View style={styles.sectionBox}>
          <View style={styles.headingRow}>
            <View style={styles.verticalBar} />
            <Text style={styles.sectionHeading}>የክርስቶስ ልዩ ሊቀ ካህናትነት ፡ የዘለዓለም ቤዛነትና የኦሪት ፍጻሜ</Text>
          </View>

          <Text style={styles.paragraph}>
            በዕብራውያን መልእክት ላይ፣ የክርስቶስ ሊቀ ካህናትነት ከኦሪት ሊቀ ካህናትነት እጅግ የላቀ መሆኑ በስፋት ተብራርቷል። በሌዊ ክህነት ፍጹምነት እንዳልተገኘ፣ ክህነቱ ጊዜያዊና ሊሻር የሚችል እንደነበረ ተረጋግጧል። ክርስቶስ ግን እንደ መልከ ጼዴቅ ሹመት ለዘላለም ካህን ነውና፣ የእርሱ ክህነት የማይለወጥና የዘለዓለም ቤዛነትን የሚሰጥ ነው። የኦሪት ደም የኃጢአትን ሥር ሊያነሳ ባይችልም፣ የክርስቶስ ደም ግን የዘለዓለም ቤዛነትን አምጥቷል።
          </Text>

          <Text style={styles.paragraph}>ሐዋርያው፦</Text>

          <View style={styles.quoteBox}>
            <Text style={styles.quoteText}>«ስለ እነርሱም ሊያማልድ ዘወትር በሕይወት ይኖራል» (ዕብራውያን 7:25)</Text>
          </View>

          <Text style={styles.paragraph}>
            ሲል፣ ይህን ቃል በመስቀል ላይ ከተፈጸመው አንድ ጊዜ ብቻ ከሆነው መሥዋዕትነት ጋር አገናዝቦ ማየት ያስፈልጋል። ክርስቶስ እንደ ኦሪቶቹ ሊቃነ ካህናት ዕለት ዕለት መሥዋዕትን ሊያቀርብ አያስፈልገውም ራሱን ባቀረበ ጊዜ ይህን አንድ ጊዜ ፈጽሞ አድርጓልና (ዕብራውያን 7:27)። ስለዚህ ዘወትር በሕይወት መኖሩ የሚያመለክተው፣ አንዴ ያቀረበው መሥዋዕት ዘላለማዊ ኃይል ያለው፣ ውጤቱም በፍጹም የማያልቅ መሆኑን እንጂ፣ አሁንም ደጋግሞ ለአብ ይለምናል ማለት አይደለም።
          </Text>

          <Text style={styles.paragraph}>
            የፈጣሪ ቃል አንድ ጊዜ የተናገረው ለዘላለም ጸንቶ እንደሚኖር ሁሉ፣ ክርስቶስም ተፈጸመ ብሎ ያወጀው የድኅነት ቃልና መሥዋዕትነት ዘለዓለማዊ ኃይል አለው። እንደ ኦሪቱ ሥርዓት ዘወትር መሥዋዕት ማቅረብ የሚያስፈልገው፣ የክርስቶስን የድኅነት ሥራ አለፍጹምነት ማመን ይሆናል። እርሱ ግን አንዴ ራሱን ለዘላለም አቅርቧልና፣ የቤዛነቱ ሥራ ሙሉ በሙሉ ተጠናቅቋል፤ ይህ ፍጹምነት ደግሞ እስከ ዓለም ፍጻሜ ድረስ ለሚመጡት ሁሉ በቂ ነው።
          </Text>
        </View>

        {/* የክርስቶስ የማስታረቅ አገልግሎት ፡ የሐዋርያት መልእክት */}
        <View style={styles.sectionBox}>
          <View style={styles.headingRow}>
            <View style={styles.verticalBar} />
            <Text style={styles.sectionHeading}>የክርስቶስ የማስታረቅ አገልግሎት ፡ የሐዋርያት መልእክት</Text>
          </View>

          <Text style={styles.paragraph}>
            በአጠቃላይ ሐዋርያት የክርስቶስን ስም ከምልጃ ጋር ቢጠቅሱም፣ ይህ መታየት ያለበት እርቅ ከተፈጸመ በኋላ ነው። ጌታችን ራሱ ከትንሣኤ በኋላ «በዚያች ቀን በስሜ ትለምናላችሁ እኔም ስለ እናንተ አብን አለምንም» (ዮሐንስ 16:26) በማለት፣ ቀጥተኛ የመቅረቢያ መንገድ እንደከፈተ ገልጿል። ይህ ማለት፣ እርቅ ከተፈጸመ በኋላ፣ በስሙ ወደ አብ ቀጥተኛ የልመናና የመቅረብ ሥልጣን ተሰጥቷል ማለት ነው።
          </Text>

          <Text style={styles.paragraph}>ቅዱስ ጳውሎስ፦</Text>

          <View style={styles.quoteBox}>
            <Text style={styles.quoteText}>«ክርስቶስ ከትንሣኤው በኋላ በሥጋው ወራት እንደምናውቀው ከእንግዲህ ወዲያ እኛም ሐዋርያቱ ብንሆን በሥጋ እንዳወቅነው አናውቀውም» (2ኛ ቆሮንቶስ 5:16-18)</Text>
          </View>

          <Text style={styles.paragraph}>በማለት ነው የጻፈው። ይህ ማለት በአጭሩ ያማለደን በሥጋው ወራት ብቻ ነው፣ ከሞተ በኋላ ግን አያማልደንም ማለት ነው። እንዲያውም እዚያው ላይ ቁጥር 19 ጀምሮ «በእኛም የማስታረቅን ቃል አኖረ፣ የማስታረቅን ሥልጣን ለእኛ ሰጠን እግዚአብሔር በእኛ እንደሚማለድ ዕወቁ» ነው ያለው።</Text>

          <Text style={styles.paragraph}>
            አንዳንድ መናፍቃን ይህን የመጽሐፍ ቅዱስ ክፍል ለራሳቸው የስህተት ትምህርት እንዲመች «የሚማለድ» የሚለውን «ለን» ወደ «ል» ቀይረው «የሚማልድ» ብለው አጣመውታል። ነገር ግን የአማርኛው የአነባበብ ዘይቤ ከዋናው ሐሳብ ጋር እነሱ ባጠመሙት መንገድ ትርጉም አይሰጥም። በመሆኑም የክርስቶስ የማስታረቅ ሥራ በመስቀል ላይ በፈሰሰው ደሙ በመሥዋዕትነት ተፈጽሟል።
          </Text>

          <View style={styles.quoteBox}>
            <Text style={styles.quoteText}>«ነገር ግን የሆነው ሁሉ በክርስቶስ ከራሱ ጋር ካስታረቀን... የማስታረቅም አገልግሎት ከሰጠን ከእግዚአብሔር ነው... በእኛም የማስታረቅን ቃል አኖረ...» (2ኛ ቆሮንቶስ 5:18-21)</Text>
          </View>

          <Text style={styles.paragraph}>
            ይህ የሚያሳየው፣ የክርስቶስ የማስታረቅ አገልግሎት በመስቀል ላይ ፍጹም በሆነ መንገድ እንደተፈጸመ፣ እና ቤተክርስቲያን የዚህ አገልግሎት ተተኪ መሆኗን ነው።
          </Text>
        </View>

        {/* ማጠቃለያ */}
        <View style={styles.sectionBox}>
          <View style={styles.headingRow}>
            <View style={styles.verticalBar} />
            <Text style={styles.sectionHeading}>ማጠቃለያ</Text>
          </View>

          <Text style={styles.paragraph}>
            የኢየሱስ ክርስቶስ የማስታረቅ አገልግሎት፣ የክርስትና እምነት ማዕከላዊ ምሰሶ ነው። እርሱ ፍጹም አምላክና ፍጹም ሰው በመሆን፣ የሰው ልጅን ከኃጢአትና ከሞት ባርነት ነፃ አውጥቷል። በመስቀል ላይ ያቀረበው አንድ ጊዜ የዘለዓለም መሥዋዕት፣ የሰው ልጅን ከእግዚአብሔር ጋር አስታርቆ፣ የዘለዓለም ሕይወትን ሰጥቷል። የክርስቶስ የማስታረቅ ሥራ ፍጹም በመሆኑ፣ ደጋግሞ መሥዋዕት ማቅረብ አያስፈልገውም።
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
    color: '#004D40' 
  },
  paragraph: { 
    fontSize: 14.5, 
    color: '#333333', 
    lineHeight: 24, 
    marginBottom: 10,
    textAlign: 'justify'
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