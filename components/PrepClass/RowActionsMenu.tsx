import React from 'react';
import { Modal, Pressable, StyleSheet, Text, View } from 'react-native';
import SvgLoader from '@/utils/SvgLoader';
import { type MenuPos } from '@/components/staffroom/hooks/useAnchorMenu';

export const ROW_MENU_WIDTH = 256;
export const ROW_MENU_HEIGHT = 114;

type Props = {
  visible: boolean;
  position: MenuPos;
  /** First option: documents are viewed, everything else is edited. */
  primaryAction: 'edit' | 'view';
  canUsePrimary: boolean;
  canDelete: boolean;
  onClose: () => void;
  onPrimary: () => void;
  onDelete: () => void;
};

const PRIMARY_UI = {
  edit: { label: 'Edit', icon: 'editPen' },
  view: { label: 'View', icon: 'eye' },
} as const;

/** Edit (or View) / Delete menu for a Prep Class row. Matches the lecture menu in Plan. */
const RowActionsMenu = ({
  visible,
  position,
  primaryAction,
  canUsePrimary,
  canDelete,
  onClose,
  onPrimary,
  onDelete,
}: Props) => (
  <Modal
    transparent
    visible={visible}
    animationType="none"
    onRequestClose={onClose}
  >
    <Pressable style={StyleSheet.absoluteFill} onPress={onClose} />
    <View style={[styles.menu, position]}>
      <Pressable
        style={({ pressed }) => [styles.item, pressed && styles.itemPressed]}
        disabled={!canUsePrimary}
        onPress={onPrimary}
      >
        <SvgLoader
          svgFilePath={PRIMARY_UI[primaryAction].icon}
          width={20}
          height={20}
          color={canUsePrimary ? undefined : '#B5B2AA'}
        />
        <Text style={[styles.text, !canUsePrimary && styles.textDisabled]}>
          {PRIMARY_UI[primaryAction].label}
        </Text>
      </Pressable>
      <Pressable
        style={({ pressed }) => [styles.item, pressed && styles.itemPressed]}
        disabled={!canDelete}
        onPress={onDelete}
      >
        <SvgLoader
          svgFilePath="bin"
          width={20}
          height={20}
          color={canDelete ? undefined : '#B5B2AA'}
        />
        <Text
          style={[
            styles.text,
            styles.textDanger,
            !canDelete && styles.textDisabled,
          ]}
        >
          Delete
        </Text>
      </Pressable>
    </View>
  </Modal>
);

const styles = StyleSheet.create({
  menu: {
    position: 'absolute',
    width: ROW_MENU_WIDTH,
    height: ROW_MENU_HEIGHT,
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 16,
    justifyContent: 'center',
    gap: 4,
    shadowColor: '#1F1E1C',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.08,
    shadowRadius: 12,
    elevation: 8,
  },
  item: {
    height: 40,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingHorizontal: 12,
    borderRadius: 12,
  },
  itemPressed: {
    backgroundColor: '#F6F5F1',
  },
  text: {
    flex: 1,
    fontSize: 14,
    lineHeight: 20,
    color: '#1F1E1C',
    fontFamily: 'Inter_400Regular',
    includeFontPadding: false,
  },
  textDanger: {
    color: '#9E2F25',
  },
  textDisabled: {
    color: '#B5B2AA',
  },
});

export default RowActionsMenu;
