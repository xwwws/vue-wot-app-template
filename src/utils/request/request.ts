import { getToken, clearAll } from "@/utils/storage";
import { getLocale } from "@/utils/utils";

/**
 * 白名单
 */
const whiteList = ["/jPush/business/reportRegistrationId"];

export default function request<T>(options: UniApp.RequestOptions): Promise<T> {
  let baseApi = import.meta.env.VITE_APP_API_URL;
  // H5 使用 VITE_APP_BASE_API 作为代理路径，其他平台使用 VITE_APP_API_URL 作为请求路径
  // #ifdef H5
  baseApi = import.meta.env.VITE_APP_BASE_API;
  // #endif
  return new Promise((resolve, reject) => {
    uni.request({
      ...options,
      url: `${baseApi}${options.url}`,
      header: {
        ...options.header,
        "Accept-Language": getLocale(),
        Authorization: `Bearer ${getToken()}`,
      },
      success: (response) => {
        const res: any = response.data as ResponseData<T>;
        // 业务状态码 00000 表示成功
        if (res.code === 200) {
          resolve(res);
        }
        // 令牌失效或过期处理
        else if (res.code === 401) {
          clearAll();
        } else {
          if (!whiteList.includes(options.url)) {
            // 其他业务处理失败
            uni.showToast({
              title: res.msg || "业务处理失败",
              icon: "none",
            });
            reject({
              message: res.msg || "业务处理失败",
              code: res.code,
            });
          }
        }
      },
      fail: (error) => {
        // uni.showToast({
        //   title: "网络请求失败",
        //   icon: "none",
        //   duration: 2000,
        // });
        reject({
          message: "网络请求失败",
          error,
        });
      },
      complete: () => {},
    });
  });
}
