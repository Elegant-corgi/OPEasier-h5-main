import request from "@/utils/request";

/** 更新数据中心 PUT /mgmt/datacenter */
export async function mgmtDataCenterPut(
  body: API.UpdateDataCenterReq,
  options?: { [key: string]: any }
) {
  return request<API.ResponseResult>("/mgmt/datacenter", {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
    },
    data: body,
    ...(options || {}),
  });
}

/** 创建数据中心 POST /mgmt/datacenter */
export async function mgmtDataCenterPost(
  body: API.CreateDataCenterReq,
  options?: { [key: string]: any }
) {
  return request<API.ResponseResult>("/mgmt/datacenter", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    data: body,
    ...(options || {}),
  });
}

/** 删除数据中心 DELETE /mgmt/datacenter */
export async function mgmtDataCenterDelete(
  body: API.DeleteDataCenterReq,
  options?: { [key: string]: any }
) {
  return request<API.ResponseResult>("/mgmt/datacenter", {
    method: "DELETE",
    headers: {
      "Content-Type": "application/json",
    },
    data: body,
    ...(options || {}),
  });
}

/** 查询数据中心列表 GET /mgmt/datacenter/list */
export async function mgmtDataCenterListGet(
  // 叠加生成的Param类型 (非body参数swagger默认没有生成对象)
  params: API.mgmtDataCenterListGetParams,
  options?: { [key: string]: any }
) {
  return request<
    API.ResponseResult & { data?: API.ListResult & { list?: API.DataCenter[] } }
  >("/mgmt/datacenter/list", {
    method: "GET",
    params: {
      ...params,
    },
    ...(options || {}),
  });
}

/** 锁定数据中心 PUT /mgmt/datacenter/lock */
export async function mgmtDatacenterLock(
  body: API.DataCenterOperationRequest,
  options?: { [key: string]: any }
) {
  return request<API.ResponseResult>("/mgmt/datacenter/lock", {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
    },
    data: body,
    ...(options || {}),
  });
}

/** 数据中心统计 GET /mgmt/datacenter/statistic */
export async function mgmtDatacenterStatisticGet(
  // 叠加生成的Param类型 (非body参数swagger默认没有生成对象)
  params: API.mgmtDatacenterStatisticGetParams,
  options?: { [key: string]: any }
) {
  return request<API.ResponseResult & { data?: API.StatisticDataCentersResp }>(
    "/mgmt/datacenter/statistic",
    {
      method: "GET",
      params: {
        ...params,
      },
      ...(options || {}),
    }
  );
}

/** 解锁数据中心 PUT /mgmt/datacenter/unlock */
export async function mgmtDatacenterUnlock(
  body: API.DataCenterOperationRequest,
  options?: { [key: string]: any }
) {
  return request<API.ResponseResult>("/mgmt/datacenter/unlock", {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
    },
    data: body,
    ...(options || {}),
  });
}
