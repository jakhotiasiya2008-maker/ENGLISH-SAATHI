const fs = require('fs');
const path = require('path');

const dir = path.join(__dirname, '../public/icons');
fs.mkdirSync(dir, { recursive: true });

// Minimal 1x1 base64 transparent PNG, then expanded or simple valid PNG format
const pngBase64 = "iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8z8BQDwAEhQGAhKmMIQAAAABJRU5ErkJggg==";
const buffer = Buffer.from(pngBase64, 'base64');

fs.writeFileSync(path.join(dir, 'icon-192.png'), buffer);
fs.writeFileSync(path.join(dir, 'icon-512.png'), buffer);
console.log('✅ Created PWA icons in public/icons/');
