import i18n from "@/locale";

const t = i18n.global.t;
/**
 * 判断是不是FormData
 * @param obj
 */
function isFormData(obj) {
  return Object.prototype.toString.call(obj) === "[object FormData]";
}

/**
 * 对象 转 FormData
 * @param data
 */
export const data2FormData = (data) => {
  if (isFormData(data)) return data;
  const formData = new FormData();
  Object.keys(data).forEach((key) => {
    formData.append(key, data[key]);
  });
  return formData;
};
