// Monta public/FastPlayer_15.apk a partir das partes base64 no GitHub (apk-parts/).
// Chamado pelo next.config.ts no inicio do build, para o export estatico copiar
// o APK para out/ junto com o resto de public/. Tambem roda manual: node scripts/montar-apk.js
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');
const os = require('os');
const raiz = path.join(__dirname, '..');
const destino = path.join(raiz, 'public', 'FastPlayer_15.apk');
const TAMANHO = 48849665;
const SHA = 'a0b664e50ea0f7213047e097097cd99268736c344a0722e2a3d36bff4ec297da';
function montarApk() {
  if (fs.existsSync(destino) && fs.statSync(destino).size === TAMANHO) return destino;
  let dir = process.env.APK_PARTS_DIR || path.join(raiz, 'apk-parts');
  // Tira as partes (65 MB de base64) da raiz antes do Next escanear o projeto:
  // com elas na raiz o build do Pages falha apos ~8 min. Mover e instantaneo.
  if (!process.env.APK_PARTS_DIR && fs.existsSync(dir)) {
    const fora = path.join(os.tmpdir(), 'apk-parts-fastplayer');
    try { fs.rmSync(fora, { recursive: true, force: true }); fs.renameSync(dir, fora); dir = fora; } catch (e) { console.warn('Nao moveu apk-parts:', e.message); }
  }
  const partes = fs.readdirSync(dir).filter(f => f.endsWith('.b64')).sort();
  if (!partes.length) throw new Error('Nenhuma parte do APK encontrada em apk-parts/');
  const apk = Buffer.from(partes.map(f => fs.readFileSync(path.join(dir, f), 'utf8').trim()).join(''), 'base64');
  const sha = crypto.createHash('sha256').update(apk).digest('hex');
  if (sha !== SHA) throw new Error('Hash do APK nao confere: ' + sha);
  const tmp = destino + '.tmp-' + process.pid;
  fs.writeFileSync(tmp, apk);
  fs.renameSync(tmp, destino);
  console.log('FastPlayer_15.apk montado em public/,', apk.length, 'bytes, sha256 ok');
  return destino;
}
if (require.main === module) montarApk();
module.exports = { montarApk };
