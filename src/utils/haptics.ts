export function triggerHaptic(
  pattern: 'light' | 'medium' | 'heavy' | 'success' | 'error' | 'reveal',
  enabled: boolean
): void {
  if (!enabled || typeof navigator === 'undefined' || !('vibrate' in navigator)) return;
  try {
    switch (pattern) {
      case 'light':
        navigator.vibrate(12);
        break;
      case 'medium':
        navigator.vibrate(25);
        break;
      case 'heavy':
        navigator.vibrate(45);
        break;
      case 'reveal':
        navigator.vibrate([20, 40, 60]);
        break;
      case 'success':
        navigator.vibrate([30, 35, 50]);
        break;
      case 'error':
        navigator.vibrate([60, 40, 60]);
        break;
    }
  } catch {
    // Ignore on unsupported browsers
  }
}
