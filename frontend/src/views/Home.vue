<template>
  <div class="home">
    <div class="hero">
      <h1>欢迎来到 My Blog</h1>
      <p>分享知识，记录生活</p>
    </div>

    <div class="posts-list">
      <div v-if="loading" class="loading">加载中...</div>
      <div v-else-if="posts.length === 0" class="empty">暂无文章</div>
      <div v-else>
        <div v-for="post in posts" :key="post.id" class="post-card" @click="$router.push(`/posts/${post.id}`)">
          <h2 class="post-title">{{ post.title }}</h2>
          <div class="post-meta">
            <span>作者：{{ post.author.username }}</span>
            <span>|</span>
            <span>{{ formatDate(post.created_at) }}</span>
            <span>|</span>
            <span>{{ post.comment_count }} 条评论</span>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { postAPI } from '../api'

const posts = ref([])
const loading = ref(true)

onMounted(async () => {
  try {
    const res = await postAPI.list()
    posts.value = res.data
  } catch (err) {
    console.error('获取文章列表失败:', err)
  } finally {
    loading.value = false
  }
})

function formatDate(dateStr) {
  const d = new Date(dateStr)
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')} ${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`
}
</script>

<style scoped>
.home {
  max-width: 800px;
  margin: 0 auto;
}

.hero {
  text-align: center;
  padding: 40px 0;
}

.hero h1 {
  font-size: 32px;
  color: #2c3e50;
  margin-bottom: 8px;
}

.hero p {
  color: #7f8c8d;
  font-size: 16px;
}

.post-card {
  background: #fff;
  border: 1px solid #e0e0e0;
  border-radius: 8px;
  padding: 20px;
  margin-bottom: 16px;
  cursor: pointer;
  transition: box-shadow 0.2s;
}

.post-card:hover {
  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.1);
}

.post-title {
  font-size: 20px;
  color: #2c3e50;
  margin-bottom: 8px;
}

.post-meta {
  color: #95a5a6;
  font-size: 13px;
  display: flex;
  gap: 8px;
}

.loading,
.empty {
  text-align: center;
  color: #95a5a6;
  padding: 40px;
  font-size: 16px;
}
</style>
