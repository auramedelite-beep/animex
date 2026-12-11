import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.auramedelite.animeclash',
  appName: 'ANIME CLASH',
  webDir: 'dist',
  android: {
    backgroundColor: '#080a0e',
    allowMixedContent: false,
  },
  server: {
    androidScheme: 'https',
  },
};

export default config;
