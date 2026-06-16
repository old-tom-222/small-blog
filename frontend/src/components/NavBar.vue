<template>
  <nav class="navbar">
    <div class="nav-container">
      <router-link to="/" class="nav-brand">My Blog</router-link>
      <div class="nav-links">
        <router-link to="/" class="nav-link">首页</router-link>
        <template v-if="auth.state.token">
          <router-link to="/posts/new" class="nav-link">写文章</router-link>
          <span class="nav-link user-info">{{ auth.state.user?.username }}</span>
          <button @click="handleLogout" class="nav-link btn-logout">退出</button>
        </template>
        <template v-else>
          <router-link to="/login" class="nav-link">登录</router-link>
          <router-link to="/register" class="nav-link">注册</router-link>
        </template>
      </div>
    </div>
  </nav>
</template>

<script setup>
import { useAuth } from '../store/auth'
import { useRouter } from 'vue-router'

const auth = useAuth()
const router = useRouter()

function handleLogout() {
  auth.clearAuth()
  router.push('/')
}
</script>

<style scoped>
.navbar {
  background: #2c3e50;
  padding: 0 20px;
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: 1000;
}

.nav-container {
  max-width: 1100px;
  margin: 0 auto;
  display: flex;
  justify-content: space-between;
  align-items: center;
  height: 56px;
}

.nav-brand {
  color: #fff;
  font-size: 20px;
  font-weight: bold;
  text-decoration: none;
}

.nav-links {
  display: flex;
  align-items: center;
  gap: 16px;
}

.nav-link {
  color: #bdc3c7;
  text-decoration: none;
  font-size: 14px;
  transition: color 0.2s;
  background: none;
  border: none;
  cursor: pointer;
  padding: 0;
}

.nav-link:hover,
.nav-link.router-link-active {
  color: #fff;
}

.user-info {
  color: #3498db !important;
}

.btn-logout {
  color: #e74c3c !important;
}
</style>
