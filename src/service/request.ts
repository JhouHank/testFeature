import axios from 'axios';
import { track, untrack } from '@/lib/abortManager';
import type { AxiosRequestConfig } from 'axios';

interface RequestConfig<P = unknown> extends AxiosRequestConfig<P> {
  abortable?: boolean;
}

export async function request<P = unknown>(config: RequestConfig<P>) {
  const { abortable = true, ...axiosConfig } = config;

  if (!axiosConfig.headers) {
    axiosConfig.headers = {};
  }

  const service = axios.create({
    headers: {
      ...axiosConfig.headers,
      // lang: localStorage.getItem('langCode') || 'en-US',
    },
    method: axiosConfig.method,
    baseURL: '/api',
    timeout: 30000,
  });

  let controller: AbortController | undefined;

  // if (abortable && !isNonAbortable(axiosConfig.url)) {
  if (abortable) {
    controller = new AbortController();
    axiosConfig.signal = controller.signal;
    track(controller);
  }

  // // request攔截
  // service.interceptors.request.use(
  //   (config) => {},
  //   (error) => {},
  // );

  // // response攔截
  // service.interceptors.response.use(
  //   (response) => {},
  //   (error) => {}
  // );

  return await service(axiosConfig).finally(() => {
    if (controller) untrack(controller);
  });
}
