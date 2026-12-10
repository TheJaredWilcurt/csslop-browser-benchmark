/* eslint-disable import-x/no-extraneous-dependencies */

import { fileURLToPath, URL } from 'node:url';

import vue from '@vitejs/plugin-vue';
import { defineConfig } from 'vite';
import vueDevTools from 'vite-plugin-vue-devtools';
import vueDevToolsAccessibility from 'vue-dev-tools-accessibility';

const config = defineConfig({
  base: '/csslop-browser-benchmark',
  build: {
    sourcemap: true,
    rolldownOptions: {
      output: {
        codeSplitting: {
          groups: [
            {
              test: /@vue/,
              name: 'vue'
            },
            {
              test: /node_modules\/vue-doxen/,
              name: 'vue-doxen'
            },
            {
              test: /node_modules\/vue-options-api-constants-plugin/,
              name: 'vue-options-api-constants-plugin'
            },
            {
              test: /node_modules\/real-world-css-libraries/,
              name: 'real-world-css-libraries'
            },
            {
              test: /node_modules/,
              name: 'vendors'
            },
            {
              test: /index\.js/,
              name: 'app'
            }
          ]
        }
      }
    }
  },
  plugins: [
    vue(),
    vueDevTools({
      launchEditor: 'subl'
    }),
    vueDevToolsAccessibility()
  ],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url))
    }
  }
});

export default config;
