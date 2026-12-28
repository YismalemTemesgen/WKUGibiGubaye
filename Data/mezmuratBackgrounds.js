// Shared background images for Mezmurat screens (cycled in turn across hymns & views)
export const MEZMURAT_BACKGROUNDS = [
  require('../assets/mezmurat_bg/bg_1.jpg'),
  require('../assets/mezmurat_bg/bg_2.jpg'),
  require('../assets/mezmurat_bg/bg_3.jpg'),
  require('../assets/mezmurat_bg/bg_4.jpg'),
  require('../assets/mezmurat_bg/bg_5.jpg'),
  require('../assets/mezmurat_bg/bg_6.jpg'),
  require('../assets/mezmurat_bg/bg_7.jpg'),
  require('../assets/mezmurat_bg/bg_8.jpg'),
  require('../assets/mezmurat_bg/bg_9.jpg'),
  require('../assets/mezmurat_bg/bg_10.jpg'),
];

export function getMezmuratBackground(index = 0) {
  const safe = Math.abs(Number(index) || 0);
  return MEZMURAT_BACKGROUNDS[safe % MEZMURAT_BACKGROUNDS.length];
}
