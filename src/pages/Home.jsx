import Hero from '../components/Hero';
import TrendingProducts from '../components/TrendingProducts';
import SummerSpring from '../components/summer&spring';
import NewArrivals from '../components/NewArrivals';
import Testimonials from '../components/Testimonials';

// ready بتصير true لما تخلص شاشة التحميل، حتى تبلّش حركة الـ Hero بوقتها
const Home = ({ ready }) => (
  <>
    <Hero ready={ready} />
    <TrendingProducts />
    <SummerSpring />
    <NewArrivals />
    <Testimonials />
  </>
);

export default Home;
