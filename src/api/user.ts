import request from '@/utils/request'
import type { ApiResponse, User } from '@/types'

export const userApi = {
  getAll(): Promise<ApiResponse<User[]>> {
    return request.get('/users')
  },

  getById(id: number): Promise<ApiResponse<User>> {
    return request.get(`/users/${id}`)
  },

  create(user: User): Promise<ApiResponse<User>> {
    return request.post('/users', user)
  },

  update(id: number, user: User): Promise<ApiResponse<User>> {
    return request.put(`/users/${id}`, user)
  },

  delete(id: number): Promise<ApiResponse<void>> {
    return request.delete(`/users/${id}`)
  }
}
