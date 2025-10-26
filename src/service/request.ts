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

  // request攔截
  service.interceptors.request.use(
    (config) => {
      // 這邊正常來說要把token塞進header裡面
      // console.log('request的config:', config);
      return config;
    },
    (error) => {
      console.log('request的error:', error);
      return Promise.reject(error);
    },
  );

  // response攔截
  service.interceptors.response.use(
    (response) => {
      // 這邊抄未來裝修
      if (!response.data) return Promise.reject('No response data');

      switch (response.data.code) {
        case 0:
          return Promise.reject(response.data);
        case 1:
          return Promise.resolve(response.data);
        default:
          return Promise.reject(response.data);
      }

      // 這邊自己寫
      // return response;
      // return response.data;
    },
    (error) => {
      // 這裡假設後端回傳的Http code都是依照RESTful API的規範來定義的
      if (error.response) {
        switch (error.response.status) {
          case 401:
            // console.error('401 Unauthorized - 未授權的請求');
            break;
          case 404:
            // console.error('404 Not Found - 找不到頁面');
            break;
          // case 400:
          //   console.error('400 Bad Request - 錯誤的請求');
          //   break;
          // case 500:
          //   console.error('500 Internal Server Error - 內部伺服器錯誤');
          //   break;
          default:
            console.error(`Error: ${error.response.status}`);
        }
      } else {
        console.error('網路錯誤或請求超時');
      }
      // 依照觀察，這邊分兩種錯誤：1.AxiosError 2.CanceledError
      // 第一種的是Http code這種類別的錯誤，像是404這類的
      // 第二種是被Abort的
      // 如果是被Abort的他的錯誤Class名稱會是CanceledError$1，一般的會是AxiosError$1
      // 自己印出來看看就知道了

      // 上面的if判斷是以error.response，你會發現如果是被Abort，就不會有error.response
      // 所以上面的判斷式可能可以以其他方式來判斷。

      // 不確定一般情況下，後端如果遇到Http code的錯誤會不會有自訂錯誤訊息，
      // 因為預設的情況下，系統會印出一個Http code的預設錯誤訊息
      // 如果會自訂，那要印就會是error.response.data.msg，就像fake/user.fake.js的設定
      // console.log('request的error:', error);
      return Promise.reject(error.message);
    },
  );

  return await service(axiosConfig).finally(() => {
    if (controller) untrack(controller);
  });
}
