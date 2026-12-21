import { useState, useMemo } from "react";
import { useNavigate } from "react-router-dom";
import { shortCategoryLabel } from "../utils/categoryLabel";
import { FaVenus } from "react-icons/fa";
import { motion } from "framer-motion";
import CatalogCard from "../components/CatalogCard";
import { buildProducts, categoriesOf, sortByPrice, womenImages } from "../utils/catalog";

const displayName = shortCategoryLabel;

const categories = categoriesOf(womenImages);

const WomenProducts = () => {
  const [active, setActive] = useState("All");
  const [sortOrder, setSortOrder] = useState("default");
  const navigate = useNavigate();

  const products = useMemo(() => {
    const filtered = womenImages.filter(
      (img) => active === "All" || img.category === active
    );
    return sortByPrice(buildProducts(filtered), sortOrder);
  }, [active, sortOrder]);

  return (
    <section className="py-16 bg-white dark:bg-gray-900 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        <button
          onClick={() => navigate(-1)}
          className="flex items-center gap-2 text-sm text-gray-500 hover:text-black dark:hover:text-white transition-colors mb-6"
        >
          ← Back
        </button>

        <motion.div
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }} className="text-center mb-10"
        >
          <div className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-pink-50 dark:bg-pink-900/20 mb-4">
            <FaVenus className="text-2xl text-pink-500" />
          </div>
          <h1 className="text-4xl font-black text-gray-900 dark:text-white tracking-tight">
            Women's Collection
          </h1>
          <p className="text-gray-400 mt-2 text-sm">{products.length} products available</p>
        </motion.div>

        {/* Filter */}
        <div className="flex flex-wrap gap-2 justify-center mb-6">
          {categories.map((cat) => (
            <button key={cat} onClick={() => setActive(cat)}
              className={`px-4 py-1.5 rounded-full border text-sm font-medium transition-colors capitalize
                ${active === cat
                  ? "bg-pink-500 text-white border-pink-500"
                  : "bg-white text-gray-700 border-gray-300 hover:border-pink-400 dark:bg-gray-800 dark:text-gray-200 dark:border-gray-700"
                }`}
            >{cat === "All" ? "All" : displayName(cat)}</button>
          ))}
        </div>

        {/* Sort */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-6">
          <p className="text-sm text-gray-400">{products.length} products</p>
          <div className="flex items-center gap-2 flex-wrap">
            <span className="text-sm text-gray-500">Sort by:</span>
            {[
              { key: "default", label: "Default" },
              { key: "high-to-low", label: "Price: High → Low" },
              { key: "low-to-high", label: "Price: Low → High" },
            ].map((s) => (
              <button key={s.key} onClick={() => setSortOrder(s.key)}
                className={`px-3 py-1.5 rounded-full text-sm border transition-colors
                  ${sortOrder === s.key
                    ? "bg-pink-500 text-white border-pink-500"
                    : "bg-white text-gray-700 border-gray-300 hover:border-pink-400 dark:bg-gray-800 dark:text-gray-200 dark:border-gray-700"
                  }`}
              >{s.label}</button>
            ))}
          </div>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3 sm:gap-5">
          {products.map((product, i) => (
            <CatalogCard key={product.id} product={product} index={i} />
          ))}
        </div>

        {products.length === 0 && (
          <div className="text-center text-gray-400 mt-20">
            <p className="text-xl font-semibold">No products found</p>
          </div>
        )}
      </div>
    </section>
  );
};

export default WomenProducts;
