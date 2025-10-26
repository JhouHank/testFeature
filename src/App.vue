<template>
  <div class="flex gap-3">
    <Button @click="testLogin">測試一般Login</Button>
    <Button @click="abortAll">Abort All</Button>
    <Button @click="test401">測試401</Button>

    <Button @click="test2Login">測試一般await-to-js寫法</Button>
    <Button @click="test3Login">測試一般tryCatch寫法</Button>
    <!-- <Button @click="tsRestLogin">測試ts-rest的Login</Button> -->
    <!-- <Button @click="tsttttest401">測試ts-rest的Login401</Button> -->
  </div>
</template>
<script setup lang="ts">
import Button from '@/components/ui/button/Button.vue';
import { userLogin } from '@/service/api/auth/login';
import { abortAll } from '@/lib/abortManager';
import { request } from '@/service/request';
import { tryCatch } from './lib/try-catch';
import to from 'await-to-js';

// import { LoginAPI } from '@/service/api/auth/login';

const testLogin = async () => {
  try {
    const response = await userLogin({
      // 正確的帳號為 test，密碼為 123456
      account: 'test',
      password: '123456',
      // password: 'password123',
    });
    console.log('testLogin的response:', response);

    // ts-rest是為了在「開發階段」驗證前後端的request和response是否正確
    // 以下就是前端在驗證後端的response時的做法
    // 這些程式碼在「正式階段」是不需要的
    // const validation = LoginAPI.login.responses[200];
    // if (validation.parse(response)) {
    //   console.log('testLogin的response2:', response);
    // } else {
    //   console.error('testLogin的response error:', response);
    // }
  } catch (err) {
    console.log('testLogin的err:', err);
  }
};

const test401 = async () => {
  try {
    const response = await request({ method: 'POST', url: '/auth/login401' });
    console.log('response:', response);
  } catch (err) {
    console.log('err:', err);
  }
};

// 這裡的test2Login跟test3Login就只是為了展示await-to-js以及tryCatch寫法
// 我主觀上更喜歡tryCatch
const test2Login = async () => {
  const [err, res] = await to(
    userLogin({
      // 正確的帳號為 test，密碼為 123456
      account: 'test',
      password: '123456',
      // password: 'password123',
    }),
  );

  if (res) console.log('res:', res);
  if (err) console.log('err:', err);
};

const test3Login = async () => {
  const { data, error } = await tryCatch(
    userLogin({
      // 正確的帳號為 test，密碼為 123456
      account: 'test',
      password: '123456',
      // password: 'password123',
    }),
  );

  if (data) console.log('data:', data);
  if (error) console.log('error:', error);
};
</script>
<style scoped></style>
