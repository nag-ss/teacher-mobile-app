import { TextStyle, ViewStyle } from 'react-native';

export const studentPanelStyles = {
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(31, 30, 28, 0.24)',
  },
  panel: {
    position: 'absolute',
    top: 0,
    right: 0,
    bottom: 0,
    width: 500,
    backgroundColor: '#FFFFFF',
    borderTopLeftRadius: 20,
    borderBottomLeftRadius: 20,
    paddingTop: 24,
    paddingHorizontal: 24,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 12,
  },
  titleBlock: {
    flex: 1,
    gap: 12,
  },
  title: {
    height: 28,
    fontSize: 20,
    lineHeight: 28,
    color: '#1F1E1C',
    fontFamily: 'Montserrat_700Bold',
    includeFontPadding: false,
  },
  meta: {
    height: 16,
    fontSize: 14,
    lineHeight: 16,
    includeFontPadding: false,
  },
  close: {
    width: 28,
    height: 28,
    alignItems: 'center',
    justifyContent: 'center',
  },
  scoreRow: {
    flexDirection: 'row',
    alignItems: 'baseline',
    gap: 6,
    marginTop: 20,
  },
  score: {
    fontSize: 32,
    lineHeight: 32,
    color: '#1F1E1C',
    fontFamily: 'Montserrat_700Bold',
    includeFontPadding: false,
  },
  marks: {
    fontSize: 16,
    lineHeight: 24,
    color: '#6F6C66',
    fontFamily: 'Montserrat_700Bold',
    includeFontPadding: false,
  },
  text: {
    fontSize: 14,
    lineHeight: 18,
    includeFontPadding: false,
  },
  ink: {
    color: '#1F1E1C',
  },
  muted: {
    color: '#6F6C66',
  },
  white: {
    color: '#FFFFFF',
  },
  regular: {
    fontFamily: 'Inter_400Regular',
  },
  semi: {
    fontFamily: 'Inter_600SemiBold',
  },
  divider: {
    height: 1,
    marginHorizontal: -24,
    backgroundColor: '#E6E4DE',
  },
  actions: {
    flexDirection: 'row',
    gap: 12,
    paddingVertical: 16,
  },
  button: {
    flex: 1,
    height: 48,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  notebook: {
    borderWidth: 1,
    borderColor: '#E6E4DE',
  },
  student360: {
    backgroundColor: '#1F1E1C',
  },
} satisfies Record<string, ViewStyle | TextStyle>;
