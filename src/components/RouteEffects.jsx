import { useEffect } from 'react';
import { useLocation, useNavigationType } from 'react-router-dom';

const SITE_NAME = 'SM Clothing';

const TITLES = {
  '/': `${SITE_NAME} | Men's & Women's Fashion`,
  '/all-products': `All Products | ${SITE_NAME}`,
  '/men': `Men's Collection | ${SITE_NAME}`,
  '/women': `Women's Collection | ${SITE_NAME}`,
  '/cart': `Cart | ${SITE_NAME}`,
  '/favorites': `Favorites | ${SITE_NAME}`,
  '/checkout': `Checkout | ${SITE_NAME}`,
  '/order-confirmation': `Order Confirmed | ${SITE_NAME}`,
};

const titleFor = (pathname) => {
  if (TITLES[pathname]) return TITLES[pathname];
  if (pathname.startsWith('/product/') || pathname.startsWith('/home-product/')) {
    return `Product Details | ${SITE_NAME}`;
  }
  return `Page Not Found | ${SITE_NAME}`;
};

// بيرجّع الصفحة لفوق عند فتح صفحة جديدة، وزر الرجوع بيضل يرجع لنفس المكان
const RouteEffects = () => {
  const { pathname } = useLocation();
  const navigationType = useNavigationType();

  useEffect(() => {
    document.title = titleFor(pathname);
    // instant لأن index.css فيه smooth scroll، وما بدنا الصفحة الجديدة تتحرك من تحت لفوق
    if (navigationType !== 'POP') window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
  }, [pathname, navigationType]);

  return null;
};

export default RouteEffects;
