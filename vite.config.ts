import { resolve } from 'path'
import { defineConfig } from 'vite'
import dts from 'vite-plugin-dts'

export default defineConfig({
  build: {
    target: 'esnext',
    lib: {
      entry: resolve(__dirname, 'src/index.ts'),
      name: 'Honeycomb',
      formats: ['cjs', 'es'],
      fileName: (format) => (format === 'cjs' ? 'honeycomb-grid.cjs.js' : 'honeycomb-grid.mjs'),
    },
  },
  plugins: [dts({ tsconfigPath: 'tsconfig.build.json' })],
})
