// Monta out/FastPlayer_15.apk DEPOIS do next build, a partir das partes base64 no GitHub (apk-parts/).
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');
const dir = path.join(__dirname, '..', 'apk-parts');
const partes = fs.readdirSync(dir).filter(f => f.endsWith('.b64')).sort();
if (!partes.length) throw new Error('Nenhuma parte do APK encontrada em apk-parts/');
const apk = Buffer.from(partes.map(f => fs.readFileSync(path.join(dir, f), 'utf8').trim()).join(''), 'base64');
const sha = crypto.createHash('sha256').update(apk).digest('hex');
if (sha !== 'a0b664e50ea0f7213047e097097cd99268736c344a0722e2a3d36bff4ec297da') throw new Error('Hash do APK nao confere: ' + sha);
const destino = fs.existsSync(path.join(__dirname, '..', 'out')) ? path.join(__dirname, '..', 'out') : path.join(__dirname, '..', 'public');
fs.writeFileSync(path.join(destino, 'FastPlayer_15.apk'), apk);
console.log('FastPlayer_15.apk montado em', destino, apk.length, 'bytes, sha256 ok');
