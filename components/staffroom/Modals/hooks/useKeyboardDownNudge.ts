import { useEffect, useState } from 'react';
import { Keyboard, Platform, type ViewStyle } from 'react-native';

const DEFAULT_NUDGE = 72;

/** Slight downward offset while the software keyboard is open. */
export function useKeyboardDownNudge(
  enabled = true,
  nudge = DEFAULT_NUDGE,
): ViewStyle | undefined {
  const [active, setActive] = useState(false);

  useEffect(() => {
    if (!enabled) {
      setActive(false);
      return;
    }

    const showEvent =
      Platform.OS === 'ios' ? 'keyboardWillShow' : 'keyboardDidShow';
    const hideEvent =
      Platform.OS === 'ios' ? 'keyboardWillHide' : 'keyboardDidHide';

    const showSub = Keyboard.addListener(showEvent, () => setActive(true));
    const hideSub = Keyboard.addListener(hideEvent, () => setActive(false));

    return () => {
      showSub.remove();
      hideSub.remove();
    };
  }, [enabled]);

  if (!active) return undefined;
  return { transform: [{ translateY: nudge }] };
}
