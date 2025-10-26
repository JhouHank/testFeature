import { z } from 'zod';

// 統一回傳格式
// 正常來說如果有很多API，這個不會寫在這裡
// 而是會寫在一個更上層的通用schema，然後引入進來
const commonResponseSchema = z.object({
  code: z.number(),
  msg: z.string(),
  data: z.object({}).passthrough(),
});

export const ErrorSchema = z.object({
  code: z.number(),
  msg: z.string(),
});

// 請求參數：送API時應該要什麼樣格式的參數
const LoginRequestSchema = z.object({
  account: z.string(),
  password: z.string(),
});

// 回傳格式：API回傳成功時應該要什麼樣的格式
const LoginResponseSchema = z.object({
  ...commonResponseSchema.shape,
  data: z.object({
    user: z.object({
      id: z.number(),
      account: z.string(),
    }),
    token: z.string(),
  }),
});

// 集成後丟出去，因為並非每隻schema都有必要外露
export const loginSchema = {
  loginRequest: LoginRequestSchema,
  loginResponse: LoginResponseSchema,
};

// 問題：登入如果輸入錯誤的帳號密碼，會是有特定的http code嗎？
// 以下AI回答
// 常見有三種做法，沒有標準答案
// 1. 回傳 400 Bad Request：
//    這是最常見且語意上最貼切的做法。401 的官方定義是「請求需要使用者認證」。當使用者提供了帳號密碼，
//    但驗證失敗時，代表他「未被授權」，所以回傳 401 是非常合理的。

// 2. 回傳 401 Unauthorized：
//    這也相當常見。400 的意思是「客戶端請求有語法錯誤，伺服器無法理解」。
//    有些 API 會將「錯誤的帳號密碼」解讀為客戶端送出了「不正確的資料」，因此視為一種客戶端的請求錯誤，回傳 400。

// 3. 回傳 200 OK，並在Data中加入錯誤訊息：
//    這種做法是，無論登入成功或失敗，HTTP 狀態碼都是 200，然後在回應的 JSON內文中，
//    用一個自訂的欄位 (例如您用的 code: 0 或 code: 1) 來表示成功或失敗。
//    優點：從純粹的網路層面，伺服器成功處理了這個請求並給予了回應。從安全性角度來看，
//    這可以稍微增加攻擊者枚舉帳號的難度，因為無法單從 HTTP 狀態碼判斷帳號是否存在。
//    缺點：語意上較不清晰，因為它將應用程式層級的「失敗」包裝在一個網路傳輸層級的「成功」裡，
//    前端需要多寫一個 if 判斷來處理錯誤，而不是直接進入 catch 區塊。
