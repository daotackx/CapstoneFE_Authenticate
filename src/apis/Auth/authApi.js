import authorizedAxiosInstance from '../../utils/authorizedAxios'
export const googleLoginAPI = (idToken) => {
  return authorizedAxiosInstance.post('api/v1/auth/google-login', { idToken })
}

export const forgotPasswordAPI = (email) => {
  return authorizedAxiosInstance.post('api/v1/auth/forgot-password', { email })
}

export const resetPasswordAPI = (token, newPassword) => {
  return authorizedAxiosInstance.post('api/v1/auth/reset-password', { token, newPassword })
}

export const loginAPI = (data) => {
  return authorizedAxiosInstance.post('api/v1/auth/login', data)
}

export const registerAPI = (data) => {
  return authorizedAxiosInstance.post('api/v1/auth/register', data)
}

export const refreshTokenAPI = async (refreshToken) => {
  return await authorizedAxiosInstance.put('api/v1/auth/refresh-token', {
    refreshToken
  })
}

export const changePasswordAPI = (oldPassword, newPassword) => {
  return authorizedAxiosInstance.post('api/v1/auth/change-password', {
    oldPassword,
    newPassword
  })
}
export const verifyEmailAPI = (email, token) => {
  return authorizedAxiosInstance.get('api/v1/auth/verify-email', {
    params: { email, token }
  })
}

export const handleLogoutAPI = async () => {
  localStorage.removeItem('accessToken')
  localStorage.removeItem('refreshToken')
}
