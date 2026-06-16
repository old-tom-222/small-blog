<template>
  <div class="auth-page">
    <div class="auth-card">
      <h2>登录</h2>
      <form @submit.prevent="handleLogin">
        <div class="form-group">
          <label>用户名</label>
          <input v-model="form.username" type="text" required placeholder="请输入用户名" />
        </div>
        <div class="form-group">
          <label>密码</label>
          <input v-model="form.password" type="password" required placeholder="请输入密码" />
        </div>
        <p v-if="error" class="error">{{ error }}</p>
        <button type="submit" class="btn-primary" :disabled="submitting">
          {{ submitting ? '登录中...' : '登录' }}
        </button>
      </form>
      <p class="auth-link">
        还没有账号？<router-link to="/register">立即注册</router-link>
      </p>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { authAPI } from '../api'
import { useAuth } from '../store/auth'
import { useRouter, useRoute } from 'vue-router'

const form = ref({ username: '', password: '' })
const error = ref('')
const submitting = ref(false)
const auth = useAuth()
const router = useRouter()
const route = useRoute()

async function handleLogin() {
  error.value = ''
  submitting.value = true
  try {
    const res = await authAPI.login(form.value)
    // 登录成功后获取用户信息
    localStorage.setItem('token', res.data.access_token)
    const userRes = await authAPI.getMe()
    auth.setAuth(res.data.access_token, userRes.data)
    const redirect = route.query.redirect || '/'
    router.push(redirect)
  } catch (err) {
    error.value = err.response?.data?.detail || '登录失败，请重试'
  } finally {
    submitting.value = false
  }
}
</script>

<style scoped>
.auth-page {
  display: flex;
  justify-content: center;
  padding-top: 60px;
}

.auth-card {
  background: #fff;
  border: 1px solid #e0e0e0;
  border-radius: 8px;
  padding: 32px;
  width: 360px;
}

.auth-card h2 {
  text-align: center;
  margin-bottom: 24px;
  color: #2c3e50;
}

.form-group {
  margin-bottom: 16px;
}

.form-group label {
  display: block;
  margin-bottom: 6px;
  color: #555;
  font-size: 14px;
}

.form-group input {
  width: 100%;
  padding: 10px;
  border: 1px solid #ddd;
  border-radius: 4px;
  font-size: 14px;
  box-sizing: border-box;
}

.form-group input:focus {
  outline: none;
  border-color: #3498db;
}

.btn-primary {
  width: 100%;
  padding: 10px;
  background: #3498db;
  color: #fff;
  border: none;
  border-radius: 4px;
  font-size: 16px;
  cursor: pointer;
}

.btn-primary:hover {
  background: #2980b9;
}

.btn-primary:disabled {
  background: #85c1e9;
  cursor: not-allowed;
}

.error {
  color: #e74c3c;
  font-size: 14px;
  margin-bottom: 12px;
  text-align: center;
}

.auth-link {
  text-align: center;
  margin-top: 16px;
  font-size: 14px;
  color: #7f8c8d;
}

.auth-link a {
  color: #3498db;
}
</style>
