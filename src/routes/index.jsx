import MainLayout from '~/layouts/MainLayout/MainLayout';
import { Notebook } from '~/pages/Notebook';
import { Search } from '~/pages/Search';
import { History } from '~/pages/History';
import { Settings } from '~/pages/Settings';

export const publicRoutes = [
  { path: '/', component: Search, layout: MainLayout },
  { path: '/notebook', component: Notebook, layout: MainLayout },
  { path: '/history', component: History, layout: MainLayout },
  { path: '/settings', component: Settings, layout: MainLayout },
];
