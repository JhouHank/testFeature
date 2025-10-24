<template>
  <p>123</p>
  <Button @click="testLogin">testLogin</Button>
  <Button @click="test2Login">test2Login</Button>
  <Button @click="abortAll">Abort All</Button>
</template>
<script setup lang="ts">
import Button from '@/components/ui/button/Button.vue';
import { userLogin } from '@/service/api/auth/login';
import { tryCatch } from './lib/try-catch';
import { abortAll } from '@/lib/abortManager';

const testLogin = async () => {
  try {
    const response = await userLogin({
      account: 'test',
      password: 'password123',
    });
    console.log('response:', response);
  } catch (err) {
    console.log('err:', err);
  }
};

const test2Login = async () => {
  const { data, error } = await tryCatch(
    userLogin({
      account: 'test',
      // password: 'test',
      password: 'password123',
    }),
  );

  if (error) console.log('error:', error);
  if (data) console.log('data:', data);
};
</script>
<style scoped></style>
