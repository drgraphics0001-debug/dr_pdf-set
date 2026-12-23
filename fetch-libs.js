// Runs during the build: saves the online libraries inside the app so the exe works offline.
const fs = require('fs');
const cdn = 'https://cdnjs.cloudflare.com/ajax/libs/';
const libs = {
  'tailwind.js': 'https://cdn.tailwindcss.com',
  'pdf.min.js': cdn + 'pdf.js/3.11.174/pdf.min.js',
  'pdf.worker.min.js': cdn + 'pdf.js/3.11.174/pdf.worker.min.js',
  'jspdf.umd.min.js': cdn + 'jspdf/2.5.1/jspdf.umd.min.js',
  'UTIF.js': 'https://cdn.jsdelivr.net/npm/utif@3.1.0/UTIF.js'
};

(async () => {
  fs.mkdirSync('app/vendor', { recursive: true });
  let html = fs.readFileSync('app/index.html', 'utf8');
  for (const [name, url] of Object.entries(libs)) {
    const res = await fetch(url);
    if (!res.ok) throw new Error(`Download failed (${res.status}): ${url}`);
    fs.writeFileSync('app/vendor/' + name, Buffer.from(await res.arrayBuffer()));
    html = html.split(url).join('vendor/' + name);
  }
  fs.writeFileSync('app/index.html', html);
})().catch((e) => { console.error(e); process.exit(1); });
