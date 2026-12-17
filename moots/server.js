const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');

const root = __dirname;
const imageDir = path.join(root, 'images', 'Genshin Impact');
const treeImageDir = path.join(root, 'images', 'TREE of SAVIOR');
const host = process.env.HOST || '127.0.0.1';
const port = Number(process.env.PORT || 8080);
const types = {
  '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8', '.json': 'application/json; charset=utf-8',
  '.png': 'image/png', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg',
  '.webp': 'image/webp', '.gif': 'image/gif', '.apng': 'image/apng',
  '.avif': 'image/avif', '.bmp': 'image/bmp', '.ico': 'image/x-icon', '.svg': 'image/svg+xml'
};
const allowedImages = /\.(png|apng|jpe?g|webp|gif|avif|bmp|ico|svg)$/i;
const treeCategoryOrder = ['Cleric Tree', 'Swordsman Tree', 'Wizard Tree', 'Archer Tree', 'Scout Tree', 'ETC'];

async function listTreeImages(directory = treeImageDir) {
  const entries = await fs.promises.readdir(directory, { withFileTypes: true });
  const images = [];
  for (const entry of entries) {
    const absolute = path.join(directory, entry.name);
    if (entry.isDirectory()) {
      images.push(...await listTreeImages(absolute));
    } else if (entry.isFile() && allowedImages.test(entry.name)) {
      const relative = path.relative(treeImageDir, absolute);
      const pathParts = relative.split(path.sep);
      const category = pathParts.length > 1 ? pathParts.slice(0, -1).join('/') : 'Other';
      images.push({
        name: entry.name,
        category,
        path: pathParts.join('/'),
        url: `images/TREE%20of%20SAVIOR/${pathParts.map(encodeURIComponent).join('/')}`
      });
    }
  }
  const categoryRank = new Map(treeCategoryOrder.map((category, index) => [category, index]));
  for (const image of images) {
    if (!categoryRank.has(image.category)) categoryRank.set(image.category, categoryRank.size);
  }
  return images.sort((a, b) => categoryRank.get(a.category) - categoryRank.get(b.category) || a.name.localeCompare(b.name));
}

const genshinCategoryOrder = ['Travelers', 'Mondstadt', 'Liyue', 'Inazuma', 'Sumeru', 'Fontaine', 'Natlan', 'Nod-Krai', 'Snezhnaya'];
async function listGenshinImages(directory = imageDir) {
  const entries = await fs.promises.readdir(directory, { withFileTypes: true });
  const images = [];
  for (const entry of entries) {
    const absolute = path.join(directory, entry.name);
    if (entry.isDirectory()) {
      images.push(...await listGenshinImages(absolute));
    } else if (entry.isFile() && allowedImages.test(entry.name)) {
      const relative = path.relative(imageDir, absolute);
      const parts = relative.split(path.sep);
      images.push({
        category: parts.length > 1 ? parts[0] : 'ETC',
        name: entry.name,
        path: parts.join('/'),
        url: `images/Genshin%20Impact/${parts.map(encodeURIComponent).join('/')}`
      });
    }
  }
  const order = new Map(genshinCategoryOrder.map((category, index) => [category, index]));
  return images.sort((a, b) => (order.get(a.category) ?? 99) - (order.get(b.category) ?? 99) || a.category.localeCompare(b.category) || a.name.localeCompare(b.name));
}

function send(res, status, body, type = 'text/plain; charset=utf-8') {
  res.writeHead(status, { 'Content-Type': type, 'X-Content-Type-Options': 'nosniff' });
  res.end(body);
}

http.createServer((req, res) => {
  let pathname;
  try { pathname = decodeURIComponent(new URL(req.url, `http://${req.headers.host || 'localhost'}`).pathname); }
  catch { return send(res, 400, '잘못된 요청입니다.'); }

  if (pathname === '/api/tree-images') {
    listTreeImages().then(images => send(res, 200, JSON.stringify({ images }), 'application/json; charset=utf-8'))
      .catch(() => send(res, 500, 'TREE of SAVIOR 이미지 폴더를 읽을 수 없습니다.'));
    return;
  }

  if (pathname === '/api/genshin-images') {
    listGenshinImages().then(images => send(res, 200, JSON.stringify({ images }), 'application/json; charset=utf-8'))
      .catch(() => send(res, 500, '이미지 폴더를 읽을 수 없습니다.'));
    return;
  }

  const treeImagePrefix = '/images/TREE of SAVIOR/';
  if (pathname.startsWith(treeImagePrefix)) {
    const relative = pathname.slice(treeImagePrefix.length).split('/').join(path.sep);
    const file = path.resolve(treeImageDir, relative);
    if (!relative || !file.startsWith(treeImageDir + path.sep) || !allowedImages.test(file)) return send(res, 404, '이미지를 찾을 수 없습니다.');
    fs.stat(file, (error, stat) => {
      if (error || !stat.isFile()) return send(res, 404, '이미지를 찾을 수 없습니다.');
      res.writeHead(200, { 'Content-Type': types[path.extname(file).toLowerCase()] || 'application/octet-stream', 'Content-Length': stat.size, 'X-Content-Type-Options': 'nosniff', 'Cache-Control': 'no-cache' });
      fs.createReadStream(file).pipe(res);
    });
    return;
  }

  const imagePrefix = '/images/Genshin Impact/';
  if (pathname.startsWith(imagePrefix)) {
    const relative = pathname.slice(imagePrefix.length).split('/').join(path.sep);
    const file = path.resolve(imageDir, relative);
    if (!relative || !file.startsWith(imageDir + path.sep) || !allowedImages.test(file)) return send(res, 404, '이미지를 찾을 수 없습니다.');
    fs.stat(file, (error, stat) => {
      if (error || !stat.isFile()) return send(res, 404, '이미지를 찾을 수 없습니다.');
      res.writeHead(200, { 'Content-Type': types[path.extname(file).toLowerCase()] || 'application/octet-stream', 'Content-Length': stat.size, 'X-Content-Type-Options': 'nosniff', 'Cache-Control': 'no-cache' });
      fs.createReadStream(file).pipe(res);
    });
    return;
  }

  const relative = pathname === '/' ? 'index.html' : pathname.replace(/^\//, '');
  if (!['index.html', 'app.js', 'style.css', 'diagnostics.js', 'html-to-image.min.js', 'genshin-manifest.js', 'tree-of-savior-manifest.js', 'existing-templates-manifest.js'].includes(relative)) return send(res, 404, '페이지를 찾을 수 없습니다.');
  const file = path.join(root, relative);
  fs.stat(file, (error, stat) => {
    if (error || !stat.isFile()) return send(res, 404, '페이지를 찾을 수 없습니다.');
    res.writeHead(200, { 'Content-Type': types[path.extname(file).toLowerCase()] || 'application/octet-stream', 'Content-Length': stat.size, 'X-Content-Type-Options': 'nosniff' });
    fs.createReadStream(file).pipe(res);
  });
}).listen(port, host, () => console.log(`프로필 꾸미기 앱: http://${host}:${port}`));
