import { copyFile } from 'node:fs/promises'
import { defineConfig } from 'vite'
import react, { reactCompilerPreset } from '@vitejs/plugin-react'
import babel from '@rolldown/plugin-babel'

// https://vite.dev/config/
export default defineConfig(({ command }) => ({
  base: command === 'build' ? '/marvelUI/' : '/',
  plugins: [
    react(),
    babel({ presets: [reactCompilerPreset()] }),
    {
      name: 'github-pages-404',
      apply: 'build',
      async closeBundle() {
        await copyFile('dist/index.html', 'dist/404.html')
      }
    }
  ],
}))
