<template>
  <div class="container">
    <div class="form-card reveal">
      <h2 style="color:var(--text); margin-bottom:8px;">
        Sign in to ACG Nexus
      </h2>

      <p class="small" style="margin-bottom:24px;">
        Manage content, post articles and moderate comments.
      </p>

      <form @submit.prevent="handleLogin">
        <input
          v-model="email"
          class="input"
          placeholder="Email"
          type="email"
          required
          autocomplete="email"
        />

        <input
          v-model="password"
          class="input"
          placeholder="Password"
          type="password"
          required
          autocomplete="current-password"
        />

        <div
          style="display:flex; justify-content:space-between; align-items:center; margin-bottom:20px;"
        >
          <label style="display:flex; align-items:center; gap:8px; cursor:pointer;">
            <input type="checkbox" v-model="remember" />
            <span class="small">Remember me</span>
          </label>

          <a class="small" href="#" style="color:var(--accent-c);">
            Forgot password?
          </a>
        </div>

        <!-- Error -->
        <p
          v-if="error"
          style="color:var(--accent-a); font-size:14px; margin-bottom:16px;
                 padding:12px; background:rgba(255,61,203,0.1); border-radius:8px;"
        >
          {{ error }}
        </p>

        <!-- Success -->
        <p
          v-if="success"
          style="color:var(--success); font-size:14px; margin-bottom:16px;
                 padding:12px; background:rgba(0,255,136,0.1); border-radius:8px;"
        >
          {{ success }}
        </p>

        <button
          type="submit"
          class="btn"
          style="width:100%;"
          :disabled="loading"
        >
          {{ loading ? 'Signing in...' : 'Sign In' }}
        </button>
      </form>

      <!-- Demo Info -->
      <div
        style="margin-top:24px; padding-top:24px; border-top:1px solid var(--glass-border);"
      >
        <p class="small" style="text-align:center; color:var(--muted);">
          Demo credentials for testing:
        </p>
        <p class="small" style="text-align:center; margin-top:8px;">
          <strong style="color:var(--text);">Email:</strong> admin@example.com<br />
          <strong style="color:var(--text);">Password:</strong> 123456
        </p>
      </div>

      <div style="margin-top:24px; text-align:center;">
        <router-link to="/" class="small" style="color:var(--accent-c);">
          ← Back to home
        </router-link>
      </div>
    </div>
  </div>
</template>

<script>
import { ref, onMounted } from 'vue';
import { useRouter, useRoute } from 'vue-router';
import { login, authState } from '../store/auth.js';
import { setThemeFromStorage, initReveal } from '../composables/useUIEffects.js';

export default {
  name: 'LoginPage',

  setup() {
    const router = useRouter();
    const route = useRoute();

    const email = ref('');
    const password = ref('');
    const remember = ref(false);

    const error = ref('');
    const success = ref('');
    const loading = ref(false);

    /* ======================
       Helpers
    ====================== */

    const getRedirectPath = () => {
      const r = route.query.redirect;
      return typeof r === 'string' ? r : '/admin';
    };

    /* ======================
       Login Logic
    ====================== */

    const handleLogin = async () => {
      error.value = '';
      success.value = '';

      if (!email.value || !password.value) {
        error.value = 'Please fill in all fields';
        return;
      }

      if (!email.value.includes('@')) {
        error.value = 'Please enter a valid email address';
        return;
      }

      loading.value = true;

      try {
        // Simulate API latency (demo only)
        await new Promise(resolve => setTimeout(resolve, 500));

        const ok = login(email.value, password.value);

        if (!ok) {
          error.value =
            'Invalid credentials. Try admin@example.com / 123456';
          return;
        }

        // Remember preference
        if (remember.value) {
          localStorage.setItem('remember_login', '1');
        } else {
          localStorage.removeItem('remember_login');
        }

        success.value = 'Login successful! Redirecting...';

        await router.replace(getRedirectPath());
      } catch (err) {
        console.error('Login error:', err);
        error.value = 'An unexpected error occurred. Please try again.';
      } finally {
        loading.value = false;
      }
    };

    /* ======================
       Lifecycle
    ====================== */

    onMounted(() => {
      setThemeFromStorage();
      initReveal();

      // Already logged in → skip login page
      if (authState.isAuthenticated) {
        router.replace('/admin');
      }
    });

    return {
      email,
      password,
      remember,
      error,
      success,
      loading,
      handleLogin
    };
  }
};
</script>

<style scoped>
input[type='checkbox'] {
  width: 18px;
  height: 18px;
  cursor: pointer;
  accent-color: var(--accent-b);
}

.form-card {
  animation: fadeIn 0.6s ease;
}

@keyframes fadeIn {
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}
</style>
