<template>
  <div class="post-detail" v-if="post">
    <div class="post-header">
      <h1>{{ post.title }}</h1>
      <div class="post-meta">
        <span>作者：{{ post.author.username }}</span>
        <span>|</span>
        <span>创建于：{{ formatDate(post.created_at) }}</span>
        <span v-if="post.updated_at !== post.created_at">|</span>
        <span v-if="post.updated_at !== post.created_at">更新于：{{ formatDate(post.updated_at) }}</span>
      </div>
      <div v-if="isAuthor" class="post-actions">
        <button @click="$router.push(`/posts/${post.id}/edit`)" class="btn-edit">编辑</button>
        <button @click="handleDelete" class="btn-delete">删除</button>
      </div>
    </div>

    <div class="post-content" v-html="renderedContent"></div>

    <div class="comments-section">
      <h3>评论 ({{ comments.length }})</h3>

      <div v-if="auth.state.token" class="comment-form">
        <textarea v-model="newComment" placeholder="写下你的评论..." rows="3"></textarea>
        <button @click="handleAddComment" :disabled="!newComment.trim() || submitting" class="btn-submit">
          {{ submitting ? '提交中...' : '发表评论' }}
        </button>
      </div>
      <p v-else class="login-hint">
        <router-link to="/login">登录</router-link>后即可发表评论
      </p>

      <div v-if="comments.length === 0" class="no-comments">暂无评论</div>
      <div v-for="comment in comments" :key="comment.id" class="comment-item">
        <div class="comment-header">
          <strong>{{ comment.author.username }}</strong>
          <span class="comment-time">{{ formatDate(comment.created_at) }}</span>
          <button
            v-if="auth.state.user?.id === comment.author_id"
            @click="handleDeleteComment(comment.id)"
            class="btn-delete-sm"
          >
            删除
          </button>
        </div>
        <p class="comment-content">{{ comment.content }}</p>
      </div>
    </div>
  </div>
  <div v-else-if="loading" class="loading">加载中...</div>
</template>

<script setup>
import { ref, onMounted, computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { postAPI, commentAPI } from '../api'
import { useAuth } from '../store/auth'

const route = useRoute()
const router = useRouter()
const auth = useAuth()

const post = ref(null)
const comments = ref([])
const loading = ref(true)
const newComment = ref('')
const submitting = ref(false)

const isAuthor = computed(() => {
  return auth.state.user?.id === post.value?.author_id
})

// 简单的内容渲染，将换行转为 <br> 和段落
const renderedContent = computed(() => {
  if (!post.value) return ''
  return post.value.content
    .split('\n')
    .map(line => line.trim())
    .filter(line => line)
    .map(line => `<p>${line}</p>`)
    .join('')
})

onMounted(async () => {
  const postId = route.params.id
  try {
    const [postRes, commentRes] = await Promise.all([
      postAPI.get(postId),
      commentAPI.list(postId),
    ])
    post.value = postRes.data
    comments.value = commentRes.data
  } catch (err) {
    console.error('获取文章详情失败:', err)
  } finally {
    loading.value = false
  }
})

async function handleAddComment() {
  if (!newComment.value.trim()) return
  submitting.value = true
  try {
    const res = await commentAPI.create(route.params.id, { content: newComment.value })
    comments.value.push(res.data)
    newComment.value = ''
  } catch (err) {
    console.error('添加评论失败:', err)
  } finally {
    submitting.value = false
  }
}

async function handleDelete() {
  if (!confirm('确定要删除这篇文章吗？')) return
  try {
    await postAPI.delete(route.params.id)
    router.push('/')
  } catch (err) {
    console.error('删除文章失败:', err)
  }
}

async function handleDeleteComment(commentId) {
  if (!confirm('确定要删除这条评论吗？')) return
  try {
    await commentAPI.delete(commentId)
    comments.value = comments.value.filter((c) => c.id !== commentId)
  } catch (err) {
    console.error('删除评论失败:', err)
  }
}

function formatDate(dateStr) {
  const d = new Date(dateStr)
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')} ${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`
}
</script>

<style scoped>
.post-detail {
  max-width: 800px;
  margin: 0 auto;
}

.post-header {
  margin-bottom: 24px;
}

.post-header h1 {
  color: #2c3e50;
  font-size: 28px;
  margin-bottom: 8px;
}

.post-meta {
  color: #95a5a6;
  font-size: 13px;
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
}

.post-actions {
  margin-top: 12px;
  display: flex;
  gap: 8px;
}

.btn-edit,
.btn-delete {
  padding: 6px 16px;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  font-size: 13px;
}

.btn-edit {
  background: #3498db;
  color: #fff;
}

.btn-delete {
  background: #e74c3c;
  color: #fff;
}

.post-content {
  background: #fff;
  border: 1px solid #e0e0e0;
  border-radius: 8px;
  padding: 24px;
  margin-bottom: 32px;
  line-height: 1.8;
  color: #333;
}

.comments-section {
  margin-top: 32px;
}

.comments-section h3 {
  color: #2c3e50;
  margin-bottom: 16px;
}

.comment-form {
  margin-bottom: 20px;
}

.comment-form textarea {
  width: 100%;
  padding: 10px;
  border: 1px solid #ddd;
  border-radius: 4px;
  font-size: 14px;
  resize: vertical;
  box-sizing: border-box;
}

.comment-form textarea:focus {
  outline: none;
  border-color: #3498db;
}

.btn-submit {
  margin-top: 8px;
  padding: 8px 20px;
  background: #3498db;
  color: #fff;
  border: none;
  border-radius: 4px;
  cursor: pointer;
}

.btn-submit:disabled {
  background: #85c1e9;
  cursor: not-allowed;
}

.login-hint {
  color: #7f8c8d;
  margin-bottom: 16px;
}

.comment-item {
  background: #f8f9fa;
  border: 1px solid #e0e0e0;
  border-radius: 6px;
  padding: 12px 16px;
  margin-bottom: 10px;
}

.comment-header {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 6px;
  font-size: 13px;
}

.comment-time {
  color: #95a5a6;
}

.comment-content {
  color: #333;
  font-size: 14px;
  line-height: 1.6;
}

.btn-delete-sm {
  margin-left: auto;
  background: none;
  border: none;
  color: #e74c3c;
  cursor: pointer;
  font-size: 12px;
}

.no-comments {
  color: #95a5a6;
  text-align: center;
  padding: 20px;
}

.loading {
  text-align: center;
  color: #95a5a6;
  padding: 60px;
  font-size: 16px;
}
</style>
