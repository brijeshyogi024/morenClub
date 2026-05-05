import https from 'https';

const ids = [
  '1523381210434-271e8be1f52b',
  '1523381294911-8d38b163a3f7',
  '1534030347209-467a5b0ad3e6',
  '1515886657613-9f3515b0c78f',
  '1483985988355-763728e1935b',
  '1539109136881-3be0616acf4b',
  '1490481651871-ab68de25d43d',
  '1525966222134-fcfa99b8ae77',
  '1542291026-7eec264c27ff',
  '1549298913-319403c45ae9',
  '1600185365483-26d7a4cc7519',
  '1605348532760-6753d2c43329',
  '1606107557195-0e29a4b5b4aa'
];

async function check() {
  for (const id of ids) {
    const url = `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=800&q=80`;
    const status = await new Promise((resolve) => {
      https.get(url, (res) => resolve(res.statusCode)).on('error', () => resolve('err'));
    });
    console.log(`${id}: ${status}`);
  }
}

check();
