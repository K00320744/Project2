import { createApp } from 'vue';
import App from './App.vue';
import router from './router.js';
import './styles.css';

/**
 * Create Vue application instance
 */
const app = createApp(App);

/**
 * Register plugins
 */
app.use(router);

/**
 * Mount application
 */
app.mount('#app');

/**
 * Development-only logs
 */
if (import.meta.env.DEV) {
  console.log('%c🎨 ACG Nexus', 'font-weight:bold; font-size:14px;');
  console.log('📚 WEDV06017 - Front-End Development Project');
  console.log('🗓️ Winter 2025 / 2026');
  console.log('🚀 App mounted successfully');
}
