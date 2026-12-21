// الكتالوج كلو بمحل واحد: الصور، الفئات، الأسعار والوصف
// كل صفحة بتاخد منو بدل ما يكون عندها نسخة خاصة فيها
import { shortCategoryLabel } from './categoryLabel';
import { PRODUCTS } from './products';

// المسارات نسبةً لهالملف، وهي نفسها اللي كانت بالصفحات، فالـ id القديم بالسلة والروابط بيضل شغّال
const imageModules = import.meta.glob('../assets/all products/**/*.{webp,jpg,jpeg,png}', {
  eager: true,
  import: 'default',
});

// مجلدات مش منتجات، صورها للصفحة الرئيسية بس
const EXCLUDED = ['trending products', 'new arrivals', 'summer', 'winter'];

export const DEFAULT_PRICE = 44.99;

// سعر الفئة بيستعمل بس للمنتج اللي ما إلو سعر بـ products.js
export const priceByCategory = {
  // men
  bag: 49.99, Belt: 24.99, hat: 18.99, shirt: 44.99, shoes: 79.99,
  shorts: 34.99, sunglasses: 28.99, 't-shirt': 24.99, 'tank top': 22.99, wallet: 37.99,
  // women
  'w-hat': 22.99, 'w-jeans': 54.99, 'w-pants': 49.99, 'w-shoes': 69.99,
  'w-shortes': 32.99, 'w-sport shoes': 79.99, 'w-sweater': 58.99,
  'w-t-shirt': 28.99, 'w-tanktop': 24.99,
};

export const getPrice = (category) => priceByCategory[category] ?? DEFAULT_PRICE;

const descriptionByCategory = {
  bag: 'Crafted from premium materials, this bag combines style and functionality.',
  Belt: 'A classic belt made from genuine leather. Adjustable and versatile.',
  hat: 'A stylish hat designed for comfort and protection.',
  shirt: 'A breathable linen shirt that keeps you cool and sharp on warm days.',
  shoes: 'Step up your style with these premium shoes. Designed for all-day comfort.',
  shorts: 'Lightweight and comfortable shorts perfect for warm weather.',
  sunglasses: 'Protect your eyes in style with UV-400 polarized lenses.',
  't-shirt': 'A soft cotton tee with a relaxed fit for everyday wear.',
  'tank top': 'A versatile tank top made from soft cotton blend.',
  wallet: 'A slim functional wallet with multiple card slots. Made from premium leather.',
  'w-hat': 'A chic women\'s hat that blends style and comfort effortlessly.',
  'w-jeans': 'Perfectly fitted women\'s jeans crafted for everyday elegance.',
  'w-pants': 'Stylish and comfortable pants for the modern woman.',
  'w-shoes': 'Elegant women\'s shoes designed for style and all-day comfort.',
  'w-shortes': 'Trendy women\'s shorts perfect for warm sunny days.',
  'w-sport shoes': 'Performance sport shoes built for active women.',
  'w-sweater': 'A cozy premium knit sweater for cool days.',
  'w-t-shirt': 'Soft and breathable women\'s t-shirt for everyday wear.',
  'w-tanktop': 'A lightweight tank top perfect for layering or wearing alone.',
};

export const getDescription = (category) =>
  descriptionByCategory[category] ?? 'A premium quality product for the modern lifestyle.';

// مثال: ../assets/all products/men/Belt/type 1/1.webp ← category "Belt" و type "type 1"
// كل صور الـ type الواحد هي نفس المنتج بألوان أو زوايا مختلفة
// ولو ما في مجلد type: ../assets/all products/women/w-jeans/a.webp ← category "w-jeans"،
// وهون كل صورة منتج لحالو، فاسم الصورة هو الـ type تبعها
export const parseImagePath = (path) => {
  const parts = path.split('/');
  const fileName = parts[parts.length - 1];
  const typeFolder = parts[parts.length - 2];
  const catFolder = parts[parts.length - 3];
  const isTyped = /^t[yu]pe\s*\d+$/i.test(typeFolder);
  return {
    category: isTyped ? catFolder : typeFolder,
    typeLabel: isTyped ? typeFolder : fileName,
    fileName,
  };
};

// الاسم والسعر من products.js، ولو المنتج مش هونيك منرجع لاسم الفئة وسعرها
export const productInfo = (category, typeLabel) => ({
  name: shortCategoryLabel(category),
  price: getPrice(category),
  ...PRODUCTS[`${category}/${typeLabel}`],
});

// منفحص أول مجلد بعد "all products" بس، لأن في صور بإسمها كلمة "summer"
export const isProductImage = (path) => {
  const topFolder = path.split('/all products/')[1]?.split('/')[0].toLowerCase();
  return !EXCLUDED.includes(topFolder);
};

export const allImages = Object.entries(imageModules)
  .filter(([path]) => isProductImage(path))
  .map(([path, src]) => {
    const parsed = parseImagePath(path);
    return { id: path, src, path, ...parsed, ...productInfo(parsed.category, parsed.typeLabel) };
  });

export const menImages = allImages.filter((img) => img.path.includes('/men/'));
export const womenImages = allImages.filter((img) => img.path.includes('/women/'));

// لكل (category + type) كارد واحد، صورته أول صورة، وباقي الصور variants
export const buildProducts = (images) => {
  const map = new Map();
  for (const img of images) {
    const key = `${img.category}|||${img.typeLabel}`;
    if (!map.has(key)) map.set(key, { ...img, variants: [] });
    map.get(key).variants.push(img);
  }
  return Array.from(map.values());
};

// "All" أول شي وبعدين الفئات بالترتيب
export const categoriesOf = (images) =>
  ['All', ...[...new Set(images.map((img) => img.category))].sort((a, b) => a.localeCompare(b))];

export const ALL_CATEGORIES = categoriesOf(allImages).slice(1);

export const sortByPrice = (products, sortOrder) => {
  if (sortOrder === 'high-to-low') return [...products].sort((a, b) => b.price - a.price);
  if (sortOrder === 'low-to-high') return [...products].sort((a, b) => a.price - b.price);
  return products;
};

// اللي بينحفظ بالسلة والمفضلة من كارد المنتج
export const toCartItem = (product) => ({
  id: product.id,
  src: product.src,
  category: product.category,
  name: product.name,
  price: product.price,
});
