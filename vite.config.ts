import { access, mkdir, readFile, writeFile } from 'node:fs/promises'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { runnerImport, type Plugin } from 'vite'
import { defineConfig } from 'vitest/config'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

const root = dirname(fileURLToPath(import.meta.url))

interface StaticSiteModule {
  buildStaticSite: (template: string) => { fileName: string; content: string }[]
  previewImages: () => string[]
}

/**
 * After the build, writes one HTML page per address and language with its own
 * title, description and links, plus the 404 page, the sitemap and llms.txt.
 * The texts come from the app itself (src/seo), so they never drift apart.
 * Stops the build when a page has no link preview image yet.
 */
function staticPages(): Plugin {
  let outDir = ''

  return {
    name: 'dsavision-static-pages',
    apply: 'build',
    configResolved(config) {
      outDir = resolve(config.root, config.build.outDir)
    },
    async closeBundle() {
      const { module } = await runnerImport<StaticSiteModule>(
        resolve(root, 'src/seo/staticSite.ts'),
        { configFile: false, root, logLevel: 'error' },
      )
      const template = await readFile(resolve(outDir, 'index.html'), 'utf8')

      for (const file of module.buildStaticSite(template)) {
        const target = resolve(outDir, file.fileName)
        await mkdir(dirname(target), { recursive: true })
        await writeFile(target, file.content)
      }

      const missing: string[] = []
      for (const image of module.previewImages()) {
        await access(resolve(outDir, image)).catch(() => missing.push(`public/${image}`))
      }
      if (missing.length > 0) {
        throw new Error(
          `Missing link preview images: ${missing.join(', ')}. Run pnpm generate:previews.`,
        )
      }
    },
  }
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
    staticPages(),
  ],
  test: {
    include: ['tests/**/*.test.ts'],
    setupFiles: ['tests/setup.ts'],
    restoreMocks: true,
  },
})
