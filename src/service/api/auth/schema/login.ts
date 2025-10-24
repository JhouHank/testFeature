import { z } from 'zod';
// import { originPermissionsSchema } from '@/service/schema/role';

const LoginRequestSchema = z.object({
  account: z.string(),
  password: z.string(),
  // gauthCode: z.string(),
});

const SuccessDataSchema = z.object({
  // permissions: originPermissionsSchema,
  user: z.object({
    id: z.number(),
    account: z.string(),
  }),
  token: z.string(),
});

const LoginResponseSchema = z.object({
  code: z.number(),
  msg: z.string(),
  time: z.number(),
  data: SuccessDataSchema.nullable(), // 成功才會有 data，否則可能為 null
});

const errorResponseSchema = z.object({
  message: z.string(),
});

export const loginSchema = {
  // 請求參數
  payload: LoginRequestSchema,
  // 正常回傳格式
  response: LoginResponseSchema,
  errorResponse: errorResponseSchema,
};

const LogoutRequestSchema = z.object({});

const LogoutResponseSchema = z.object({
  code: z.number(),
  msg: z.string(),
  time: z.number(),
});

export const logoutSchema = {
  payload: LogoutRequestSchema,
  response: LogoutResponseSchema,
  errorResponse: errorResponseSchema,
};
