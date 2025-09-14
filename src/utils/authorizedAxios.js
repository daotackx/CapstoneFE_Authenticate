import axios from 'axios'
import { refreshTokenAPI } from '../apis/Auth/authApi'
import { handleLogoutAPI } from '../apis/Auth/authApi'
import { message } from 'antd'

let authorizedAxiosInstance = axios.create({
  baseURL: import.meta.env.VITE_BACKEND_URL,
  timeout: 15000,
  headers: {
    'Content-Type': 'application/json'
  }
})

// Add a request interceptor: Can thiệp vào giữa những cái request API
authorizedAxiosInstance.interceptors.request.use(
  (config) => {
    const accessToken = localStorage.getItem('accessToken')
    if (accessToken) {
      config.headers.Authorization = `Bearer ${accessToken}`
    }
    return config
  },
  (error) => {
    // Do something with request error
    return Promise.reject(error)
  }
)

// Add a response interceptor
authorizedAxiosInstance.interceptors.response.use(
  (response) => {
    return response
  },
  (error) => {
    // Neu TH nhan ma 401 tu BE thi goi api logout luon
    if (error.response?.status === 401) {
      handleLogoutAPI().then(() => {
        window.location.href = '/login'
      })
    }
    // Neu nhu nhan ma 410 tu BE, se goi api refresh token de lam moi accessToken

    // Dau tien lay duoc cac request API dang bi loi thong qua error.config
    const originalRequest = error.config
    if (error.response?.status === 410 && !originalRequest._retry) {
      originalRequest._retry = true

      // Lay refreshToken tu localStorage
      const refreshToken = localStorage.getItem('refreshToken')
      // Call refresh token API
      return refreshTokenAPI(refreshToken)
        .then((res) => {
          // Luu accessToken moi vao localStorage
          const { accessToken } = res.data
          localStorage.setItem('accessToken', accessToken)
          authorizedAxiosInstance.defaults.headers.Authorization = `Bearer ${accessToken}`

          return authorizedAxiosInstance(originalRequest)
        })
        .catch((_error) => {
          handleLogoutAPI().then(() => {
            window.location.href = '/login'
          })
          return Promise.reject(_error)
        })
    }

    if (error.response?.status !== 410) {
      message.error('Có lỗi xảy ra, vui lòng thử lại.' || error?.message)
    }
    return Promise.reject(error)
  }
)

export default authorizedAxiosInstance
