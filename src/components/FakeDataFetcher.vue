<template>
  <div class="mx-auto max-w-md rounded-xl bg-white p-6 shadow-md">
    <h1 class="mb-4 text-2xl font-bold text-gray-800">假資料獲取示範</h1>

    <button
      :disabled="isLoading"
      class="rounded bg-blue-500 px-4 py-2 text-white transition-colors hover:bg-blue-600
        disabled:cursor-not-allowed disabled:opacity-50"
      @click="fetchData"
    >
      {{ isLoading ? '載入中...' : '獲取資料' }}
    </button>

    <div v-if="error" class="mt-4 rounded bg-red-100 p-3 text-red-700">
      {{ error }}
    </div>

    <div v-if="data" class="mt-6 rounded-lg bg-gray-50 p-4">
      <h2 class="mb-2 text-lg font-semibold">獲取到的資料：</h2>
      <pre
        class="overflow-auto rounded bg-gray-800 p-3 text-sm text-green-300"
        >{{ JSON.stringify(data, null, 2) }}</pre
      >
    </div>
  </div>
</template>
<script setup lang="ts">
import { ref } from 'vue';

interface UserData {
  id: number;
  name: string;
  email: string;
  role: string;
}

const data = ref<UserData | null>(null);
const isLoading = ref(false);
const error = ref<string | null>(null);

const fetchData = async () => {
  try {
    isLoading.value = true;
    error.value = null;
    const response = await fetch('/api/user');

    if (!response.ok) {
      throw new Error('Failed to fetch data');
    }

    data.value = await response.json();
  } catch (err) {
    error.value =
      err instanceof Error ? err.message : 'An unknown error occurred';
    console.error('Error fetching data:', err);
  } finally {
    isLoading.value = false;
  }
};
</script>
