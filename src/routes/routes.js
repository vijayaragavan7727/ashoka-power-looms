export const NAV_ROUTES = [
  { id: 'home', code: '01', label: 'Home', path: '/' },
  { id: 'products', code: '02', label: 'Products', path: '/products' },
  { id: 'about', code: '03', label: 'About Us', path: '/about' },
  { id: 'career', code: '04', label: 'Career', path: '/career' },
  { id: 'contact', code: '05', label: 'Contact Us', path: '/contact' },
];

export function normalizePathname(pathname) {
  const clean = (pathname || '/').replace(/\/+$/, '') || '/';
  if (clean === '/products' || clean === '/loom-models') return '/products';
  if (clean === '/about' || clean === '/about-us') return '/about';
  if (clean === '/career' || clean === '/careers') return '/career';
  if (clean === '/contact' || clean === '/contact-us') return '/contact';
  return '/';
}

export function getRouteIndex(pathname) {
  const normalized = normalizePathname(pathname);
  const index = NAV_ROUTES.findIndex((item) => item.path === normalized);
  return index >= 0 ? index : 0;
}

export function getAdjacentRoutes(pathname) {
  const index = getRouteIndex(pathname);
  return {
    index,
    total: NAV_ROUTES.length,
    current: NAV_ROUTES[index],
    prev: index > 0 ? NAV_ROUTES[index - 1] : null,
    next: index < NAV_ROUTES.length - 1 ? NAV_ROUTES[index + 1] : null,
  };
}
