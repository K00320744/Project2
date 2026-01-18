<template>
  <div class="container">
    <!-- Category Header -->
    <section class="category-header reveal">
      <div class="category-banner" :style="{ backgroundImage: `url(${bannerImage})` }">
        <div class="category-overlay">
          <div class="category-icon">{{ categoryIcon }}</div>
          <h1 class="category-title">{{ categoryTitle }}</h1>
          <p class="category-desc">{{ categoryDescription }}</p>
          <div class="category-stats">
            <span>📊 {{ filteredArticles.length }} articles</span>
            <span>👁️ {{ totalViews }} total views</span>
          </div>
        </div>
      </div>
    </section>

    <!-- Filter Bar -->
    <section class="filter-bar reveal">
      <div class="filter-buttons">
        <button
          v-for="tag in categoryTags"
          :key="tag.value"
          class="filter-btn"
          :class="{ active: currentTag === tag.value }"
          @click="filterByTag(tag.value)"
        >
          {{ tag.label }}
        </button>
      </div>

      <div class="sort-select">
        <select v-model="sortBy" class="input" style="margin:0;">
          <option value="date">Latest Posts</option>
          <option value="views">Most Viewed</option>
          <option value="title">By Title</option>
        </select>
      </div>
    </section>

    <!-- Articles Grid -->
    <section class="articles-section">
      <div v-if="loading" class="loading-state">
        <div class="spinner"></div>
        <p class="small">Loading...</p>
      </div>

      <div v-else-if="filteredArticles.length === 0" class="empty-state reveal">
        <div class="empty-icon">🔭</div>
        <h3>No Articles Found</h3>
        <p class="small">There are no articles in this category yet. Stay tuned!</p>
      </div>

      <div v-else class="trending-grid">
        <article
          v-for="article in displayArticles"
          :key="article.id"
          class="article-card reveal"
          @click="openArticle(article.id)"
        >
          <div
            class="thumb"
            :style="{ backgroundImage: `url(${article.image})` }"
          >
            <div class="article-overlay">
              <span class="article-views">👁️ {{ article.views }}</span>
            </div>
          </div>

          <div class="article-content">
            <span class="tag">{{ article.tag }}</span>
            <h3 class="card-title" style="margin-top:12px;">{{ article.title }}</h3>
            <p class="small" style="margin-top:8px;">{{ article.summary }}</p>

            <div class="article-meta">
              <span class="small">{{ article.author }}</span>
              <span class="small">{{ formatDate(article.date) }}</span>
            </div>
          </div>
        </article>
      </div>

      <!-- Load More -->
      <div v-if="canLoadMore" class="load-more-container reveal">
        <button class="btn-ghost" @click="loadMore">
          Load More Articles
        </button>
      </div>
    </section>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, watch, nextTick } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import { getArticlesByCategory } from '../services/articles.js';
import {
  initReveal,
  initProgress,
  setThemeFromStorage,
  formatDate
} from '../composables/useUIEffects.js';

const route = useRoute();
const router = useRouter();

const articles = ref([]);
const loading = ref(true);
const currentTag = ref('all');
const sortBy = ref('date');
const displayCount = ref(9);

/* ======================
   Category Config
====================== */

const categoryConfig = {
  anime: {
    title: 'Anime News',
    icon: '🎌',
    description: 'Latest anime news, season reviews, voice actor interviews',
    banner: 'https://picsum.photos/seed/anime-banner/1600/400',
    tags: [
      { label: 'All', value: 'all' },
      { label: 'Anime', value: 'ANIME' }
    ]
  },
  games: {
    title: 'Gaming World',
    icon: '🎮',
    description: 'Game reviews, guides, and industry news',
    banner: 'https://picsum.photos/seed/game-banner/1600/400',
    tags: [
      { label: 'All', value: 'all' },
      { label: 'Games', value: 'GAMES' }
    ]
  },
  manga: {
    title: 'Manga Zone',
    icon: '📚',
    description: 'Manga recommendations, updates, and author interviews',
    banner: 'https://picsum.photos/seed/manga-banner/1600/400',
    tags: [
      { label: 'All', value: 'all' },
      { label: 'Manga', value: 'MANGA' }
    ]
  },
  events: {
    title: 'Events & Conventions',
    icon: '🎪',
    description: 'Convention news, event coverage, and attendance guides',
    banner: 'https://picsum.photos/seed/event-banner/1600/400',
    tags: [
      { label: 'All', value: 'all' },
      { label: 'Events', value: 'EVENTS' }
    ]
  }
};

/* ======================
   Computed
====================== */

const category = computed(() => route.params.category || 'anime');
const config = computed(() => categoryConfig[category.value] || categoryConfig.anime);

const categoryTitle = computed(() => config.value.title);
const categoryIcon = computed(() => config.value.icon);
const categoryDescription = computed(() => config.value.description);
const bannerImage = computed(() => config.value.banner);
const categoryTags = computed(() => config.value.tags);

const filteredArticles = computed(() => {
  let base = articles.value;

  if (currentTag.value !== 'all') {
    base = base.filter(a => a.tag === currentTag.value);
  }

  return [...base].sort((a, b) => {
    if (sortBy.value === 'views') return b.views - a.views;
    if (sortBy.value === 'title') return a.title.localeCompare(b.title);
    return new Date(b.date) - new Date(a.date);
  });
});

const displayArticles = computed(() =>
  filteredArticles.value.slice(0, displayCount.value)
);

const canLoadMore = computed(() =>
  displayCount.value < filteredArticles.value.length
);

const totalViews = computed(() =>
  articles.value.reduce((sum, a) => sum + a.views, 0)
);

/* ======================
   Methods
====================== */

const loadArticles = async () => {
  loading.value = true;
  try {
    articles.value = await getArticlesByCategory(category.value);
  } catch (err) {
    console.error('Error loading articles:', err);
    articles.value = [];
  } finally {
    loading.value = false;
  }
};

const filterByTag = (tag) => {
  currentTag.value = tag;
  displayCount.value = 9;
};

const loadMore = () => {
  displayCount.value += 6;
};

const openArticle = (id) => {
  router.push({ name: 'article', params: { id } });
};

/* ======================
   Watch
====================== */

watch(category, async () => {
  currentTag.value = 'all';
  sortBy.value = 'date';
  displayCount.value = 9;
  await loadArticles();
  nextTick(() => {
    initReveal();
  });
});

/* ======================
   Lifecycle
====================== */

onMounted(async () => {
  setThemeFromStorage();
  await loadArticles();
  nextTick(() => {
    initReveal();
    initProgress();
  });
});
</script>

<style scoped>
.category-header {
  margin-bottom: 32px;
}

.category-banner {
  height: 300px;
  background-size: cover;
  background-position: center;
  border-radius: 20px;
  overflow: hidden;
  position: relative;
}

.category-overlay {
  height: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  background: linear-gradient(180deg, rgba(0,0,0,0.6), rgba(0,0,0,0.8));
  padding: 40px;
  text-align: center;
}

.category-icon {
  font-size: 64px;
  margin-bottom: 16px;
}

.category-title {
  font-size: 42px;
  font-weight: 900;
  color: #fff;
  margin-bottom: 12px;
}

.category-desc {
  font-size: 16px;
  color: rgba(255,255,255,0.9);
  max-width: 600px;
  margin-bottom: 20px;
}

.category-stats {
  display: flex;
  gap: 24px;
  color: rgba(255,255,255,0.8);
  font-size: 14px;
}

.filter-bar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 20px;
  margin-bottom: 32px;
  padding: 20px;
  background: linear-gradient(135deg, rgba(255,255,255,0.04), rgba(255,255,255,0.02));
  border: 1px solid var(--glass-border);
  border-radius: var(--radius);
}

.filter-buttons {
  display: flex;
  gap: 12px;
  flex-wrap: wrap;
}

.filter-btn {
  padding: 10px 20px;
  border-radius: 12px;
  background: rgba(255,255,255,0.05);
  border: 1px solid var(--glass-border);
  color: var(--muted);
  font-weight: 700;
  cursor: pointer;
  transition: all 0.2s ease;
}

.filter-btn:hover {
  background: rgba(255,255,255,0.08);
  border-color: var(--accent-c);
  color: var(--text);
}

.filter-btn.active {
  background: linear-gradient(135deg, var(--accent-c), var(--accent-b));
  border-color: transparent;
  color: #fff;
}

.sort-select {
  min-width: 200px;
}

.articles-section {
  min-height: 400px;
}

.loading-state {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 80px 20px;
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

.empty-state {
  text-align: center;
  padding: 80px 20px;
}

.empty-icon {
  font-size: 64px;
  margin-bottom: 16px;
}

.empty-state h3 {
  color: var(--text);
  margin-bottom: 12px;
  font-size: 24px;
}

.article-overlay {
  position: absolute;
  top: 12px;
  right: 12px;
}

.article-views {
  background: rgba(0,0,0,0.8);
  padding: 6px 12px;
  border-radius: 20px;
  font-size: 12px;
  color: #fff;
  backdrop-filter: blur(8px);
}

.article-content {
  padding: 16px;
}

.article-meta {
  display: flex;
  justify-content: space-between;
  margin-top: 12px;
  padding-top: 12px;
  border-top: 1px solid var(--glass-border);
}

.load-more-container {
  text-align: center;
  margin-top: 40px;
}

@media (max-width: 768px) {
  .category-title {
    font-size: 32px;
  }

  .category-banner {
    height: 250px;
  }

  .filter-bar {
    flex-direction: column;
    align-items: stretch;
  }

  .sort-select {
    width: 100%;
  }
}
</style>