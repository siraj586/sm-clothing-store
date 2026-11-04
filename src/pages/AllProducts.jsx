import { useSearchParams, useNavigate, Link } from "react-router-dom";
import { categoryLabel } from "../utils/categoryLabel";
import { useState, useMemo } from "react";
import { FaShoppingBag, FaHeart } from "react-icons/fa";
import { useShop } from "../context/ShopContext";

// نجمع كل صور webp من المجلد الكامل
const webpModules = import.meta.glob("../assets/all products/**/*.webp", { eager: true });
const jpgModules  = import.meta.glob("../assets/all products/**/*.jpg",  { eager: true });
const jpegModules = import.meta.glob("../assets/all products/**/*.jpeg", { eager: true });
const pngModules  = import.meta.glob("../assets/all products/**/*.png",  { eager: true });

const allRawImages = [
  ...Object.entries(webpModules),
  ...Object.entries(jpgModules),
  ...Object.entries(jpegModules),
  ...Object.entries(pngModules),
].map(([path, mod]) => {
  const parts = path.split("/");
  // مثال path: ../assets/all products/men/Belt/type 1/1.webp
  // parts[-2] = "type 1", parts[-3] = "Belt", parts[-4] = "men"
  const fileName   = parts[parts.length - 1];
  const typeFolder = parts[parts.length - 2]; // "type 1" أو اسم الكاتيغوري مباشرة
  const catFolder  = parts[parts.length - 3]; // "Belt" أو "all products"

  // إذا الـ typeFolder بيبدأ بـ "type" أو "tupe" = هيكل جديد
  const isTyped = /^t[yu]pe\s*\d+$/i.test(typeFolder);

  const category = isTyped ? catFolder : typeFolder;
  const typeLabel = isTyped ? typeFolder : "type 1";

  return { id: path, src: mod.default, category, typeLabel, fileName, path };
});

// نستثني مجلدات مش منتجات (trending, new arrivals, summer, winter)
const EXCLUDED = ["trending products", "new arrivals", "summer", "winter", "logo-alt-light-transparent"];
const allImages = allRawImages.filter(
  (img) => !EXCLUDED.some((ex) => img.path.toLowerCase().includes(ex.toLowerCase()))
);

// نجمع: لكل (category + typeLabel) → نمثّله بأول صورة فقط في الـ Grid
function buildProducts(images) {
  const map = new Map();
  for (const img of images) {
    const key = `${img.category}|||${img.typeLabel}`;
    if (!map.has(key)) {
      map.set(key, { ...img, variants: [] });
    }
    map.get(key).variants.push(img);
  }
  return Array.from(map.values());
}

const categories = ["All", ...new Set(allImages.map((i) => i.category))].sort(
  (a, b) => (a === "All" ? -1 : b === "All" ? 1 : a.localeCompare(b))
);

const priceByCategory = {
  bag: 49.99, Belt: 24.99, hat: 18.99, shoes: 79.99,
  shorts: 34.99, sunglasses: 28.99, "tank top": 22.99, wallet: 37.99,
  // women
  "w-hat": 22.99, "w-jeans": 54.99, "w-pants": 49.99, "w-shoes": 69.99,
  "w-shortes": 32.99, "w-sport shoes": 79.99, "w-sweater": 58.99,
  "w-t-shirt": 28.99, "w-tanktop": 24.99,
};
const getPrice = (cat) => priceByCategory[cat] ?? 44.99;

// Fuzzy match helper — بيشتغل حتى لو في غلطة إملائية
const fuzzyMatch = (query, target) => {
  const q = query.toLowerCase().trim();
  const t = target.toLowerCase();
  if (!q) return true;
  if (t.includes(q)) return true;
  // levenshtein-style partial match
  let qi = 0;
  for (let ti = 0; ti < t.length && qi < q.length; ti++) {
    if (t[ti] === q[qi]) qi++;
  }
  return qi / q.length >= 0.7;
};

const categoryForSearch = (searchQuery) => {
  if (!searchQuery) return "All";
  // أول حاول exact/includes match
  const exact = categories.find(
    (cat) => cat.toLowerCase() === searchQuery.toLowerCase()
  );
  // لو ما لقى exact، جرّب fuzzy
  const fuzzy = !exact && categories.find(
    (cat) => cat !== "All" && fuzzyMatch(searchQuery, cat)
  );
  return exact || fuzzy || "All";
};

const AllProducts = () => {
  const [searchParams] = useSearchParams();
  const searchQuery = (searchParams.get("search") || "").trim();
  const [active, setActive] = useState(() => categoryForSearch(searchQuery));
  const [prevSearchQuery, setPrevSearchQuery] = useState(searchQuery);
  const [sortOrder, setSortOrder] = useState("default");
  const { addToCart, toggleFavorite, isFavorite, isInCart } = useShop();
  const navigate = useNavigate();

  // لما البحث يتغير نرجّع الفئة المناسبة، والمستخدم يقدر يغيرها بعدين
  if (searchQuery !== prevSearchQuery) {
    setPrevSearchQuery(searchQuery);
    setActive(categoryForSearch(searchQuery));
  }

  // الخطوة 1: كل المنتجات اللي بتطابق البحث، بغض النظر عن الزر المختار
  const searchResults = useMemo(
    () => allImages.filter((img) => searchQuery === "" || fuzzyMatch(searchQuery, img.category)),
    [searchQuery]
  );

  // الخطوة 2: الأزرار هي الفئات الموجودة بنتائج البحث، وبدون نتائج ما في أزرار
  const visibleCategories = useMemo(() => {
    if (searchResults.length === 0) return [];
    const resultCategories = new Set(searchResults.map((img) => img.category.toLowerCase()));
    return categories.filter((cat) => cat === "All" || resultCategories.has(cat.toLowerCase()));
  }, [searchResults]);

  // الخطوة 3: من نتائج البحث منعرض الفئة المختارة ومنرتبها
  const products = useMemo(() => {
    const filtered = searchResults.filter((img) => active === "All" || img.category === active);
    return buildProducts(filtered).sort((a, b) => {
      if (sortOrder === "high-to-low") return getPrice(b.category) - getPrice(a.category);
      if (sortOrder === "low-to-high") return getPrice(a.category) - getPrice(b.category);
      return 0;
    });
  }, [searchResults, active, sortOrder]);

  return (
    <section className="py-16 bg-white dark:bg-gray-900 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-3xl font-bold mb-8 text-center text-gray-900 dark:text-gray-100">
          All Products
        </h1>

        <div className="flex justify-start mb-4">
          <button
            type="button"
            onClick={() => navigate(-1)}
            className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-300 hover:text-black dark:hover:text-white transition-colors"
          >
            ← Back
          </button>
        </div>

        {searchQuery && (
          <p className="text-center text-gray-500 dark:text-gray-400 mb-4 text-sm">
            نتائج البحث عن:{" "}
            <span className="font-semibold text-gray-900 dark:text-gray-100">
              "{searchQuery}"
            </span>
          </p>
        )}

        {/* Filter */}
        {visibleCategories.length > 0 && (
          <div className="flex gap-2 overflow-x-auto pb-2 mb-6 scrollbar-hide -mx-4 px-4 sm:mx-0 sm:px-0 sm:flex-wrap sm:justify-center">
            {visibleCategories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActive(cat)}
                className={`flex-shrink-0 px-5 py-2 rounded-full border font-medium transition-colors duration-200 capitalize
                  ${active === cat
                    ? "bg-black text-white border-black"
                    : "bg-white text-gray-700 border-gray-300 hover:border-black dark:bg-gray-800 dark:text-gray-200 dark:border-gray-700 dark:hover:border-gray-300"
                  }`}
              >
                {cat === "All" ? cat : categoryLabel(cat)}
              </button>
            ))}
          </div>
        )}

        {/* Sort */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-6">
          <p className="text-sm text-gray-500 dark:text-gray-400">
            {products.length} products
          </p>

          {/* Sort — dropdown on mobile, buttons on desktop */}
          <div className="flex items-center gap-2">
            <span className="text-sm text-gray-600 dark:text-gray-300 hidden sm:inline">Sort by:</span>

            {/* Mobile dropdown */}
            <select
              className="sm:hidden border border-gray-300 dark:border-gray-600 rounded-full px-3 py-1.5 text-sm bg-white dark:bg-gray-800 dark:text-gray-200 outline-none"
              value={sortOrder}
              onChange={(e) => setSortOrder(e.target.value)}
            >
              <option value="default">Default</option>
              <option value="high-to-low">Price: High → Low</option>
              <option value="low-to-high">Price: Low → High</option>
            </select>

            {/* Desktop buttons */}
            <div className="hidden sm:flex items-center gap-2">
              {[
                { key: "default", label: "Default" },
                { key: "high-to-low", label: "Price: High → Low" },
                { key: "low-to-high", label: "Price: Low → High" },
              ].map((s) => (
                <button
                  key={s.key}
                  type="button"
                  onClick={() => setSortOrder(s.key)}
                  className={`px-3 py-1.5 rounded-full text-sm border transition-colors ${
                    sortOrder === s.key
                      ? "bg-black text-white border-black"
                      : "bg-white text-gray-700 border-gray-300 hover:border-black dark:bg-gray-800 dark:text-gray-200 dark:border-gray-700"
                  }`}
                >
                  {s.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        {products.length === 0 && (
          <div className="text-center text-gray-500 dark:text-gray-400 mt-20">
            <div className="text-5xl mb-4">🔍</div>
            <p className="text-xl font-semibold mb-2 text-gray-800 dark:text-gray-100">
              No results for "{searchQuery}"
            </p>
            <p className="text-sm mb-6">Double check your spelling, or try one of these:</p>
            <div className="flex flex-wrap gap-2 justify-center">
              {["bag", "shoes", "hat", "Belt", "sunglasses", "wallet"].map((s) => (
                <button
                  key={s}
                  onClick={() => navigate(`/all-products?search=${s}`)}
                  className="px-4 py-1.5 rounded-full border border-gray-300 dark:border-gray-600 text-sm hover:border-black dark:hover:border-gray-300 hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors capitalize"
                >
                  {s}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Grid — كل كارد = نوع واحد (type) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-6">
          {products.map((product) => {
            const price = getPrice(product.category);
            const isFav = isFavorite(product.id);
            const inCart = isInCart(product.id);
            const cartItem = { id: product.id, src: product.src, category: product.category, price };

            return (
              <div
                key={product.id}
                className="rounded-lg overflow-hidden shadow-sm hover:shadow-lg transition-shadow duration-300 bg-white dark:bg-gray-800"
              >
                <div className="relative">
                  <Link to={`/product/${encodeURIComponent(product.id)}`} className="block" aria-label={`View ${categoryLabel(product.category)}`}>
                    <img src={product.src} alt={categoryLabel(product.category)} loading="lazy" className="w-full h-52 sm:h-64 object-cover hover:scale-105 transition-transform duration-500" />
                  </Link>
                  {/* عدد الأنواع المتاحة */}
                  {product.variants && product.variants.length > 1 && (
                    <span className="absolute bottom-2 right-2 bg-black/70 text-white text-xs px-2 py-0.5 rounded-full">
                      {product.variants.length} photos
                    </span>
                  )}
                </div>

                <div className="p-3 flex items-center justify-between">
                  <div>
                    <span className="text-sm font-medium capitalize text-gray-600 dark:text-gray-300">
                      {categoryLabel(product.category)}
                    </span>
                    <div className="text-sm font-bold text-gray-900 dark:text-gray-100 mt-1">
                      ${price.toFixed(2)}
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => addToCart(cartItem)}
                      className={`p-2 rounded-md border transition-colors ${
                        inCart
                          ? "bg-black text-white border-black dark:bg-white dark:text-black"
                          : "border-gray-300 text-gray-600 hover:border-black dark:border-gray-600 dark:text-gray-300"
                      }`}
                      aria-label="Add to cart"
                    >
                      <FaShoppingBag size={16} />
                    </button>
                    <button
                      type="button"
                      onClick={() => toggleFavorite(cartItem)}
                      className="p-2 rounded-md border border-gray-300 hover:border-pink-400 dark:border-gray-600 transition-colors"
                      aria-label="Favorite"
                    >
                      <FaHeart
                        size={16}
                        className={isFav ? "text-pink-400" : "text-gray-400 dark:text-gray-300"}
                      />
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default AllProducts;
