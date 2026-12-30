// Pack the static production build into one HTML file for a local preview.
import { readFileSync, mkdirSync, writeFileSync } from 'node:fs'

const read = file => readFileSync('dist/' + file, 'utf8')
const data = (file, type) =>
  'data:' + type + ';base64,' + readFileSync('dist/' + file).toString('base64')

const html = read('index.html')
  .replace(/<script type="module" crossorigin src="([^"]+)"><\/script>/,
    (_, file) => '<script type="module">' + read(file) + '</script>')
  .replace(/<link rel="stylesheet" crossorigin href="([^"]+)">/, (_, file) => {
    const css = read(file).replace(/url\(\.\/([\w.-]+\.woff2)\)/g,
      (_, font) => 'url(' + data('assets/' + font, 'font/woff2') + ')')
    return '<style>' + css + '</style>'
  })
  .replaceAll(/\.\/assets\/[\w-]+\.png/g, file => data(file, 'image/png'))
  .replaceAll(/\.\/assets\/[\w-]+\.svg/g, file => data(file, 'image/svg+xml'))
  .replace('./lakhvir-resume.pdf', () => data('lakhvir-resume.pdf', 'application/pdf'))

mkdirSync('offline', { recursive: true })
writeFileSync('offline/Lakhvir-Singh.html', html + '\n<!--\n' + read('font-licenses.txt') + '\n-->')

