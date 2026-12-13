import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.auramedelite.animeclash',
  appName: 'ANIME CLASH',
  webDir: 'dist',
  plugins: {
    CapacitorUpdater: {
      appReadyTimeout: 15000,
      autoDeleteFailed: true,
      autoDeletePrevious: true,
      autoUpdate: 'off',
      resetWhenUpdate: true,
      statsUrl: '',
    },
  },
  android: {
    backgroundColor: '#080a0e',
    allowMixedContent: false,
  },
  server: {
    androidScheme: 'https',
  },
};

export default config;
