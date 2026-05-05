import { products } from '../data/products.js';

const imageMap = {};
const nameMap = {};
const idMap = {};

products.forEach(p => {
    if (idMap[p.id]) console.log(`Duplicate ID: ${p.id}`);
    idMap[p.id] = true;

    if (nameMap[p.name]) console.log(`Duplicate Name: ${p.name}`);
    nameMap[p.name] = true;

    p.images.forEach(img => {
        if (imageMap[img]) console.log(`Duplicate Image for ${p.id}: ${img}`);
        imageMap[img] = true;
    });
});

console.log('Audit complete.');
