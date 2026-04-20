import request from "@/utils/request";

/** 修改客户 PUT /asset/customer */
export async function assetCustomerPut(
  body: API.UpdateCustomerReq,
  options?: { [key: string]: any }
) {
  return request<API.ResponseResult>("/asset/customer", {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
    },
    data: body,
    ...(options || {}),
  });
}

/** 创建客户 POST /asset/customer */
export async function assetCustomerAdd(
  body: API.CreateCustomerReq,
  options?: { [key: string]: any }
) {
  return request<API.ResponseResult>("/asset/customer", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    data: body,
    ...(options || {}),
  });
}

/** 删除客户 DELETE /asset/customer */
export async function assetCustomerDelete(
  body: API.DeleteCustomerReq,
  options?: { [key: string]: any }
) {
  return request<API.ResponseResult>("/asset/customer", {
    method: "DELETE",
    headers: {
      "Content-Type": "application/json",
    },
    data: body,
    ...(options || {}),
  });
}

/** 查询客户列表 GET /asset/customer/list */
export async function assetCustomerListGet(
  // 叠加生成的Param类型 (非body参数swagger默认没有生成对象)
  params: API.assetCustomerListGetParams,
  options?: { [key: string]: any }
) {
  return request<
    API.ResponseResult & { data?: API.ListResult & { list?: API.Customer[] } }
  >("/asset/customer/list", {
    method: "GET",
    params: {
      ...params,
    },
    ...(options || {}),
  });
}

/** 更新机器 PUT /asset/machine */
export async function assetMachinePut(
  body: API.UpdateMachineReq,
  options?: { [key: string]: any }
) {
  return request<API.ResponseResult>("/asset/machine", {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
    },
    data: body,
    ...(options || {}),
  });
}

/** 创建机器 POST /asset/machine */
export async function assetMachinePost(
  body: API.CreateMachineReq,
  options?: { [key: string]: any }
) {
  return request<API.ResponseResult>("/asset/machine", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    data: body,
    ...(options || {}),
  });
}

/** 删除机器 DELETE /asset/machine */
export async function assetMachineDelete(
  body: API.DeleteMachineReq,
  options?: { [key: string]: any }
) {
  return request<
    API.ResponseResult & {
      data?: API.ListResult & { list?: API.DeleteMachineResp[] };
    }
  >("/asset/machine", {
    method: "DELETE",
    headers: {
      "Content-Type": "application/json",
    },
    data: body,
    ...(options || {}),
  });
}

/** 机器上下架 POST /asset/machine/assembling */
export async function assetMachineAssemblingPost(
  body: API.MachineAssemblingReq,
  options?: { [key: string]: any }
) {
  return request<
    API.ResponseResult & {
      data?: API.ListResult & { list?: API.CommonBatchOpResp[] };
    }
  >("/asset/machine/assembling", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    data: body,
    ...(options || {}),
  });
}

/** 批量更新机器 PUT /asset/machine/batch */
export async function assetMachineBatchPut(
  body: API.BatchUpdateMachinesReq,
  options?: { [key: string]: any }
) {
  return request<API.ResponseResult>("/asset/machine/batch", {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
    },
    data: body,
    ...(options || {}),
  });
}

/** 评论/备注 POST /asset/machine/comment */
export async function assetMachineCommentPost(
  body: API.CommentReq,
  options?: { [key: string]: any }
) {
  return request<API.ResponseResult>("/asset/machine/comment", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    data: body,
    ...(options || {}),
  });
}

/** 查询机器历史列表 GET /asset/machine/history/list */
export async function assetMachineHistoryListGet(
  // 叠加生成的Param类型 (非body参数swagger默认没有生成对象)
  params: API.assetMachineHistoryListGetParams,
  options?: { [key: string]: any }
) {
  return request<
    API.ResponseResult & {
      data?: API.ListResult & { list?: API.MachineHistory[] };
    }
  >("/asset/machine/history/list", {
    method: "GET",
    params: {
      ...params,
    },
    ...(options || {}),
  });
}

/** 批量添加机器标签 POST /asset/machine/label */
export async function assetMachineLabelPost(
  body: API.LabelMachinesReq,
  options?: { [key: string]: any }
) {
  return request<API.ResponseResult>("/asset/machine/label", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    data: body,
    ...(options || {}),
  });
}

/** 查询机器标签列表 GET /asset/machine/label/list */
export async function assetMachineLabelListGet(options?: {
  [key: string]: any;
}) {
  return request<
    API.ResponseResult & { data?: API.ListResult & { list?: string[] } }
  >("/asset/machine/label/list", {
    method: "GET",
    ...(options || {}),
  });
}

/** 查询机器列表 GET /asset/machine/list */
export async function assetMachineListGet(
  // 叠加生成的Param类型 (非body参数swagger默认没有生成对象)
  params: API.assetMachineListGetParams,
  options?: { [key: string]: any }
) {
  return request<
    API.ResponseResult & { data?: API.ListResult & { list?: API.Machine[] } }
  >("/asset/machine/list", {
    method: "GET",
    params: {
      ...params,
    },
    ...(options || {}),
  });
}

/** 查询机器大屏信息 GET /asset/machine/node/count */
export async function assetMachineNodeCountGet(options?: {
  [key: string]: any;
}) {
  return request<
    API.ResponseResult & {
      data?: API.ListResult & { list?: API.DeviceScreenInfo[] };
    }
  >("/asset/machine/node/count", {
    method: "GET",
    ...(options || {}),
  });
}

/** 续期 POST /asset/machine/relet */
export async function assetMachineReletPost(
  body: API.ReletReq,
  options?: { [key: string]: any }
) {
  return request<API.ResponseResult>("/asset/machine/relet", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    data: body,
    ...(options || {}),
  });
}

/** 查询网络设备大屏信息 GET /asset/machine/snmp/count */
export async function assetMachineSnmpCountGet(options?: {
  [key: string]: any;
}) {
  return request<
    API.ResponseResult & {
      data?: API.ListResult & { list?: API.DeviceScreenInfo[] };
    }
  >("/asset/machine/snmp/count", {
    method: "GET",
    ...(options || {}),
  });
}

/** 设备统计 GET /asset/machine/statistic */
export async function assetMachineStatisticGet(
  // 叠加生成的Param类型 (非body参数swagger默认没有生成对象)
  params: API.assetMachineStatisticGetParams,
  options?: { [key: string]: any }
) {
  return request<API.ResponseResult & { data?: API.StatisticMachinesResp }>(
    "/asset/machine/statistic",
    {
      method: "GET",
      params: {
        ...params,
      },
      ...(options || {}),
    }
  );
}

/** 获取机器模板文件 GET /asset/machine/temp */
export async function assetMachineTemp(options?: { [key: string]: any }) {
  return request<any>("/asset/machine/temp", {
    method: "GET",
    ...(options || {}),
  });
}

/** 导入机器表格 POST /asset/machine/upload */
export async function assetMachineUpload(options?: { [key: string]: any }) {
  return request<API.ResponseResult>("/asset/machine/upload", {
    method: "POST",
    ...(options || {}),
  });
}

/** 创建机器列表视图 POST /asset/machine/view */
export async function assetMachineViewAdd(
  body: API.CreateMachineListViewReq,
  options?: { [key: string]: any }
) {
  return request<API.ResponseResult>("/asset/machine/view", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    data: body,
    ...(options || {}),
  });
}

/** 删除机器列表视图 DELETE /asset/machine/view */
export async function assetMachineViewDelete(
  body: API.DeleteMachineListViewReq,
  options?: { [key: string]: any }
) {
  return request<API.ResponseResult>("/asset/machine/view", {
    method: "DELETE",
    headers: {
      "Content-Type": "application/json",
    },
    data: body,
    ...(options || {}),
  });
}

/** 查询机器列表视图列表 GET /asset/machine/view/list */
export async function assetMachineViewListGet(
  // 叠加生成的Param类型 (非body参数swagger默认没有生成对象)
  params: API.assetMachineViewListGetParams,
  options?: { [key: string]: any }
) {
  return request<
    API.ResponseResult & {
      data?: API.ListResult & { list?: API.MachineListView[] };
    }
  >("/asset/machine/view/list", {
    method: "GET",
    params: {
      ...params,
    },
    ...(options || {}),
  });
}

/** 修改厂商 PUT /asset/manufacturer */
export async function assetManufacturerPut(
  body: API.UpdateManufacturerReq,
  options?: { [key: string]: any }
) {
  return request<API.ResponseResult>("/asset/manufacturer", {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
    },
    data: body,
    ...(options || {}),
  });
}

/** 创建厂商 POST /asset/manufacturer */
export async function assetManufacturerAdd(
  body: API.CreateManufacturerReq,
  options?: { [key: string]: any }
) {
  return request<API.ResponseResult>("/asset/manufacturer", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    data: body,
    ...(options || {}),
  });
}

/** 删除厂商 DELETE /asset/manufacturer */
export async function assetManufacturerDelete(
  body: API.DeleteManufacturerReq,
  options?: { [key: string]: any }
) {
  return request<API.ResponseResult>("/asset/manufacturer", {
    method: "DELETE",
    headers: {
      "Content-Type": "application/json",
    },
    data: body,
    ...(options || {}),
  });
}

/** 查询厂商列表 GET /asset/manufacturer/list */
export async function assetManufacturerListGet(
  // 叠加生成的Param类型 (非body参数swagger默认没有生成对象)
  params: API.assetManufacturerListGetParams,
  options?: { [key: string]: any }
) {
  return request<
    API.ResponseResult & {
      data?: API.ListResult & { list?: API.Manufacturer[] };
    }
  >("/asset/manufacturer/list", {
    method: "GET",
    params: {
      ...params,
    },
    ...(options || {}),
  });
}

/** 修改PDU PUT /asset/pdu */
export async function assetPduPut(
  body: API.UpdatePDUReq,
  options?: { [key: string]: any }
) {
  return request<API.ResponseResult>("/asset/pdu", {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
    },
    data: body,
    ...(options || {}),
  });
}

/** 创建PDU POST /asset/pdu */
export async function assetPduAdd(
  body: API.CreatePDUReq,
  options?: { [key: string]: any }
) {
  return request<API.ResponseResult>("/asset/pdu", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    data: body,
    ...(options || {}),
  });
}

/** 删除PDU DELETE /asset/pdu */
export async function assetPduDelete(
  body: API.DeletePDUReq,
  options?: { [key: string]: any }
) {
  return request<API.ResponseResult>("/asset/pdu", {
    method: "DELETE",
    headers: {
      "Content-Type": "application/json",
    },
    data: body,
    ...(options || {}),
  });
}

/** 查询PDU列表 GET /asset/pdu/list */
export async function assetPduListGet(
  // 叠加生成的Param类型 (非body参数swagger默认没有生成对象)
  params: API.assetPduListGetParams,
  options?: { [key: string]: any }
) {
  return request<
    API.ResponseResult & { data?: API.ListResult & { list?: API.PDU[] } }
  >("/asset/pdu/list", {
    method: "GET",
    params: {
      ...params,
    },
    ...(options || {}),
  });
}

/** 更新机柜 PUT /asset/rack */
export async function assetRackPut(
  body: API.UpdateRackReq,
  options?: { [key: string]: any }
) {
  return request<API.ResponseResult>("/asset/rack", {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
    },
    data: body,
    ...(options || {}),
  });
}

/** 创建机柜 POST /asset/rack */
export async function assetRackPost(
  body: API.CreateRackReq,
  options?: { [key: string]: any }
) {
  return request<API.ResponseResult>("/asset/rack", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    data: body,
    ...(options || {}),
  });
}

/** 删除机柜 DELETE /asset/rack */
export async function assetRackDelete(
  body: API.DeleteRackReq,
  options?: { [key: string]: any }
) {
  return request<
    API.ResponseResult & {
      data?: API.ListResult & { list?: API.DeleteRackResp[] };
    }
  >("/asset/rack", {
    method: "DELETE",
    headers: {
      "Content-Type": "application/json",
    },
    data: body,
    ...(options || {}),
  });
}

/** 查找机柜所有插槽 GET /asset/rack/allslot/list */
export async function assetRackAllslotListGet(
  // 叠加生成的Param类型 (非body参数swagger默认没有生成对象)
  params: API.assetRackAllslotListGetParams,
  options?: { [key: string]: any }
) {
  return request<
    API.ResponseResult & { data?: API.ListResult & { list?: API.PDUSlot[] } }
  >("/asset/rack/allslot/list", {
    method: "GET",
    params: {
      ...params,
    },
    ...(options || {}),
  });
}

/** 查找机柜可用PDU插槽 GET /asset/rack/availslot/list */
export async function assetRackAvailslotListGet(
  // 叠加生成的Param类型 (非body参数swagger默认没有生成对象)
  params: API.assetRackAvailslotListGetParams,
  options?: { [key: string]: any }
) {
  return request<
    API.ResponseResult & { data?: API.ListResult & { list?: API.PDUSlot[] } }
  >("/asset/rack/availslot/list", {
    method: "GET",
    params: {
      ...params,
    },
    ...(options || {}),
  });
}

/** 批量更新机柜 PUT /asset/rack/batch */
export async function assetRackBatchPut(
  body: API.BatchUpdateRackReq,
  options?: { [key: string]: any }
) {
  return request<API.ResponseResult>("/asset/rack/batch", {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
    },
    data: body,
    ...(options || {}),
  });
}

/** 批量添加机柜标签 POST /asset/rack/label */
export async function assetRackLabelPost(
  body: API.LabelRacksReq,
  options?: { [key: string]: any }
) {
  return request<API.ResponseResult>("/asset/rack/label", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    data: body,
    ...(options || {}),
  });
}

/** 查询机柜标签列表 GET /asset/rack/label/list */
export async function assetRackLabelListGet(options?: { [key: string]: any }) {
  return request<
    API.ResponseResult & { data?: API.ListResult & { list?: string[] } }
  >("/asset/rack/label/list", {
    method: "GET",
    ...(options || {}),
  });
}

/** 查询机柜列表 GET /asset/rack/list */
export async function assetRackListGet(
  // 叠加生成的Param类型 (非body参数swagger默认没有生成对象)
  params: API.assetRackListGetParams,
  options?: { [key: string]: any }
) {
  return request<
    API.ResponseResult & { data?: API.ListResult & { list?: API.Rack[] } }
  >("/asset/rack/list", {
    method: "GET",
    params: {
      ...params,
    },
    ...(options || {}),
  });
}

/** 续期 POST /asset/rack/relet */
export async function assetRackReletPost(
  body: API.ReletReq,
  options?: { [key: string]: any }
) {
  return request<API.ResponseResult>("/asset/rack/relet", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    data: body,
    ...(options || {}),
  });
}

/** 查询机柜状态数量 GET /asset/rack/state/count */
export async function assetRackStateCountGet(options?: { [key: string]: any }) {
  return request<
    API.ResponseResult & {
      data?: API.ListResult & { list?: API.RackStateInfo[] };
    }
  >("/asset/rack/state/count", {
    method: "GET",
    ...(options || {}),
  });
}

/** 开通/释放 POST /asset/rack/status */
export async function assetRackStatusPost(
  body: API.StatusReq,
  options?: { [key: string]: any }
) {
  return request<
    API.ResponseResult & {
      data?: API.ListResult & { list?: API.StatusRackResp[] };
    }
  >("/asset/rack/status", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    data: body,
    ...(options || {}),
  });
}

/** 获取机柜XLS模板文件 GET /asset/rack/temp */
export async function assetRackTemp(options?: { [key: string]: any }) {
  return request<any>("/asset/rack/temp", {
    method: "GET",
    ...(options || {}),
  });
}

/** 导入机柜表格 POST /asset/rack/upload */
export async function assetRackUpload(options?: { [key: string]: any }) {
  return request<API.ResponseResult>("/asset/rack/upload", {
    method: "POST",
    ...(options || {}),
  });
}

/** 修改机房 PUT /asset/serverroom */
export async function assetServerroomPut(
  body: API.UpdateServerRoomReq,
  options?: { [key: string]: any }
) {
  return request<API.ResponseResult>("/asset/serverroom", {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
    },
    data: body,
    ...(options || {}),
  });
}

/** 创建机房 POST /asset/serverroom */
export async function assetServerroomAdd(
  body: API.CreateServerRoomReq,
  options?: { [key: string]: any }
) {
  return request<API.ResponseResult>("/asset/serverroom", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    data: body,
    ...(options || {}),
  });
}

/** 删除机房 DELETE /asset/serverroom */
export async function assetServerroomDelete(
  body: API.DeleteServerRoomReq,
  options?: { [key: string]: any }
) {
  return request<API.ResponseResult>("/asset/serverroom", {
    method: "DELETE",
    headers: {
      "Content-Type": "application/json",
    },
    data: body,
    ...(options || {}),
  });
}

/** 查询机房标签列表 GET /asset/serverroom/label/list */
export async function assetServerroomLabelListGet(options?: {
  [key: string]: any;
}) {
  return request<
    API.ResponseResult & { data?: API.ListResult & { list?: string[] } }
  >("/asset/serverroom/label/list", {
    method: "GET",
    ...(options || {}),
  });
}

/** 查询机房列表 GET /asset/serverroom/list */
export async function assetServerroomListGet(
  // 叠加生成的Param类型 (非body参数swagger默认没有生成对象)
  params: API.assetServerroomListGetParams,
  options?: { [key: string]: any }
) {
  return request<
    API.ResponseResult & { data?: API.ListResult & { list?: API.ServerRoom[] } }
  >("/asset/serverroom/list", {
    method: "GET",
    params: {
      ...params,
    },
    ...(options || {}),
  });
}

/** 创建机房视图 POST /asset/serverroom/view */
export async function assetServerroomViewAdd(
  body: API.CreateServerRoomViewReq,
  options?: { [key: string]: any }
) {
  return request<API.ResponseResult>("/asset/serverroom/view", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    data: body,
    ...(options || {}),
  });
}

/** 删除机房视图 DELETE /asset/serverroom/view */
export async function assetServerroomViewDelete(
  body: API.DeleteServerRoomViewReq,
  options?: { [key: string]: any }
) {
  return request<API.ResponseResult>("/asset/serverroom/view", {
    method: "DELETE",
    headers: {
      "Content-Type": "application/json",
    },
    data: body,
    ...(options || {}),
  });
}

/** 查询机房视图列表 GET /asset/serverroom/view/list */
export async function assetServerroomViewListGet(
  // 叠加生成的Param类型 (非body参数swagger默认没有生成对象)
  params: API.assetServerroomViewListGetParams,
  options?: { [key: string]: any }
) {
  return request<
    API.ResponseResult & {
      data?: API.ListResult & { list?: API.ServerRoomView[] };
    }
  >("/asset/serverroom/view/list", {
    method: "GET",
    params: {
      ...params,
    },
    ...(options || {}),
  });
}
