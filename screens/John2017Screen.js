import React from 'react';
import { StyleSheet, Text, View, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { themedCreate } from '../ThemeContext';

export default function John2017Screen() {
  return (
    <SafeAreaView style={styles.container} edges={['bottom', 'left', 'right']}>
      <ScrollView contentContainerStyle={styles.scrollContainer} showsVerticalScrollIndicator={false}>
        
        {/* Header Title */}
        <Text style={styles.mainTitle}>ወደ አባቴና ወደ አባታችሁ ወደ አምላኬና ወደ አምላካችሁ አርጋለሁ [ዮሐ 20:17]</Text>
        
        {/* መግቢያ */}
        <View style={styles.sectionBox}>
          <Text style={styles.paragraph}>
            ጌታችን መድኃኒታችን ኢየሱስ ክርስቶስ በዮሐንስ ወንጌል 20፡17 ላይ እንዲህ ብሏል፦
          </Text>
          
          <View style={styles.quoteBox}>
            <Text style={styles.quoteText}>«ገና ወደ አባቴ አላረግሁምና አትንኪኝ፤ ነገር ግን ወደ ወንድሞቼ ሄደሽ፦ እኔ ወደ አባቴና ወደ አባታችሁ ወደ አምላኬና ወደ አምላካችሁ ዓርጋለሁ ብለሽ ንገሪአቸው አላት።»</Text>
          </View>

          <Text style={styles.paragraph}>
            ይህ ቃል ምሥጢረ ሥጋዌን የምናውቅበት፣ በመለኮትና በሥጋ መካከል ያለውን አንድነትና ልዩነት የምንረዳበት የሃይማኖታችን መሠረት ነው። ቅዱስ ዮሐንስ በመጀመሪያው ምዕራፍ፦
          </Text>

          <View style={styles.quoteBox}>
            <Text style={styles.quoteText}>«ቃልም ሥጋ ሆነ፤ ጸጋንና እውነትንም ተመልቶ በእኛ አደረ» (ዮሐ 1፡14)</Text>
          </View>

          <Text style={styles.paragraph}>
            እንዳለው፣ ይህ ቃል የአምላክን ሰው መሆንና የሰውን ልጅ ወደ ቀደመ ክብሩ መመለስን የሚያበስር የምስራች ነው።
          </Text>

          <Text style={styles.paragraph}>
            ትንሣኤውም እንደ መዝሙረኛው ቃል ጌታም ከእንቅልፍ እንደሚነቃ ተነሣ (መዝ 77፡65) የተባለለትን ትንቢት የፈጸመበት ነው። በመስቀል ላይ የፈጸመው የማዳን ሥራ በትንሣኤው ተረጋገጠ፤ ሞትም በሞቱ ተሸነፈ። ይህ ወደ አምላኬና ወደ አምላካችሁ የሚለው ቃል የቤተ ክርስቲያናችን ሊቃውንት የተዋሕዶ ማኅተም ይሉታል። ምክንያቱም በቃልና በሥጋ መካከል ያለውን ልዩነትና ያለ መለወጥ በአንድ አካል የመኖራቸውን ምስጢር ይገልጣልና።
          </Text>
        </View>

        {/* 'አትንኪኝ' ፦ የከበረና ረቂቅ ሥጋ */}
        <View style={styles.sectionBox}>
          <View style={styles.headingRow}>
            <View style={styles.verticalBar} />
            <Text style={styles.sectionHeading}>«አትንኪኝ» ፦ የከበረና ረቂቅ ሥጋ</Text>
          </View>

          <Text style={styles.paragraph}>
            የጌታችን የኢየሱስ ክርስቶስ የትንሣኤ አካል ፍጹም ሰብአዊነትና ፍጹም መለኮታዊ ክብር የተዋሐደበት ረቂቅ አካል ነው። መግደላዊት ማርያም በመቃብሩ አጠገብ በቆመች ጊዜ፣ ጌታችን አትንኪኝ ያለው ትእዛዝ፣ በነገረ መለኮት ውስጥ እጅግ ጥልቅ የሆነ ምስጢር ይዟል። ማርያም ጌታን ልትዳስሰው የፈለገችው ከትንሣኤ በፊት እርሱን እንደ ምድራዊ መምህር (ረቡኒ) በመቁጠር ነበር። ሆኖም የትንሣኤው አካል የመለኮታዊ ክብር ማኅተም ያለው በመሆኑ፣ ከሥጋዊ ንክኪ ወደ መንፈሳዊ እምነትና አምልኮ ከፍ እንዲል የሚያስተምር ነው (2ቆሮ 5:16)።
          </Text>

          <Text style={styles.paragraph}>
            ከትንሣኤ በኋላ ያለው የክርስቶስ ሥጋ ረቂቅና የከበረ ሥጋ ነው። ይህም ማለት፣ ያ ሰውነት የሞትን ሥርዓት አፍርሶ፣ በመቃብር ጨርቅ የማይያዝ፣ በዝግ ደጆች ያለ መከፈት የሚገባበት፣ ፍጹም ረቂቅና ለዘለዓለማዊነት የተዘጋጀ ነው። ጌታችን አትንኪኝ ማለቱ ከሥጋዊው ዓለም ሕግጋት በላይ ያለውን የመንፈስንና የመለኮትን የበላይነት የሚገልጥ ሲሆን፣ አማኞች ከእርሱ ጋር የሚያደርጉት ትስስር ከጊዜያዊ የዓይን ምስክርነት ወደ ዘለዓለማዊ የእምነትና የቅዱስ ቍርባን ኅብረት ደረጃ እንዲያድግ የመጠየቅ ተግባር ነው።
          </Text>

          <Text style={styles.paragraph}>
            የቤተ ክርስቲያናችን ሊቃውንት ደግሞ ይህንን ቃል ከቅዱስ ቍርባን ምሥጢር ጋር ያያይዙታል። ከትንሣኤ በኋላ የተገለጠው ያ ክቡር ሥጋ በቤተ መቅደስ በካህናት እጅ ለሚፈተተው ቅዱስ ቍርባን ምሳሌ ነው፤ ምእመናን ይህንን ሥጋ የሚቀበሉት እንደ ምድራዊ ሥጋ በመዳሰስ ሳይሆን በእምነትና በክብር በሥርዓተ ቅዳሴ ነው። አትንኪኝ የተባለው ማርያም መግደላዊት ሴት በመሆኗ አይደለም፤ ወንጌላዊው ማቴዎስ ሴቶቹ ከትንሣኤ በኋላ እግሩን ይዘው ሰገዱለት (ማቴ 28:9) ብሎ ጽፏልና። ማርያም ግን ጌታን አሁንም እንደ ቀድሞው መምህር (ረቡኒ) ብቻ በመቁጠር ልትይዘው ፈልጋ ነበርና፣ ገና ወደ አባቴ አላረግሁም በማለት እምነቷ ከሥጋዊ ንክኪ ወደ አምላክነቱ ዕውቀት ከፍ እንዲል አስተማራት።
          </Text>

          <Text style={styles.paragraph}>በሌላም በኩል ቅዱስ ዮሐንስ አፈወርቅ ሲያብራራው፦</Text>

          <View style={styles.quoteBox}>
            <Text style={styles.quoteText}>«የትንሣኤው አካል ለሰማያዊ ክብር የበቃ ነው፤ አንቺ ግን ገና በምድራዊ አስተሳሰብ ልትዳስሺው ትፈልጊያለሽ»</Text>
          </View>

          <Text style={styles.paragraph}>
            ይላል። ይህም ማለት ከትንሣኤ በኋላ ከጌታችን ጋር ያለን ኅብረት በሥጋዊ ንክኪ ሳይሆን በእምነትና በቅዱስ ቍርባን ምሥጢር መሆኑን ያስገነዝባል።
          </Text>
        </View>

        {/* የትንሣኤው አካል ባሕርያት */}
        <View style={styles.sectionBox}>
          <View style={styles.headingRow}>
            <View style={styles.verticalBar} />
            <Text style={styles.sectionHeading}>የትንሣኤው አካል ባሕርያት</Text>
          </View>

          <Text style={styles.paragraph}>
            <Text style={styles.boldText}>• ረቂቅነት ፦</Text> ሥጋዊ አካል ይዘራል፥ መንፈሳዊ አካል ይነሣል (1ቆሮ 15:44) እንደተባለ፣ በዝግ ደጅ ገብቶ ለሐዋርያት መታየቱ (ዮሐ 20:19) የሥጋው ረቂቅነት መገለጫ ነው።
          </Text>

          <Text style={styles.paragraph}>
            <Text style={styles.boldText}>• አለመለወጥ ፦</Text> ክርስቶስ ከሙታን ተነሥቶ ወደፊት እንዳይሞት ሞትም ወደፊት እንዳይገዛው እናውቃለን (ሮሜ 6:9)። ዳግመኛ ለሕመም፣ ለረኃብና ለድካም የማይገዛ መሆኑ ነው።
          </Text>

          <Text style={styles.paragraph}>
            <Text style={styles.boldText}>• ብርሃናዊነት ፦</Text> በደብረ ታቦር የታየው መለኮታዊ ብርሃን (ማቴ 17:2) በትንሣኤው አካል ላይ ፍጹም ሆኖ መገለጡ። ፊቱ እንደ ፀሐይ የሚያበራበት ባሕርይ ነው።
          </Text>

          <Text style={styles.paragraph}>
            <Text style={styles.boldText}>• አማናዊነት ፦</Text> ምንም እንኳ ረቂቅ ቢሆንም፣ «መንፈስ ሥጋና አጥንት የለውም» በማለት ሐዋርያት እንዲዳስሱትና አብሯቸው በመብላት እውነተኛ ሥጋ መሆኑን አረጋግጧል (ሉቃስ 24:39-43)።
          </Text>
        </View>

        {/* ' ወደ አባቴና ወደ አባታችሁ ' ፦ የልጅነት ባሕርይና የጸጋ ልጅነት */}
        <View style={styles.sectionBox}>
          <View style={styles.headingRow}>
            <View style={styles.verticalBar} />
            <Text style={styles.sectionHeading}>«ወደ አባቴና ወደ አባታችሁ» ፦ የልጅነት ባሕርይና የጸጋ ልጅነት</Text>
          </View>

          <Text style={styles.paragraph}>
            ጌታችን ኢየሱስ ክርስቶስ ወደ አባቴና ወደ አባታችሁ በማለት የተናገረው፣ በነገረ መለኮት ውስጥ ልዩነት በኅብረት የሚለውን የጥበብ ምሥጢር የያዘ ነው። እርሱ ወደ አባታችን የሚል አንድ ቃልን ባለመጠቀሙ፣ እርሱ ከአብ ጋር ባለው የባሕርይ ልጅነትና እኛ በጸጋ ባገኘነው ልጅነት መካከል ያለውን ልዩነት በግልጽ አስምሮበታል።
          </Text>

          <Text style={styles.paragraph}>
            ወደ አባቴ የሚለው ቃል የክርስቶስን ዘለዓለማዊ የባሕርይ ልጅነት የሚያሳይ ነው። ወልድ ከመጀመሪያው ዘመን ጀምሮ ከአብ ጋር አንድ ባሕርይ ነው። እርሱ ከአብ የተወለደው በባሕርይ ነው እንጂ በተፈጠረ ጸጋ አይደለም (መዝ 2:7)፤ ልክ ብርሃን ከፀሐይ፣ ቃል ከልቦና እንደሚመነጭ ሁሉ፣ እርሱም ከዘለዓለም አብ የተገኘ ዘለዓለማዊ ልጅ ነው። ይህ የአብ የባሕርይ ልጅ መሆኑን የሚያረጋግጥ ሐሳብ የሥላሴ አስተምህሮ መሠረት ነው።
          </Text>

          <Text style={styles.paragraph}>
            በሌላ በኩል፣ ወደ አባታችሁ ሲል፣ እኛ አማኞች በእርሱ በማመንና በጥምቀት አማካኝነት ያገኘነውን የጸጋ ልጅነት ያሳያል። «ለተቀበሉት ሁሉ ግን በስሙ ለሚያምኑት ለእነርሱ የእግዚአብሔር ልጆች ይሆኑ ዘንድ ሥልጣንን ሰጣቸው» (ዮሐ 1:12)። እኛ የአብ ልጆች የምንባለው በፍጥረት ሳይሆን፣ በመንፈስ ቅዱስ በተሰጠ ስጦታና ሐብት አማካኝነት ነው (ሮሜ 8:15)። ጌታችን ኢየሱስ ክርስቶስ ሰው በመሆኑ፣ እኛ የነበረብንን የርቀት አጥር በማፍረስ፣ ከክብሩ ተካፋዮች አድርጎናል።
          </Text>
        </View>

        {/* ወደ አምላኬ */}
        <View style={styles.sectionBox}>
          <View style={styles.headingRow}>
            <View style={styles.verticalBar} />
            <Text style={styles.sectionHeading}>ወደ አምላኬ</Text>
          </View>

          <Text style={styles.paragraph}>
            ጌታችን ወደ አምላኬ ማለቱ ለምን እንደሆነ ሊቃውንት አባቶቻችን በሰፊው ተርጉመውታል። እርሱ የባሕርይ አምላክ ሆኖ ሳለ አምላኬ ማለቱ ሰው በመሆኑ የደረሰበትን የትሕትና ልክ የሚያሳይ ነው። በዕብራውያን መልእክት ላይ «በነገር ሁሉ ወንድሞቹን ሊመስል ተገባቸው» (ዕብ 2፡17) ተብሎ እንደተጻፈ፣ ክርስቶስ የሰውን ባሕርይ ሲዋሐድ የሰውን ደካማነት ሳይሆን የሰውን ባሕርይ ገንዘብ አደረገ። ስለዚህ እንደ ሰውነቱ አምላኬ ይላል።
          </Text>

          <Text style={styles.paragraph}>
            የቤተ ክርስቲያን ሊቃውንት ይህንን ሲያስረዱ፣ ሰው ባይሆን ኖሮ አምላኬ ባላለም ነበር፤ ስለ እኛ ሰው በመሆኑ የእኛን ባሕርይ ገንዘብ አድርጎ የእኛን ቃል ተናገረ ይላሉ። ይህ ማለት ክርስቶስ አምላክ ሆኖ ሳለ አምላክ አለው ማለት ሳይሆን፣ ሰው በመሆኑ ምክንያት ለባሕርይ አምላኩ ለአብ የሚገባውን ትሕትና እንደ ሰው ሆኖ ገለጸ ማለት ነው። ቅዱስ ጳውሎስ «እርሱ በእግዚአብሔር መልክ ሲኖር ሳለ ከእግዚአብሔር ጋር መተካከልን መቀማት እንደሚገባ ነገር አልቆጠረውም፤ ነገር ግን የባሪያን መልክ ይዞ በሰውም ምሳሌ ሆኖ ራሱን ባዶ አደረገ» (ፊል 2፡6-7) እንዳለው፣ ይህ አምላኬ የሚለው ቃል የዚሁ የትሕትናው መግለጫ ነው።
          </Text>

          <Text style={styles.paragraph}>
            በሌላም በኩል አምላኬ ማለቱ በመስቀል ላይ ሆኖ «ኤሎሄ ኤሎሄ ለማ ሰበቅታኒ? ትርጓሜውም፦ አምላኬ አምላኬ ለምን ተውኸኝ? ማለት ነው» (ማቴ 27፡46) ብሎ ከጮኸው ቃል ጋር አንድ ምስጢር ነው። ይህም የሰውን ልጅ ባሕርይ በመወከል፣ አዳም ከእግዚአብሔር ተለይቶ የነበረበትን ርቀት ለመመለስ የተናገረው የመታረቂያ ቃል ነው።
          </Text>
        </View>

        {/* ወደ አምላካችን */}
        <View style={styles.sectionBox}>
          <View style={styles.headingRow}>
            <View style={styles.verticalBar} />
            <Text style={styles.sectionHeading}>ወደ አምላካችን</Text>
          </View>

          <Text style={styles.paragraph}>
            ጌታችን ኢየሱስ ክርስቶስ ወደ አምላካችሁ ማለቱ፣ ለሰው ልጅ በንስሐና በእምነት አማካኝነት ወደ ቀድሞ የክብርና የጸጋ ሥፍራ የመመለስን መንገድ መክፈቱን ያመለክታል። አብ ለእኛ አምላካችን ነው፤ እርሱ ፈጣሪያችን ነውና። ክርስቶስ ደግሞ እኛን በእርሱ ደም ቤዛነት ተጠቅመን፣ ከፈጣሪያችን ጋር እርቅ እንድናገኝ ምክንያት ሆኗል (ቆላ 1:20)።
          </Text>

          <Text style={styles.paragraph}>
            ክርስቶስ ወደ አባቱ ሲያርግ፣ እርሱ የነሣውን ሰውነት ይዞ ነው ያረገው። ይህም ማለት፣ የሰው ልጅ ባሕርይ በክርስቶስ አማካኝነት በመለኮት ዙፋን ቀኝ ተቀመጠ ማለት ነው። ይህ የኦርቶዶክስ ተዋሕዶ ቤተ ክርስቲያን ትልቁ ትምህርት የሆነው የሱታፌ አምላክ ወይም ቴዎሲስ ምሥጢር ነው። ቅዱስ አትናቴዎስ «እርሱ ሰው የሆነው እኛን አምላክ በጸጋ ያደርገን ዘንድ ነው» (ስለ ሥጋዌ 54:3) በማለት እንዳስተማረው፣ እኛ የባሕርይ አምላክ ባንሆንም፣ በጸጋውና በኃይሉ መለኮታዊ ባሕርይን እንድንካፈል (2ጴጥ 1:4) ምክንያት ሆኗል።
          </Text>
        </View>

        {/* ለኑፋቄዎች የተሰጠው ምላሽ */}
        <View style={styles.sectionBox}>
          <View style={styles.headingRow}>
            <View style={styles.verticalBar} />
            <Text style={styles.sectionHeading}>ለኑፋቄዎች የተሰጠው ምላሽ</Text>
          </View>

          <Text style={styles.paragraph}>
            በቅዱስ ዮሐንስ ወንጌል 20:17 ላይ የሚገኘው ይህ የጌታ ቃል፣ በቤተ ክርስቲያን ታሪክ ውስጥ ለተነሱ ቁልፍ ሥነ-መለኮታዊ ስሕተቶች ፍጹም መከላከያ ነው፦
          </Text>

          <Text style={styles.paragraph}>
            <Text style={styles.boldText}>• ለአርዮስ ፦</Text> ክርስቶስ ፍጡር ነውና አምላክ አለው ለሚለው ስህተት፣ አምላኬ ማለቱ የሥጋውን ባሕርይ እንጂ መለኮቱን እንደማይወክል ምላሽ ይሰጣል። በባሕርይው አምላክ ስለሆነ አምላክ የለውም፤ ነገር ግን በትስብእቱ (በሰውነቱ) አምላክ አለው።
          </Text>

          <Text style={styles.paragraph}>
            <Text style={styles.boldText}>• ለንስጥሮስ ፦</Text> ኢየሱስ ሁለት አካል ሁለት ባሕርይ ነው ለሚለው፣ ጌታችን እኔ... አርጋለሁ በማለት በአንድ አካል ሆኖ ሁለቱንም ባሕርያት መግለጹን ያረጋግጣል። የባሕርይ ልጅነቱንና የሥጋውን ዝቅታ በአንድነት መናገሩ ተዋሕዶን ያጸናል።
          </Text>

          <Text style={styles.paragraph}>
            <Text style={styles.boldText}>• ለአውጣኪ ፦</Text> ሥጋው በመለኮቱ ጠፍቷል ለሚለው፣ አምላኬ በማለት ሥጋው ከትንሣኤ በኋላም መኖሩንና ባሕርዩን እንዳልለወጠ (አምላክ የሚሻ ፍጥረት መሆኑን) አሳየ። አትንኪኝ ያለውም ሥጋው በመለኮት እንዳልተዋጠ ለማስረዳት ነው።
          </Text>
        </View>

        {/* ማጠቃለያ */}
        <View style={styles.sectionBox}>
          <View style={styles.headingRow}>
            <View style={styles.verticalBar} />
            <Text style={styles.sectionHeading}>ማጠቃለያ</Text>
          </View>

          <Text style={styles.paragraph}>
            ቅዱስ ጳውሎስ በፊልጵስዩስ መልእክት ላይ እንዳለው፦ «በሰማይና በምድር ከምድርም በታች ያሉት ሁሉ በኢየሱስ ስም ይንበረከኩ ዘንድ፥ መላስም ሁሉ ለእግዚአብሔር አብ ክብር ኢየሱስ ክርስቶስ ጌታ እንደ ሆነ ይመሰክር ዘንድ ነው።» (ፊል 2፡10-11)። ይህ ወደ አምላኬና ወደ አምላካችሁ የሚለው ቃል የሰው ልጅ በክርስቶስ በኩል ያገኘውን የክብርና የቤዛነት ጉዞ ፍጻሜ የሚያበስር ዘለዓለማዊ እውነት ነው።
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
  boldText: { 
    fontWeight: 'bold', 
    color: '#111111' 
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