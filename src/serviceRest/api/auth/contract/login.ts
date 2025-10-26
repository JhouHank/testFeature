import { initContract } from '@ts-rest/core';
import { loginSchema } from '@/service/api/auth/schema/login';
import { z } from 'zod';

export const tsloginContract = initContract().router({
  Login777: {
    method: 'POST',
    path: '/auth/login',
    body: loginSchema.loginRequest,
    responses: {
      200: loginSchema.loginResponse,
      401: z.object({
        test: z.string(),
      }),
    },
    summary: 'Login',
  },
  test401888: {
    method: 'POST',
    path: '/auth/login401',
    body: loginSchema.loginRequest,
    responses: {
      200: loginSchema.loginResponse,
      401: z.object({
        test: z.string(),
      }),
    },
    summary: 'Login401',
  },
});

// import { initContract } from '@ts-rest/core';
// import { z } from 'zod';

// const c = initContract();

// export const contract = c.router({
//   searchPokemon: {
//     method: 'GET',
//     path: '/pokemon',
//     query: z.object({
//       name: z.string().optional(),
//       type: z.string().optional(),
//     }),
//     responses: {
//       200: z.object({
//         name: z.string(),
//         type: z.string(),
//       }),
//     },
//     summary: 'Search for a pokemon',
//   },
// });
