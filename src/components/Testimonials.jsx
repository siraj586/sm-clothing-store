import { useRef } from 'react';
import { motion } from 'framer-motion';
import { FaStar } from 'react-icons/fa';
import { useTitleReveal } from '../hooks/useTitleReveal';

const testimonials = [
  {
    id: 1,
    name: "Michael T.",
    text: "The quality of these t-shirts is unbelievable for the price. They fit perfectly and haven't shrunk at all after multiple washes. Will definitely be buying more in different colors.",
    rating: 5,
    verified: true,
  },
  {
    id: 2,
    name: "David R.",
    text: "Fast shipping and excellent customer service. Had to exchange a jacket for a different size and the process was completely seamless. Highly recommend this store!",
    rating: 5,
    verified: true,
  },
  {
    id: 3,
    name: "James L.",
    text: "I've practically replaced my entire casual wardrobe with SM clothing. The designs are minimalist but very stylish, and the fabrics feel premium.",
    rating: 5,
    verified: true,
  },
];

const Testimonials = () => {
  const titleRef = useRef(null);
  useTitleReveal(titleRef, 'drift');

  return (
    <section className="py-20 bg-white dark:bg-gray-900 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 ref={titleRef} className="text-3xl font-bold tracking-tight dark:text-gray-100">What Our Customers Say</h2>
          <p className="text-gray-600 dark:text-gray-400 mt-2">Based on 10,000+ reviews</p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bg-gray-50 dark:bg-gray-800 p-6 rounded-lg shadow-sm hover:shadow-md transition-shadow"
            >
              <div className="flex text-yellow-400 mb-4">
                {[...Array(5)].map((_, i) => (
                  <FaStar key={i} className="fill-current" />
                ))}
              </div>
              <p className="text-gray-700 dark:text-gray-300 mb-4">"{testimonial.text}"</p>
              <div className="font-semibold dark:text-gray-100">{testimonial.name}</div>
              <div className="text-sm text-gray-500 dark:text-gray-400">Verified Buyer</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;