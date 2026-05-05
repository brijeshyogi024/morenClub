import { products } from '../data/products.js';
import https from 'https';

async function validateImages() {
  const allImages = products.flatMap(p => p.images);
  const uniqueImages = [...new Set(allImages)];
  console.log(`Validating ${uniqueImages.length} unique images...`);

  const results = [];
  for (const url of uniqueImages) {
    const status = await new Promise((resolve) => {
      https.get(url, (res) => {
        resolve(res.statusCode);
      }).on('error', () => {
        resolve('error');
      });
    });
    results.push({ url, status });
    process.stdout.write(status === 200 ? '.' : 'F');
  }
  console.log('\n');

  const broken = results.filter(r => r.status !== 200);
  if (broken.length > 0) {
    console.log('Broken images found:');
    broken.forEach(b => console.log(`${b.url} - Status: ${b.status}`));
  } else {
    console.log('All images are valid! ✓');
  }
}

validateImages();
