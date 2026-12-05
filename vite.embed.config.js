import { defineConfig } from 'vite';

export default defineConfig({
  publicDir: false,
  build: {
    outDir: '/home/antigravity/nativesequence/things-unimagined/public/museum/mote',
    emptyOutDir: true,
    lib: {
      entry: 'src/embed/MoteHomepageActors.js',
      formats: ['es'],
      fileName: () => 'mote-actors.js',
    },
    rollupOptions: {
      output: {
        inlineDynamicImports: true,
      },
    },
    minify: 'esbuild',
    target: 'es2020',
  },
});
