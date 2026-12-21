// أسماء الفئات جاية من أسماء مجلدات الصور، فهون بنحوّلها لأسماء مرتبة للعرض
const WORD_FIXES = { shortes: 'Shorts', tanktop: 'Tank Top', 't-shirt': 'T-Shirt' };

const titleCase = (word) =>
  WORD_FIXES[word.toLowerCase()] ?? word.charAt(0).toUpperCase() + word.slice(1);

export const shortCategoryLabel = (category = '') =>
  category.replace(/^w-/i, '').split(' ').map(titleCase).join(' ');

export const categoryLabel = (category = '') =>
  /^w-/i.test(category) ? `Women's ${shortCategoryLabel(category)}` : shortCategoryLabel(category);

// اسم المنتج بالسلة والمفضلة والطلب. الأغراض اللي انحفظت قبل ما يصير في أسامي ما فيها name
export const itemName = (item) => item.name ?? categoryLabel(item.category);
