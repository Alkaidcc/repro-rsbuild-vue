import { defineConfig } from '@rsbuild/core';
import { pluginVue2 } from '@rsbuild/plugin-vue2';
import { pluginSass } from '@rsbuild/plugin-sass'

export default defineConfig(({ envMode }) => ({
  plugins: [
    pluginVue2({
      vueLoaderOptions: {
        compilerOptions: {
          preserveWhitespace: true,
        },
      },
    }),
    pluginSass()
  ],
  resolve: {
    alias: {
      '@': './src',
    },
  },
  source: {
    // 指定入口文件
    entry: {
      index: './src/index.js',
    },
    define: {

    },
  },
  html: {
    template: './public/index.html',
  },
  output: {
    polyfill: 'usage',
    legalComments: 'none',
    distPath: {
      image: 'assets',
      font: 'assets',
      media: 'assets',
      svg: 'assets',
      js: 'assets',
      css: 'assets',
    },
    assetPrefix: 'auto',
    sourceMap: false,
  },
}));
