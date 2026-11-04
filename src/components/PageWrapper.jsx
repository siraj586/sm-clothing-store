import { motion } from 'framer-motion';
import { ScrollTrigger } from '../lib/gsap';

const PageWrapper = ({ children }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.3 }}
      // حركة الدخول بتزيح الصفحة 20px، فمنعيد حساب مواقع حركات السكرول بعد ما تخلص
      onAnimationComplete={() => ScrollTrigger.refresh()}
      className="pb-16 md:pb-0"
    >
      {children}
    </motion.div>
  );
};

export default PageWrapper;
