import axios from 'axios'

const api = axios.create({
  baseURL: '/api',
  timeout: 10000,
})

// 请求拦截器：自动添加 token
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token')
    if (token) {
      config.headers.Authorization = `Bearer ${token}`
    }
    return config
  },
  (error) => Promise.reject(error)
)

// 响应拦截器：处理 401 错误
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response && error.response.status === 401) {
      localStorage.removeItem('token')
      localStorage.removeItem('user')
      window.location.href = '/login'
    }
    return Promise.reject(error)
  }
)

// ===== 认证 API =====
export const authAPI = {
  register(data) {
    return api.post('/auth/register', data)
  },
  login(data) {
    return api.post('/auth/login', data)
  },
  getMe() {
    return api.get('/auth/me')
  },
}

// ===== 文章 API =====
export const postAPI = {
  list(skip = 0, limit = 20) {
    return api.get('/posts', { params: { skip, limit } })
  },
  get(postId) {
    return api.get(`/posts/${postId}`)
  },
  create(data) {
    return api.post('/posts', data)
  },
  update(postId, data) {
    return api.put(`/posts/${postId}`, data)
  },
  delete(postId) {
    return api.delete(`/posts/${postId}`)
  },
}

// ===== 评论 API =====
export const commentAPI = {
  list(postId) {
    return api.get(`/posts/${postId}/comments`)
  },
  create(postId, data) {
    return api.post(`/posts/${postId}/comments`, data)
  },
  delete(commentId) {
    return api.delete(`/comments/${commentId}`)
  },
}

export default api
