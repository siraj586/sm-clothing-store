import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FaShoppingBag, FaHeart } from 'react-icons/fa';
import { useShop } from '../context/ShopContext';
import { toCartItem } from '../utils/catalog';

// كارد المنتج بصفحات All Products و Men و Women، حتى يكون شكلو واحد بكل محل
const CatalogCard = ({ product, index = 0 }) => {
  const { addToCart, toggleFavorite, isFavorite, isInCart } = useShop();
  const cartItem = toCartItem(product);
  const inCart = isInCart(product.id);
  const isFav = isFavorite(product.id);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay: Math.min(index, 12) * 0.03 }}
      className="rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition-shadow duration-300 bg-white dark:bg-gray-800"
    >
      <div className="relative overflow-hidden">
        <Link to={`/product/${encodeURIComponent(product.id)}`} className="block" aria-label={`View ${product.name}`}>
          <img
            src={product.src}
            alt={product.name}
            loading="lazy"
            className="w-full h-48 sm:h-64 object-cover hover:scale-105 transition-transform duration-500"
          />
        </Link>
        {product.variants?.length > 1 && (
          <span className="absolute bottom-2 right-2 bg-black/70 text-white text-xs px-2 py-0.5 rounded-full">
            {product.variants.length} colors
          </span>
        )}
      </div>

      <div className="p-3 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <div className="min-w-0">
          <p className="text-sm font-medium text-gray-700 dark:text-gray-200 truncate">{product.name}</p>
          <p className="text-sm font-bold text-gray-900 dark:text-gray-100 mt-0.5">${product.price.toFixed(2)}</p>
        </div>

        <div className="flex shrink-0 gap-2">
          <button
            type="button"
            onClick={() => addToCart(cartItem)}
            aria-label={`Add ${product.name} to cart`}
            className={`p-2.5 rounded-md border transition-colors ${
              inCart
                ? 'bg-black text-white border-black dark:bg-white dark:text-black'
                : 'border-gray-300 text-gray-600 hover:border-black dark:border-gray-600 dark:text-gray-300'
            }`}
          >
            <FaShoppingBag size={15} />
          </button>
          <button
            type="button"
            onClick={() => toggleFavorite(cartItem)}
            aria-label={isFav ? `Remove ${product.name} from favorites` : `Save ${product.name} to favorites`}
            aria-pressed={isFav}
            className="p-2.5 rounded-md border border-gray-300 hover:border-accent dark:border-gray-600 transition-colors"
          >
            <FaHeart size={15} className={isFav ? 'text-accent-dark dark:text-accent' : 'text-gray-400 dark:text-gray-300'} />
          </button>
        </div>
      </div>
    </motion.div>
  );
};

export default CatalogCard;
