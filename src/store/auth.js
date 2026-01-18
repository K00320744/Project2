import { reactive, watch } from 'vue';

/* ================================
   Constants
================================ */

const STORAGE_USER_KEY = 'acg_user';
const STORAGE_THEME_KEY = 'acg_theme';

/* ================================
   Reactive Auth State
================================ */

export const authState = reactive({
  user: null,
  isAuthenticated: false,
  theme: 'dark'
});

/* ================================
   Helpers
================================ */

function applyTheme(theme) {
  document.documentElement.classList.toggle('light', theme === 'light');
}

function safeParse(json) {
  try {
    return JSON.parse(json);
  } catch {
    return null;
  }
}

/* ================================
   Initialization
================================ */

function initAuth() {
  try {
    const savedUser = sessionStorage.getItem(STORAGE_USER_KEY);
    const savedTheme = sessionStorage.getItem(STORAGE_THEME_KEY);

    if (savedUser) {
      const user = safeParse(savedUser);
      if (user) {
        authState.user = user;
        authState.isAuthenticated = true;
      }
    }

    if (savedTheme === 'light' || savedTheme === 'dark') {
      authState.theme = savedTheme;
      applyTheme(savedTheme);
    } else {
      applyTheme(authState.theme);
    }
  } catch (err) {
    console.error('❌ Failed to initialize auth state:', err);
  }
}

/* ================================
   Persistence Watchers
================================ */

// Persist user + auth status
watch(
  () => authState.user,
  (user) => {
    if (user) {
      sessionStorage.setItem(STORAGE_USER_KEY, JSON.stringify(user));
      authState.isAuthenticated = true;
    } else {
      sessionStorage.removeItem(STORAGE_USER_KEY);
      authState.isAuthenticated = false;
    }
  },
  { deep: true }
);

// Persist theme
watch(
  () => authState.theme,
  (theme) => {
    sessionStorage.setItem(STORAGE_THEME_KEY, theme);
    applyTheme(theme);
  }
);

/* ================================
   Auth API
================================ */

/**
 * Demo login
 * @returns {boolean}
 */
export function login(email, password) {
  if (email === 'admin@example.com' && password === '123456') {
    authState.user = {
      email,
      role: 'admin',
      name: 'Admin User',
      avatar: 'https://picsum.photos/seed/admin/200/200'
    };
    return true;
  }
  return false;
}

/**
 * Logout current user
 */
export function logout() {
  authState.user = null;
  authState.isAuthenticated = false;
  sessionStorage.removeItem(STORAGE_USER_KEY);
}

/**
 * Auth helpers
 */
export function isLoggedIn() {
  return authState.isAuthenticated;
}

export function getCurrentUser() {
  return authState.user;
}

/**
 * Theme helpers
 */
export function toggleTheme() {
  authState.theme = authState.theme === 'dark' ? 'light' : 'dark';
}

export function getTheme() {
  return authState.theme;
}

/* ================================
   Boot
================================ */

initAuth();
