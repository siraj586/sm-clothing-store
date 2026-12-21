import { describe, expect, it } from 'vitest';
import { buildProducts, categoriesOf, getPrice, isProductImage, parseImagePath, productInfo, sortByPrice, DEFAULT_PRICE } from './catalog';

describe('parseImagePath', () => {
  it('reads category and type from a typed folder', () => {
    expect(parseImagePath('../assets/all products/men/Belt/type 2/e.webp')).toEqual({
      category: 'Belt', typeLabel: 'type 2', fileName: 'e.webp',
    });
  });

  it('makes every photo its own product when there is no type folder', () => {
    expect(parseImagePath('../assets/all products/women/w-jeans/a.webp')).toMatchObject({
      category: 'w-jeans', typeLabel: 'a.webp',
    });
  });
});

describe('prices', () => {
  it('returns the category price, or the default for an unknown category', () => {
    expect(getPrice('wallet')).toBe(37.99);
    expect(getPrice('unknown')).toBe(DEFAULT_PRICE);
  });

  it('gives a listed product its own name and price', () => {
    expect(productInfo('wallet', 'type 5')).toEqual({ name: 'Slim Card Wallet', price: 44.99 });
  });

  it('falls back to the category name and price for an unlisted product', () => {
    expect(productInfo('w-jeans', 'new-photo.webp')).toEqual({ name: 'Jeans', price: 54.99 });
  });

  it('sorts products by price without changing the input', () => {
    const products = [{ id: 'hat', price: 18 }, { id: 'shoes', price: 80 }, { id: 'wallet', price: 40 }];
    expect(sortByPrice(products, 'high-to-low').map((p) => p.id)).toEqual(['shoes', 'wallet', 'hat']);
    expect(sortByPrice(products, 'low-to-high').map((p) => p.id)).toEqual(['hat', 'wallet', 'shoes']);
    expect(products.map((p) => p.id)).toEqual(['hat', 'shoes', 'wallet']);
  });
});

describe('grouping', () => {
  const images = [
    { id: 'a', category: 'hat', typeLabel: 'type 1' },
    { id: 'b', category: 'hat', typeLabel: 'type 1' },
    { id: 'c', category: 'Belt', typeLabel: 'type 1' },
  ];

  it('makes one product per category and type, keeping every photo', () => {
    const products = buildProducts(images);
    expect(products.map((p) => p.id)).toEqual(['a', 'c']);
    expect(products[0].variants.map((v) => v.id)).toEqual(['a', 'b']);
  });

  it('lists All first, then categories in order', () => {
    expect(categoriesOf(images)).toEqual(['All', 'Belt', 'hat']);
  });
});

describe('isProductImage', () => {
  it('skips the Home-only folders', () => {
    expect(isProductImage('../assets/all products/winter/a.jpg')).toBe(false);
    expect(isProductImage('../assets/all products/trending products/1.jpg')).toBe(false);
  });

  it('keeps a product whose file name mentions a season', () => {
    expect(isProductImage('../assets/all products/women/w-tanktop/casual-summer-top.webp')).toBe(true);
  });
});
