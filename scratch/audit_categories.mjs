import { products } from '../data/products.js';

products.forEach(p => {
    if (p.category === 'men' && (p.subCategory === 'sneakers' || p.name.toLowerCase().includes('sneaker'))) {
        console.log(`Potential cross-category product found: ${p.id} - ${p.name} (Cat: ${p.category}, Sub: ${p.subCategory})`);
    }
    if (p.category === 'women' && (p.subCategory === 'sneakers' || p.name.toLowerCase().includes('sneaker'))) {
        console.log(`Potential cross-category product found: ${p.id} - ${p.name} (Cat: ${p.category}, Sub: ${p.subCategory})`);
    }
});
