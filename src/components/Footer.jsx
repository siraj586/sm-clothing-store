import { Link } from 'react-router-dom';
import { FaMapMarkerAlt, FaPhone, FaEnvelope } from 'react-icons/fa';

const shopLinks = [
  { to: '/all-products', label: 'All Products' },
  { to: '/men', label: "Men's Collection" },
  { to: '/women', label: "Women's Collection" },
];

const accountLinks = [
  { to: '/favorites', label: 'Favorites' },
  { to: '/cart', label: 'Cart' },
  { to: '/checkout', label: 'Checkout' },
];

const FooterLinks = ({ title, links }) => (
  <div>
    <h4 className="text-white font-semibold mb-4">{title}</h4>
    <ul className="space-y-2 text-sm">
      {links.map((link) => (
        <li key={link.to}>
          <Link to={link.to} className="hover:text-white transition">{link.label}</Link>
        </li>
      ))}
    </ul>
  </div>
);

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-gray-300 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
          <div>
            <h3 className="text-white text-xl font-bold mb-4">SM</h3>
            <p className="text-sm">
              A demo fashion store for men and women, built as a front-end portfolio project.
            </p>
          </div>
          <FooterLinks title="Shop" links={shopLinks} />
          <FooterLinks title="Your Bag" links={accountLinks} />
          <div>
            <h4 className="text-white font-semibold mb-4">Contact Us</h4>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-2">
                <FaMapMarkerAlt className="mt-1 flex-shrink-0" />
                <span>Lebanon</span>
              </li>
              <li className="flex items-center gap-2">
                <FaPhone />
                <a href="tel:+96171590629" className="hover:text-white transition">+961 71 590 629</a>
              </li>
              <li className="flex items-center gap-2 min-w-0">
                <FaEnvelope className="flex-shrink-0" />
                <a href="mailto:sirajmassoud089@gmail.com" className="hover:text-white transition break-all">sirajmassoud089@gmail.com</a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-8 text-center md:text-left text-sm">
          <p>Designed and developed by Siraj Masoud © {new Date().getFullYear()}.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
