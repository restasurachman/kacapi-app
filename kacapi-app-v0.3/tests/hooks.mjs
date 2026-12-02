// Hook uji: impor JSON sebagai modul, dan ganti engine audio dengan tiruan (tests/fake-engine.mjs) agar player bisa diuji tanpa browser.
import { readFileSync } from 'node:fs';
import { fileURLToPath, pathToFileURL } from 'node:url';
export async function resolve(spec, ctx, next) {
  if (/\/audio\/engine\.js$/.test(spec)) return { url: pathToFileURL(fileURLToPath(new URL('./fake-engine.mjs', import.meta.url))).href, shortCircuit: true };
  return next(spec, ctx);
}
export async function load(url, ctx, next) {
  if (url.endsWith('.json')) return { format: 'module', source: 'export default ' + readFileSync(fileURLToPath(url), 'utf8'), shortCircuit: true };
  return next(url, ctx);
}
