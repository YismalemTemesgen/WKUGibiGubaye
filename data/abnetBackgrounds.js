// Shared background images for Abnet & Zema screens (cycled in turn across menus)
export const ABNET_BACKGROUNDS = [
  require('../assets/abnet_bg/abnet_1.jpg'),
  require('../assets/abnet_bg/abnet_2.jpg'),
  require('../assets/abnet_bg/abnet_3.jpg'),
  require('../assets/abnet_bg/abnet_4.jpg'),
  require('../assets/abnet_bg/abnet_5.jpg'),
  require('../assets/abnet_bg/abnet_6.jpg'),
  require('../assets/abnet_bg/abnet_7.jpg'),
  require('../assets/abnet_bg/abnet_8.jpg'),
  require('../assets/abnet_bg/abnet_9.jpg'),
];

export function getAbnetBackground(index = 0) {
  const safe = Math.abs(Number(index) || 0);
  return ABNET_BACKGROUNDS[safe % ABNET_BACKGROUNDS.length];
}

export function getAbnetBackgroundByKey(key = '') {
  const str = String(key || '');
  let sum = 0;
  for (let i = 0; i < str.length; i += 1) {
    sum += str.charCodeAt(i);
  }
  return getAbnetBackground(sum);
}
