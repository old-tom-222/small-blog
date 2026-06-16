<template>
  <div class="editor-page">
    <div class="editor-card">
      <h2>编辑文章</h2>
      <form @submit.prevent="handleSubmit">
        <div class="form-group">
          <label>标题</label>
          <input v-model="form.title" type="text" required placeholder="请输入文章标题" />
        </div>
        <div class="form-group">
          <label>内容</label>
          <textarea v-model="form.content" required placeholder="请输入文章内容..." rows="15"></textarea>
        </div>
        <p v-if="error" class="error">{{ error }}</p>
        <div class="form-actions">
          <button type="button" @click="$router.back()" class="btn-cancel">取消</button>
          <button type="submit" class="btn-submit" :disabled="submitting">
            {{ submitting ? '保存中...' : '保存修改' }}
          </button>
        </div>
      </form>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { postAPI } from '../api'
import { useRoute, useRouter } from 'vue-router'

const route = useRoute()
const router = useRouter()

const form = ref({ title: '', content: '' })
const error = ref('')
const submitting = ref(false)
const loading = ref(true)

onMounted(async () => {
  try {
    const res = await postAPI.get(route.params.id)
    form.value.title = res.data.title
    form.value.content = res.data.content
  } catch (err) {
    console.error('获取文章失败:', err)
    router.push('/')
  } finally {
    loading.value = false
  }
})

async function handleSubmit() {
  if (!form.value.title.trim() || !form.value.content.trim()) {
    error.value = '请填写标题和内容'
    return
  }
  error.value = ''
  submitting.value = true
  try {
    const res = await postAPI.update(route.params.id, form.value)
    router.push(`/posts/${res.data.id}`)
  } catch (err) {
    error.value = err.response?.data?.detail || '保存失败'
  } finally {
    submitting.value = false
  }
}
</script>

<style scoped>
.editor-page {
  max-width: 800px;
  margin: 0 auto;
}

.editor-card {
  background: #fff;
  border: 1px solid #e0e0e0;
  border-radius: 8px;
  padding: 32px;
}

.editor-card h2 {
  margin-bottom: 24px;
  color: #2c3e50;
}

.form-group {
  margin-bottom: 24px;
}

.form-group label {
  display: block;
  margin-bottom: 8px;
  color: #555;
  font-size: 15px;
}

.form-group input,
.form-group textarea {
  width: 100%;
  padding: 10px;
  border: 1px solid #ddd;
  border-radius: 4px;
  font-size: 14px;
  box-sizing: border-box;
}

.form-group input:focus,
.form-group textarea:focus {
  outline: none;
  border-color: #3498db;
}

.form-group textarea {
  resize: vertical;
  font-family: inherit;
}

.form-actions {
  display: flex;
  justify-content: flex-end;
  gap: 12px;
}

.btn-cancel {
  padding: 10px 24px;
  background: #95a5a6;
  color: #fff;
  border: none;
  border-radius: 4px;
  cursor: pointer;
}

.btn-submit {
  padding: 10px 24px;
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

.error {
  color: #e74c3c;
  font-size: 14px;
  margin-bottom: 12px;
}
</style>
