import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import path from 'path';

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: [
      {
        find: /^container:\/\/\/mnt\/data\/src\/assets\/(.*)$/,
        replacement: path.resolve(__dirname, 'assets') + '/$1',
      },
    ],
  },
});
