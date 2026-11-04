import { describe, expect, it } from 'vitest';
import { categoryLabel, shortCategoryLabel } from './categoryLabel';

describe('categoryLabel', () => {
  it('names women\'s categories without the folder prefix', () => {
    expect(categoryLabel('w-sport shoes')).toBe("Women's Sport Shoes");
  });

  it('fixes misspelled folder names', () => {
    expect(categoryLabel('w-shortes')).toBe("Women's Shorts");
    expect(categoryLabel('w-tanktop')).toBe("Women's Tank Top");
    expect(categoryLabel('w-t-shirt')).toBe("Women's T-Shirt");
  });

  it('capitalizes men\'s categories', () => {
    expect(categoryLabel('sunglasses')).toBe('Sunglasses');
  });

  it('has a short form for the women\'s page', () => {
    expect(shortCategoryLabel('w-hat')).toBe('Hat');
  });
});
