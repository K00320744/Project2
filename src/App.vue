<template>
  <div id="app">
    <!-- Background blobs -->
    <div class="bg-wrap">
      <div class="bg-blob"></div>
      <div class="bg-blob2"></div>
    </div>

    <!-- Navigation -->
    <Navbar />

    <!-- Scroll progress -->
    <div class="progress-bar" />

    <!-- Page transition -->
    <router-view v-slot="{ Component }">
      <transition name="page" mode="out-in">
        <component :is="Component" />
      </transition>
    </router-view>

    <!-- Footer -->
    <footer class="footer">
      <div class="container">
        <div class="footer-grid">
          <div>
            <h4 class="footer-title">About ACG Nexus</h4>
            <p class="small footer-text">
              Your premier source for anime, comics, and gaming news.
              Bringing you the latest updates, reviews, and community coverage.
            </p>
          </div>

          <div>
            <h4 class="footer-title">Quick Links</h4>
            <div class="footer-links">
              <router-link to="/" class="footer-link">Home</router-link>
              <router-link to="/category/anime" class="footer-link">Anime</router-link>
              <router-link to="/category/games" class="footer-link">Games</router-link>
              <router-link to="/login" class="footer-link">Login</router-link>
            </div>
          </div>

          <div>
            <h4 class="footer-title">Categories</h4>
            <div class="footer-links">
              <a href="#" class="footer-link">Anime</a>
              <a href="#" class="footer-link">Gaming</a>
              <a href="#" class="footer-link">Events</a>
              <a href="#" class="footer-link">Manga</a>
            </div>
          </div>

          <div>
            <h4 class="footer-title">Connect</h4>
            <div class="footer-actions">
              <a href="#" class="btn-ghost">Twitter</a>
              <a href="#" class="btn-ghost">Discord</a>
            </div>
          </div>
        </div>

        <div class="footer-bottom">
          <p class="small">
            © 2025 ACG Nexus. WEDV06017 - Front-End Development Project.
          </p>
          <p class="small">
            Built with Vue.js, Vite, and Chart.js
          </p>
        </div>
      </div>
    </footer>
  </div>
</template>

<script>
import { onMounted } from 'vue';
import Navbar from './components/Navbar.vue';

export default {
  name: 'App',
  components: { Navbar },

  setup() {
    // Default to dark theme on app load
    onMounted(() => {
      document.documentElement.classList.remove('light');
    });
  }
};
</script>

<style>
/* Page transition */
.page-enter-active,
.page-leave-active {
  transition: opacity 0.3s ease, transform 0.3s ease;
}

.page-enter-from {
  opacity: 0;
  transform: translateY(10px);
}

.page-leave-to {
  opacity: 0;
  transform: translateY(-10px);
}

/* Footer */
.footer {
  margin-top: 80px;
  background: var(--bg-2);
  border-top: 1px solid var(--glass-border);
}

.footer-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 32px;
  padding: 40px 0;
}

.footer-title {
  color: var(--text);
  margin-bottom: 12px;
}

.footer-text {
  line-height: 1.8;
}

.footer-links {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.footer-link {
  color: var(--muted);
}

.footer-link:hover {
  color: var(--accent-c);
}

.footer-actions {
  display: flex;
  gap: 12px;
}

.footer-bottom {
  border-top: 1px solid var(--glass-border);
  padding: 20px 0;
  text-align: center;
}

.footer-bottom p + p {
  margin-top: 8px;
}
</style>
