<template>
  <div class="container">
    <!-- Loading State -->
    <div v-if="loading" class="loading-state" style="text-align:center; padding:80px 20px;">
      <div class="spinner"></div>
      <p class="small" style="margin-top:16px;">Loading article...</p>
    </div>

    <!-- Error State -->
    <div v-else-if="!article" class="error-state" style="text-align:center; padding:80px 20px;">
      <div style="font-size:64px; margin-bottom:16px;">😕</div>
      <h2 style="color:var(--text); margin-bottom:12px;">Article Not Found</h2>
      <p class="small" style="margin-bottom:24px;">
        The article you're looking for doesn't exist or has been removed.
      </p>
      <router-link to="/" class="btn">← Back to Home</router-link>
    </div>

    <!-- Article Content -->
    <article v-else class="article-detail">
      <!-- Article Header -->
      <header class="article-header reveal">
        <span class="tag">{{ article.tag }}</span>
        <h1 class="article-title">{{ article.title }}</h1>

        <div class="article-meta">
          <span>📝 {{ article.author }}</span>
          <span>📅 {{ formatDate(article.date) }}</span>
          <span>👁️ {{ article.views }} views</span>
        </div>
      </header>

      <!-- Featured Image -->
      <div class="article-image reveal">
        <img :src="article.image" :alt="article.title" />
      </div>

      <!-- Article Body -->
      <div class="article-body reveal">
        <p class="article-summary">{{ article.summary }}</p>
        <div class="article-content">
          {{ article.content }}
        </div>
      </div>

      <!-- Share Section -->
      <div class="article-share reveal">
        <h4 style="margin-bottom:12px;">Share this article</h4>
        <div style="display:flex; gap:12px;">
          <button class="btn-ghost">Twitter</button>
          <button class="btn-ghost">Facebook</button>
          <button class="btn-ghost">Copy Link</button>
        </div>
      </div>

      <!-- Related Articles -->
      <section v-if="relatedArticles.length > 0" class="related-section reveal">
        <h3 style="color:var(--text); margin-bottom:20px;">Related Articles</h3>

        <div class="related-grid">
          <div
            v-for="related in relatedArticles"
            :key="related.id"
            class="article-card"
            @click="navigateToArticle(related.id)"
          >
            <div
              class="thumb"
              :style="{ backgroundImage: `url(${related.image})` }"
            ></div>
            <span class="tag">{{ related.tag }}</span>
            <h4 style="color:var(--text); margin-top:8px;">
              {{ truncateText(related.title, 50) }}
            </h4>
            <p class="small">{{ truncateText(related.summary, 80) }}</p>
          </div>
        </div>
      </section>
    </article>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, watch } from "vue";
import { useRoute, useRouter } from "vue-router";
import { getArticle, getArticles } from "../services/articles.js";
import {
  initReveal,
  initProgress,
  setThemeFromStorage,
  formatDate,
  truncateText
} from "../composables/useUIEffects.js";

/* -------------------- router -------------------- */
const route = useRoute();
const router = useRouter();

/* -------------------- state -------------------- */
const article = ref(null);
const loading = ref(true);
const allArticles = ref([]);
const hasLoadedList = ref(false);

/* -------------------- computed -------------------- */
const relatedArticles = computed(() => {
  if (!article.value) return [];

  return allArticles.value
    .filter(
      a =>
        a.tag === article.value.tag &&
        a.id !== article.value.id
    )
    .slice(0, 3);
});

/* -------------------- data loading -------------------- */
const loadArticle = async () => {
  try {
    loading.value = true;
    const id = route.params.id;

    const data = await getArticle(id);
    article.value = data || null;

    if (data) {
      document.title = `${data.title} - ACG Nexus`;
    }

    // Load article list once (for related articles)
    if (!hasLoadedList.value) {
      allArticles.value = await getArticles();
      hasLoadedList.value = true;
    }
  } catch (err) {
    console.error("Error loading article:", err);
    article.value = null;
  } finally {
    loading.value = false;
  }
};

/* -------------------- navigation -------------------- */
const navigateToArticle = id => {
  router.push(`/article/${id}`);
  window.scrollTo({ top: 0, behavior: "smooth" });
};

/* -------------------- watch -------------------- */
watch(
  () => route.params.id,
  () => {
    if (route.name === "article") {
      loadArticle();
    }
  }
);

/* -------------------- lifecycle -------------------- */
onMounted(() => {
  setThemeFromStorage();
  initReveal();
  initProgress();
  loadArticle();
});
</script>

<style scoped>
.loading-state {
  min-height: 400px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
}

.spinner {
  width: 48px;
  height: 48px;
  border: 4px solid var(--glass-border);
  border-top-color: var(--accent-c);
  border-radius: 50%;
  animation: spin 1s linear infinite;
}

@keyframes spin {
  to { transform: rotate(360deg); }
}

.article-detail {
  max-width: 900px;
  margin: 0 auto;
}

.article-header {
  text-align: center;
  margin-bottom: 32px;
  padding: 32px 24px;
  background: linear-gradient(135deg, rgba(255,255,255,0.04), rgba(255,255,255,0.02));
  border: 1px solid var(--glass-border);
  border-radius: var(--radius);
}

.article-title {
  font-size: 36px;
  font-weight: 900;
  color: var(--text);
  margin: 16px 0;
  line-height: 1.3;
}

.article-meta {
  display: flex;
  gap: 20px;
  justify-content: center;
  flex-wrap: wrap;
  color: var(--muted);
  font-size: 14px;
  margin-top: 16px;
}

.article-image {
  margin-bottom: 40px;
  border-radius: var(--radius);
  overflow: hidden;
  border: 1px solid var(--glass-border);
}

.article-image img {
  width: 100%;
  height: auto;
  display: block;
}

.article-body {
  background: linear-gradient(135deg, rgba(255,255,255,0.04), rgba(255,255,255,0.02));
  border: 1px solid var(--glass-border);
  border-radius: var(--radius);
  padding: 40px;
  margin-bottom: 32px;
}

.article-summary {
  font-size: 20px;
  font-weight: 600;
  color: var(--text);
  margin-bottom: 24px;
  line-height: 1.6;
}

.article-content {
  font-size: 16px;
  line-height: 1.8;
  color: var(--muted);
  white-space: pre-wrap;
}

.article-share {
  background: linear-gradient(135deg, rgba(255,255,255,0.04), rgba(255,255,255,0.02));
  border: 1px solid var(--glass-border);
  border-radius: var(--radius);
  padding: 24px;
  margin-bottom: 40px;
}

.related-section {
  margin-top: 60px;
  padding-top: 40px;
  border-top: 2px solid var(--glass-border);
}

.related-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 24px;
}

@media (max-width: 768px) {
  .article-title {
    font-size: 28px;
  }

  .article-body {
    padding: 24px;
  }

  .article-meta {
    flex-direction: column;
    gap: 8px;
  }
}
</style>