export interface User {
  id?: number
  name: string
  email: string
  phone?: string
  age?: number
  createdAt?: string
  updatedAt?: string
}

export interface ApiResponse<T> {
  code: number
  message: string
  data: T
}
