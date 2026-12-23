import type { RouteRecordRaw } from 'vue-router';

const routes: RouteRecordRaw[] = [
  {
    path: '/',
    component: () => import('@/layouts/MainLayout.vue'),
    children: [
      { path: '', redirect: '/students' },
      { path: 'students', component: () => import('@/pages/StudentsPage.vue') },
      { path: 'students/:id', component: () => import('@/pages/StudentPage.vue'), props: true },
      { path: 'second', component: () => import('@/pages/SecondPage.vue') },
      { path: 'books', component: () => import('@/pages/BooksPage.vue') },
      { path: 'contacts', component: () => import('@/pages/ContactsPage.vue') },
      { path: 'about', component: () => import('@/pages/AboutPage.vue') },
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
