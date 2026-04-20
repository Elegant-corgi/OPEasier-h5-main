import request from "@/utils/request";

/** 修改工单 PUT /workorder */
export async function workOrderPut(
  body: API.UpdateWorkOrderReq,
  options?: { [key: string]: any }
) {
  return request<API.ResponseResult>("/workorder", {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
    },
    data: body,
    ...(options || {}),
  });
}

/** 创建工单 POST /workorder */
export async function workOrderAdd(
  body: API.CreateWorkOrderReq,
  options?: { [key: string]: any }
) {
  return request<API.ResponseResult>("/workorder", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    data: body,
    ...(options || {}),
  });
}

/** 删除工单 DELETE /workorder */
export async function workOrderDelete(
  body: API.DeleteWorkOrderReq,
  options?: { [key: string]: any }
) {
  return request<API.ResponseResult>("/workorder", {
    method: "DELETE",
    headers: {
      "Content-Type": "application/json",
    },
    data: body,
    ...(options || {}),
  });
}

/** 操作工单 POST /workorder/action */
export async function workOrderActionPost(
  body: API.OperateWorkOrderReq,
  options?: { [key: string]: any }
) {
  return request<API.ResponseResult>("/workorder/action", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    data: body,
    ...(options || {}),
  });
}

/** 获取事件 GET /workorder/action/list */
export async function workOrderActionListGet(
  // 叠加生成的Param类型 (非body参数swagger默认没有生成对象)
  params: API.workOrderActionListGetParams,
  options?: { [key: string]: any }
) {
  return request<
    API.ResponseResult & { data?: API.ListResult & { list?: API.Action[] } }
  >("/workorder/action/list", {
    method: "GET",
    params: {
      ...params,
    },
    ...(options || {}),
  });
}

/** 回调工单 POST /workorder/callback */
export async function workOrderCallbackPost(
  body: API.CallbackWorkOrderReq,
  options?: { [key: string]: any }
) {
  return request<API.ResponseResult>("/workorder/callback", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    data: body,
    ...(options || {}),
  });
}

/** 查询工单大屏信息 GET /workorder/count */
export async function workOrderCountGet(options?: { [key: string]: any }) {
  return request<
    API.ResponseResult & { data?: API.ListResult & { list?: API.OrderCount[] } }
  >("/workorder/count", {
    method: "GET",
    ...(options || {}),
  });
}

/** 查询工单详情 GET /workorder/detail */
export async function workOrderDetailGet(
  // 叠加生成的Param类型 (非body参数swagger默认没有生成对象)
  params: API.workOrderDetailGetParams,
  options?: { [key: string]: any }
) {
  return request<API.ResponseResult & { data?: API.WorkOrder }>(
    "/workorder/detail",
    {
      method: "GET",
      params: {
        ...params,
      },
      ...(options || {}),
    }
  );
}

/** 查询工单事件详情 GET /workorder/event/detail */
export async function workOrderEventDetailGet(
  // 叠加生成的Param类型 (非body参数swagger默认没有生成对象)
  params: API.workOrderEventDetailGetParams,
  options?: { [key: string]: any }
) {
  return request<API.ResponseResult & { data?: API.WorkOrderEvent }>(
    "/workorder/event/detail",
    {
      method: "GET",
      params: {
        ...params,
      },
      ...(options || {}),
    }
  );
}

/** 查询工单事件列表 GET /workorder/event/list */
export async function workOrderEventListGet(
  // 叠加生成的Param类型 (非body参数swagger默认没有生成对象)
  params: API.workOrderEventListGetParams,
  options?: { [key: string]: any }
) {
  return request<
    API.ResponseResult & {
      data?: API.ListResult & { list?: API.WorkOrderEvent[] };
    }
  >("/workorder/event/list", {
    method: "GET",
    params: {
      // sort has a default value: asc
      sort: "asc",

      ...params,
    },
    ...(options || {}),
  });
}

/** 下载附件 GET /workorder/file/download */
export async function workOrderFileDownload(
  // 叠加生成的Param类型 (非body参数swagger默认没有生成对象)
  params: API.workOrderFileDownloadParams,
  options?: { [key: string]: any }
) {
  return request<any>("/workorder/file/download", {
    method: "GET",
    params: {
      ...params,
    },
    ...(options || {}),
  });
}

/** 预览附件 GET /workorder/file/preview */
export async function workOrderFilePreview(
  // 叠加生成的Param类型 (非body参数swagger默认没有生成对象)
  params: API.workOrderFilePreviewParams,
  options?: { [key: string]: any }
) {
  return request<any>("/workorder/file/preview", {
    method: "GET",
    params: {
      ...params,
    },
    ...(options || {}),
  });
}

/** 上传附件 POST /workorder/file/upload */
export async function workOrderFileUpload(
  body: API.ChunkUploadForm,
  options?: { [key: string]: any }
) {
  return request<API.ResponseResult & { data?: string }>(
    "/workorder/file/upload",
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

/** 获取看板信息 GET /workorder/kanban */
export async function workOrderKanbanGet(
  // 叠加生成的Param类型 (非body参数swagger默认没有生成对象)
  params: API.workOrderKanbanGetParams,
  options?: { [key: string]: any }
) {
  return request<API.ResponseResult & { data?: API.KanbanInfo }>(
    "/workorder/kanban",
    {
      method: "GET",
      params: {
        ...params,
      },
      ...(options || {}),
    }
  );
}

/** 更新工单标签 PUT /workorder/label */
export async function workOrderLabelPut(
  body: API.UpdateWorkOrderLabelsReq,
  options?: { [key: string]: any }
) {
  return request<API.ResponseResult>("/workorder/label", {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
    },
    data: body,
    ...(options || {}),
  });
}

/** 批量添加工单标签 POST /workorder/label */
export async function workOrderLabelPost(
  body: API.LabelWorkOrdersReq,
  options?: { [key: string]: any }
) {
  return request<API.ResponseResult>("/workorder/label", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    data: body,
    ...(options || {}),
  });
}

/** 查询工单标签列表 GET /workorder/label/list */
export async function workOrderLabelListGet(options?: { [key: string]: any }) {
  return request<
    API.ResponseResult & { data?: API.ListResult & { list?: string[] } }
  >("/workorder/label/list", {
    method: "GET",
    ...(options || {}),
  });
}

/** 查询工单列表 GET /workorder/list */
export async function workOrderListGet(
  // 叠加生成的Param类型 (非body参数swagger默认没有生成对象)
  params: API.workOrderListGetParams,
  options?: { [key: string]: any }
) {
  return request<
    API.ResponseResult & { data?: API.ListResult & { list?: API.WorkOrder[] } }
  >("/workorder/list", {
    method: "GET",
    params: {
      ...params,
    },
    ...(options || {}),
  });
}

/** 关注工单 POST /workorder/star */
export async function workOrderStarPost(
  body: API.StarWorkOrderReq,
  options?: { [key: string]: any }
) {
  return request<API.ResponseResult>("/workorder/star", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    data: body,
    ...(options || {}),
  });
}

/** 查询我的工单统计 GET /workorder/statistic/myorder */
export async function workOrderStatisticMyorderGet(options?: {
  [key: string]: any;
}) {
  return request<API.ResponseResult & { data?: API.MyWorkOrderStatis }>(
    "/workorder/statistic/myorder",
    {
      method: "GET",
      ...(options || {}),
    }
  );
}

/** 查询工单统计信息 GET /workorder/statistics */
export async function workOrderStatisticsGet(options?: { [key: string]: any }) {
  return request<API.ResponseResult & { data?: API.WorkOrderStatistics }>(
    "/workorder/statistics",
    {
      method: "GET",
      ...(options || {}),
    }
  );
}

/** 修改工单类型 PUT /workorder/type */
export async function workOrderTypePut(
  body: API.UpdateWorkOrderTypeReq,
  options?: { [key: string]: any }
) {
  return request<API.ResponseResult>("/workorder/type", {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
    },
    data: body,
    ...(options || {}),
  });
}

/** 创建工单类型 POST /workorder/type */
export async function workOrderTypeAdd(
  body: API.CreateWorkOrderTypeReq,
  options?: { [key: string]: any }
) {
  return request<API.ResponseResult>("/workorder/type", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    data: body,
    ...(options || {}),
  });
}

/** 删除工单类型 DELETE /workorder/type */
export async function workOrderTypeDelete(
  body: API.DeleteWorkOrderTypeReq,
  options?: { [key: string]: any }
) {
  return request<API.ResponseResult>("/workorder/type", {
    method: "DELETE",
    headers: {
      "Content-Type": "application/json",
    },
    data: body,
    ...(options || {}),
  });
}

/** 保存工单类型的自定义表单 PUT /workorder/type/customform */
export async function workOrderTypeCustomformSave(
  body: API.SaveCustomFormForWorkorderTypeReq,
  options?: { [key: string]: any }
) {
  return request<API.ResponseResult>("/workorder/type/customform", {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
    },
    data: body,
    ...(options || {}),
  });
}

/** 查询工单类型列表 GET /workorder/type/customform/list */
export async function workOrderTypeCustomformListGet(
  // 叠加生成的Param类型 (非body参数swagger默认没有生成对象)
  params: API.workOrderTypeCustomformListGetParams,
  options?: { [key: string]: any }
) {
  return request<
    API.ResponseResult & { data?: API.ListResult & { list?: API.FormItem[] } }
  >("/workorder/type/customform/list", {
    method: "GET",
    params: {
      ...params,
    },
    ...(options || {}),
  });
}

/** 查询工单类型列表 GET /workorder/type/list */
export async function workOrderTypeListGet(
  // 叠加生成的Param类型 (非body参数swagger默认没有生成对象)
  params: API.workOrderTypeListGetParams,
  options?: { [key: string]: any }
) {
  return request<
    API.ResponseResult & {
      data?: API.ListResult & { list?: API.WorkOrderType[] };
    }
  >("/workorder/type/list", {
    method: "GET",
    params: {
      ...params,
    },
    ...(options || {}),
  });
}

/** 创建工单视图 POST /workorder/view */
export async function workOrderViewAdd(
  body: API.CreateWorkOrderViewReq,
  options?: { [key: string]: any }
) {
  return request<API.ResponseResult>("/workorder/view", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    data: body,
    ...(options || {}),
  });
}

/** 删除工单视图 DELETE /workorder/view */
export async function workOrderViewDelete(
  body: API.DeleteWorkOrderViewReq,
  options?: { [key: string]: any }
) {
  return request<API.ResponseResult>("/workorder/view", {
    method: "DELETE",
    headers: {
      "Content-Type": "application/json",
    },
    data: body,
    ...(options || {}),
  });
}

/** 查询工单视图列表 GET /workorder/view/list */
export async function workOrderViewListGet(
  // 叠加生成的Param类型 (非body参数swagger默认没有生成对象)
  params: API.workOrderViewListGetParams,
  options?: { [key: string]: any }
) {
  return request<
    API.ResponseResult & {
      data?: API.ListResult & { list?: API.WorkOrderView[] };
    }
  >("/workorder/view/list", {
    method: "GET",
    params: {
      ...params,
    },
    ...(options || {}),
  });
}
