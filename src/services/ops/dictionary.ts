import request from "@/utils/request";

/** 保存字典 PUT /mgmt/dictionary */
export async function mgmtDictionaryPut(
  body: API.PutDictionaryReq,
  options?: { [key: string]: any }
) {
  return request<API.ResponseResult>("/mgmt/dictionary", {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
    },
    data: body,
    ...(options || {}),
  });
}

/** 查询字典列表 GET /mgmt/dictionary/list */
export async function mgmtDictionaryListGet(
  // 叠加生成的Param类型 (非body参数swagger默认没有生成对象)
  params: API.mgmtDictionaryListGetParams,
  options?: { [key: string]: any }
) {
  return request<
    API.ResponseResult & { data?: API.ListResult & { list?: API.Dictionary[] } }
  >("/mgmt/dictionary/list", {
    method: "GET",
    params: {
      ...params,
    },
    ...(options || {}),
  });
}
