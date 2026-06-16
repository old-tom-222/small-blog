import { reactive } from 'vue'

// 简单的反应式状态管理，无需 Vuex
const state = reactive({
  user: JSON.parse(localStorage.getItem('user') || 'null'),
  token: localStorage.getItem('token') || '',
})

export function useAuth() {
  const setAuth = (token, user) => {
    state.token = token
    state.user = user
    localStorage.setItem('token', token)
    localStorage.setItem('user', JSON.stringify(user))
  }

  const clearAuth = () => {
    state.token = ''
    state.user = null
    localStorage.removeItem('token')
    localStorage.removeItem('user')
  }

  const isLoggedIn = () => !!state.token

  return { state, setAuth, clearAuth, isLoggedIn }
}
