import type { RouteRecordRaw } from 'vue-router';

const routes: RouteRecordRaw[] = [
  {
    path: '/',
    component: () => import('@/layouts/MainLayout.vue'),
    children: [
      {
        path: '',
        name: 'home',
        component: () => import('@/pages/IndexPage.vue'),
        meta: { requiresAuth: true },
      },
      { path: 'login', name: 'login', component: () => import('@/pages/LoginPage.vue') },
      {
        path: 'students',
        name: 'students',
        component: () => import('@/pages/StudentsPage.vue'),
        meta: { requiresAuth: true },
      },
      {
        path: 'students/:id',
        name: 'student',
        component: () => import('@/pages/StudentPage.vue'),
        props: true,
        meta: { requiresAuth: true },
      },
      { path: 'second', name: 'second', component: () => import('@/pages/SecondPage.vue') },
      { path: 'books', name: 'books', component: () => import('@/pages/BooksPage.vue') },
      { path: 'contacts', name: 'contacts', component: () => import('@/pages/ContactsPage.vue') },
      { path: 'settings', name: 'settings', component: () => import('@/pages/SettingsPage.vue') },
      { path: 'about', name: 'about', component: () => import('@/pages/AboutPage.vue') },
    ],
  },

  // Always leave this as last one,
  // but you can also remove it
  {
    path: '/:catchAll(.*)*',
    component: () => import('@/pages/ErrorNotFound.vue'),
  },
];

export default routes;
