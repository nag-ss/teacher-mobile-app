import { useCallback, useRef, useState } from 'react';
import { Dimensions, type View as RNView } from 'react-native';

const EDGE_PAD = 16;
const OVERLAP = 16;

export type MenuPos = {
  top: number;
  left: number;
};

/** Positions a menu below-right of an anchor, clamped to the screen. */
export function useAnchorMenu<TKey extends string | number>() {
  const [activeKey, setActiveKey] = useState<TKey | null>(null);
  const [menuPos, setMenuPos] = useState<MenuPos>({ top: 0, left: 0 });
  const anchorsRef = useRef<Partial<Record<TKey, RNView | null>>>({});

  const setAnchorRef = useCallback((key: TKey, node: RNView | null) => {
    anchorsRef.current[key] = node;
  }, []);

  const close = useCallback(() => setActiveKey(null), []);

  const open = useCallback((key: TKey, menuWidth: number) => {
    const anchor = anchorsRef.current[key];
    if (!anchor) return;

    anchor.measureInWindow((x, y, width, height) => {
      const screenWidth = Dimensions.get('window').width;
      const left = Math.min(
        Math.max(EDGE_PAD, x + width - menuWidth),
        Math.max(EDGE_PAD, screenWidth - menuWidth - EDGE_PAD),
      );

      setMenuPos({
        top: y + height - OVERLAP,
        left,
      });
      setActiveKey(key);
    });
  }, []);

  return {
    activeKey,
    menuPos,
    isOpen: activeKey != null,
    open,
    close,
    setAnchorRef,
  };
}
