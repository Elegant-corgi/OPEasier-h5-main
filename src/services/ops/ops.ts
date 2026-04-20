import request from "@/utils/request";

/** 更新主机 PUT /ops/host */
export async function opsHostPut(
  body: API.UpdateHostReq,
  options?: { [key: string]: any }
) {
  return request<API.ResponseResult>("/ops/host", {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
    },
    data: body,
    ...(options || {}),
  });
}

/** 创建主机 POST /ops/host */
export async function opsHostPost(
  body: API.CreateHostReq,
  options?: { [key: string]: any }
) {
  return request<API.ResponseResult>("/ops/host", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    data: body,
    ...(options || {}),
  });
}

/** 删除主机 DELETE /ops/host */
export async function opsHostDelete(
  body: API.DeleteHostReq,
  options?: { [key: string]: any }
) {
  return request<API.ResponseResult>("/ops/host", {
    method: "DELETE",
    headers: {
      "Content-Type": "application/json",
    },
    data: body,
    ...(options || {}),
  });
}

/** 更新主机 PUT /ops/host/batch */
export async function opsHostBatchPut(
  body: API.UpdateHostsReq,
  options?: { [key: string]: any }
) {
  return request<API.ResponseResult>("/ops/host/batch", {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
    },
    data: body,
    ...(options || {}),
  });
}

/** 修改主机命令 PUT /ops/host/command */
export async function opsHostCommandPut(
  body: API.UpdateHostCommandReq,
  options?: { [key: string]: any }
) {
  return request<API.ResponseResult>("/ops/host/command", {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
    },
    data: body,
    ...(options || {}),
  });
}

/** 创建主机命令 POST /ops/host/command */
export async function opsHostCommandPost(
  body: API.CreateHostCommandReq,
  options?: { [key: string]: any }
) {
  return request<API.ResponseResult>("/ops/host/command", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    data: body,
    ...(options || {}),
  });
}

/** 删除主机命令 DELETE /ops/host/command */
export async function opsHostCommandDelete(
  body: API.DeleteHostCommandReq,
  options?: { [key: string]: any }
) {
  return request<API.ResponseResult>("/ops/host/command", {
    method: "DELETE",
    headers: {
      "Content-Type": "application/json",
    },
    data: body,
    ...(options || {}),
  });
}

/** 批量获取主机命令 GET /ops/host/command/list */
export async function opsHostCommandList(
  // 叠加生成的Param类型 (非body参数swagger默认没有生成对象)
  params: API.opsHostCommandListParams,
  options?: { [key: string]: any }
) {
  return request<
    API.ResponseResult & {
      data?: API.ListResult & { list?: API.HostCommand[] };
    }
  >("/ops/host/command/list", {
    method: "GET",
    params: {
      ...params,
    },
    ...(options || {}),
  });
}

/** 下载主机文件 GET /ops/host/file */
export async function opsHostFileGet(
  // 叠加生成的Param类型 (非body参数swagger默认没有生成对象)
  params: API.opsHostFileGetParams,
  options?: { [key: string]: any }
) {
  return request<any>("/ops/host/file", {
    method: "GET",
    params: {
      ...params,
    },
    ...(options || {}),
  });
}

/** 删除主机文件 DELETE /ops/host/file */
export async function opsHostFileDelete(
  // 叠加生成的Param类型 (非body参数swagger默认没有生成对象)
  params: API.opsHostFileDeleteParams,
  options?: { [key: string]: any }
) {
  return request<API.ResponseResult>("/ops/host/file", {
    method: "DELETE",
    params: {
      ...params,
    },
    ...(options || {}),
  });
}

/** 查询主机文件列表 GET /ops/host/file/list */
export async function opsHostFileListGet(
  // 叠加生成的Param类型 (非body参数swagger默认没有生成对象)
  params: API.opsHostFileListGetParams,
  options?: { [key: string]: any }
) {
  return request<API.ResponseResult & { data?: API.HostFileList }>(
    "/ops/host/file/list",
    {
      method: "GET",
      params: {
        ...params,
      },
      ...(options || {}),
    }
  );
}

/** 上传文件到主机 POST /ops/host/file/upload */
export async function opsHostFileUploadPost(
  // 叠加生成的Param类型 (非body参数swagger默认没有生成对象)
  params: API.opsHostFileUploadPostParams,
  options?: { [key: string]: any }
) {
  return request<API.ResponseResult>("/ops/host/file/upload", {
    method: "POST",
    params: {
      ...params,
    },
    ...(options || {}),
  });
}

/** 更新主机分组 PUT /ops/host/group */
export async function opsHostGroupPut(
  body: API.UpdateHostGroupReq,
  options?: { [key: string]: any }
) {
  return request<API.ResponseResult>("/ops/host/group", {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
    },
    data: body,
    ...(options || {}),
  });
}

/** 创建主机分组 POST /ops/host/group */
export async function opsHostGroupPost(
  body: API.CreateHostGroupReq,
  options?: { [key: string]: any }
) {
  return request<API.ResponseResult>("/ops/host/group", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    data: body,
    ...(options || {}),
  });
}

/** 删除主机分组 DELETE /ops/host/group */
export async function opsHostGroupDelete(
  body: API.DeleteHostGroupReq,
  options?: { [key: string]: any }
) {
  return request<API.ResponseResult>("/ops/host/group", {
    method: "DELETE",
    headers: {
      "Content-Type": "application/json",
    },
    data: body,
    ...(options || {}),
  });
}

/** 查询主机分组列表 GET /ops/host/group/list */
export async function opsHostGroupListGet(
  // 叠加生成的Param类型 (非body参数swagger默认没有生成对象)
  params: API.opsHostGroupListGetParams,
  options?: { [key: string]: any }
) {
  return request<
    API.ResponseResult & { data?: API.ListResult & { list?: API.HostGroup[] } }
  >("/ops/host/group/list", {
    method: "GET",
    params: {
      ...params,
    },
    ...(options || {}),
  });
}

/** 操作分组中的主机 POST /ops/host/group/opt */
export async function opsHostGroupOptPost(
  body: API.OperateGroupHostReq,
  options?: { [key: string]: any }
) {
  return request<API.ResponseResult>("/ops/host/group/opt", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    data: body,
    ...(options || {}),
  });
}

/** 批量添加主机标签 POST /ops/host/label */
export async function opsHostLabelPost(
  body: API.LabelHostsReq,
  options?: { [key: string]: any }
) {
  return request<API.ResponseResult>("/ops/host/label", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    data: body,
    ...(options || {}),
  });
}

/** 查询主机标签列表 GET /ops/host/label/list */
export async function opsHostLabelListGet(options?: { [key: string]: any }) {
  return request<
    API.ResponseResult & { data?: API.ListResult & { list?: string[] } }
  >("/ops/host/label/list", {
    method: "GET",
    ...(options || {}),
  });
}

/** 查询主机列表 GET /ops/host/list */
export async function opsHostListGet(
  // 叠加生成的Param类型 (非body参数swagger默认没有生成对象)
  params: API.opsHostListGetParams,
  options?: { [key: string]: any }
) {
  return request<
    API.ResponseResult & { data?: API.ListResult & { list?: API.Host[] } }
  >("/ops/host/list", {
    method: "GET",
    params: {
      ...params,
    },
    ...(options || {}),
  });
}

/** 操作主机电源 POST /ops/host/power */
export async function opsHostPowerPost(
  body: API.OptHostsPowerReq,
  options?: { [key: string]: any }
) {
  return request<
    API.ResponseResult & {
      data?: API.ListResult & { list?: API.VerifyHostResp[] };
    }
  >("/ops/host/power", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    data: body,
    ...(options || {}),
  });
}

/** 获取主机XLS模板文件 GET /ops/host/temp */
export async function opsHostTemp(options?: { [key: string]: any }) {
  return request<any>("/ops/host/temp", {
    method: "GET",
    ...(options || {}),
  });
}

/** 修改主机类型 PUT /ops/host/type */
export async function opsHostTypePut(
  body: API.UpdateHostTypeReq,
  options?: { [key: string]: any }
) {
  return request<API.ResponseResult>("/ops/host/type", {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
    },
    data: body,
    ...(options || {}),
  });
}

/** 创建主机类型 POST /ops/host/type */
export async function opsHostTypePost(
  body: API.CreateHostTypeReq,
  options?: { [key: string]: any }
) {
  return request<API.ResponseResult>("/ops/host/type", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    data: body,
    ...(options || {}),
  });
}

/** 删除主机类型 DELETE /ops/host/type */
export async function opsHostTypeDelete(
  body: API.DeleteHostTypeReq,
  options?: { [key: string]: any }
) {
  return request<API.ResponseResult>("/ops/host/type", {
    method: "DELETE",
    headers: {
      "Content-Type": "application/json",
    },
    data: body,
    ...(options || {}),
  });
}

/** 批量获取主机类型 GET /ops/host/type/list */
export async function opsHostTypeList(
  // 叠加生成的Param类型 (非body参数swagger默认没有生成对象)
  params: API.opsHostTypeListParams,
  options?: { [key: string]: any }
) {
  return request<
    API.ResponseResult & { data?: API.ListResult & { list?: API.HostType[] } }
  >("/ops/host/type/list", {
    method: "GET",
    params: {
      ...params,
    },
    ...(options || {}),
  });
}

/** 导入主机表格 POST /ops/host/upload */
export async function opsHostUpload(options?: { [key: string]: any }) {
  return request<API.ResponseResult>("/ops/host/upload", {
    method: "POST",
    ...(options || {}),
  });
}

/** 验证主机 POST /ops/host/verify */
export async function opsHostVerifyPost(
  body: API.VerifyHostsReq,
  options?: { [key: string]: any }
) {
  return request<
    API.ResponseResult & {
      data?: API.ListResult & { list?: API.VerifyHostResp[] };
    }
  >("/ops/host/verify", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    data: body,
    ...(options || {}),
  });
}

/** 更新作业 PUT /ops/operation */
export async function opsOperationPut(
  body: API.UpdateOperationReq,
  options?: { [key: string]: any }
) {
  return request<API.ResponseResult>("/ops/operation", {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
    },
    data: body,
    ...(options || {}),
  });
}

/** 创建作业 POST /ops/operation */
export async function opsOperationPost(
  body: API.CreateOperationReq,
  options?: { [key: string]: any }
) {
  return request<API.ResponseResult>("/ops/operation", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    data: body,
    ...(options || {}),
  });
}

/** 删除作业 DELETE /ops/operation */
export async function opsOperationDelete(
  body: API.DeleteOperationReq,
  options?: { [key: string]: any }
) {
  return request<API.ResponseResult>("/ops/operation", {
    method: "DELETE",
    headers: {
      "Content-Type": "application/json",
    },
    data: body,
    ...(options || {}),
  });
}

/** 执行作业 POST /ops/operation/execute */
export async function opsOperationExecutePost(
  body: API.ExecuteOperationReq,
  options?: { [key: string]: any }
) {
  return request<API.ResponseResult>("/ops/operation/execute", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    data: body,
    ...(options || {}),
  });
}

/** 查询作业列表 GET /ops/operation/list */
export async function opsOperationListGet(
  // 叠加生成的Param类型 (非body参数swagger默认没有生成对象)
  params: API.opsOperationListGetParams,
  options?: { [key: string]: any }
) {
  return request<
    API.ResponseResult & { data?: API.ListResult & { list?: API.Operation[] } }
  >("/ops/operation/list", {
    method: "GET",
    params: {
      ...params,
    },
    ...(options || {}),
  });
}

/** 查询作业日志列表 GET /ops/operation/log/list */
export async function opsOperationLogListGet(
  // 叠加生成的Param类型 (非body参数swagger默认没有生成对象)
  params: API.opsOperationLogListGetParams,
  options?: { [key: string]: any }
) {
  return request<
    API.ResponseResult & {
      data?: API.ListResult & { list?: API.OperationLog[] };
    }
  >("/ops/operation/log/list", {
    method: "GET",
    params: {
      ...params,
    },
    ...(options || {}),
  });
}

/** 查询作任务志日志列表 GET /ops/operation/task/log/list */
export async function opsOperationTaskLogListGet(
  // 叠加生成的Param类型 (非body参数swagger默认没有生成对象)
  params: API.opsOperationTaskLogListGetParams,
  options?: { [key: string]: any }
) {
  return request<
    API.ResponseResult & {
      data?: API.ListResult & { list?: API.OperationTaskLog[] };
    }
  >("/ops/operation/task/log/list", {
    method: "GET",
    params: {
      ...params,
    },
    ...(options || {}),
  });
}

/** 更新脚本 PUT /ops/script */
export async function opsScriptPut(
  body: API.UpdateScriptReq,
  options?: { [key: string]: any }
) {
  return request<API.ResponseResult>("/ops/script", {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
    },
    data: body,
    ...(options || {}),
  });
}

/** 创建脚本 POST /ops/script */
export async function opsScriptPost(
  body: API.CreateScriptReq,
  options?: { [key: string]: any }
) {
  return request<API.ResponseResult>("/ops/script", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    data: body,
    ...(options || {}),
  });
}

/** 删除脚本 DELETE /ops/script */
export async function opsScriptDelete(
  body: API.DeleteScriptReq,
  options?: { [key: string]: any }
) {
  return request<API.ResponseResult>("/ops/script", {
    method: "DELETE",
    headers: {
      "Content-Type": "application/json",
    },
    data: body,
    ...(options || {}),
  });
}

/** 分发文件 POST /ops/script/file/distribute */
export async function opsScriptFileDistribute(
  body: API.DistributeFilesReq,
  options?: { [key: string]: any }
) {
  return request<API.ResponseResult>("/ops/script/file/distribute", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    data: body,
    ...(options || {}),
  });
}

/** 查询分发记录列表 GET /ops/script/file/distribute/list */
export async function opsScriptFileDistributeListGet(
  // 叠加生成的Param类型 (非body参数swagger默认没有生成对象)
  params: API.opsScriptFileDistributeListGetParams,
  options?: { [key: string]: any }
) {
  return request<
    API.ResponseResult & {
      data?: API.ListResult & { list?: API.DistributeRecord[] };
    }
  >("/ops/script/file/distribute/list", {
    method: "GET",
    params: {
      ...params,
    },
    ...(options || {}),
  });
}

/** 上传文件 POST /ops/script/file/upload */
export async function opsScriptFileUpload(
  body: API.ChunkUploadForm,
  options?: { [key: string]: any }
) {
  return request<API.ResponseResult>("/ops/script/file/upload", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    data: body,
    ...(options || {}),
  });
}

/** 批量添加脚本标签 POST /ops/script/label */
export async function opsScriptLabelPost(
  body: API.LabelScriptsReq,
  options?: { [key: string]: any }
) {
  return request<API.ResponseResult>("/ops/script/label", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    data: body,
    ...(options || {}),
  });
}

/** 查询脚本标签列表 GET /ops/script/label/list */
export async function opsScriptLabelListGet(options?: { [key: string]: any }) {
  return request<
    API.ResponseResult & { data?: API.ListResult & { list?: string[] } }
  >("/ops/script/label/list", {
    method: "GET",
    ...(options || {}),
  });
}

/** 查询脚本列表 GET /ops/script/list */
export async function opsScriptListGet(
  // 叠加生成的Param类型 (非body参数swagger默认没有生成对象)
  params: API.opsScriptListGetParams,
  options?: { [key: string]: any }
) {
  return request<
    API.ResponseResult & { data?: API.ListResult & { list?: API.Script[] } }
  >("/ops/script/list", {
    method: "GET",
    params: {
      ...params,
    },
    ...(options || {}),
  });
}

/** 添加脚本版本 POST /ops/script/version */
export async function opsScriptVersionPost(
  body: API.AddScriptVersionReq,
  options?: { [key: string]: any }
) {
  return request<API.ResponseResult>("/ops/script/version", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    data: body,
    ...(options || {}),
  });
}

/** 删除脚本版本 DELETE /ops/script/version */
export async function opsScriptVersionDelete(
  body: API.DeleteScriptReq,
  options?: { [key: string]: any }
) {
  return request<API.ResponseResult>("/ops/script/version", {
    method: "DELETE",
    headers: {
      "Content-Type": "application/json",
    },
    data: body,
    ...(options || {}),
  });
}

/** 查询脚本版本列表 GET /ops/script/version/list */
export async function opsScriptVersionListGet(
  // 叠加生成的Param类型 (非body参数swagger默认没有生成对象)
  params: API.opsScriptVersionListGetParams,
  options?: { [key: string]: any }
) {
  return request<
    API.ResponseResult & { data?: API.ListResult & { list?: API.Script[] } }
  >("/ops/script/version/list", {
    method: "GET",
    params: {
      ...params,
    },
    ...(options || {}),
  });
}

/** 更新流程模板 PUT /ops/script/workflow */
export async function opsScriptWorkflowPut(
  body: API.UpdateWorkflowTempReq,
  options?: { [key: string]: any }
) {
  return request<API.ResponseResult>("/ops/script/workflow", {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
    },
    data: body,
    ...(options || {}),
  });
}

/** 创建流程模板 POST /ops/script/workflow */
export async function opsScriptWorkflowPost(
  body: API.CreateWorkflowTempReq,
  options?: { [key: string]: any }
) {
  return request<API.ResponseResult>("/ops/script/workflow", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    data: body,
    ...(options || {}),
  });
}

/** 删除流程模板 DELETE /ops/script/workflow */
export async function opsScriptWorkflowDelete(
  body: API.DeleteWorkflowTempReq,
  options?: { [key: string]: any }
) {
  return request<API.ResponseResult>("/ops/script/workflow", {
    method: "DELETE",
    headers: {
      "Content-Type": "application/json",
    },
    data: body,
    ...(options || {}),
  });
}

/** 查询流程模板列表 GET /ops/script/workflow/list */
export async function opsScriptWorkflowListGet(
  // 叠加生成的Param类型 (非body参数swagger默认没有生成对象)
  params: API.opsScriptWorkflowListGetParams,
  options?: { [key: string]: any }
) {
  return request<
    API.ResponseResult & {
      data?: API.ListResult & { list?: API.WorkflowTemp[] };
    }
  >("/ops/script/workflow/list", {
    method: "GET",
    params: {
      ...params,
    },
    ...(options || {}),
  });
}
