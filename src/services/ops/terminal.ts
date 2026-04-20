import request from "@/utils/request";

/** 获取ssh终端 GET /ops/host/terminal */
export async function opsHostTerminalGet(
  // 叠加生成的Param类型 (非body参数swagger默认没有生成对象)
  params: API.opsHostTerminalGetParams,
  options?: { [key: string]: any }
) {
  return request<number[]>("/ops/host/terminal", {
    method: "GET",
    params: {
      ...params,
    },
    ...(options || {}),
  });
}

/** 列出终端会话 根据条件分页列出终端会话 GET /ops/host/terminal/list */
export async function opsHostTerminalListGet(
  // 叠加生成的Param类型 (非body参数swagger默认没有生成对象)
  params: API.opsHostTerminalListGetParams,
  options?: { [key: string]: any }
) {
  return request<
    API.ResponseResult & {
      data?: API.ListResult & { list?: API.TerminalSession[] };
    }
  >("/ops/host/terminal/list", {
    method: "GET",
    params: {
      ...params,
    },
    ...(options || {}),
  });
}

/** 获取终端监控 GET /ops/host/terminal/monitor */
export async function opsHostTerminalMonitorGet(
  // 叠加生成的Param类型 (非body参数swagger默认没有生成对象)
  params: API.opsHostTerminalMonitorGetParams,
  options?: { [key: string]: any }
) {
  return request<number[]>("/ops/host/terminal/monitor", {
    method: "GET",
    params: {
      ...params,
    },
    ...(options || {}),
  });
}

/** 暂停一个在线的终端会话 POST /ops/host/terminal/pause */
export async function opsHostTerminalPausePost(
  body: API.TerminalSessionReq,
  options?: { [key: string]: any }
) {
  return request<API.ResponseResult>("/ops/host/terminal/pause", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    data: body,
    ...(options || {}),
  });
}

/** 获取会话命令记录 获取会话命令记录 GET /ops/host/terminal/record/command/index */
export async function opsTerminalRecordIndexGet(
  // 叠加生成的Param类型 (非body参数swagger默认没有生成对象)
  params: API.opsTerminalRecordIndexGetParams,
  options?: { [key: string]: any }
) {
  return request<API.ResponseResult & { data?: API.CommandIndexList }>(
    "/ops/host/terminal/record/command/index",
    {
      method: "GET",
      params: {
        ...params,
      },
      ...(options || {}),
    }
  );
}

/** 获取会话录像文件 获取指定会话的 asciinema 录像文件 (.cast.gz) GET /ops/host/terminal/record/file/cast */
export async function opsTerminalRecordFileCatGet(
  // 叠加生成的Param类型 (非body参数swagger默认没有生成对象)
  params: API.opsTerminalRecordFileCatGetParams,
  options?: { [key: string]: any }
) {
  return request<string>("/ops/host/terminal/record/file/cast", {
    method: "GET",
    params: {
      ...params,
    },
    ...(options || {}),
  });
}

/** 下载会话录像文件 下载指定会话的 asciinema 录像文件 (.cast.gz) GET /ops/host/terminal/record/file/cast/download */
export async function opsTerminalRecordFileCastDownloadGet(
  // 叠加生成的Param类型 (非body参数swagger默认没有生成对象)
  params: API.opsTerminalRecordFileCastDownloadGetParams,
  options?: { [key: string]: any }
) {
  return request<string>("/ops/host/terminal/record/file/cast/download", {
    method: "GET",
    params: {
      ...params,
    },
    ...(options || {}),
  });
}

/** 恢复一个已暂停的终端会话 POST /ops/host/terminal/resume */
export async function opsHostTerminalResumePost(
  body: API.TerminalSessionReq,
  options?: { [key: string]: any }
) {
  return request<API.ResponseResult>("/ops/host/terminal/resume", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    data: body,
    ...(options || {}),
  });
}

/** 终止一个在线会话 POST /ops/host/terminal/terminate */
export async function opsHostTerminalTerminatePost(
  body: API.TerminalSessionReq,
  options?: { [key: string]: any }
) {
  return request<API.ResponseResult>("/ops/host/terminal/terminate", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    data: body,
    ...(options || {}),
  });
}
