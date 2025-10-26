import { request } from '@/service/request';
import { initContract } from '@ts-rest/core';
import type { z } from 'zod';

import { loginSchema } from '@/service/api/auth/schema/login';
import { loginContract } from '@/service/api/auth/contract/login';

// 這裡是方便日後調用整包contract的時候使用
export const LoginAPI = initContract().router({
  login: loginContract.loginRequest,
});

export type LoginRequest = z.infer<typeof loginSchema.loginRequest>;
export type LoginResponse = z.infer<typeof loginSchema.loginResponse>;

export const userLogin = async (data: LoginRequest): Promise<LoginResponse> => {
  const response = await request({
    url: loginContract.loginRequest.path,
    method: loginContract.loginRequest.method,
    headers: { 'Content-Type': 'application/json' },
    data,
  });
  return response.data;
};
