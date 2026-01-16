import request from "@/utils/request/request";
import { uploadFile } from "@/utils/request/uploadFile";

export const login = async (data: any) => {
  return request({
    url: "/appLogin",
    method: "POST",
    data,
  });
};

export const uploadAppFile = async (data: any) => {
  const { file, formData, name } = data;
  return uploadFile({
    url: "/common/newUploadSingleFile",
    filePath: file,
    name: name,
    formData,
  });
};
