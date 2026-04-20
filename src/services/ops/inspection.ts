import request from "@/utils/request";

/** 查询巡检报告详情 GET /inspection/report/detail */
export async function inspectionReportDetailGet(
  // 叠加生成的Param类型 (非body参数swagger默认没有生成对象)
  params: API.inspectionReportDetailGetParams,
  options?: { [key: string]: any }
) {
  return request<API.ResponseResult & { data?: API.InspectionReport }>(
    "/inspection/report/detail",
    {
      method: "GET",
      params: {
        ...params,
      },
      ...(options || {}),
    }
  );
}

/** 查询巡检报告列表 GET /inspection/report/list */
export async function inspectionReportListGet(
  // 叠加生成的Param类型 (非body参数swagger默认没有生成对象)
  params: API.inspectionReportListGetParams,
  options?: { [key: string]: any }
) {
  return request<
    API.ResponseResult & {
      data?: API.ListResult & { list?: API.InspectionReport[] };
    }
  >("/inspection/report/list", {
    method: "GET",
    params: {
      ...params,
    },
    ...(options || {}),
  });
}

/** 更新巡检报告模板 PUT /inspection/tpl */
export async function inspectionTplPut(
  body: API.UpdateInspectionTplReq,
  options?: { [key: string]: any }
) {
  return request<API.ResponseResult>("/inspection/tpl", {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
    },
    data: body,
    ...(options || {}),
  });
}

/** 创建巡检报告模板 POST /inspection/tpl */
export async function inspectionTplAdd(
  body: API.CreateInspectionTplReq,
  options?: { [key: string]: any }
) {
  return request<API.ResponseResult>("/inspection/tpl", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    data: body,
    ...(options || {}),
  });
}

/** 删除巡检报告模板 DELETE /inspection/tpl */
export async function inspectionTplDelete(
  body: API.DeleteInspectionTplReq,
  options?: { [key: string]: any }
) {
  return request<API.ResponseResult>("/inspection/tpl", {
    method: "DELETE",
    headers: {
      "Content-Type": "application/json",
    },
    data: body,
    ...(options || {}),
  });
}

/** 执行巡检报告模板 POST /inspection/tpl/execute */
export async function inspectionTplExecutePost(
  body: API.ExecuteInspectionTplReq,
  options?: { [key: string]: any }
) {
  return request<API.ResponseResult>("/inspection/tpl/execute", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    data: body,
    ...(options || {}),
  });
}

/** 查询巡检报告模板标签列表 GET /inspection/tpl/label/list */
export async function inspectionTplLabelListGet(options?: {
  [key: string]: any;
}) {
  return request<
    API.ResponseResult & { data?: API.ListResult & { list?: string[] } }
  >("/inspection/tpl/label/list", {
    method: "GET",
    ...(options || {}),
  });
}

/** 查询巡检报告模板列表 GET /inspection/tpl/list */
export async function inspectionTplListGet(
  // 叠加生成的Param类型 (非body参数swagger默认没有生成对象)
  params: API.inspectionTplListGetParams,
  options?: { [key: string]: any }
) {
  return request<
    API.ResponseResult & {
      data?: API.ListResult & { list?: API.InspectionTemplate[] };
    }
  >("/inspection/tpl/list", {
    method: "GET",
    params: {
      ...params,
    },
    ...(options || {}),
  });
}
