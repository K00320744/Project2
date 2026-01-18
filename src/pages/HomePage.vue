<template>
  <div class="container">
    <!-- Hero -->
    <section class="hero reveal">
      <div class="hero-left">
        <div class="hero-card">
          <div class="h1">ACG Nexus — The Beat of ACG</div>
          <div class="h1-sub">
            Your source for anime, gaming, and event culture. Neon reviews, exclusive coverage.
          </div>

          <div class="search" role="search">
            <input
              v-model="query"
              placeholder="Search anime, games, tags..."
              aria-label="Search"
              @keyup.enter="handleSearch"
            />
            <button class="btn-ghost" @click="handleSearch">Search</button>
          </div>

          <div style="display:flex; gap:12px; margin-top:14px;">
            <div style="flex:1;" class="metric">
              <strong style="color:var(--text)">Featured</strong>
              <div class="small">New season breakdown</div>
            </div>
            <div style="width:160px;" class="metric">
              <strong style="color:var(--text)">Events</strong>
              <div class="small">Con highlights</div>
            </div>
          </div>
        </div>
      </div>

      <aside class="hero-side reveal">
        <div class="poster">
          <img
            src="https://picsum.photos/seed/poster/900/600"
            alt="Featured content"
            style="width:100%; border-radius:8px"
          />
        </div>
      </aside>
    </section>

    <!-- Main Grid -->
    <section class="grid">
      <main>
        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:12px;">
          <h3 style="color:var(--text);">Trending</h3>

          <div v-if="isSearching" class="small">
            {{ filteredArticles.length }} result{{ filteredArticles.length !== 1 ? 's' : '' }}
            for "{{ searchQuery }}"
            <button
              @click="clearSearch"
              class="btn-ghost"
              style="margin-left:8px; padding:4px 8px;"
            >
              Clear
            </button>
          </div>
        </div>

        <p v-if="loading" class="small">Loading articles...</p>

        <p v-else-if="filteredArticles.length === 0" class="small">
          {{ isSearching ? 'No articles found matching your search.' : 'No articles yet.' }}
        </p>

        <div v-else class="trending-grid">
          <article
            v-for="article in filteredArticles"
            :key="article.id"
            class="article-card reveal"
            @click="openArticle(article.id)"
          >
            <div
              class="thumb"
              :style="{ backgroundImage: `url(${article.image})` }"
            ></div>

            <span class="tag">{{ article.tag }}</span>

            <h3 style="color:var(--text); margin-top:8px;">
              {{ article.title }}
            </h3>

            <p class="small">{{ article.summary }}</p>

            <div class="small" style="margin-top:8px; color:var(--muted);">
              {{ formatDate(article.date) }} · {{ article.views }} views
            </div>
          </article>
        </div>
      </main>

      <!-- Sidebar -->
      <aside class="sidebar">
        <div class="box reveal">
          <h4>Popular Posts</h4>

          <div style="display:flex; flex-direction:column; gap:12px; margin-top:12px;">
            <div
              v-for="(article, index) in popularArticles"
              :key="article.id"
              style="display:flex; gap:10px; align-items:center; cursor:pointer;"
              @click="openArticle(article.id)"
            >
              <img
                :src="`https://picsum.photos/seed/s${index + 1}/80/80`"
                alt=""
                style="width:48px; height:48px; border-radius:8px; object-fit:cover;"
              />

              <div style="flex:1;">
                <div style="color:var(--text); font-weight:700; font-size:14px;">
                  {{ truncateText(article.title, 40) }}
                </div>
                <div class="small">{{ formatDate(article.date) }}</div>
              </div>
            </div>
          </div>
        </div>

        <div class="box reveal">
          <h4>Categories</h4>

          <div style="display:flex; gap:8px; flex-wrap:wrap; margin-top:12px;">
            <button
              v-for="tag in tags"
              :key="tag"
              class="tag"
              style="background:rgba(255,255,255,0.06); color:var(--muted); cursor:pointer;"
              @click="filterByTag(tag)"
            >
              {{ tag }}
            </button>
          </div>
        </div>
      </aside>
    </section>
  </div>
</template>

<script>
import { ref, computed, onMounted, nextTick } from 'vue';
import { useRouter } from 'vue-router';
import { getArticles } from '../services/articles.js';
import {
  initReveal,
  initProgress,
  setThemeFromStorage,
  formatDate,
  truncateText
} from '../composables/useUIEffects.js';

export default {
  name: 'HomePage',

  setup() {
    const router = useRouter();

    const articles = ref([]);
    const loading = ref(true);

    const query = ref('');
    const searchQuery = ref('');
    const activeTag = ref(null);
    const isSearching = ref(false);

    const tags = ['ANIME', 'GAMES', 'EVENTS', 'MANGA'];

    /* ======================
       Computed
    ====================== */

    const filteredArticles = computed(() => {
      let list = [...articles.value];

      if (activeTag.value) {
        list = list.filter(a => a.tag === activeTag.value);
      }

      if (searchQuery.value) {
        const q = searchQuery.value.toLowerCase();
        list = list.filter(a =>
          a.title.toLowerCase().includes(q) ||
          a.summary.toLowerCase().includes(q) ||
          a.tag.toLowerCase().includes(q)
        );
      }

      return list;
    });

    const popularArticles = computed(() =>
      [...articles.value]
        .sort((a, b) => b.views - a.views)
        .slice(0, 3)
    );

    /* ======================
       Methods
    ====================== */

    const loadArticles = async () => {
      loading.value = true;
      try {
        articles.value = await getArticles();
      } catch (err) {
        console.error('Error loading articles:', err);
      } finally {
        loading.value = false;
      }
    };

    const handleSearch = () => {
      const q = query.value.trim();
      if (!q) return clearSearch();

      searchQuery.value = q;
      activeTag.value = null;
      isSearching.value = true;
    };

    const clearSearch = () => {
      query.value = '';
      searchQuery.value = '';
      activeTag.value = null;
      isSearching.value = false;
    };

    const filterByTag = (tag) => {
      activeTag.value = tag;
      searchQuery.value = tag;
      query.value = tag;
      isSearching.value = true;
    };

    const openArticle = (id) => {
      router.push(`/article/${id}`);
    };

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

    return {
      loading,
      query,
      isSearching,
      searchQuery,
      tags,
      filteredArticles,
      popularArticles,
      handleSearch,
      clearSearch,
      filterByTag,
      openArticle,
      formatDate,
      truncateText
    };
  }
};
</script>
