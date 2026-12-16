import { defineConfig } from 'vite'
import tailwindcss from '@tailwindcss/vite'
import { viteSingleFile } from 'vite-plugin-singlefile'
import { rm } from 'node:fs/promises'
import { resolve } from 'node:path'

const removeAdminFromBuildOutput = () => {
  let adminPath

  return {
    name: 'remove-admin-from-build-output',
    apply: 'build',
    configResolved(config) {
      adminPath = resolve(config.root, config.build.outDir, 'admin.html')
    },
    async closeBundle() {
      await rm(adminPath, { force: true })
    },
  }
}

export default defineConfig({
  plugins: [tailwindcss(), viteSingleFile(), removeAdminFromBuildOutput()],
  build: {
    outDir: 'docs',
  },
})
