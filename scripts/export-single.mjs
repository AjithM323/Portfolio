// Copies the single-file build (dist/index.html) to ../portfolio.html
// so the standalone version always matches the latest `npm run build`.
import { copyFile } from 'node:fs/promises'
import { fileURLToPath } from 'node:url'
import { dirname, resolve } from 'node:path'

const here = dirname(fileURLToPath(import.meta.url))
const source = resolve(here, '..', 'dist', 'index.html')
const target = resolve(here, '..', '..', 'portfolio.html')

await copyFile(source, target)
console.log(`Exported single-file portfolio to ${target}`)
