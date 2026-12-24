// Monta public/FastPlayer_15.apk a partir das partes base64 guardadas no GitHub (apk-parts/).
// Assim o APK fica hospedado no proprio GitHub e o download e direto pelo site, sem Drive.
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');
const dir = path.join(__dirname, '..', 'apk-parts');
const partes = fs.readdirSync(dir).filter(f => f.endsWith('.b64')).sort();
if (!partes.length) throw new Error('Nenhuma parte do APK encontrada em apk-parts/');
const b64 = partes.map(f => fs.readFileSync(path.join(dir, f), 'utf8').trim()).join('');
const apk = Buffer.from(b64, 'base64');
const sha = crypto.createHash('sha256').update(apk).digest('hex');
const esperado = 'a0b664e50ea0f7213047e097097cd99268736c344a0722e2a3d36bff4ec297da';
if (sha !== esperado) throw new Error('Hash do APK nao confere: ' + sha);
fs.mkdirSync(path.join(__dirname, '..', 'public'), { recursive: true });
fs.writeFileSync(path.join(__dirname, '..', 'public', 'FastPlayer_15.apk'), apk);
console.log('FastPlayer_15.apk montado:', apk.length, 'bytes, sha256 ok');
