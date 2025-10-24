import type { AppRoute } from '@ts-rest/core';
import { loginSchema, logoutSchema } from '@/service/api/auth/schema/login';

// satisfies 運算符是 TypeScript 4.9 版本引入的一個新特性。
// 它的主要用途是進行類型檢查，同時保留字面量類型的精確性。

export const loginRequest = {
  method: 'POST',
  path: '/auth/login',
  body: loginSchema.payload,
  summary: '使用者登入',
  responses: {
    200: loginSchema.response,
  },
} satisfies AppRoute;

export const logoutRequest = {
  method: 'POST',
  path: '/auth/logout',
  body: logoutSchema.payload,
  summary: '使用者登出',
  responses: {
    200: logoutSchema.response,
  },
} satisfies AppRoute;
