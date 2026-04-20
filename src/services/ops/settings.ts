import request from "@/utils/request";

/** 获取告警MIB文件 GET /settings/alarm/mib */
export async function settingsAlarmMibDownload(options?: {
  [key: string]: any;
}) {
  return request<any>("/settings/alarm/mib", {
    method: "GET",
    ...(options || {}),
  });
}

/** 查询邮件通知配置 GET /settings/alarm/notify/email */
export async function settingsAlarmNotifyEmailGet(options?: {
  [key: string]: any;
}) {
  return request<API.ResponseResult & { data?: API.EmailConfig }>(
    "/settings/alarm/notify/email",
    {
      method: "GET",
      ...(options || {}),
    }
  );
}

/** 修改邮件通知配置 PUT /settings/alarm/notify/email */
export async function settingsAlarmNotifyEmailUpdate(
  body: API.EmailConfig,
  options?: { [key: string]: any }
) {
  return request<API.ResponseResult>("/settings/alarm/notify/email", {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
    },
    data: body,
    ...(options || {}),
  });
}

/** 查询收件人 GET /settings/alarm/notify/email/receiver */
export async function settingsAlarmNotifyEmailReceiverGet(options?: {
  [key: string]: any;
}) {
  return request<
    API.ResponseResult & {
      data?: API.ListResult & { list?: API.ReceiverConfig[] };
    }
  >("/settings/alarm/notify/email/receiver", {
    method: "GET",
    ...(options || {}),
  });
}

/** 修改收件人 PUT /settings/alarm/notify/email/receiver */
export async function settingsAlarmNotifyEmailReceiverUpdate(
  body: API.UpdateReceiverReq,
  options?: { [key: string]: any }
) {
  return request<API.ResponseResult>("/settings/alarm/notify/email/receiver", {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
    },
    data: body,
    ...(options || {}),
  });
}

/** 增加收件人 POST /settings/alarm/notify/email/receiver */
export async function settingsAlarmNotifyEmailReceiverAdd(
  body: API.ReceiverConfig,
  options?: { [key: string]: any }
) {
  return request<API.ResponseResult>("/settings/alarm/notify/email/receiver", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    data: body,
    ...(options || {}),
  });
}

/** 删除收件人 DELETE /settings/alarm/notify/email/receiver */
export async function settingsAlarmNotifyEmailReceiverDelete(
  body: API.DeleteReceiverReq,
  options?: { [key: string]: any }
) {
  return request<API.ResponseResult>("/settings/alarm/notify/email/receiver", {
    method: "DELETE",
    headers: {
      "Content-Type": "application/json",
    },
    data: body,
    ...(options || {}),
  });
}

/** 测试发送告警通知 POST /settings/alarm/notify/email/test */
export async function settingsAlarmNotifyEmailTest(
  body: API.TestEmailConfig,
  options?: { [key: string]: any }
) {
  return request<API.ResponseResult>("/settings/alarm/notify/email/test", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    data: body,
    ...(options || {}),
  });
}

/** 查询消息通知配置 GET /settings/alarm/notify/msg */
export async function settingsAlarmNotifyMsgGet(
  // 叠加生成的Param类型 (非body参数swagger默认没有生成对象)
  params: API.settingsAlarmNotifyMsgGetParams,
  options?: { [key: string]: any }
) {
  return request<API.ResponseResult & { data?: API.MessageRobot }>(
    "/settings/alarm/notify/msg",
    {
      method: "GET",
      params: {
        ...params,
      },
      ...(options || {}),
    }
  );
}

/** 修改消息通知配置 PUT /settings/alarm/notify/msg */
export async function settingsAlarmNotifyMsgUpdate(
  body: API.UpdateMessageRobotReq,
  options?: { [key: string]: any }
) {
  return request<API.ResponseResult>("/settings/alarm/notify/msg", {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
    },
    data: body,
    ...(options || {}),
  });
}

/** 增加消息通知机器人 POST /settings/alarm/notify/msg */
export async function settingsAlarmNotifyMsgAdd(
  body: API.MessageRobot,
  options?: { [key: string]: any }
) {
  return request<API.ResponseResult>("/settings/alarm/notify/msg", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    data: body,
    ...(options || {}),
  });
}

/** 删除消息通知机器人 DELETE /settings/alarm/notify/msg */
export async function settingsAlarmNotifyMsgDelete(
  body: API.RemoveMessageRobotReq,
  options?: { [key: string]: any }
) {
  return request<API.ResponseResult>("/settings/alarm/notify/msg", {
    method: "DELETE",
    headers: {
      "Content-Type": "application/json",
    },
    data: body,
    ...(options || {}),
  });
}

/** 测试发送消息通知 POST /settings/alarm/notify/msg/test */
export async function settingsAlarmNotifyMsgTest(
  body: API.MessageRobot,
  options?: { [key: string]: any }
) {
  return request<API.ResponseResult>("/settings/alarm/notify/msg/test", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    data: body,
    ...(options || {}),
  });
}

/** 导出License GET /settings/licensemgr/export */
export async function settingsLicensemgrLicenseExport(options?: {
  [key: string]: any;
}) {
  return request<API.ResponseResult>("/settings/licensemgr/export", {
    method: "GET",
    ...(options || {}),
  });
}

/** 查询License信息 GET /settings/licensemgr/license */
export async function settingsLicensemgrLicenseGet(options?: {
  [key: string]: any;
}) {
  return request<API.ResponseResult & { data?: API.LicenseContentVO }>(
    "/settings/licensemgr/license",
    {
      method: "GET",
      ...(options || {}),
    }
  );
}

/** 导入License PUT /settings/licensemgr/license */
export async function settingsLicensemgrLicenseImport(
  body: API.ImportLicenseReq,
  options?: { [key: string]: any }
) {
  return request<API.ResponseResult>("/settings/licensemgr/license", {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
    },
    data: body,
    ...(options || {}),
  });
}

/** 上传License文件 POST /settings/licensemgr/license */
export async function settingsLicensemgrLicenseUpload(options?: {
  [key: string]: any;
}) {
  return request<API.ResponseResult & { data?: API.UploadLicenseResp }>(
    "/settings/licensemgr/license",
    {
      method: "POST",
      ...(options || {}),
    }
  );
}

/** 查询OFS集群配置信息列表 GET /settings/ofs/config */
export async function settingsOfsConfigGet(options?: { [key: string]: any }) {
  return request<
    API.ResponseResult & { data?: API.ListResult & { list?: API.OFSConfig[] } }
  >("/settings/ofs/config", {
    method: "GET",
    ...(options || {}),
  });
}

/** 修改OFS集群配置信息列表 PUT /settings/ofs/config */
export async function settingsOfsConfigUpdate(
  body: API.OFSConfigList,
  options?: { [key: string]: any }
) {
  return request<API.ResponseResult>("/settings/ofs/config", {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
    },
    data: body,
    ...(options || {}),
  });
}

/** 导出配置文件 GET /settings/ofs/config/backup */
export async function settingsOfsConfigBackup(
  // 叠加生成的Param类型 (非body参数swagger默认没有生成对象)
  params: API.settingsOfsConfigBackupParams,
  options?: { [key: string]: any }
) {
  return request<any>("/settings/ofs/config/backup", {
    method: "GET",
    params: {
      ...params,
    },
    ...(options || {}),
  });
}

/** 查询时间配置 GET /settings/timeconfig */
export async function settingsTimeconfigGet(options?: { [key: string]: any }) {
  return request<API.ResponseResult & { data?: API.TimeConfig }>(
    "/settings/timeconfig",
    {
      method: "GET",
      ...(options || {}),
    }
  );
}

/** 更新时间配置 PUT /settings/timeconfig */
export async function settingsTimeconfigPut(
  body: API.TimeConfig,
  options?: { [key: string]: any }
) {
  return request<API.ResponseResult>("/settings/timeconfig", {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
    },
    data: body,
    ...(options || {}),
  });
}

/** 验证NTP服务器可用性 POST /settings/timeconfig/ntpserver/validate */
export async function settingsTimeconfigNtpserverValidate(
  body: API.ValidateNTPServerRequest,
  options?: { [key: string]: any }
) {
  return request<API.ResponseResult>(
    "/settings/timeconfig/ntpserver/validate",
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

/** 查询系统时间 GET /settings/timeconfig/systemtime */
export async function settingsTimeconfigSystemtimeGet(options?: {
  [key: string]: any;
}) {
  return request<API.ResponseResult & { data?: API.SystemTime }>(
    "/settings/timeconfig/systemtime",
    {
      method: "GET",
      ...(options || {}),
    }
  );
}
