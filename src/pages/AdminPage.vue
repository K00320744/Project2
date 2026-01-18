<template>
  <div class="container">
    <!-- Admin Header -->
    <div style="margin-bottom:32px; padding:24px; background:var(--card); border-radius:16px; border:1px solid var(--glass-border);">
      <h1 style="color:var(--text); font-size:32px; margin-bottom:8px;">
        Admin Dashboard
      </h1>
      <p class="small">Welcome back, {{ authState.user?.name || 'Admin' }}</p>
    </div>

    <!-- Success/Error Message -->
    <div v-if="message" :style="{
      padding: '16px 20px',
      borderRadius: '12px',
      marginBottom: '24px',
      background: messageType === 'success' ? 'rgba(0,255,136,0.1)' : 'rgba(255,61,203,0.1)',
      border: messageType === 'success' ? '1px solid var(--success)' : '1px solid var(--accent-a)',
      color: messageType === 'success' ? 'var(--success)' : 'var(--accent-a)'
    }">
      {{ message }}
    </div>

    <!-- Metrics -->
    <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(200px, 1fr)); gap:20px; margin-bottom:32px;">
      <div class="metric">
        <div style="font-size:32px; margin-bottom:8px;">📝</div>
        <div style="font-size:28px; font-weight:900; color:var(--text);">{{ articles.length }}</div>
        <div class="small">Total Articles</div>
      </div>
      <div class="metric">
        <div style="font-size:32px; margin-bottom:8px;">👁️</div>
        <div style="font-size:28px; font-weight:900; color:var(--text);">{{ totalViews }}</div>
        <div class="small">Total Views</div>
      </div>
    </div>

    <!-- Main Content -->
    <div style="display:grid; grid-template-columns:1fr; gap:24px;">

      <!-- Create/Edit Form -->
      <div style="background:var(--card); border:1px solid var(--glass-border); border-radius:16px; padding:28px;">
        <h3 style="color:var(--text); margin-bottom:20px;">
          {{ editMode ? '✏️ Edit Article' : '➕ Create New Article' }}
        </h3>

        <form @submit.prevent="handleSubmit">
          <!-- Title -->
          <div style="margin-bottom:20px;">
            <label style="display:block; margin-bottom:8px; font-weight:700; color:var(--text);">
              Title *
            </label>
            <input
              v-model="form.title"
              class="input"
              placeholder="Enter article title..."
              required
            />
          </div>

          <!-- Summary -->
          <div style="margin-bottom:20px;">
            <label style="display:block; margin-bottom:8px; font-weight:700; color:var(--text);">
              Summary *
            </label>
            <textarea
              v-model="form.summary"
              class="textarea"
              placeholder="Brief description..."
              required
              rows="3"
            ></textarea>
          </div>

          <!-- Tag -->
          <div style="margin-bottom:20px;">
            <label style="display:block; margin-bottom:8px; font-weight:700; color:var(--text);">
              Category *
            </label>
            <select v-model="form.tag" class="input" required>
              <option value="">-- Select Category --</option>
              <option value="ANIME">ANIME</option>
              <option value="GAMES">GAMES</option>
              <option value="MANGA">MANGA</option>
              <option value="EVENTS">EVENTS</option>
            </select>
          </div>

          <!-- Author -->
          <div style="margin-bottom:20px;">
            <label style="display:block; margin-bottom:8px; font-weight:700; color:var(--text);">
              Author
            </label>
            <input
              v-model="form.author"
              class="input"
              placeholder="Author name..."
            />
          </div>

          <!-- Content -->
          <div style="margin-bottom:20px;">
            <label style="display:block; margin-bottom:8px; font-weight:700; color:var(--text);">
              Content
            </label>
            <textarea
              v-model="form.content"
              class="textarea"
              placeholder="Full article content..."
              rows="6"
            ></textarea>
          </div>

          <!-- Image Upload -->
          <div style="margin-bottom:20px;">
            <label style="display:block; margin-bottom:8px; font-weight:700; color:var(--text);">
              Cover Image
            </label>

            <input
              ref="fileInput"
              type="file"
              accept="image/*"
              @change="handleImageUpload"
              style="display:none;"
            />

            <button
              type="button"
              class="btn-ghost"
              style="width:100%; margin-bottom:12px;"
              @click="$refs.fileInput.click()"
            >
              📸 {{ form.image ? 'Change Image' : 'Upload Image' }}
            </button>

            <!-- Image Preview -->
            <div v-if="form.image" style="position:relative; border-radius:12px; overflow:hidden; border:2px solid var(--glass-border);">
              <img :src="form.image" style="width:100%; display:block;" />
              <button
                type="button"
                @click="removeImage"
                style="position:absolute; top:12px; right:12px; width:32px; height:32px; border-radius:50%; background:rgba(0,0,0,0.8); color:#fff; border:2px solid var(--accent-a); cursor:pointer;"
              >
                ✕
              </button>
            </div>

            <p class="small" style="margin-top:8px; color:var(--muted);">
              Max 5MB (JPG, PNG, GIF)
            </p>
          </div>

          <!-- Buttons -->
          <div style="display:flex; gap:12px; justify-content:flex-end;">
            <button
              v-if="editMode"
              type="button"
              class="btn-ghost"
              @click="cancelEdit"
            >
              Cancel
            </button>

            <button
              type="submit"
              class="btn"
              :disabled="submitting"
            >
              {{ submitting ? 'Saving...' : (editMode ? '💾 Update' : '✨ Publish') }}
            </button>
          </div>
        </form>
      </div>

      <!-- Articles List -->
      <div style="background:var(--card); border:1px solid var(--glass-border); border-radius:16px; padding:28px;">
        <h3 style="color:var(--text); margin-bottom:20px;">
          📰 All Articles ({{ articles.length }})
        </h3>

        <div v-if="articles.length === 0" style="text-align:center; padding:40px; color:var(--muted);">
          No articles yet. Create your first one!
        </div>

        <div v-else style="display:flex; flex-direction:column; gap:12px;">
          <div
            v-for="article in articles"
            :key="article.id"
            style="display:flex; gap:12px; padding:12px; background:rgba(255,255,255,0.02); border:1px solid var(--glass-border); border-radius:10px; align-items:center;"
          >
            <!-- Thumbnail -->
            <img
              :src="article.image"
              style="width:60px; height:60px; object-fit:cover; border-radius:8px; flex-shrink:0;"
            />

            <!-- Info -->
            <div style="flex:1; min-width:0;">
              <div style="font-weight:700; color:var(--text); font-size:14px; overflow:hidden; text-overflow:ellipsis; white-space:nowrap;">
                {{ article.title }}
              </div>
              <div style="display:flex; gap:8px; margin-top:4px; align-items:center;">
                <span class="tag" style="font-size:10px; padding:4px 8px;">{{ article.tag }}</span>
                <span class="small">{{ article.views }} views</span>
              </div>
            </div>

            <!-- Actions -->
            <div style="display:flex; gap:6px;">
              <button
                @click="editArticle(article)"
                style="width:32px; height:32px; border-radius:8px; background:rgba(255,255,255,0.05); border:1px solid var(--glass-border); cursor:pointer; transition:all 0.2s;"
                title="Edit"
              >
                ✏️
              </button>
              <button
                @click="deleteArticle(article.id)"
                style="width:32px; height:32px; border-radius:8px; background:rgba(255,255,255,0.05); border:1px solid var(--glass-border); cursor:pointer; transition:all 0.2s;"
                title="Delete"
              >
                🗑️
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue';
import { authState } from '../store/auth.js';
import {
  getArticles,
  createArticle,
  updateArticle,
  deleteArticle as deleteArticleAPI,
  uploadImage
} from '../services/articles.js';

// State
const articles = ref([]);
const editMode = ref(false);
const currentEditId = ref(null);
const message = ref('');
const messageType = ref('');
const submitting = ref(false);
const fileInput = ref(null);

const form = ref({
  title: '',
  summary: '',
  tag: '',
  content: '',
  author: 'ACG Nexus Editorial Team',
  image: ''
});

// Computed
const totalViews = computed(() => {
  return articles.value.reduce((sum, a) => sum + a.views, 0);
});

// Methods
const showMessage = (msg, type) => {
  message.value = msg;
  messageType.value = type;
  setTimeout(() => {
    message.value = '';
  }, 5000);
};

const loadArticles = async () => {
  try {
    articles.value = await getArticles();
  } catch (err) {
    console.error('Error loading articles:', err);
    showMessage('Failed to load articles', 'error');
  }
};

const handleImageUpload = async (e) => {
  const file = e.target.files[0];
  if (!file) return;

  if (!file.type.startsWith('image/')) {
    showMessage('Please upload an image file', 'error');
    return;
  }

  if (file.size > 5 * 1024 * 1024) {
    showMessage('Image size cannot exceed 5MB', 'error');
    return;
  }

  try {
    form.value.image = await uploadImage(file);
    showMessage('Image uploaded successfully', 'success');
  } catch (err) {
    console.error('Image upload error:', err);
    showMessage('Image upload failed', 'error');
  }
};

const removeImage = () => {
  form.value.image = '';
  if (fileInput.value) {
    fileInput.value.value = '';
  }
};

const handleSubmit = async () => {
  if (!form.value.title || !form.value.summary || !form.value.tag) {
    showMessage('Please fill in all required fields', 'error');
    return;
  }

  try {
    submitting.value = true;

    if (editMode.value) {
      await updateArticle(currentEditId.value, form.value);
      showMessage('Article updated successfully!', 'success');
    } else {
      await createArticle(form.value);
      showMessage('Article published successfully!', 'success');
    }

    resetForm();
    await loadArticles();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  } catch (err) {
    console.error('Save error:', err);
    showMessage('Failed to save article', 'error');
  } finally {
    submitting.value = false;
  }
};

const editArticle = (article) => {
  editMode.value = true;
  currentEditId.value = article.id;
  form.value = {
    title: article.title,
    summary: article.summary,
    tag: article.tag,
    content: article.content || '',
    author: article.author || 'ACG Nexus Editorial Team',
    image: article.image || ''
  };
  window.scrollTo({ top: 0, behavior: 'smooth' });
};

const cancelEdit = () => {
  if (confirm('Discard changes?')) {
    resetForm();
  }
};

const deleteArticle = async (id) => {
  const article = articles.value.find(a => a.id === id);
  if (!confirm(`Delete "${article?.title}"?\n\nThis action cannot be undone.`)) {
    return;
  }

  try {
    await deleteArticleAPI(id);
    showMessage('Article deleted successfully', 'success');
    await loadArticles();
  } catch (err) {
    console.error('Delete error:', err);
    showMessage('Failed to delete article', 'error');
  }
};

const resetForm = () => {
  editMode.value = false;
  currentEditId.value = null;
  form.value = {
    title: '',
    summary: '',
    tag: '',
    content: '',
    author: 'ACG Nexus Editorial Team',
    image: ''
  };
  if (fileInput.value) {
    fileInput.value.value = '';
  }
};

// Lifecycle
onMounted(async () => {
  await loadArticles();
});
</script>

<style scoped>
/* Add any custom styles here if needed */
</style>