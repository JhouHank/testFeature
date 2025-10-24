import { request } from '@/service/request';
import { initContract } from '@ts-rest/core';
import type { z } from 'zod';

export const LoginAPI = initContract().router({
  login: loginRequest,
  logout: logoutRequest,
});

/** 驗證身份相關 */
import { loginSchema, logoutSchema } from '@/service/api/auth/schema/login';
import { loginRequest, logoutRequest } from '@/service/api/auth/contract/login';

// 型別推斷
export type LoginRequest = z.infer<typeof loginSchema.payload>;
export type LoginResponse = z.infer<typeof loginSchema.response>;
export type LogoutRequest = z.infer<typeof logoutSchema.payload>;
export type LogoutResponse = z.infer<typeof logoutSchema.response>;

/**
 * 使用者登入
 */
export const userLogin = <T>(data: T) =>
  request({
    url: loginRequest.path,
    method: loginRequest.method,
    headers: { 'Content-Type': 'application/json' },
    data: data as T,
  });

/**
 * 使用者登出
 */
export const userLogout = async () => {
  const response = await request<LogoutResponse>({
    url: logoutRequest.path,
    method: logoutRequest.method,
  });
  return response.data;
};
