<template>
  <header class="header">
    <router-link to="/" class="brand">ACG Nexus</router-link>

    <nav class="header-nav" :class="{ show: showNav }">
      <router-link to="/" @click="closeNav">🏠 Home</router-link>
      <router-link to="/category/anime" @click="closeNav">🎌 Anime</router-link>
      <router-link to="/category/games" @click="closeNav">🎮 Games</router-link>
      <router-link to="/category/manga" @click="closeNav">📚 Manga</router-link>
      <router-link to="/category/events" @click="closeNav">🎪 Events</router-link>

      <router-link
        v-if="!authState.isAuthenticated"
        to="/login"
        class="login-btn"
        @click="closeNav"
      >
        🔐 Login
      </router-link>

      <router-link
        v-if="authState.isAuthenticated"
        to="/admin"
        class="admin-btn"
        @click="closeNav"
      >
        ⚙️ Admin
      </router-link>

      <button
        v-if="authState.isAuthenticated"
        class="btn-ghost"
        @click="handleLogout"
      >
        🚪 Logout
      </button>

      <button
        class="theme-btn"
        @click="toggleTheme"
        :aria-label="isDark ? 'Light mode' : 'Dark mode'"
      >
        {{ isDark ? '☀️' : '🌙' }}
      </button>
    </nav>

    <button class="hamburger" @click="toggleNav">
      {{ showNav ? '✕' : '☰' }}
    </button>
  </header>
</template>

<script>
import { ref, watch } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import {
  authState,
  logout,
  toggleTheme as toggleThemeStore,
  getTheme
} from '../store/auth.js'

export default {
  name: 'Navbar',

  setup() {
    const router = useRouter()
    const route = useRoute()

    const showNav = ref(false)
    const isDark = ref(getTheme() === 'dark')

    watch(
      () => route.path,
      () => (showNav.value = false)
    )

    const toggleNav = () => {
      showNav.value = !showNav.value
    }

    const closeNav = () => {
      showNav.value = false
    }

    const handleLogout = () => {
      if (!confirm('Are you sure you want to logout?')) return
      logout()
      closeNav()
      router.push('/')
    }

    const toggleTheme = () => {
      toggleThemeStore()
      isDark.value = getTheme() === 'dark'
    }

    return {
      authState,
      showNav,
      isDark,
      toggleNav,
      closeNav,
      handleLogout,
      toggleTheme
    }
  }
}
</script>

<style scoped>
.login-btn {
  background: rgba(0, 240, 255, 0.1);
  border: 1px solid var(--accent-c);
}

.admin-btn {
  background: rgba(123, 98, 255, 0.1);
  border: 1px solid var(--accent-b);
}

@media (max-width: 820px) {
  .hamburger {
    display: block;
    font-size: 24px;
  }

  .header-nav {
    display: none;
  }

  .header-nav.show {
    display: flex;
    position: fixed;
    right: 20px;
    top: 90px;
    flex-direction: column;
    background: var(--card);
    padding: 20px;
    border-radius: 16px;
    border: 1px solid var(--glass-border);
    box-shadow: var(--shadow-lg);
    z-index: 1000;
    min-width: 200px;
    animation: slideDown 0.25s ease;
  }

  @keyframes slideDown {
    from {
      opacity: 0;
      transform: translateY(-15px);
    }
    to {
      opacity: 1;
      transform: translateY(0);
    }
  }
}
</style>
