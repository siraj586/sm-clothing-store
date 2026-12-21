import { describe, expect, it } from 'vitest';
import { buildProducts, categoriesOf, getPrice, parseImagePath, sortByPrice, DEFAULT_PRICE } from './catalog';

describe('parseImagePath', () => {
  it('reads category and type from a typed folder', () => {
    expect(parseImagePath('../assets/all products/men/Belt/type 2/e.webp')).toEqual({
      category: 'Belt', typeLabel: 'type 2', fileName: 'e.webp',
    });
  });

  it('uses the folder as category when there is no type folder', () => {
    expect(parseImagePath('../assets/all products/women/w-jeans/a.webp')).toMatchObject({
      category: 'w-jeans', typeLabel: 'type 1',
    });
  });
});

describe('prices', () => {
  it('returns the category price, or the default for an unknown category', () => {
    expect(getPrice('wallet')).toBe(37.99);
    expect(getPrice('unknown')).toBe(DEFAULT_PRICE);
  });

  it('sorts products by price without changing the input', () => {
    const products = [{ category: 'hat' }, { category: 'shoes' }, { category: 'wallet' }];
    expect(sortByPrice(products, 'high-to-low').map((p) => p.category)).toEqual(['shoes', 'wallet', 'hat']);
    expect(sortByPrice(products, 'low-to-high').map((p) => p.category)).toEqual(['hat', 'wallet', 'shoes']);
    expect(products.map((p) => p.category)).toEqual(['hat', 'shoes', 'wallet']);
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
