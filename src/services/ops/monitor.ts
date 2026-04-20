import request from "@/utils/request";

/** 查询算力 GET /monitor/computility */
export async function monitorComputilityGet(options?: { [key: string]: any }) {
  return request<API.ResponseResult & { data?: API.GetComputilityResp }>(
    "/monitor/computility",
    {
      method: "GET",
      ...(options || {}),
    }
  );
}

/** 修改面板 PUT /monitor/dashboard */
export async function monitorDashboardPut(
  body: API.UpdateDashboardReq,
  options?: { [key: string]: any }
) {
  return request<API.ResponseResult>("/monitor/dashboard", {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
    },
    data: body,
    ...(options || {}),
  });
}

/** 创建面板 POST /monitor/dashboard */
export async function monitorDashboardAdd(
  body: API.CreateDashboardReq,
  options?: { [key: string]: any }
) {
  return request<API.ResponseResult>("/monitor/dashboard", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    data: body,
    ...(options || {}),
  });
}

/** 删除面板 DELETE /monitor/dashboard */
export async function monitorDashboardDelete(
  body: API.DeleteDashboardReq,
  options?: { [key: string]: any }
) {
  return request<API.ResponseResult>("/monitor/dashboard", {
    method: "DELETE",
    headers: {
      "Content-Type": "application/json",
    },
    data: body,
    ...(options || {}),
  });
}

/** 批量添加面板标签 POST /monitor/dashboard/label */
export async function monitorDashboardLabelPost(
  body: API.LabelDashboardsReq,
  options?: { [key: string]: any }
) {
  return request<API.ResponseResult>("/monitor/dashboard/label", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    data: body,
    ...(options || {}),
  });
}

/** 查询面板标签列表 GET /monitor/dashboard/label/list */
export async function monitorDashboardLabelListGet(options?: {
  [key: string]: any;
}) {
  return request<
    API.ResponseResult & { data?: API.ListResult & { list?: string[] } }
  >("/monitor/dashboard/label/list", {
    method: "GET",
    ...(options || {}),
  });
}

/** 查询面板列表 GET /monitor/dashboard/list */
export async function monitorDashboardListGet(
  // 叠加生成的Param类型 (非body参数swagger默认没有生成对象)
  params: API.monitorDashboardListGetParams,
  options?: { [key: string]: any }
) {
  return request<
    API.ResponseResult & { data?: API.ListResult & { list?: API.Dashboard[] } }
  >("/monitor/dashboard/list", {
    method: "GET",
    params: {
      ...params,
    },
    ...(options || {}),
  });
}

/** 统计设备状态 GET /monitor/device/statistic */
export async function monitorDeviceStatisticGet(options?: {
  [key: string]: any;
}) {
  return request<API.ResponseResult & { data?: API.DeviceStateList }>(
    "/monitor/device/statistic",
    {
      method: "GET",
      ...(options || {}),
    }
  );
}

/** 查询不健康设备列表 GET /monitor/device/unhealthy/list */
export async function monitorDeviceUnhealthyListGet(options?: {
  [key: string]: any;
}) {
  return request<
    API.ResponseResult & { data?: API.ListResult & { list?: API.Host[] } }
  >("/monitor/device/unhealthy/list", {
    method: "GET",
    ...(options || {}),
  });
}

/** 查询Topn卡利用率 GET /monitor/gputopn */
export async function monitorGputopnGet(
  // 叠加生成的Param类型 (非body参数swagger默认没有生成对象)
  params: API.monitorGputopnGetParams,
  options?: { [key: string]: any }
) {
  return request<
    API.ResponseResult & { data?: API.ListResult & { list?: API.GPUData[] } }
  >("/monitor/gputopn", {
    method: "GET",
    params: {
      ...params,
    },
    ...(options || {}),
  });
}

/** 查询IB链路信息 GET /monitor/ibinfo */
export async function monitorIbinfoGet(
  // 叠加生成的Param类型 (非body参数swagger默认没有生成对象)
  params: API.monitorIbinfoGetParams,
  options?: { [key: string]: any }
) {
  return request<API.ResponseResult & { data?: API.IbLinkInfo }>(
    "/monitor/ibinfo",
    {
      method: "GET",
      params: {
        ...params,
      },
      ...(options || {}),
    }
  );
}

/** 查询日志组件 GET /monitor/log/components */
export async function monitorLogComponentsGet(options?: {
  [key: string]: any;
}) {
  return request<
    API.ResponseResult & { data?: API.ListResult & { list?: API.Component[] } }
  >("/monitor/log/components", {
    method: "GET",
    ...(options || {}),
  });
}

/** 查询日志 POST /monitor/log/search */
export async function monitorLogSearchPost(
  body: API.LogSearchRequest,
  options?: { [key: string]: any }
) {
  return request<API.ResponseResult & { data?: API.LogSearchResp }>(
    "/monitor/log/search",
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      data: body,
      ...(options || {}),
    }
  );
}

/** 获取网口流量 GET /monitor/port/flow/list */
export async function monitorPortFlowListGet(
  // 叠加生成的Param类型 (非body参数swagger默认没有生成对象)
  params: API.monitorPortFlowListGetParams,
  options?: { [key: string]: any }
) {
  return request<
    API.ResponseResult & {
      data?: API.ListResult & { list?: API.QueryResult[] };
    }
  >("/monitor/port/flow/list", {
    method: "GET",
    params: {
      ...params,
    },
    ...(options || {}),
  });
}

/** 查询功率 GET /monitor/power */
export async function monitorPowerGet(options?: { [key: string]: any }) {
  return request<API.ResponseResult & { data?: API.GetPowerResp }>(
    "/monitor/power",
    {
      method: "GET",
      ...(options || {}),
    }
  );
}
