/** @type {import('vite-plugin-fake-server/client').FakeRoute[]} */
import { defineFakeRoute } from 'vite-plugin-fake-server/client';

/**
 * 模擬登入 API
 * 符合 src/service/api/auth/schema/login.ts 中定義的 schema
 */
export default defineFakeRoute([
  {
    url: '/api/auth/login',
    method: 'POST',
    statusCode: 200,
    timeout: 5000,
    response: () => ({
      code: 200,
      msg: '登入成功',
      time: Date.now(),
      data: {
        user: {
          id: 1,
          account: 'test',
        },
        token: 'mock-jwt-token-' + Math.random().toString(36).substring(2, 15),
      },
    }),
  },
  {
    url: '/api/auth/logout',
    method: 'POST',
    response: () => ({
      code: 200,
      msg: '登出成功',
      time: Date.now(),
    }),
  },
  {
    url: '/api/mock/errorAPI',
    timeout: 1000,
    method: 'GET',
    response: () => {
      return {
        status: 'error',
        code: 404,
        message: 'Not found',
      };
    },
  },
  {
    url: '/api/mock/echo',
    timeout: 1000, // 延遲1秒
    method: 'POST',
    response: ({ body }) => ({
      code: 200,
      msg: 'Success',
      time: Date.now(),
      data: body,
    }),
  },
  {
    url: '/api/mock/test401',
    statusCode: 401,
    response: () => ({
      msg: 'Unauthorized',
      time: Date.now(),
    }),
  },
  {
    url: '/api/mock/test403',
    statusCode: 403,
    response: () => ({
      msg: 'Forbidden',
      time: Date.now(),
    }),
  },
  {
    url: '/api/mock/test404',
    statusCode: 404,
    response: () => ({
      msg: 'Not Found',
      time: Date.now(),
    }),
  },
  {
    url: '/api/mock/test500',
    statusCode: 500,
    response: () => ({
      msg: 'Internal Server Error',
      time: Date.now(),
    }),
  },
]);
