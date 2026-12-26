import React from 'react';
import { StyleSheet, Text, View, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { themedCreate } from '../ThemeContext';

export default function Heb57Screen() {
  return (
    <SafeAreaView style={styles.container} edges={['bottom', 'left', 'right']}>
      <ScrollView contentContainerStyle={styles.scrollContainer} showsVerticalScrollIndicator={false}>
        
        {/* Header Title */}
        <Text style={styles.mainTitle}>ጸሎትንና ምልጃን አቀረበ ፡ የዕብራውያን 5 ፡ 7 ትርጓሜ</Text>

        {/* መግቢያ */}
        <View style={styles.sectionBox}>
          <Text style={styles.paragraph}>
            የክርስትና እምነት ማዕከላዊ ምሥጢር፣ የእግዚአብሔር ወልድ ሰው መሆንና በሥጋው መከራን መቀበሉ ነው። ይህ የመለኮታዊ ፍቅርና ትሕትና ጥግ ነው። ዕብራውያን 5:7 ላይ የሚገኘው፦
          </Text>

          <View style={styles.quoteBox}>
            <Text style={styles.quoteText}>«እርሱም በሥጋው ወራት ከሞት ሊያድነው ወደሚችል ከብርቱ ጩኸትና ከእንባ ጋር ጸሎትንና ምልጃን አቀረበ፥ እግዚአብሔርንም ስለ መፍራቱ ተሰማለት»</Text>
          </View>

          <Text style={styles.paragraph}>
            የሚለው ጥቅስ፣ የጌታችንን የኢየሱስ ክርስቶስን ፍጹም ሰውነት፣ ጥልቅ ህማማቱን፣ እና የድኅነት ሥራውን የሚያሳይ ቁልፍ የመጽሐፍ ቅዱስ ምስክርነት ነው። ይህንን ጥቅስ ተጠቅመው የክርስቶስን አምላክነት ለመጠራጠር የሚሞክሩ ቢኖሩም፣ የኢትዮጵያ ኦርቶዶክስ ተዋሕዶ ቤተክርስቲያን ግን ይህንን ቃል የክርስቶስን ፍጹም አምላክነትና ፍጹም ሰውነት፣ የትሕትናውን ጥልቀትና የመዳናችንን እውነታ የሚያረጋግጥ አድርጋ ትተረጉመዋለች።
          </Text>

          <Text style={styles.paragraph}>
            ይህ የመጽሐፍ ቅዱስ ምስክርነት፣ ወልደ እግዚአብሔር የመዳንን ሥራ ለመፈጸም የሰውን ባሕርይ ሙሉ በሙሉ መቀበሉን ይገልጣል። ጌታችን በሥጋ መገለጡ ለራሱ ድኅነት ለማግኘት ሳይሆን፣ ለሰው ልጆች ሁሉ የድኅነትን መንገድ ለመክፈት ነው። መለኮት በባሕርዩ ሕማምና ሞት የማይስማማው ቢሆንም፣ መከራን የተቀበለውና የሞተው ሥጋን የተዋሐደው አንዱ አምላክ ቃል ራሱ ነው፤ በሥጋ ታመመ፣ በሥጋ ሞተ እንላለን። ባሕርያቱ ሳይለያዩ በአንድ አካል ስለተዋሐዱ፣ የሥጋው ሕማም በእውነት የቃል ሕማም ነው እንጂ እንደ ሌላ ሰው ሕማም ተቆጥሮለት አይደለም።
          </Text>

          <Text style={styles.paragraph}>
            ጌታችን በሥጋው ዘመን የፈጸማቸው ነገሮች ሁሉ፣ የእኛ ምሳሌና መምህር መሆኑን ያረጋግጣሉ። ጸሎቱ፣ ጾሙና እንባው ለእኛ መዳንና ለአብ ፈቃድ ፍጹም ታዛዥነት መገለጫዎች ናቸው። የዚህን ጥቅስ ቀኖናዊ ትርጓሜ በአበው ትምህርቶች ብርሃን መመልከት፣ ስለ ተዋሕዶ እና ስለ ራስን ባዶ የማድረግ (ፊል 2:7) ምሥጢር ያለንን ጥልቅ ግንዛቤ ያሰፋል።
          </Text>
        </View>

        {/* ' በሥጋው ወራት ' ፡ የክርስቶስ ፍጹም ሰውነትና ራስን ባዶ የማድረግ ምሥጢር */}
        <View style={styles.sectionBox}>
          <View style={styles.headingRow}>
            <View style={styles.verticalBar} />
            <Text style={styles.sectionHeading}>«በሥጋው ወራት» ፡ የክርስቶስ ፍጹም ሰውነትና ራስን ባዶ የማድረግ ምሥጢር</Text>
          </View>

          <Text style={styles.paragraph}>
            በሥጋው ወራት የሚለው አገላለጽ፣ የጌታችንን የኢየሱስ ክርስቶስን ፍጹም ሰውነት የሚያመለክት ቀኖናዊ ሐረግ ነው። እርሱ ፍጹም አምላክ ቢሆንም፣ ፍጹም ሰውም ነውና፣ ከኃጢአት በቀር በሰው ያለውን ልማድ ሁሉ በሥጋዌ የፈጸመ ነው። ይህ ማለት፣ እንደ እኛ መራብ፣ መጠማት፣ መድከም፣ መተኛት፣ ማልቀስ፣ እና መሞትን የሚችል ሥጋን ለብሷል ማለት ነው። ይህ የመለኮታዊው ወልድ ራስን ባዶ የማድረግ ተግባር ነው (ፊል 2:7)፤ ይህም አምላክነቱንና ክብሩን ሳይለቅ፣ የባሪያን መልክ ይዞ የሰውን ባሕርይ ሙሉ በሙሉ መዋሐዱን ያመለክታል።
          </Text>

          <Text style={styles.paragraph}>
            ይህ ራስን ባዶ ማድረግ የመለኮታዊ ማንነቱን የሚቀንስ ሳይሆን፣ የፍቅሩንና የትሕትናውን ጥልቀት የሚያሳይ ታላቅ ምሥጢር ነው። ጌታችን በታንኳይቱ ውስጥ እንደ ሰው ተኝቶ ነበር፤ እንዲሁም አልዓዛር ሲሞት እንባውን አፈሰሰ፤ አርባ ቀንና አርባ ሌሊትም ጾመ። ይህ ሁሉ የሚያሳየው፣ የሰውነት ተፈጥሮአዊ ባህሪ በውስጡ ሙሉ በሙሉ መኖሩን ነው። ይህንን የሰውን ባሕርይ የመውሰዱ ዓላማ፣ እርሱን ፍጹም ካህንና ፍጹም መስዋዕት አድርጎ ለማቅረብ ነው። እርሱ የሰውን ባሕርይ የመውሰዱ የመጨረሻ ዓላማ፣ ሰውን ከኃጢአትና ከሞት ባርነት ነፃ በማውጣት ወደ ቀድሞው ክብሩ ለመመለስ ነው።
          </Text>

          <Text style={styles.paragraph}>
            ጌታችን በለበሰው ሥጋ ዳግማዊ አዳም በመባል ይታወቃል። እርሱ አዲሱ የሰው ዘር ራስ በመሆን፣ የፊተኛው አዳም አለመታዘዝ ያመጣውን ውድቀትና ሞት ሽሯል። ይህም የሰውነትን ባሕርይ ሙሉ በሙሉ መቀበሉን እና በዚያ ባሕርይ የመታዘዝን ምሳሌ ማሳየቱን ያረጋግጣል። ቅዱስ ዮሐንስ አፈወርቅ ክርስቶስ ሰው የሆነው፣ እኛን ለማዳን ነው። እርሱ የሰውን ባሕርይ ሙሉ በሙሉ ተቀብሎ፣ የሰውን መከራ ተካፍሏል ብሎ እንዳስተማረን፣ የሥጋው ህማማት እውነተኛና ተጨባጭ ቢሆንም፣ የመለኮታዊ ማንነቱን ግን አልቀነሰም።
          </Text>

          <Text style={styles.paragraph}>
            ቅዱስ ባሲል ታላቁም ወልድ ሥጋን የለበሰው፣ ሥጋን ለማዳን ነው። እርሱ የሰውን ድካም በመሸከም፣ እኛን ወደ መለኮታዊ ሕይወት ከፍ አደረገን በማለት የሥጋዌውን ዓላማና የድኅነት ሥራውን አጽንዖት ሰጥቶ ያስተምራል። የክርስቶስ ህማማት በራሱ ፍጹም ቅድስና ያለው በመሆኑ፣ ለአዳም ልጆች ሁሉ የዘለዓለም ሕይወትንና የኃጢአት ስርየትን ለማግኘት ብቸኛ መንገድ ሆኗል።
          </Text>
        </View>

        {/* ' ከብርቱ ጩኸትና ከእንባ ጋር ጸሎትና ምልጃን አቀረበ ' ፡ የጌቴሴማኒ ህማማትና የሊቀ ካህናትነት ሚና */}
        <View style={styles.sectionBox}>
          <View style={styles.headingRow}>
            <View style={styles.verticalBar} />
            <Text style={styles.sectionHeading}>«ከብርቱ ጩኸትና ከእንባ ጋር ጸሎትና ምልጃን አቀረበ» ፡ የጌቴሴማኒ ህማማትና የሊቀ ካህናትነት ሚና</Text>
          </View>

          <Text style={styles.paragraph}>
            ከብርቱ ጩኸትና ከእንባ ጋር ጸሎትንና ምልጃን አቀረበ የሚለው ቃል፣ በዋነኛነት የጌታችን በጌቴሴማኒ የአትክልት ስፍራ ያቀረበውን ጥልቅ ልመና የሚያመለክት ነው። ይህ ጸሎት የሰውነት ድካምን፣ የመከራውን ጥልቀት፣ እና ለአብ ፈቃድ ያለውን ፍጹም ታዛዥነት የሚያሳይ ነው። በዚያን ጊዜ የመጣው ብርቱ ጩኸትና እንባ የመከራውን ስቃይና ስለ ሰው ልጅ የተቀበለውን ሕማም እውነተኛነት ያመለክታል፤ ይህ ግን ከአብ ተለየ ማለት አይደለም፤ መለኮት ከሥጋውም ከነፍሱም አልተለየምና።
          </Text>

          <Text style={styles.paragraph}>
            ጌታችን ኢየሱስ ክርስቶስ እንደ ሥርዓተ መልከ ጼዴቅ (እንደ መልከ ጼዴቅ ሹመት) ሊቀ ካህናት ሆኖ፣ በሥጋው ወራት ጸሎትን እንደ ላም፣ ልመናንም እንደ በግ አድርጎ አቀረበ። መስዋዕት ያቀረበው የሌላ ፍጡርን ደም ሳይሆን፣ ፍጹም ንጹሕ የሆነውን ሥጋውንና ደሙን ነው። ጸሎቱ ለራሱ ድኅነት ሳይሆን፣ እኛን ወክሎ፣ በሥጋው ወራት ውስጥ እያለ ለአብ ያቀረበው የሊቀ ካህናትነት አገልግሎት ነው። ይህ አገልግሎት የኦሪትን ሥርዓት የፈጸመና ፍጹም ያደረገ በመሆኑ፣ ዳግመኛ መስዋዕትነትን አይፈልግም።
          </Text>

          <Text style={styles.paragraph}>
            ቅዱስ ቄርሎስ ዘእስክንድርያ እንዳስተማረው፣ ክርስቶስ የጸለየው፣ የሰውነትን ድካም በመሸከም ነው። እርሱ ራሱ የሕይወት ምንጭ ነውና፣ ሞት በእርሱ ላይ ሊሰለጥን አይችልም፤ ይህ ጩኸት የሰውነቱን መከራ የሚያሳይ እንጂ፣ የመለኮታዊ ሥልጣኑን ማነስ አይደለም። የጸለየው ሰው የሆነው የእግዚአብሔር ወልድ ራሱ ነው፤ ይህንንም ያደረገው ሰው በመሆኑ ለእኛ አርአያ ሊሆን ነው፤ ስለዚህም ጸሎቱ ከአብ ጋር አንድ የሆነው የአንዱ ሥግው ቃል ጸሎት ነው።
          </Text>

          <Text style={styles.paragraph}>
            ጌታችን በጌቴሴማኒ ይህች ጽዋ ከእኔ ትለፍ ብሎ መጸለዩ፣ ሰው በመሆኑ ሥጋ ሞትን እንደሚፈራ፣ ሕማሙም እውነተኛ እንደሆነ ያሳያል፤ ነገር ግን እንደ ፈቃድህ ይሁን ማለቱ ደግሞ ፈቃዱ ከአብ ፈቃድ አንድ መሆኑን ያሳያል። ሊቃውንት እንደሚያስተምሩት በክርስቶስ እርስ በርሳቸው የሚቃረኑ ሁለት ፈቃዶች የሉም፤ ሥግው ቃል አንድ ፈቃድ ነውና፤ ወደዚህች ሰዓት የመጣውም በፈቃዱ ነው (ዮሐ 12:27፤ 10:18)። ቅዱስ ጎርጎርዮስ ዘናዚያንዙስ ይህንን ሲያብራራ ጌታችን በጌቴሴማኒ ያሳየው መከራ፣ የሰውነቱን ድካም ከማሳየቱም በላይ፣ የሰውን ልጅ የኃጢአት ሸክም እንዴት እንደተሸከመ ያሳያል በማለት የቤዛነትን ጥልቀት ያጎላል።
          </Text>
        </View>

        {/* ' ከሞት ሊያድነው ወደሚችል ' ፡ የድኅነት ምንጭና የክርስቶስ ሥልጣን */}
        <View style={styles.sectionBox}>
          <View style={styles.headingRow}>
            <View style={styles.verticalBar} />
            <Text style={styles.sectionHeading}>«ከሞት ሊያድነው ወደሚችል» ፡ የድኅነት ምንጭና የክርስቶስ ሥልጣን</Text>
          </View>

          <Text style={styles.paragraph}>
            ከሞት ሊያድነው ወደሚችል የሚለው አገላለጽ፣ አብ የሞትና የሕይወት ባለቤት መሆኑን ያመለክታል። ሆኖም ወልድ ደግሞ ከአብ ጋር በፍጹም እኩልነት ያለውና የሞትና የሕይወት ሥልጣን ገንዘቡ ነው። ሞት እዚህ ላይ የሥጋ ሞትን ብቻ ሳይሆን፣ ጌታችን ሊሽረው የመጣውን የሰው ልጅ የኃጢአትና የዘለዓለም ሞት ጭምር ያመለክታል። ክርስቶስ የጸለየው ለራሱ ከአካላዊ ሞት ለማምለጥ ሳይሆን፣ የድኅነት ሥራውን ፍጹም አድርጎ፣ የሰው ልጅን ከኃጢአትና ከዘለዓለም ሞት ለማዳን ነው።
          </Text>

          <Text style={styles.paragraph}>
            ከሞት ሊያድነው ሲል፣ የተዋሐደውን ሥጋ ከሞት በትንሣኤ ማስነሣቱን ያመለክታል፤ ይህም የአብ፣ የወልድና የመንፈስ ቅዱስ አንድ ሥራ ነው፤ ወልድም «ይህን ቤተ መቅደስ አፍርሱት በሦስት ቀንም አነሣዋለሁ» (ዮሐ 2:19) ብሎ በራሱ ሥልጣን ተነሥቷል። ክርስቶስ እንደ አምላክ ሞትን ድል ነሥቶ፣ የዘለዓለም ሕይወትን መስጠት የሚችል ነው። እርሱ በራሱ ሥልጣን የሞትና የሲኦል ቁልፎች በእጁ ናቸው። ስለዚህ፣ ጸሎቱ ለራሱ ድኅነት ለማግኘት ሳይሆን፣ ለሰው ሁሉ ድኅነትን የሚያስገኝ የሊቀ ካህናትነት ምልጃ ነው። ጸሎቱ የተሰማለትም፣ የእርሱን ፍጹም የሆነ መስዋዕትነት አብ መቀበሉንና የድኅነት ዕቅዱ ፍጹም መፈጸሙን ያሳያል።
          </Text>

          <Text style={styles.paragraph}>
            ቅዱስ ጎርጎርዮስ ዘናዚያንዙስ ክርስቶስ ሞትን ድል ነሥቶ ሕይወትን የሰጠ አምላክ ነው፤ የእርሱ ጸሎት የሰውነትን ድካም የሚያሳይ እንጂ፣ የመለኮታዊ ሥልጣኑን ማነስ አይደለም በማለት እንደሚያስረዳው፣ የክርስቶስ ጸሎት የሥጋውን ድካም ገልጦ፣ የመለኮታዊ ሥልጣኑን ግን አላሳነሰም። እርሱ ከሞት ሊያድን የሚችለው አብ ብቻ ሳይሆን፣ አብ በወልድ በኩል ነው።
          </Text>

          <Text style={styles.paragraph}>
            ቅዱስ ዮሐንስ አፈወርቅም ክርስቶስ ሞትን የገደለ፣ ሲኦልን ያጠፋ፣ እና ለሰው ልጅ የዘለዓለም ሕይወትን የሰጠ ነው በማለት የክርስቶስን ድል አድራጊነትና የመዳናችንን ምንጭ ያጎላል። ሞትን በመቀበል ሞትን የገደለው እርሱ በመሆኑ፣ ጸሎቱ ለራሱ ድኅነት ሳይሆን፣ ለሰዎች ሁሉ መዳን በሥጋው ወራት የተከናወነ ፍጹም የመስዋዕትነት ሥራ ነው።
          </Text>
        </View>

        {/* ' እግዚአብሔርንም ስለ መፍራቱ ተሰመለት ' ፡ የመታዘዝ ፍጹምነትና የድኅነት ፍጻሜ */}
        <View style={styles.sectionBox}>
          <View style={styles.headingRow}>
            <View style={styles.verticalBar} />
            <Text style={styles.sectionHeading}>«እግዚአብሔርንም ስለ መፍራቱ ተሰማለት» ፡ የመታዘዝ ፍጹምነትና የድኅነት ፍጻሜ</Text>
          </View>

          <Text style={styles.paragraph}>
            እግዚአብሔርንም ስለ መፍራቱ ተሰማለት የሚለው ቃል፣ በፍርሃት ወይም በድንጋጤ ሳይሆን፣ ለአብ ፈቃድ ፍጹም የሆነ አክብሮት፣ ታዛዥነትና አምልኮ ማሳየቱን ያመለክታል። ይህ የመታዘዝ ፍጹምነት፣ የክርስቶስን የሥጋዌ ዓላማና የሰውነቱን ቅድስና ያረጋግጣል። ይህ ፍጹም ታዛዥነት የአዳምን አለመታዘዝ ሽሯል፣ የሰው ልጅን ከኃጢአት ባርነት ነፃ አውጥቷል፣ እንዲሁም የሰው ልጆችን ከእግዚአብሔር ጋር አስታርቋል።
          </Text>

          <Text style={styles.paragraph}>
            ተሰማለት ማለትም፣ ጸሎቱ ተቀባይነት አግኝቶ፣ የድኅነት ዕቅዱ ፍጹም በሆነ መንገድ መፈጸሙ ነው። ይህም ጽዋው ከእርሱ ተወስዶለት ከመከራው አምልጧል ማለት ሳይሆን፣ የአብ ፈቃድ ተፈጽሞ፣ በሞቱ ሞትን ድል ነሥቶ፣ በትንሣኤውም ሕይወትን አምጥቶ፣ የሰው ልጅን ከዘለዓለም ሞት ማውጣቱ ነው። ይህ ታዛዥነት እስከ መስቀል ሞት ድረስ የዘለቀ መሆኑ, በፊልጵስዩስ 2:7-8 ላይ በግልጽ ተገልጧል፣ ይህም የመንፈሳዊ ፍጹምነት ጥግ ነው።
          </Text>

          <Text style={styles.paragraph}>
            ጌታችን ይህን ሁሉ ያደረገው፣ እኛም በብርቱ ጩኸት ከእንባ ጋር ጸሎትንና ምልጃን በእግዚአብሔር ፊት እንድናቀርብ ለአብነት ነው። እግዚአብሔርን በፍጹም አክብሮትና ታዛዥነት የምንጮኸው ጩኸት እንደሚሰማልን አርአያነቱን የሚያሳይ ቃል ነው። ቅዱስ አትናቴዎስ እርሱ፣ አምላክ ሆኖ ሳለ, ሰብዓዊነታችንን ለበሰ፣ ለራሱ ሳይሆን ለእኛ ሲል፣ በመታዘዙም የአዳምን አለመታዘዝ ሊያጠፋ በማለት፣ የክርስቶስን ታዛዥነት የመዳን ወሳኝ አካል አድርጎ ያስተምራል።
          </Text>

          <Text style={styles.paragraph}>
            ቅዱስ ጎርጎርዮስ ዘናዚያንዙስም የክርስቶስን ታዛዥነት ሲያብራራ የክርስቶስ ታዛዥነት፣ የሰውን ልጅ አለመታዘዝ የሻረ ነው፤ በእርሱ ታዛዥነት, የሰው ልጅ ከእግዚአብሔር ጋር ታርቋል, የዘለዓለም ሕይወትም አግኝቷል በማለት ያስተምራል። ይህም የክርስቶስ መታዘዝ የድኅነት ሥራ ማዕከላዊ አካል መሆኑን በግልጽ ያሳያል።
          </Text>
        </View>

        {/* ማጠቃለያ */}
        <View style={styles.sectionBox}>
          <View style={styles.headingRow}>
            <View style={styles.verticalBar} />
            <Text style={styles.sectionHeading}>ማጠቃለያ</Text>
          </View>

          <Text style={styles.paragraph}>
            ዕብራውያን 5:7 «እርሱም በሥጋው ወራት ከሞት ሊያድነው ወደሚችል ከብርቱ ጩኸትና ከእንባ ጋር ጸሎትንና ምልጃን አቀረበ፥ እግዚአብሔርንም ስለ መፍራቱ ተሰማለት» የሚለው ጥቅስ፣ የክርስቶስን ፍጹም አምላክነት የሚክድ አይደለም። ይልቁንም፣ የሥጋዌውን ምሥጢር፣ የትሕትናውን ጥልቀትና የሰውን ባሕርይ ሙሉ በሙሉ መቀበሉን የሚያሳይ ነው። እርሱ እንደ አምላክነቱ ከአብ ጋር እኩልና አንድ ሲሆን፣ እንደ ሰውነቱ ግን መከራን፣ ስቃይንና ሞትን በመቀበሉ ራሱን ዝቅ አድርጓል።
          </Text>

          <Text style={styles.paragraph}>
            ይህ ጥልቅ ሥነ-መለኮታዊ ምሥጢር ባሕርያት ገንዘብ መለዋወጥ ተብሎ ይጠራል። ይኸውም፣ መለኮታዊው አካል የሰውን ባሕርይ በመውሰዱ ምክንያት፣ የሰው ባሕርይ የሆኑትን ነገሮች (እንደ መጸለይ, መራብ, ማልቀስ) የራሱ አድርጎ መናገሩን ያብራራል። ጩኸቱ ለአብነት፣ ስለ አዳም ተገብቶ, የትንቢት ቃል ይፈጸም ዘንድ, እና ሰይጣንን ለማሰር የተነገረ ነው።
          </Text>

          <Text style={styles.paragraph}>
            የኢትዮጵያ ኦርቶዶክስ ተዋሕዶ ቤተክርስቲያን፣ ይህንን ውስብስብና ጥልቅ ትምህርት በጽኑ ትውፊትና ቀኖናዊ ትምህርቷ ስትጠብቅ ኖራለች። የክርስቶስን ማንነት በትክክል መረዳት፣ የእግዚአብሔርን ፍቅር, ፍትሕና ምሕረትን በጥልቀት እንድንረዳ ያስችለናል። ይህ እውነት የክርስቲያኖች የጽኑ እምነት, የብሩህ ተስፋና የመለኮታዊ ፍቅር ማረጋገጫ ሆኖ, ለዘለዓለም በቤተክርስቲያን ውስጥ ሲሰበክና ሲከበር ይኖራል።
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