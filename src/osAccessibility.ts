// OS accessibility flags (Lane 4l): the system reduce-motion and
// screen-reader switches, read live alongside the in-app setting.
// Tri-state on purpose: null means unread or the native query failed,
// never a guessed off, so copy and focus logic stay honest. Listeners
// keep the value current when the user flips the system switch with
// the app open; cleanup removes them on unmount.
import { useEffect, useState } from 'react';
import { AccessibilityInfo } from 'react-native';

function useAccessibilityFlag(
  query: () => Promise<boolean>,
  event: 'reduceMotionChanged' | 'screenReaderChanged',
): boolean | null {
  const [value, setValue] = useState<boolean | null>(null);
  useEffect(() => {
    let alive = true;
    query()
      .then((v) => { if (alive) setValue(v === true); })
      .catch(() => { if (alive) setValue(null); });
    const sub = AccessibilityInfo.addEventListener(event, (v: boolean) => {
      if (alive) setValue(v === true);
    });
    return () => { alive = false; sub.remove(); };
    // query/event are module-stable per hook below.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [event]);
  return value;
}

export function useOsReduceMotion(): boolean | null {
  return useAccessibilityFlag(
    () => AccessibilityInfo.isReduceMotionEnabled(),
    'reduceMotionChanged',
  );
}

export function useScreenReaderEnabled(): boolean | null {
  return useAccessibilityFlag(
    () => AccessibilityInfo.isScreenReaderEnabled(),
    'screenReaderChanged',
  );
}
