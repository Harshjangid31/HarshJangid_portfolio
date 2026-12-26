import path from 'node:path'

export function frontendAssets() {
  return {
    name: 'figma-frontend-import-assets',
    apply: 'build',
    config(config) {
      // Publish only the entry point and assets referenced by the application.
      return {
        publicDir: false,
        build: {
          rollupOptions: {
            input: path.resolve(config.root || '.', 'index.html'),
          },
        },
      }
    },
  }
}
