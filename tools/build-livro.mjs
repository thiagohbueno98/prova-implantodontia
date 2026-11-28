// Gera a parte PRIVADA do site (figuras e trechos do livro), cifrada com senha.
//
// O conteúdo do livro NÃO fica no repositório: ele mora numa pasta local
// (ex.: ../livro-privado, com manifest.json + fig/*.jpg). Este script lê essa
// pasta e grava em assets/livro/ apenas arquivos cifrados (AES-256-GCM, chave
// derivada da senha com PBKDF2-SHA256). Sem a senha, os .bin são ilegíveis.
//
// uso:  LIVRO_SENHA='...' node tools/build-livro.mjs ../livro-privado
import fs from 'fs';
import path from 'path';
import { webcrypto as crypto } from 'crypto';
import { fileURLToPath } from 'url';

const src = process.argv[2];
const senha = process.env.LIVRO_SENHA;
if (!src || !senha) { console.error('uso: LIVRO_SENHA=... node tools/build-livro.mjs <pasta-privada>'); process.exit(1); }
const out = path.join(path.dirname(fileURLToPath(import.meta.url)), '..', 'assets', 'livro');
const ITER = 250000;

const b64 = buf => Buffer.from(buf).toString('base64');
const salt = crypto.getRandomValues(new Uint8Array(16));
const base = await crypto.subtle.importKey('raw', new TextEncoder().encode(senha), 'PBKDF2', false, ['deriveKey']);
const key = await crypto.subtle.deriveKey({ name: 'PBKDF2', salt, iterations: ITER, hash: 'SHA-256' }, base, { name: 'AES-GCM', length: 256 }, false, ['encrypt']);
async function seal(bytes) {
  const iv = crypto.getRandomValues(new Uint8Array(12));
  const ct = new Uint8Array(await crypto.subtle.encrypt({ name: 'AES-GCM', iv }, key, bytes));
  const o = new Uint8Array(12 + ct.length); o.set(iv); o.set(ct, 12); return o;
}

const man = JSON.parse(fs.readFileSync(path.join(src, 'manifest.json'), 'utf8'));
fs.rmSync(out, { recursive: true, force: true });
fs.mkdirSync(out, { recursive: true });

// cada imagem vira um .bin com nome aleatório (o nome não revela página nem figura)
const ids = {};
let n = 0, bytes = 0;
for (const items of Object.values(man.temas)) for (const it of items) for (const im of it.imgs || []) {
  if (ids[im]) continue;
  const id = Buffer.from(crypto.getRandomValues(new Uint8Array(8))).toString('hex');
  const sealed = await seal(fs.readFileSync(path.join(src, 'fig', im + '.jpg')));
  fs.writeFileSync(path.join(out, id + '.bin'), sealed);
  ids[im] = id; n++; bytes += sealed.length;
}
const data = { fonte: man.fonte, temas: {} };
for (const [t, items] of Object.entries(man.temas))
  data.temas[t] = items.map(it => ({ ...it, imgs: (it.imgs || []).map(i => ids[i]) }));
fs.writeFileSync(path.join(out, 'data.bin'), await seal(new TextEncoder().encode(JSON.stringify(data))));
fs.writeFileSync(path.join(out, 'meta.json'), JSON.stringify({ v: 1, salt: b64(salt), iter: ITER }));
console.log(`ok: ${n} imagens cifradas (${(bytes / 1024 / 1024).toFixed(1)} MB) + data.bin em ${out}`);
