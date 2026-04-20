import { mgmtLogin, mgmtUserCurrentGet } from "@/services/ops/mgmt";
import { Toast } from "antd-mobile";
import axios, { type AxiosRequestConfig, type AxiosResponse } from "axios";
import { getLoginCode } from "./auth";
import { getDynamicPrefix } from "./env";

// 创建实例
const service = axios.create({
  baseURL: "/i/", // 基础 URL，根据环境变量配置
  timeout: 50000, // 超时时间
  withCredentials: true,
});

// ✅ 请求拦截器
service.interceptors.request.use(
  (config) => {
    // 在这里动态拼接 prefix
    const prefix = getDynamicPrefix();

    // 把原来的 /api/... 改为 /api + prefix + /...
    config.url = `${prefix}/api/v1${config.url}`;
    // 例如添加 token

    const token = localStorage.getItem("token");
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    // 统一设置请求头
    config.headers["Content-Type"] = "application/json";
    // TODO 根据实际情况修改 X-Dc-Id 的值
    config.headers["X-Dc-Id"] = localStorage.getItem("dataCenterId");

    return config;
  },
  (error) => {
    console.error("❌ 请求错误:", error);
    return Promise.reject(error);
  }
);

// ✅ 响应拦截器
service.interceptors.response.use(
  (response: AxiosResponse) => {
    const { config, data } = response;

    // 🔹 若为文件流（blob）请求，直接返回文件
    if (config.responseType === "blob") {
      return data;
    }
    // 兼容不同接口结构
    const isFeishuFormat =
      typeof data.success !== "undefined" &&
      typeof data.errorCode !== "undefined";
    // console.log(response.headers["getSetCookie"]);
    if (isFeishuFormat) {
      if (data.success || data.errorCode === 0) {
        return data;
      } else {
        Toast.show({
          icon: "fail",
          content: data.errorMessage || "请求失败",
        });
        return Promise.reject(data);
      }
    }
  },
  (error) => {
    console.error("❌ 响应错误:", error);
    let message = "";

    if (error.code === "ECONNABORTED") {
      message = "请求超时";
    } else if (error.response) {
      console.error(
        "❌ 响应错误12:",
        error.response,
        error.response.status === 401
      );
      switch (error.response.status) {
        case 400:
          message = error.response.data.errorMessage || "请求参数错误";
          break;
        case 401:
          message = "未授权或登录过期";
          // 清除登录状态
          localStorage.removeItem("user-storage");
          localStorage.removeItem("token");
          // TODO 跳转到登录页
          getLoginCode().then(async (code) => {
            if (code) {
              const appId = import.meta.env.VITE_FEISHU_APP_ID;

              // ✅ 调用后端登录接口
              await mgmtLogin({
                authCode: String(code),
                authType: "lark",
                state: appId,
              });

              // ✅ 再获取当前用户信息
              const current = await mgmtUserCurrentGet();
              const user = current.data as unknown as API.User;
              localStorage.setItem("user-storage", String(user));
              if (!localStorage.getItem("dataCenterId")) {
                const dataCenterId = user?.dataCenters?.[0]?.id || "";
                localStorage.setItem("dataCenterId", dataCenterId);
              }
              location.reload();
            } else {
              window.location.href = "/#/login";
            }
          });
          break;
        case 403:
          window.location.replace("/#/403");
          break;
        case 404:
          message = "请求地址不存在";
          break;
        case 500:
          message = "服务器错误";
          break;
        default:
          message = `错误码：${error.response.status}`;
      }
    }
    if (message.length) {
      Toast.show({ icon: "fail", content: message });
    }
    return Promise.reject(error);
  }
);

// ✅ 封装通用请求方法
export const request = <T = any>(config: AxiosRequestConfig): Promise<T> => {
  return service(config);
};

// ✅ 专用于下载文件 / 获取图片 blob 的方法
export const fetchBlob = async (
  url: string,
  params?: any,
  headers?: Record<string, string>
) => {
  try {
    const res = await service.get(url, {
      responseType: "blob",
      params: { ...params },
      headers,
    });

    // 兼容后端错误返回 JSON 的情况
    if (!(res instanceof Blob)) {
      // console.warn("返回的不是 Blob:", res);
      return null;
    }

    return URL.createObjectURL(res);
  } catch (err) {
    // console.error("❌ Blob 获取失败:", err);
    return err;
  }
};

export default service;
