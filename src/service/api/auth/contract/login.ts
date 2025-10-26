import type { AppRoute } from '@ts-rest/core';
import { loginSchema, ErrorSchema } from '@/service/api/auth/schema/login';

// satisfies 運算符是 TypeScript 4.9 版本引入的一個新特性。
// 它的主要用途是進行類型檢查，同時保留字面量類型的精確性。

export const loginRequest = {
  method: 'POST',
  path: '/auth/login',
  body: loginSchema.loginRequest,
  summary: '登入', // 標示用的唯一名稱，可以是中文
  responses: {
    // 看跟後端約定好的錯誤碼有幾種，就給不同的response
    200: loginSchema.loginResponse,
    401: ErrorSchema,
  },
} satisfies AppRoute;

export const loginContract = {
  loginRequest,
} satisfies Record<string, AppRoute>;
