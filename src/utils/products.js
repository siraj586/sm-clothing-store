// اسم وسعر كل منتج بالمتجر
// المفتاح هو مكان الصور: "فئة/type N" للمجلدات اللي فيها types، و "فئة/اسم الصورة" للمجلدات اللي كل صورة فيها منتج لحالو
// منتج مش موجود هون بياخد اسم الفئة وسعرها من catalog.js، فما في شي بيخرب إذا زدت صورة جديدة
export const PRODUCTS = {
  // ===== Bags =====
  'bag/type 1': { name: 'Drawstring Gym Backpack', price: 39.99 },
  'bag/type 2': { name: 'Weekender Duffel Bag', price: 54.99 },
  'bag/type 3': { name: 'Travel Duffel with Shoe Pocket', price: 64.99 },

  // ===== Men =====
  'Belt/type 1': { name: 'Vintage Leather Belt', price: 29.99 },
  'Belt/type 2': { name: 'Canvas Webbing Belt', price: 19.99 },
  'Belt/type 3': { name: 'Classic Dress Belt', price: 34.99 },
  'Belt/type 4': { name: 'Brown Leather Belt', price: 27.99 },
  'hat/type 1': { name: 'Sport Cap', price: 18.99 },
  'shirt/type 1': { name: 'Navy Linen Shirt', price: 49.99 },
  'shirt/type 2': { name: 'Striped Linen Shirt', price: 44.99 },
  'shirt/type 3': { name: 'Beige Band-Collar Linen Shirt', price: 44.99 },
  'shoes/type 1': { name: 'Knit Slip-On Sneakers', price: 69.99 },
  'shoes/type 2': { name: 'Lightweight Running Shoes', price: 84.99 },
  'shorts/type 1': { name: 'Drawstring Summer Shorts', price: 29.99 },
  'shorts/type 2': { name: 'Training Shorts', price: 34.99 },
  'sunglasses/type 1': { name: 'Square Sunglasses', price: 28.99 },
  't-shirt/type 1': { name: 'Black Graphic Tee', price: 24.99 },
  'tank top/type 1': { name: 'Dry Tech Tank Top', price: 22.99 },
  'wallet/type 1': { name: 'Zip Leather Wallet', price: 39.99 },
  'wallet/type 2': { name: 'Compact Bifold Wallet', price: 34.99 },
  'wallet/type 3': { name: 'Two-Tone Bifold Wallet', price: 29.99 },
  'wallet/type 4': { name: 'Zip-Around Suede Wallet', price: 32.99 },
  'wallet/type 5': { name: 'Slim Card Wallet', price: 44.99 },

  // ===== Women =====
  'w-hat/pexels-ade-dolcee-584961692-36682192.webp': { name: 'Straw Sun Hat', price: 24.99 },
  'w-hat/pexels-beate-vogl-852640107-19649784.webp': { name: 'Floral Ribbon Sun Hat', price: 29.99 },
  'w-hat/pexels-monika-peskova-2153231882-36718158.webp': { name: 'Wide-Brim Beach Hat', price: 27.99 },

  'w-jeans/pexels-dmitriy-steinke-559643503-17515363.webp': { name: 'High-Waist Mom Jeans', price: 54.99 },
  'w-jeans/pexels-jibarofoto-30710126.webp': { name: 'Dark Skinny Jeans', price: 49.99 },
  'w-jeans/pexels-nurseryart-346749.webp': { name: 'Distressed Boyfriend Jeans', price: 52.99 },
  'w-jeans/ripped-jeans.webp': { name: 'Ripped Patch Jeans', price: 59.99 },

  'w-pants/pexels-eg0r9-11530850.webp': { name: 'Black Wide-Leg Trousers', price: 49.99 },
  'w-pants/pexels-enginakyurt-19995460.webp': { name: 'Palm Print Trousers', price: 44.99 },
  'w-pants/pexels-skylake-27467737.webp': { name: 'White Linen Pants', price: 46.99 },

  'w-shoes/pexels-jose-martin-segura-benites-1422456152-27113450.webp': { name: 'White Pointed Heels', price: 74.99 },
  'w-shoes/shoes-footwear-woman.webp': { name: 'Bow Ballet Flats', price: 49.99 },
  'w-shoes/vecteezy_red-high-heeled-shoes-on-table_46110411.webp': { name: 'Red Patent Heels', price: 79.99 },
  'w-shoes/women-rsquo-s-white-high-heel-shoes-fashion.webp': { name: 'Classic White Pumps', price: 69.99 },

  'w-shortes/beautiful-young-woman-walking-park.webp': { name: 'White Summer Shorts', price: 29.99 },
  'w-shortes/denim-shorts.webp': { name: 'Distressed Denim Shorts', price: 34.99 },
  'w-shortes/nature-sunglasses-green-sun-glam-sunlight.webp': { name: 'Zigzag Print Shorts', price: 32.99 },

  'w-sport shoes/pexels-alokkd1-19577862.webp': { name: 'Black Training Sneakers', price: 79.99 },
  'w-sport shoes/pexels-alokkd1-24702077.webp': { name: 'White Knit Sneakers', price: 74.99 },
  'w-sport shoes/pexels-alokkd1-29699304.webp': { name: 'Burgundy Slip-On Sneakers', price: 64.99 },
  'w-sport shoes/pexels-alokkd1-29699313.webp': { name: 'Coral Running Shoes', price: 84.99 },
  'w-sport shoes/pexels-deja-vu-studio-2154209107-33113154.webp': { name: 'White Court Sneakers', price: 69.99 },
  'w-sport shoes/pexels-jiaxin-ni-3115349-4767907.webp': { name: 'Pink Air Sneakers', price: 79.99 },

  'w-sweater/pexels-heitorverdifotos-2343699.webp': { name: 'Chevron Knit Sweater', price: 58.99 },
  'w-sweater/pexels-pavel-danilyuk-7404677.webp': { name: 'Mustard Knit Sweater', price: 54.99 },
  'w-sweater/pexels-tladifotografi-10745027.webp': { name: 'Patterned Knit Cardigan', price: 62.99 },

  'w-t-shirt/pexels-bandar-baant-2160637741-36908564.webp': { name: 'Black Graphic Tee', price: 26.99 },
  'w-t-shirt/pexels-bandar-baant-2160637741-36908588.webp': { name: 'White Slogan Tee', price: 24.99 },

  'w-tanktop/stylish-young-woman-standing-loft-apartment-smiling-with-hand-hair.webp': { name: 'White Ribbed Tank', price: 19.99 },
  'w-tanktop/young-beautiful-smiling-hipster-woman-trendy-summer-clothes-sexy-carefree-woman-posing-street-background-sunset-positive-model-outdoors-cheerful-happy-sunglasses.webp': { name: 'Halter Neck Top', price: 24.99 },
  'w-tanktop/young-beautiful-woman-looking-camera-trendy-girl-casual-summer-white-t-shirt-jeans-shorts-positive-female-shows-facial-emotions-funny-model-isolated-blue-makes-duck-face.webp': { name: 'Floral Print Tank', price: 22.99 },
  'w-tanktop/young-teenage-girl-recording-reels-herself-outdoors-social-media.webp': { name: 'Tropical Print Cami', price: 22.99 },
};
