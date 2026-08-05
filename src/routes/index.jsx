import MainLayout from '~/layouts/MainLayout/MainLayout';
import { Search } from '~/pages/Search';

export const publicRoutes = [
  { path: '/', component: Search, layout: MainLayout },
];
