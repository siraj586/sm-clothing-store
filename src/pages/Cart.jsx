import { FaShoppingBag } from 'react-icons/fa';
import { useNavigate } from 'react-router-dom';
import { useShop } from '../context/ShopContext';
import { itemName } from '../utils/categoryLabel';

const Cart = () => {
  const { cartItems, removeFromCart, updateQuantity } = useShop();
  const navigate = useNavigate();

  const total = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <section className="py-16 min-h-screen bg-white dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between mb-8">
  <div className="flex items-center gap-3">
    <FaShoppingBag size={22} className="text-gray-900 dark:text-gray-100" />
    <h1 className="text-3xl font-bold text-gray-900 dark:text-gray-100">
      Cart
    </h1>
  </div>

  {/* عالموبايل في شريط تحت فيه Home و Shop، فمنخبّي هالأزرار */}
  <div className="hidden sm:flex items-center gap-2">
    <button
      type="button"
      onClick={() => navigate('/')}
      className="px-4 py-2 rounded-md border border-gray-300 hover:border-black dark:border-gray-700 dark:hover:border-gray-200 text-gray-900 dark:text-gray-100"
    >
      ← Home
    </button>
    <button
      type="button"
      onClick={() => navigate('/all-products')}
      className="px-4 py-2 rounded-md border border-gray-300 hover:border-black dark:border-gray-700 dark:hover:border-gray-200 text-gray-900 dark:text-gray-100"
    >
      Continue shopping
    </button>
  </div>
</div>

        {cartItems.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-24 text-center">
            <FaShoppingBag size={64} className="text-gray-200 dark:text-gray-700 mb-6" />
            <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-2">
              Your cart is empty
            </h2>
            <p className="text-gray-500 dark:text-gray-400 mb-8 max-w-sm">
              Looks like you haven't added anything yet. Start shopping and find something you love!
            </p>
            <button
              type="button"
              onClick={() => navigate('/all-products')}
              className="px-8 py-3 bg-black text-white rounded-full font-semibold hover:bg-gray-800 transition-colors duration-300"
            >
              Start Shopping
            </button>
          </div>
        ) : (
          <>
            <div className="grid grid-cols-1 gap-4">
              {cartItems.map((item) => (
                <div
                  key={item.id}
                  className="flex items-center gap-3 rounded-xl p-3 bg-white dark:bg-gray-800 shadow-sm"
                >
                  {/* Thumbnail */}
                  <img
                    src={item.src}
                    alt={itemName(item)}
                    className="w-20 h-20 sm:w-24 sm:h-24 object-cover rounded-lg flex-shrink-0"
                  />

                  {/* Info */}
                  <div className="flex-1 min-w-0">
                    <div className="font-semibold capitalize text-gray-900 dark:text-gray-100 text-sm truncate">
                      {itemName(item)}
                    </div>
                    {item.size && (
                      <div className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">
                        Size: <span className="font-semibold">{item.size}</span>
                      </div>
                    )}
                    <div className="text-sm font-bold text-gray-900 dark:text-gray-100 mt-1">
                      ${item.price.toFixed(2)}
                    </div>

                    {/* Quantity + Remove */}
                    <div className="flex items-center justify-between mt-2">
                      <div className="flex items-center border border-gray-300 dark:border-gray-600 rounded-lg overflow-hidden">
                        <button
                          type="button"
                          onClick={() => updateQuantity(item.id, -1)}
                          className="px-3 py-1 text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors text-base font-medium"
                        >
                          −
                        </button>
                        <span className="px-3 py-1 text-gray-900 dark:text-gray-100 font-semibold border-x border-gray-300 dark:border-gray-600 text-sm">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => updateQuantity(item.id, +1)}
                          className="px-3 py-1 text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors text-base font-medium"
                        >
                          +
                        </button>
                      </div>

                      <div className="text-right">
                        <div className="text-sm font-semibold text-gray-700 dark:text-gray-300">
                          ${(item.price * item.quantity).toFixed(2)}
                        </div>
                        <button
                          type="button"
                          onClick={() => removeFromCart(item.id)}
                          className="text-xs text-red-400 hover:text-red-600 transition-colors mt-0.5"
                        >
                          Remove
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Total */}
            <div className="mt-10 flex justify-end">
              <div className="text-right">
                <div className="text-gray-500 dark:text-gray-400 text-sm mb-1">
                  {cartItems.reduce((sum, item) => sum + item.quantity, 0)} items
                </div>
                <div className="text-gray-600 dark:text-gray-300">Total</div>
                <div className="text-2xl font-bold text-gray-900 dark:text-gray-100">
                  ${total.toFixed(2)}
                </div>
              </div>
            </div>
            
<button
  type="button"
  onClick={() => navigate('/checkout')}
  className="mt-4 w-full px-8 py-3 bg-accent text-black rounded-full font-semibold hover:bg-accent-light transition-colors flex items-center justify-center gap-2"
>
  Proceed to Checkout →
</button>
          </>
        )}
      </div>
    </section>
  );
};

export default Cart;
