import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.auramedelite.animeclash',
  appName: 'ANIME CLASH',
  webDir: 'dist',
  android: {
    backgroundColor: '#05060f',
    allowMixedContent: false,
  },
  server: {
    androidScheme: 'https',
  },
};

export default config;
