import request from "@/utils/request/request";

export const login = async (data: any) => {
  return request({
    url: "/appLogin",
    method: "POST",
    data: {
      orginType: "01",
      username: "18792453680",
      code: "1111",
      areaCode: "86",
    },
    header: { "Content-Type": "application/x-www-form-urlencoded" },
  });
};
