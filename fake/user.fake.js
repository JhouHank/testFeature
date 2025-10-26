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
    timeout: 2000, // 延遲幾秒
    response: ({ body }) => {
      // 假設帳號為 test，密碼為 123456
      if (body.account === 'test' && body.password === '123456') {
        return {
          code: 1,
          msg: '登入成功',
          data: {
            user: { id: 1, account: 'test' },
            token: `mock-jwt-token-${Math.random().toString(36).substring(2, 15)}`,
          },
        };
      }
      return {
        code: 0,
        msg: '帳號或密碼錯誤',
        data: null,
      };
    },
  },
  {
    url: '/api/auth/login401',
    method: 'POST',
    statusCode: 401,
    response: () => ({
      msg: 'Fail login401',
    }),
  },
  {
    url: '/api/mock/test401',
    method: 'GET',
    statusCode: 401,
    response: () => ({
      msg: 'Unauthorized777',
    }),
  },
  {
    url: '/api/mock/test404',
    method: 'GET',
    statusCode: 404,
    response: () => ({
      msg: 'Not Found999',
    }),
  },
]);
