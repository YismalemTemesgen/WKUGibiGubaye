// የ «ሌሎች ዜማዎች» መጻሕፍት ዝርዝር
// ሁለት አማራጮች አሉህ፦
// 1. በኦንላይን ሊንክ (Google Drive / Telegram / Web URL) ለመክፈት፦ `url` ላይ ሊንኩን አስገባ (የአፑን MB አይጨምርም)።
// 2. ከፕሮጀክቱ ፎልደር (`assets/zema/`) ለመክፈት፦
//    - 7ቱን PDF ፋይሎች `assets/zema/` ውስጥ አስገብተህ ከታች የተጻፈውን ስም ስጣቸው፣
//    - ከዚያ `// asset: require(...)` የሚለውን uncomment (`//` አጥፋ) አድርገው።
//    (ማሳሰቢያ፦ ለlocal PDF `npx expo install expo-asset expo-sharing` ያስፈልጋል።)

export const otherZemaBooks = [
  {
    id: '1',
    title: 'መዳልው',
    subtitle: 'የዜማ መጽሐፍ (PDF)',
    fileName: 'medalw.pdf',
    url: '',
    // asset: require('../assets/zema/medalw.pdf'),
  },
  {
    id: '2',
    title: 'ምዕራፍ',
    subtitle: 'የዜማ መጽሐፍ (PDF)',
    fileName: 'miraf.pdf',
    url: '',
    // asset: require('../assets/zema/miraf.pdf'),
  },
  {
    id: '3',
    title: 'ቃለ ቅዳሴ',
    subtitle: 'በመምህር በቃሉ ስብሐት (2015)',
    fileName: 'kale_kidase.pdf',
    url: '',
    // asset: require('../assets/zema/kale_kidase.pdf'),
  },
  {
    id: '4',
    title: 'መዝሙረ ዳዊት በምልክት',
    subtitle: 'በምልክት የተዘጋጀ (PDF)',
    fileName: 'mezmure_dawit.pdf',
    url: '',
    // asset: require('../assets/zema/mezmure_dawit.pdf'),
  },
  {
    id: '5',
    title: 'እርም ሰዓታት',
    subtitle: 'ዘመምህር አሚናዳብ አፈ ጉባኤ',
    fileName: 'saatat.pdf',
    url: '',
    // asset: require('../assets/zema/saatat.pdf'),
  },
  {
    id: '6',
    title: 'መልክአ ጉ እርም',
    subtitle: 'የዜማ መጽሐፍ (PDF)',
    fileName: 'melkea_gu_erm.pdf',
    url: '',
    // asset: require('../assets/zema/melkea_gu_erm.pdf'),
  },
  {
    id: '7',
    title: 'ይትበሃል ዘጎንደር',
    subtitle: 'የጎንደር ይትበሃል (PDF)',
    fileName: 'yitbehal_zegonder.pdf',
    url: '',
    // asset: require('../assets/zema/yitbehal_zegonder.pdf'),
  },
];
