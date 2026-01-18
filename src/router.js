import { createRouter, createWebHistory } from 'vue-router';
import { authState } from './store/auth.js';

/* Pages */
import HomePage from './pages/HomePage.vue';
import CategoryPage from './pages/CategoryPage.vue';
import ArticlePage from './pages/ArticlePage.vue';
import LoginPage from './pages/LoginPage.vue';
import AdminPage from './pages/AdminPage.vue';

/**
 * Route definitions
 */
const routes = [
  {
    path: '/',
    name: 'home',
    component: HomePage,
    meta: {
      title: 'ACG Nexus - Anime, Comics & Gaming News Portal'
    }
  },
  {
    path: '/category/:category',
    name: 'category',
    component: CategoryPage,
    meta: {
      title: 'ACG Nexus'
    }
  },
  {
    path: '/article/:id',
    name: 'article',
    component: ArticlePage,
    meta: {
      title: 'ACG Nexus'
    }
  },
  {
    path: '/login',
    name: 'login',
    component: LoginPage,
    meta: {
      title: 'Login - ACG Nexus'
    }
  },
  {
    path: '/admin',
    name: 'admin',
    component: AdminPage,
    meta: {
      requiresAuth: true,
      title: 'Admin Dashboard - ACG Nexus'
    }
  }
];

/**
 * Router instance
 */
const router = createRouter({
  history: createWebHistory(),
  routes,

  /**
   * Scroll behavior
   */
  scrollBehavior(to, from, savedPosition) {
    if (savedPosition) {
      return savedPosition;
    }

    return {
      top: 0,
      behavior: 'smooth'
    };
  }
});

/**
 * Global before guard
 * - Set document title
 * - Handle auth-protected routes
 */
router.beforeEach((to, from, next) => {
  // Update page title
  document.title = to.meta.title || 'ACG Nexus';

  // Auth guard
  if (to.meta.requiresAuth && !authState.isAuthenticated) {
    console.log('⛔ Access denied - redirecting to login');

    next({
      name: 'login',
      query: {
        redirect: to.fullPath
      }
    });

    return;
  }

  if (to.meta.requiresAuth) {
    console.log('✅ Auth check passed');
  }

  next();
});

/**
 * Global after hook
 */
router.afterEach(() => {
  window.scrollTo(0, 0);
});

export default router;
