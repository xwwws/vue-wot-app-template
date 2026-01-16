import { getLocale } from "@/utils/utils";
import { getToken } from "@/utils/storage";

type UploadFileData = {
  url: string;
  filePath: string;
  name: string;
  formData?: {
    [key: string]: any;
  };
};
/**
 * 上传文件
 * @param data
 */
export const uploadFile = async (data: UploadFileData) => {
  return new Promise((resolve, reject) => {
    uni.uploadFile({
      url: import.meta.env.VITE_APP_API_URL + data.url,
      filePath: data.filePath,
      name: data.name || "name",
      formData: data.formData,
      header: {
        "Accept-Language": getLocale(),
        Authorization: `Bearer ${getToken()}`,
      },
      success: (res) => {
        const data = JSON.parse(res.data);
        resolve(data);
      },
      fail: (err) => {
        reject(err);
      },
    });
  });
};
