export const NAV_ROUTES = [
  { id: 'home', code: '01', label: 'Home', path: '/', status: 'active' },
  { id: 'about', code: '02', label: 'About Us', path: '/about-us', status: 'active' },
  { id: 'models', code: '03', label: 'Loom Models', path: '/loom-models', status: 'active' },
  {
    id: 'focus',
    code: '04',
    label: 'Manufacturing Focus',
    path: '/manufacturing-focus',
    status: 'active',
  },
  { id: 'contact', code: '05', label: 'Contact Us', path: '/contact-us', status: 'active' },
];

export function getRouteIndex(pathname) {
  const index = NAV_ROUTES.findIndex((item) => item.path === pathname);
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
