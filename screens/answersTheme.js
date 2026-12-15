import { themedCreate, themedColors } from '../ThemeContext';

/* Calm palette: warm stone, soft ink, muted wine accent.
   First object = light mode, second object = dark mode. */
export const C = themedColors(
  {
    parchment: '#F7F5F1',    // screen background
    hero: '#EDE9E2',         // header background (stone)
    card: '#FFFEFC',
    ink: '#2B2725',          // main text
    inkSoft: '#57504B',      // subtitle text
    muted: '#6B645E',        // placeholder, counts
    hairline: '#DDD7CE',     // borders
    burgundy: '#6E4A4F',     // muted wine accent
    burgundyDeep: '#2B2725', // shadows
    burgundySoft: '#F1ECE9', // number / icon badge
    gold: '#9A8A6E',         // quiet bronze, decoration only
    goldSoft: '#EEEAE3',     // arrow circle, ripple, tag
  },
  {
    parchment: '#121212',
    hero: '#1B2624',
    card: '#1E1E1E',
    ink: '#EEEEEE',
    inkSoft: '#C4C4C4',
    muted: '#A0A0A0',
    hairline: '#333333',
    burgundy: '#D4A5AB',
    burgundyDeep: '#000000',
    burgundySoft: '#2E2527',
    gold: '#C2B08E',
    goldSoft: '#2A2723',
  }
);

/* Shared by both screens */
export const styles = themedCreate({
  container: { flex: 1, backgroundColor: C.parchment },
  listContent: { paddingBottom: 36 },

  /* Hero */
  hero: {
    backgroundColor: C.hero,
    paddingHorizontal: 22,
    paddingBottom: 48,
    borderBottomLeftRadius: 28,
    borderBottomRightRadius: 28,
    overflow: 'hidden',
  },
  motif: {
    position: 'absolute',
    right: -46,
    top: -10,
    width: 190,
    height: 190,
    alignItems: 'center',
    justifyContent: 'center',
    opacity: 0.55,
  },
  diamond: { position: 'absolute', transform: [{ rotate: '45deg' }], borderRadius: 6 },
  motifCross: { color: C.gold, fontSize: 20 },
  backBtn: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: C.card,
    borderWidth: 1,
    borderColor: C.hairline,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 20,
  },
  pill: {
    alignSelf: 'flex-start',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 999,
    borderWidth: 1,
    borderColor: C.hairline,
    backgroundColor: C.parchment,
    marginBottom: 14,
  },
  pillText: { color: C.burgundy, fontSize: 12.5, fontWeight: '700' },
  heroTitle: { color: C.ink, fontSize: 26, lineHeight: 41, fontWeight: '700' },
  heroSub: { color: C.inkSoft, fontSize: 14, lineHeight: 23, marginTop: 8, maxWidth: '88%' },
  statRow: { flexDirection: 'row', alignItems: 'center', marginTop: 14 },
  statDot: {
    width: 6,
    height: 6,
    borderRadius: 1.5,
    backgroundColor: C.gold,
    transform: [{ rotate: '45deg' }],
    marginRight: 8,
  },
  statText: { color: C.burgundy, fontSize: 13.5, fontWeight: '600' },

  /* Search */
  searchWrap: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: C.card,
    marginHorizontal: 18,
    marginTop: -26,
    paddingHorizontal: 14,
    height: 52,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: C.hairline,
    elevation: 2,
    shadowColor: C.burgundyDeep,
    shadowOpacity: 0.06,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 3 },
  },
  searchInput: { flex: 1, marginLeft: 10, fontSize: 15, color: C.ink, paddingVertical: 0 },
  resultCount: {
    marginHorizontal: 22,
    marginTop: 12,
    color: C.muted,
    fontSize: 13,
    fontWeight: '600',
  },

  /* Card: flat, with a gentle border instead of a heavy shadow */
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: C.card,
    marginHorizontal: 18,
    marginTop: 10,
    paddingVertical: 18,
    paddingHorizontal: 14,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: C.hairline,
  },
  cardPressed: { backgroundColor: C.burgundySoft },
  badgeSlot: { width: 46, height: 46, alignItems: 'center', justifyContent: 'center' },
  badge: {
    width: 34,
    height: 34,
    borderRadius: 9,
    backgroundColor: C.burgundySoft,
    borderWidth: 1,
    borderColor: C.hairline,
    alignItems: 'center',
    justifyContent: 'center',
    transform: [{ rotate: '45deg' }],
  },
  badgeIcon: { transform: [{ rotate: '-45deg' }] },
  badgeText: {
    color: C.burgundy,
    fontSize: 12.5,
    fontWeight: '700',
    transform: [{ rotate: '-45deg' }],
  },
  textCol: { flex: 1, marginHorizontal: 12 },
  cardText: { fontSize: 15.5, lineHeight: 27, fontWeight: '600', color: C.ink },
  questionText: {
    flex: 1,
    marginHorizontal: 12,
    fontSize: 15.5,
    lineHeight: 27,
    fontWeight: '600',
    color: C.ink,
  },
  soonTag: {
    alignSelf: 'flex-start',
    marginTop: 6,
    paddingHorizontal: 9,
    paddingVertical: 2,
    borderRadius: 999,
    backgroundColor: C.goldSoft,
  },
  soonText: { fontSize: 11.5, fontWeight: '600', color: C.muted },
  arrow: {
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: C.goldSoft,
    alignItems: 'center',
    justifyContent: 'center',
  },

  /* Empty */
  empty: { alignItems: 'center', paddingVertical: 48 },
  emptyText: { marginTop: 10, color: C.muted, fontSize: 14, fontWeight: '600' },
});