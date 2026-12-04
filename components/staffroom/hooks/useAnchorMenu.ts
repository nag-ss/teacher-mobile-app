import { useCallback, useRef, useState } from 'react';
import { Dimensions, type View as RNView } from 'react-native';

const EDGE_PAD = 16;
const OVERLAP = 8;

export type MenuPos = {
  top: number;
  left: number;
};

type OpenOptions = {
  menuHeight: number;
  /** Outer main white panel — used to flip the menu if it won't fit below. */
  whiteBox: RNView | null;
};

/** Places menu below-right; flips above if it would leave the white box. */
export function useAnchorMenu<TKey extends string | number>() {
  const [activeKey, setActiveKey] = useState<TKey | null>(null);
  const [menuPos, setMenuPos] = useState<MenuPos>({ top: 0, left: 0 });
  const anchorsRef = useRef<Partial<Record<TKey, RNView | null>>>({});

  const setAnchorRef = useCallback((key: TKey, node: RNView | null) => {
    anchorsRef.current[key] = node;
  }, []);

  const close = useCallback(() => setActiveKey(null), []);

  const open = useCallback(
    (key: TKey, menuWidth: number, { menuHeight, whiteBox }: OpenOptions) => {
      const anchor = anchorsRef.current[key];
      if (!anchor || !whiteBox) return;

      whiteBox.measureInWindow((_bx, boxY, _bw, boxHeight) => {
        anchor.measureInWindow((x, y, width, height) => {
          const screenWidth = Dimensions.get('window').width;
          const left = Math.min(
            Math.max(EDGE_PAD, x + width - menuWidth),
            Math.max(EDGE_PAD, screenWidth - menuWidth - EDGE_PAD),
          );

          // Simple flip: if menu bottom would pass white box bottom → open above.
          const whiteBoxBottom = boxY + boxHeight;
          const menuBottomIfBelow = y + height + menuHeight - OVERLAP;
          const openAbove = menuBottomIfBelow > whiteBoxBottom;

          setMenuPos({
            top: openAbove
              ? Math.max(EDGE_PAD, y - menuHeight + OVERLAP)
              : y + height - OVERLAP,
            left,
          });
          setActiveKey(key);
        });
      });
    },
    [],
  );

  return {
    activeKey,
    menuPos,
    isOpen: activeKey != null,
    open,
    close,
    setAnchorRef,
  };
}
