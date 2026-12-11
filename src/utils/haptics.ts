let globalHapticsEnabled = true;

export function setHapticsEnabled(enabled: boolean): void {
  globalHapticsEnabled = enabled;
}

export function triggerHaptic(
  pattern: 'light' | 'medium' | 'heavy' | 'success' | 'error' | 'reveal',
  enabled: boolean = globalHapticsEnabled
): void {
  if (!enabled || typeof navigator === 'undefined' || typeof navigator.vibrate !== 'function') {
    return;
  }
  try {
    switch (pattern) {
      case 'light':
        navigator.vibrate(25);
        break;
      case 'medium':
        navigator.vibrate(45);
        break;
      case 'heavy':
        navigator.vibrate(75);
        break;
      case 'reveal':
        navigator.vibrate([35, 40, 80]);
        break;
      case 'success':
        navigator.vibrate([45, 40, 75]);
        break;
      case 'error':
        navigator.vibrate([80, 50, 80]);
        break;
    }
  } catch {
    // Ignore on unsupported browsers
  }
}
