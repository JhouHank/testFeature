import { request } from '@/service/request';
import { initClient, initContract } from '@ts-rest/core';
import type { z } from 'zod';

import { isAxiosError } from 'axios';

import { loginSchema } from '@/service/api/auth/schema/login';
import { loginContract } from '@/service/api/auth/contract/login';
import { tsloginContract } from '@/service/api/auth/contract/tslogin';

// 這裡是方便日後調用整包contract的時候使用
export const LoginAPI = initContract().router({
  login: loginContract.loginRequest,
  test401: loginContract.loginRequest,
});

export type LoginRequest = z.infer<typeof loginSchema.loginRequest>;
export type LoginResponse = z.infer<typeof loginSchema.loginResponse>;

export const userLogin = async (data: LoginRequest) => {
  const response = await request({
    url: loginContract.loginRequest.path,
    method: loginContract.loginRequest.method,
    headers: { 'Content-Type': 'application/json' },
    data,
  });
  return response.data;
};

// export const tsuserLogin = initClient(LoginAPI, {
//   baseUrl: '/api',
// });
export const tsuserLogin = async (data: LoginRequest) => {
  const response = await initClient(tsloginContract, {
    baseUrl: '',
    api: async (args) => {
      console.log('args:', args);

      try {
        const response = await request({
          url: args.path,
          method: args.method,
          headers: args.headers,
          data,
        });

        return {
          status: response.status,
          body: response.data,
          headers: new Headers(response.headers as Record<string, string>),
        };
      } catch (error) {
        if (isAxiosError(error) && error.response) {
          return {
            status: error.response.status,
            body: error.response.data,
            headers: new Headers(
              error.response.headers as Record<string, string>,
            ),
          };
        }
        throw error;
      }
    },
  }).Login777({
    body: data,
  });
  return response.body;
};

export const tstest401 = async (data: LoginRequest) => {
  const response = await initClient(tsloginContract, {
    baseUrl: '',
    api: async (args) => {
      console.log('args:', args);

      try {
        const response = await request({
          url: args.path,
          method: args.method,
          headers: args.headers,
          data,
        });

        return {
          status: response.status,
          body: response.data,
          headers: new Headers(response.headers as Record<string, string>),
        };
      } catch (error) {
        if (isAxiosError(error) && error.response) {
          return {
            status: error.response.status,
            body: error.response.data,
            headers: new Headers(
              error.response.headers as Record<string, string>,
            ),
          };
        }
        throw error;
      }
    },
  }).test401888({
    body: data,
  });
  return response.body;
};
