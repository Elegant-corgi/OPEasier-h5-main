import request from "@/utils/request";

/** 告警列表 GET /alerts */
export async function alertsList(
  // 叠加生成的Param类型 (非body参数swagger默认没有生成对象)
  params: API.alertsListParams,
  options?: { [key: string]: any }
) {
  return request<
    API.ResponseResult & { data?: API.ListResult & { list?: API.Alert[] } }
  >("/alerts", {
    method: "GET",
    params: {
      ...params,
    },
    ...(options || {}),
  });
}

/** 保存告警设置 POST /alerts/alertmanager */
export async function alertsAlertmanagerPost(
  body: API.WebhookMessage,
  options?: { [key: string]: any }
) {
  return request<API.ResponseResult>("/alerts/alertmanager", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    data: body,
    ...(options || {}),
  });
}

/** 查询告警数量大屏信息 GET /alerts/count */
export async function alertsCount(options?: { [key: string]: any }) {
  return request<
    API.ResponseResult & { data?: API.ListResult & { list?: API.AlertCount[] } }
  >("/alerts/count", {
    method: "GET",
    ...(options || {}),
  });
}

/** 认领告警事件 POST /alerts/event/claim */
export async function alertsEventClaimPost(
  body: API.ClaimAlertEventReq,
  options?: { [key: string]: any }
) {
  return request<API.ResponseResult>("/alerts/event/claim", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    data: body,
    ...(options || {}),
  });
}

/** 转换告警事件为工单 POST /alerts/event/convert/workorder */
export async function alertsEventConvertWorkorder(
  body: API.ConvertEventToWorkOrderReq,
  options?: { [key: string]: any }
) {
  return request<API.ResponseResult>("/alerts/event/convert/workorder", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    data: body,
    ...(options || {}),
  });
}

/** 批量获取告警事件 GET /alerts/event/list */
export async function alertsEventList(
  // 叠加生成的Param类型 (非body参数swagger默认没有生成对象)
  params: API.alertsEventListParams,
  options?: { [key: string]: any }
) {
  return request<
    API.ResponseResult & {
      data?: API.ListResult & {
        extraData?: API.RingBellState;
        list?: API.AlertEvent[];
      };
    }
  >("/alerts/event/list", {
    method: "GET",
    params: {
      ...params,
    },
    ...(options || {}),
  });
}

/** 告警列表统计 GET /alerts/event/list/statistic */
export async function alertsEventListStatisticGet(
  // 叠加生成的Param类型 (非body参数swagger默认没有生成对象)
  params: API.alertsEventListStatisticGetParams,
  options?: { [key: string]: any }
) {
  return request<
    API.ResponseResult & { data?: API.StatisticAlertEventListResp }
  >("/alerts/event/list/statistic", {
    method: "GET",
    params: {
      ...params,
    },
    ...(options || {}),
  });
}

/** 不转换告警事件为工单 POST /alerts/event/notconvert/workorder */
export async function alertsEventNotconvertWorkorder(
  body: API.NotConvertEventToWorkOrderReq,
  options?: { [key: string]: any }
) {
  return request<API.ResponseResult>("/alerts/event/notconvert/workorder", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    data: body,
    ...(options || {}),
  });
}

/** 修改告警事件的状态 PUT /alerts/event/state */
export async function alertsEventStatePut(
  body: API.AlertEventsState,
  options?: { [key: string]: any }
) {
  return request<API.ResponseResult>("/alerts/event/state", {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
    },
    data: body,
    ...(options || {}),
  });
}

/** 告警事件统计 GET /alerts/event/statistic */
export async function alertsEventStatisticGet(
  // 叠加生成的Param类型 (非body参数swagger默认没有生成对象)
  params: API.alertsEventStatisticGetParams,
  options?: { [key: string]: any }
) {
  return request<API.ResponseResult & { data?: API.StatisticAlertEventsResp }>(
    "/alerts/event/statistic",
    {
      method: "GET",
      params: {
        ...params,
      },
      ...(options || {}),
    }
  );
}

/** 此处后端没有提供注释 GET /alerts/graph-circle */
export async function alertsGraphCircle(options?: { [key: string]: any }) {
  return request<API.ResponseResult & { data?: API.AlertCircleGraphResp }>(
    "/alerts/graph-circle",
    {
      method: "GET",
      ...(options || {}),
    }
  );
}

/** 获取巡检网口列表 GET /alerts/inspection/list */
export async function alertsInspectionList(
  // 叠加生成的Param类型 (非body参数swagger默认没有生成对象)
  params: API.alertsInspectionListParams,
  options?: { [key: string]: any }
) {
  return request<
    API.ResponseResult & {
      data?: API.ListResult & { list?: API.InspectionEvent[] };
    }
  >("/alerts/inspection/list", {
    method: "GET",
    params: {
      ...params,
    },
    ...(options || {}),
  });
}

/** 批量获取告警指标 GET /alerts/metric/list */
export async function alertsMetricList(
  // 叠加生成的Param类型 (非body参数swagger默认没有生成对象)
  params: API.alertsMetricListParams,
  options?: { [key: string]: any }
) {
  return request<
    API.ResponseResult & {
      data?: API.ListResult & { list?: API.AlertMetric[] };
    }
  >("/alerts/metric/list", {
    method: "GET",
    params: {
      ...params,
    },
    ...(options || {}),
  });
}

/** 获取告警铃铛状态 GET /alerts/ringbell */
export async function alertsRingbellGet(options?: { [key: string]: any }) {
  return request<API.ResponseResult & { data?: API.RingBellState }>(
    "/alerts/ringbell",
    {
      method: "GET",
      ...(options || {}),
    }
  );
}

/** 切换告警铃铛状态 PUT /alerts/ringbell */
export async function alertsRingbellUpdate(
  body: API.SwitchRingBellStateReq,
  options?: { [key: string]: any }
) {
  return request<API.ResponseResult & { data?: API.RingBellState }>(
    "/alerts/ringbell",
    {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
      },
      data: body,
      ...(options || {}),
    }
  );
}

/** 保存告警设置 POST /alerts/setting */
export async function alertsSettingPost(
  body: API.CreateAlertSettingReq,
  options?: { [key: string]: any }
) {
  return request<API.ResponseResult>("/alerts/setting", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    data: body,
    ...(options || {}),
  });
}

/** 获取告警设置 GET /alerts/setting/list */
export async function alertsSettingList(
  // 叠加生成的Param类型 (非body参数swagger默认没有生成对象)
  params: API.alertsSettingListParams,
  options?: { [key: string]: any }
) {
  return request<
    API.ResponseResult & {
      data?: API.ListResult & { list?: API.AlertSetting[] };
    }
  >("/alerts/setting/list", {
    method: "GET",
    params: {
      ...params,
    },
    ...(options || {}),
  });
}

/** 预览当前生效的规则 GET /alerts/setting/rules/preview */
export async function alertsSettingRulesPreview(options?: {
  [key: string]: any;
}) {
  return request<API.ResponseResult & { data?: API.RulesPreviewResp }>(
    "/alerts/setting/rules/preview",
    {
      method: "GET",
      ...(options || {}),
    }
  );
}

/** 统计告警信息 GET /alerts/statistic */
export async function alertsStatistic(options?: { [key: string]: any }) {
  return request<API.ResponseResult & { data?: API.StatisticAlert }>(
    "/alerts/statistic",
    {
      method: "GET",
      ...(options || {}),
    }
  );
}

/** 修改告警模板 PUT /alerts/template */
export async function alertsTemplatePut(
  body: API.UpdateAlertTemplateReq,
  options?: { [key: string]: any }
) {
  return request<API.ResponseResult>("/alerts/template", {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
    },
    data: body,
    ...(options || {}),
  });
}

/** 创建告警模板 POST /alerts/template */
export async function alertsTemplatePost(
  body: API.CreateAlertTemplateReq,
  options?: { [key: string]: any }
) {
  return request<API.ResponseResult>("/alerts/template", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    data: body,
    ...(options || {}),
  });
}

/** 删除告警模板 DELETE /alerts/template */
export async function alertsTemplateDelete(
  body: API.DeleteAlertTemplateReq,
  options?: { [key: string]: any }
) {
  return request<API.ResponseResult>("/alerts/template", {
    method: "DELETE",
    headers: {
      "Content-Type": "application/json",
    },
    data: body,
    ...(options || {}),
  });
}

/** 查询告警模板附加标签列表 GET /alerts/template/label/additional/list */
export async function alertsTemplateLabelAdditionalListGet(options?: {
  [key: string]: any;
}) {
  return request<
    API.ResponseResult & { data?: API.ListResult & { list?: string[] } }
  >("/alerts/template/label/additional/list", {
    method: "GET",
    ...(options || {}),
  });
}

/** 获取告警通知排除标签列表 GET /alerts/template/label/notifyexclude/list */
export async function alertsTemplateLabelNotifyexcludeListGet(options?: {
  [key: string]: any;
}) {
  return request<
    API.ResponseResult & { data?: API.ListResult & { list?: string[] } }
  >("/alerts/template/label/notifyexclude/list", {
    method: "GET",
    ...(options || {}),
  });
}

/** 批量获取告警模板 GET /alerts/template/list */
export async function alertsTemplateList(
  // 叠加生成的Param类型 (非body参数swagger默认没有生成对象)
  params: API.alertsTemplateListParams,
  options?: { [key: string]: any }
) {
  return request<
    API.ResponseResult & {
      data?: API.ListResult & { list?: API.AlertTemplate[] };
    }
  >("/alerts/template/list", {
    method: "GET",
    params: {
      ...params,
    },
    ...(options || {}),
  });
}

/** 校验promQL POST /alerts/template/promql */
export async function alertsTemplatePromqlPost(
  body: API.ValidatePromQL,
  options?: { [key: string]: any }
) {
  return request<API.ResponseResult>("/alerts/template/promql", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    data: body,
    ...(options || {}),
  });
}

/** 模板开关 PUT /alerts/template/state */
export async function alertsTemplateStatePut(
  body: API.AlertTemplateState,
  options?: { [key: string]: any }
) {
  return request<API.ResponseResult>("/alerts/template/state", {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
    },
    data: body,
    ...(options || {}),
  });
}
