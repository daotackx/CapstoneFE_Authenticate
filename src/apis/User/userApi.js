import authorizedAxiosInstance from '../../utils/authorizedAxios'
export const getUsersAPI = (data) => {
  const res = authorizedAxiosInstance.get('api/v1/users/', data)
  return res
}

export const getMeAPI = () => {
  const res = authorizedAxiosInstance.get('api/v1/users/me')
  return res
}