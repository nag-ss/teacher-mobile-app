import { Pressable, StyleSheet, Text, View, ViewStyle } from 'react-native';
import SvgLoader from '@/utils/SvgLoader';
import { modalTokens } from '@/components/class-activities/ui/modalTokens';

type ModalHeaderProps = {
  title: string;
  subtitle?: string;
  subtitleSize?: 'sm' | 'md';
  onClose?: () => void;
  closeColor?: string;
  closeSize?: number;
  style?: ViewStyle;
  gap?: number;
};

const ModalHeader = ({
  title,
  subtitle,
  subtitleSize = 'sm',
  onClose,
  closeColor = modalTokens.muted,
  closeSize = 16,
  style,
  gap = 4,
}: ModalHeaderProps) => (
  <View style={[styles.header, style]}>
    <View style={[styles.titleBlock, { gap }]}>
      <Text style={styles.title}>{title}</Text>
      {subtitle ? (
        <Text
          style={[
            styles.subtitle,
            subtitleSize === 'md' && styles.subtitleMd,
          ]}
        >
          {subtitle}
        </Text>
      ) : null}
    </View>
    {onClose ? (
      <Pressable style={styles.close} onPress={onClose} hitSlop={8}>
        <SvgLoader
          svgFilePath="timelinePopupClose"
          width={closeSize}
          height={closeSize}
          color={closeColor}
        />
      </Pressable>
    ) : null}
  </View>
);

export default ModalHeader;

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 12,
  },
  titleBlock: {
    flex: 1,
  },
  title: {
    fontSize: 20,
    lineHeight: 28,
    color: modalTokens.ink,
    fontFamily: 'Montserrat_700Bold',
    includeFontPadding: false,
  },
  subtitle: {
    fontSize: 12,
    lineHeight: 16,
    color: modalTokens.muted,
    fontFamily: 'Inter_400Regular',
    includeFontPadding: false,
  },
  subtitleMd: {
    fontSize: 14,
    lineHeight: 16,
  },
  close: {
    width: 28,
    height: 28,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
