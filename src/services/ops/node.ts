import request from "@/utils/request";

/** 检查节点环境 POST /cluster/node/env/check */
export async function clusterNodeEnvCheckPost(
  body: API.CheckNodeEnvReq,
  options?: { [key: string]: any }
) {
  return request<API.ResponseResult>("/cluster/node/env/check", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    data: body,
    ...(options || {}),
  });
}

/** 收集节点信息 GET /cluster/node/infos */
export async function clusterNodeInfosGet(
  // 叠加生成的Param类型 (非body参数swagger默认没有生成对象)
  params: API.clusterNodeInfosGetParams,
  options?: { [key: string]: any }
) {
  return request<API.ResponseResult>("/cluster/node/infos", {
    method: "GET",
    params: {
      ...params,
    },
    ...(options || {}),
  });
}
