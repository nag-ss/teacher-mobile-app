import { useEffect, useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { LIVE_CLASS_REFLECT } from '@/demoData/liveMonitoringDemoData';
import ModalShell from '@/components/class-activities/ui/ModalShell';
import ModalHeader from '@/components/class-activities/ui/ModalHeader';
import ModalFooter from '@/components/class-activities/ui/ModalFooter';
import {
  OutlineButton,
  PrimaryButton,
} from '@/components/class-activities/ui/ModalButtons';
import { modalTokens } from '@/components/class-activities/ui/modalTokens';
import SvgLoader from '@/utils/SvgLoader';

const ReflectModal = ({
  visible,
  onClose,
}: {
  visible: boolean;
  onClose: () => void;
}) => {
  const [picked, setPicked] = useState<(typeof LIVE_CLASS_REFLECT.options)[number]>(
    LIVE_CLASS_REFLECT.defaultOption
  );

  useEffect(() => {
    if (visible) setPicked(LIVE_CLASS_REFLECT.defaultOption);
  }, [visible]);

  return (
    <ModalShell
      visible={visible}
      onClose={onClose}
      width={680}
      height={420}
      dismissOnBackdrop={false}
      statusBarTranslucent
    >
      <View style={styles.body}>
        <ModalHeader
          title={LIVE_CLASS_REFLECT.title}
          subtitle={LIVE_CLASS_REFLECT.meta}
          onClose={onClose}
        />
        <Text style={styles.question}>{LIVE_CLASS_REFLECT.question}</Text>
        <View style={styles.chips}>
          {LIVE_CLASS_REFLECT.options.map((option) => {
            const on = option === picked;
            return (
              <Pressable
                key={option}
                style={[styles.chip, on && styles.chipOn]}
                onPress={() => setPicked(option)}
              >
                <Text style={[styles.chipText, on && styles.chipTextOn]}>
                  {option}
                </Text>
              </Pressable>
            );
          })}
        </View>
        <Text style={styles.sections}>{LIVE_CLASS_REFLECT.sections}</Text>
        <View style={styles.banner}>
          <SvgLoader
            svgFilePath="generateIcon"
            width={12}
            height={12}
            color={modalTokens.green}
          />
          <Text style={styles.bannerText}>{LIVE_CLASS_REFLECT.prefill}</Text>
        </View>
      </View>
      <ModalFooter>
        <OutlineButton
          label={LIVE_CLASS_REFLECT.laterLabel}
          onPress={onClose}
        />
        <PrimaryButton
          label={LIVE_CLASS_REFLECT.continueLabel}
          onPress={onClose}
        />
      </ModalFooter>
    </ModalShell>
  );
};

export default ReflectModal;

const styles = StyleSheet.create({
  body: {
    flex: 1,
    paddingTop: 24,
    paddingHorizontal: 24,
  },
  question: {
    marginTop: 20,
    fontSize: 16,
    lineHeight: 22,
    color: modalTokens.ink,
    fontFamily: 'Inter_600SemiBold',
    includeFontPadding: false,
  },
  chips: {
    marginTop: 12,
    flexDirection: 'row',
    gap: 8,
  },
  chip: {
    height: 48,
    paddingHorizontal: 16,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: modalTokens.border,
    backgroundColor: modalTokens.white,
    alignItems: 'center',
    justifyContent: 'center',
  },
  chipOn: {
    backgroundColor: modalTokens.ink,
    borderColor: modalTokens.ink,
  },
  chipText: {
    fontSize: 14,
    lineHeight: 20,
    color: modalTokens.ink,
    fontFamily: 'Inter_600SemiBold',
    includeFontPadding: false,
  },
  chipTextOn: {
    color: modalTokens.white,
  },
  sections: {
    marginTop: 16,
    fontSize: 14,
    lineHeight: 20,
    color: modalTokens.muted,
    fontFamily: 'Inter_400Regular',
    includeFontPadding: false,
  },
  banner: {
    marginTop: 16,
    height: 44,
    paddingHorizontal: 16,
    borderRadius: 12,
    backgroundColor: '#E7F6EE',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  bannerText: {
    flex: 1,
    fontSize: 14,
    lineHeight: 20,
    color: '#1B5E3B',
    fontFamily: 'Inter_400Regular',
    includeFontPadding: false,
  },
});
