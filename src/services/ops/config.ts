import request from "@/utils/request";

/** 获取模型配置信息 GET /config/get/ai */
export async function configGetAi(options?: { [key: string]: any }) {
  return request<API.ResponseResult & { data?: API.AIConfig }>(
    "/config/get/ai",
    {
      method: "GET",
      ...(options || {}),
    }
  );
}

/** 获取Icon GET /config/get/icon */
export async function configGetIcon(options?: { [key: string]: any }) {
  return request<API.ResponseResult & { data?: API.PlatformImageRes }>(
    "/config/get/icon",
    {
      method: "GET",
      ...(options || {}),
    }
  );
}

/** 获取Logo GET /config/get/logo */
export async function configGetLogo(options?: { [key: string]: any }) {
  return request<API.ResponseResult & { data?: API.PlatformImageRes }>(
    "/config/get/logo",
    {
      method: "GET",
      ...(options || {}),
    }
  );
}

/** 获取平台信息 GET /config/get/platform */
export async function configGetPlatform(options?: { [key: string]: any }) {
  return request<API.ResponseResult & { data?: API.Platform }>(
    "/config/get/platform",
    {
      method: "GET",
      ...(options || {}),
    }
  );
}

/** 创建或更新aiconfig info POST /config/set/ai */
export async function configSetAi(
  body: API.AIConfig,
  options?: { [key: string]: any }
) {
  return request<API.ResponseResult>("/config/set/ai", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    data: body,
    ...(options || {}),
  });
}

/** 上传icon POST /config/set/icon */
export async function configSetIcon(options?: { [key: string]: any }) {
  return request<API.ResponseResult>("/config/set/icon", {
    method: "POST",
    ...(options || {}),
  });
}

/** 上传logo POST /config/set/logo */
export async function configSetLogo(options?: { [key: string]: any }) {
  return request<API.ResponseResult>("/config/set/logo", {
    method: "POST",
    ...(options || {}),
  });
}

/** 创建或更新platform info POST /config/set/platform */
export async function configSetPlatform(
  body: API.PlatformReq,
  options?: { [key: string]: any }
) {
  return request<API.ResponseResult>("/config/set/platform", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    data: body,
    ...(options || {}),
  });
}
