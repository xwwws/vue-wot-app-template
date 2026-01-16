import { getToken, clearAll } from "@/utils/storage";
import { isArray } from "@dcloudio/uni-cli-shared";
import i18n from "@/locale";

const whiteList = ["/jPush/business/reportRegistrationId"];
const { locale } = i18n.global;

export default function request<T>(options: UniApp.RequestOptions): Promise<T> {
  // H5 使用 VITE_APP_BASE_API 作为代理路径，其他平台使用 VITE_APP_API_URL 作为请求路径
  let baseApi = import.meta.env.VITE_APP_API_URL;
  // #ifdef H5
  baseApi = import.meta.env.VITE_APP_BASE_API;
  // #endif
  // showLoading("加载中，请稍后...");
  return new Promise((resolve, reject) => {
    uni.request({
      ...options,
      url: `${baseApi}${options.url}`,
      header: {
        ...options.header,
        "Accept-Language": locale.value,
        // "Accept-Language": "ru-RU",
        Authorization: getToken() ? `Bearer ${getToken()}` : "",
      },
      success: (response) => {
        const resData: any = response.data as ResponseData<T>;
        // 业务状态码 00000 表示成功
        if (resData.code === 200) {
          // if(options.method == "PUT" || options.method == "DELETE"){
          // 	uni.showToast({
          // 		title: resData.message,
          // 		icon: "none",
          // 	});
          // }
          let result: any = resData.data || resData.rows;
          delete resData.data;
          delete resData.rows;
          /**
           * 由于项目初期拦截器设计问题
           * 只能强制将响应信息响应体中(仅在响应为对象和数组时处理)
           * 响应data为数组时  强行将非响应数据的其余数据放入响应体
           * 数组获取此数据直接使用 resMsg即可
           */
          resolve(result);
        }
        // 令牌失效或过期处理
        else if (resData.code === 404) {
          clearAll();
          // 跳转到登录页
        } else {
          if (!whiteList.includes(options.url)) {
            // 其他业务处理失败
            uni.showToast({
              title: resData.msg || "业务处理失败",
              icon: "none",
            });
            reject({
              message: resData.msg || "业务处理失败",
              code: resData.code,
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
      complete: () => {
        // hideLoading();
      },
    });
  });
}
