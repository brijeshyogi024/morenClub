const { products } = require('./data/products');
const https = require('https');

async function validateImages() {
  const allImages = products.flatMap(p => p.images);
  const uniqueImages = [...new Set(allImages)];
  console.log(`Validating ${uniqueImages.length} unique images...`);

  const results = await Promise.all(uniqueImages.map(url => {
    return new Promise((resolve) => {
      https.get(url, (res) => {
        resolve({ url, status: res.statusCode });
      }).on('error', (e) => {
        resolve({ url, status: 'error' });
      });
    });
  }));

  const broken = results.filter(r => r.status !== 200);
  if (broken.length > 0) {
    console.log('Broken images found:');
    broken.forEach(b => console.log(`${b.url} - Status: ${b.status}`));
  } else {
    console.log('All images are valid! ✓');
  }
}

validateImages();
