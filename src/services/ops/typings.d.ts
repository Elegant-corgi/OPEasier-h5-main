declare namespace API {
  type Action = {
    /** 事件描述 */
    description?: string;
    /** 触发的事件 */
    event?: Event;
    /** 操作后的状态 */
    nextState?: WorkOrderState;
  };

  type AddDingTalkSIReq = {
    /** 钉钉微应用Agentid */
    agentID?: string;
    /** 钉钉微应用AppKey */
    appKey?: string;
    /** 钉钉微应用AppSecret */
    appSecret?: string;
    /** 企业corpid */
    corpID?: string;
    /** 启用状态 */
    enableState?: boolean;
    /** 钉钉微应用小程序ID */
    miniAppID?: string;
    /** 配置名称 */
    name?: string;
  };

  type AddLarkSIReq = {
    /** 应用唯一ID标识 */
    appID?: string;
    /** 应用密钥 */
    appSecret?: string;
    /** 启用状态 */
    enableState?: boolean;
    /** 配置名称 */
    name?: string;
  };

  type AddScriptVersionReq = {
    /** 脚本内容 */
    content: string;
    /** 描述 */
    description?: string;
    /** 标签，用逗号分隔 */
    labels?: string;
    /** 脚本语言,shell/ansible-playbook */
    language: string;
    /** 脚本名称 */
    name: string;
    /** 脚本ID */
    scriptID: string;
  };

  type Aggregation = {
    /** for auto_date_histogram default: 60 */
    buckets?: number;
    /** 要聚合的字段: 比如 log.level */
    field?: string;
    /** 对于 date_histogram 比如: 5s, 30s, 1m, 15m, 1h, 6h, 1d, 7d */
    fixed_interval?: string;
    /** 可选值: date_time, date_time_no_millis, epoch_millis, epoch_second, strict_date_optional_time, strict_date_time, strict_date_time_no_millis, strict_epoch_millis, strict_epoch_second */
    format?: string;
    /** 对于 histogram */
    interval?: number;
    /** optional for auto_date_histogram 可选值：second, minute, hour, day, week, month, quarter, year */
    minimum_interval?: string;
    /** 聚合结果字段名, 这个字段用于前端在返回结果中定位聚合结果 */
    name?: string;
    /** optional for auto_date_histogram 可选值: UTC, Asia/Shanghai, America/New_York, etc. */
    time_zone?: string;
    /** 可选值:terms, date_histogram, auto_date_histogram, histogram */
    type: "terms" | "date_histogram" | "auto_date_histogram" | "histogram";
  };

  type AggType =
    | "terms"
    | "date_histogram"
    | "histogram"
    | "auto_date_histogram";

  type AIConfig = {
    /** 代理服务地址 */
    agentUrl?: string;
    /** 模型API地址 */
    modelApi?: string;
    /** 模型名称 */
    modelName?: string;
    /** 访问令牌 */
    modelToken?: string;
    /** 系统提示词 */
    systemPrompt?: string;
    /** think功能 */
    think?: boolean;
    /** 工作流ID */
    workflowId?: string;
  };

  type Alert = {
    /** 第一次触发时间 */
    first_trigger_time?: number;
    id?: number;
    prom_eval_interval?: number;
    prom_for_duration?: number;
    prom_ql?: string;
    /** 规则名称 */
    rule_name?: string;
    rule_prod?: string;
    /** 告警等级 1为紧急 2为严重 3为警告 */
    severity?: number;
    /** 标签 */
    tags?: string[];
    /** 触发时间 */
    trigger_time?: number;
    /** 触发数值 */
    trigger_value?: string;
  };

  type Alert = {
    annotations?: Record<string, any>;
    endsAt?: string;
    fingerprint?: string;
    generatorURL?: string;
    labels?: Record<string, any>;
    startsAt?: string;
    status?: string;
  };

  type AlertCircleGraphResp = {
    critical?: number;
    emergency?: number;
    warn?: number;
  };

  type AlertConfig = {
    /** Cortex 配置（type=cortex时必需） */
    cortex?: CortexConfig;
    /** Mimir 配置（type=mimir时必需） */
    mimir?: MimirConfig;
    /** Prometheus 配置（type=file时必需） */
    prometheus?: PrometheusConfig;
    /** SSH 配置（type=file时必需） */
    ssh?: SSHConfig;
    /** 配置类型: "file" 或 "cortex" */
    type?: string;
  };

  type AlertCount = {
    count?: number;
    day?: string;
  };

  type AlertEvent = {
    /** ai 建议 */
    aiMessage?: string;
    alertRuleID?: string;
    alertTemplateID?: string;
    attachInfo?: string;
    claimUserName?: string;
    content?: string;
    /** 出现次数 */
    count?: number;
    createdAt?: string;
    dataCenterID?: string;
    dataCenterName?: string;
    fingerprint?: string;
    id?: string;
    /** 告警实例 */
    instance?: string;
    /** 是否升级 */
    isUpgrade?: number;
    /** 标签 */
    labels?: Record<string, any>;
    lastNotifyTime?: string;
    /** 告警级别 */
    level?: number;
    name?: string;
    /** 不关联工单原因 */
    noWorkOrderReason?: string;
    /** 原始信息 */
    originalMessage?: string;
    /** 恢复时间 */
    resolvedTime?: string;
    /** 最迟解决时间 */
    slaDeadline?: string;
    /** 开始时间 */
    startTime?: string;
    /** 事件状态 0 未恢复, 1 系统自动恢复, 2 人工恢复, 3 工单关闭后恢复 */
    state?: number;
    /** 0：未认领，1：已认领，待转工单，2：已认领，已转工单，3：已认领，不转工单 */
    status?: number;
    /** 触发值 */
    triggerValue?: string;
    type?: string;
    updatedAt?: string;
    /** 关联工单 */
    workOrders?: WorkOrder[];
  };

  type AlertEvent = {
    aiMessage?: string;
    /** 是否有存储的必要？ */
    alertRuleID?: string;
    alertRuleName?: string;
    alertTemplateID?: string;
    attachInfo?: string;
    /** 认领人 */
    claimUser?: MgmtUser;
    /** 认领人ID */
    claimUserID?: string;
    content?: string;
    count?: number;
    createdAt?: string;
    dataCenter?: DataCenter;
    dataCenterId?: string;
    fingerprint?: string;
    hostname?: string;
    id?: string;
    instance?: string;
    isUpgrade?: number;
    lastNotifyTime?: string;
    level?: number;
    name?: string;
    /** 不转工单理由 */
    noWorkOrderReason?: string;
    originalMessage?: string;
    resolvedTime?: string;
    /** sla, 单位秒， 0代表不计算sla */
    slaDeadline?: string;
    startTime?: string;
    /** 事件状态 0 未恢复, 1 系统自动恢复, 2 人工恢复, 3 工单关闭后恢复 */
    state?: number;
    /** 认领状态，0：未认领，1：已认领，待转工单，2：已认领，已转工单，3：已认领，不转工单 */
    status?: number;
    triggerValue?: string;
    type?: string;
    updatedAt?: string;
    workOrders?: WorkOrder[];
  };

  type AlertEventsState = {
    /** 数据中心ID */
    dataCenterID?: string;
    /** 告警ID列表 */
    ids?: string[];
    /** 事件状态 0，未恢复, 2 人工手动恢复 */
    state: 0 | 2;
  };

  type AlertLogRule = {
    /** 表达式 */
    expr: ExprType;
    /** 日志告警条件 */
    filters: FilterGroup[];
    /** 时间间隔, 单位秒 */
    interval?: number;
    /** 日志告警阈值 */
    threshold: number;
  };

  type AlertMetric = {
    /** 指标属于哪个exporter */
    exporter?: string;
    /** 指标的帮助信息 */
    help?: string;
    /** 指标抓取周期，单位秒 */
    interval?: number;
    /** 指标的名称 */
    name?: string;
    /** 指标的类型 */
    type?: string;
    /** 指标的的单位 */
    unit?: string;
  };

  type AlertRule = {
    /** 告警级别 */
    level?: 0 | 1 | 2 | 3;
    /** 日志告警规则 */
    logRule?: AlertLogRule;
    /** 指标告警规则 */
    metricrule?: string;
    /** 规则标识 */
    name?: string;
    /** 序号 */
    sort?: number;
    /** 模板ID */
    templateId?: string;
    type: "metric" | "log";
  };

  type AlertSetting = {
    /** 聚合规则 */
    aggregateRule?: string;
    /** prometheus和ssh配置信息 */
    alertConfig?: AlertConfig;
    /** 数据中心id */
    dataCenterId?: string;
    /** 是否聚合 */
    isAggregate?: 0 | 1;
  };

  type alertsEventListParams = {
    /** 告警模板ID */
    alertTemplateID?: string;
    /** 当前页，根据前端习惯，默认从第一页开始。 */
    current?: number;
    /** 数据中心ID，用逗号分隔可以查多个数据中心的告警 */
    dataCenterID?: string;
    /** 结束时间 */
    endAt?: string;
    /** 告警事件ID，多条用逗号隔开 */
    ids?: string;
    /** 实例 */
    instance?: string;
    /** 是否超时 */
    isOverTime?: boolean;
    /** 是否是大屏查询 */
    isScreen?: boolean;
    /** 标签，用逗号分隔 */
    labels?: string;
    /** 级别 */
    level?: number;
    /** 名称 */
    name?: string;
    /** 告警级别排序方式，desc 倒序，asc正序，无数据时不按照级别排序 */
    orderByLevel?: "" | "desc" | "asc";
    /** 页大小 */
    pageSize?: number;
    /** 开始时间 */
    startAt?: string;
    /** 事件状态 0 未恢复, 1 系统自动恢复, 2 人工恢复, 3 工单关闭后恢复 */
    state?: number;
    /** 0：未认领，1：已认领，待转工单，2：已认领，已转工单，3：已认领，不转工单 */
    status?: number;
    /** 类型: log, mteric */
    type?: string;
  };

  type alertsEventListStatisticGetParams = {
    /** 数据中心ID */
    dataCenterID?: string;
    /** 结束时间 */
    endAt?: string;
    /** 开始时间 */
    startAt?: string;
  };

  type alertsEventStatisticGetParams = {
    /** 数据中心ID */
    dataCenterID?: string;
    /** 结束时间 */
    endAt?: string;
    /** 开始时间 */
    startAt?: string;
  };

  type alertsInspectionListParams = {
    /** 当前页，根据前端习惯，默认从第一页开始。 */
    current?: number;
    /** 数据中心ID */
    dataCenterID?: string;
    /** 巡检结束时间 */
    endTime: number;
    /** 页大小 */
    pageSize?: number;
    /** 巡检起始时间 */
    startTime: number;
  };

  type alertsListParams = {
    /** 当前页，根据前端习惯，默认从第一页开始。 */
    current?: number;
    etime?: number;
    /** 是否恢复，1为恢复， 0为未恢复 */
    is_recovered?: string;
    /** 页大小 */
    pageSize?: number;
    /** 告警等级 1为紧急 2为严重 3为警告 */
    severity?: string;
    stime?: number;
  };

  type alertsMetricListParams = {
    exporter?: string;
    /** 模糊匹配 */
    name?: string;
    type?: string;
  };

  type alertsSettingListParams = {
    /** 当前页，根据前端习惯，默认从第一页开始。 */
    current?: number;
    dataCenterID?: string;
    /** 页大小 */
    pageSize?: number;
  };

  type alertsTemplateListParams = {
    /** 标签，用逗号分隔 */
    additionalLabel?: string;
    /** 当前页，根据前端习惯，默认从第一页开始。 */
    current?: number;
    dataCenterID?: string;
    /** 支持多个 逗号分隔 */
    id?: string;
    /** 模糊匹配 */
    name?: string;
    /** 页大小 */
    pageSize?: number;
    /** 模板状态 1启用 0停用 */
    state?: number;
    /** 类型，metric/log */
    type?: string;
  };

  type AlertTemplate = {
    /** 附加标签 key=vale,key=value */
    additionalLabel?: string;
    /** 聚合规则 */
    aggregateRule?: string;
    /** 检查周期，单位秒 */
    checkCycle?: number;
    /** 组件key */
    componentKey?: string;
    /** 组件类型 */
    componentType?: string;
    createdAt?: string;
    /** 数据中心ID */
    dataCenterID?: string;
    /** 持续时间 */
    duration?: number;
    /** 生成工单 0 停用 1 启用 */
    genWorkOrderState?: 0 | 1;
    /** 模板ID */
    id?: string;
    /** 是否聚合 */
    isAggregate?: 0 | 1;
    /** 是否升级 */
    isUpgrade?: 0 | 1;
    /** 模板名称 */
    name: string;
    /** 备注信息 */
    note?: string;
    /** 通知方式配置,多个使用逗号分隔 */
    notifyConfig?: string;
    /** 通知排除标签 tag,tag */
    notifyExcludeLabels?: string;
    /** 通知周期，时间分钟 */
    notifyInterval?: number;
    /** 恢复通知 0 停用 1 启用 */
    resolvedNoticeState?: 0 | 1;
    /** 规则列表 */
    rules?: AlertRule[];
    /** SLA 单位秒 */
    sla?: number;
    /** 1启用 0停用 */
    state?: 0 | 1;
    /** 模板类型 */
    type: "metric" | "log";
    updatedAt?: string;
    /** 阈值，超过后告警升级 */
    upgradeThreshold?: number;
    /** 在时间长度范围内告警次数超过阈值会告警升级 */
    upgradeTimeWindow?: number;
    /** 告警接收组Webhook,多个使用逗号分隔 */
    webhooks?: string;
    workOrderTypeID?: string;
  };

  type AlertTemplateState = {
    /** 数据中心ID */
    dataCenterID?: string;
    /** 模板ID */
    id?: string;
    /** 1启用 0停用 */
    state: 0 | 1;
  };

  type assetCustomerListGetParams = {
    /** 当前页，根据前端习惯，默认从第一页开始。 */
    current?: number;
    /** 页大小 */
    pageSize?: number;
  };

  type assetMachineHistoryListGetParams = {
    /** 当前页，根据前端习惯，默认从第一页开始。 */
    current?: number;
    dataCenterID?: string;
    id?: string;
    kind?: string;
    machineID?: string;
    /** 页大小 */
    pageSize?: number;
    type?: string;
    userID?: string;
    workOrderID?: string;
  };

  type assetMachineListGetParams = {
    /** 1上架，2下架 */
    assemblingState?: number;
    bmcAddress?: string;
    /** 当前页，根据前端习惯，默认从第一页开始。 */
    current?: number;
    customerId?: string;
    customerName?: string;
    dataCenterId?: string;
    /** 到期时间 */
    expirationDate?: string;
    /** 需要额外展示的字段，逗号分隔: rack,serverRoom,dataCenter,customer */
    extraFields?: string;
    height?: number;
    /** 支持多个 逗号分隔 */
    id?: string;
    ipAddress?: string;
    /** 标签，用逗号分隔 */
    labels?: string;
    model?: string;
    /** 模糊匹配 */
    name?: string;
    /** 页大小 */
    pageSize?: number;
    pdu?: string;
    power?: number;
    /** 支持多个 逗号分隔 */
    rackId?: string;
    /** 模糊匹配 */
    rackName?: string;
    serverRoomId?: string;
    serverRoomName?: string;
    sn?: string;
    state?: string;
    type?: string;
  };

  type assetMachineStatisticGetParams = {
    /** 数据中心ID */
    dataCenterID?: string;
    /** 结束时间 */
    endAt?: string;
    /** 开始时间 */
    startAt?: string;
  };

  type assetMachineViewListGetParams = {
    /** 当前页，根据前端习惯，默认从第一页开始。 */
    current?: number;
    dataCenterID?: string;
    id?: string;
    /** 页大小 */
    pageSize?: number;
    userID?: string;
  };

  type assetManufacturerListGetParams = {
    /** 当前页，根据前端习惯，默认从第一页开始。 */
    current?: number;
    /** 页大小 */
    pageSize?: number;
  };

  type assetPduListGetParams = {
    /** 当前页，根据前端习惯，默认从第一页开始。 */
    current?: number;
    /** 支持多个，逗号分隔 */
    id?: string;
    /** 页大小 */
    pageSize?: number;
  };

  type assetRackAllslotListGetParams = {
    machineID?: string;
    rackID?: string;
  };

  type assetRackAvailslotListGetParams = {
    machineID?: string;
    rackID?: string;
  };

  type assetRackListGetParams = {
    /** 当前页，根据前端习惯，默认从第一页开始。 */
    current?: number;
    customerId?: string;
    customerName?: string;
    dataCenterId?: string;
    /** 到期时间 */
    expirationDate?: string;
    /** 需要额外展示的字段，逗号分隔: serverRoom,dataCenter,customer */
    extraFields?: string;
    /** 0 不启用，1 有设备，2 无设备 */
    hasDevices?: number;
    height?: number;
    /** 支持多个 逗号分隔 */
    id?: string;
    /** 标签，用逗号分隔 */
    labels?: string;
    /** 模糊匹配 */
    name?: string;
    number?: string;
    /** 页大小 */
    pageSize?: number;
    pduNumber?: string;
    power?: number;
    serverRoomId?: string;
    serverRoomName?: string;
    state?: string;
    /** 1开通,2释放 */
    status?: 1 | 2;
    type?: string;
  };

  type assetServerroomListGetParams = {
    DataCenterID?: string;
    /** 当前页，根据前端习惯，默认从第一页开始。 */
    current?: number;
    customerID?: string;
    /** 多个逗号分隔 */
    id?: string;
    /** 标签，用逗号分隔 */
    labels?: string;
    /** 模糊匹配 */
    location?: string;
    /** 模糊匹配 */
    name?: string;
    /** 页大小 */
    pageSize?: number;
    state?: string;
  };

  type assetServerroomViewListGetParams = {
    /** 当前页，根据前端习惯，默认从第一页开始。 */
    current?: number;
    dataCenterID?: string;
    /** 多个逗号分隔 */
    id?: string;
    /** 模糊匹配 */
    name?: string;
    /** 页大小 */
    pageSize?: number;
    serverRoomID?: string;
  };

  type BatchUpdateMachinesReq = {
    /** 客户 */
    customerId?: string;
    /** 数据中心ID */
    dataCenterId?: string;
    /** 描述, 选填 */
    description?: string;
    /** 到期时间 */
    expirationDate?: string;
    /** 高度（U） */
    height?: number;
    /** IDs */
    ids: string[];
    /** 标签 */
    labels?: string;
    /** 型号 */
    model?: string;
    /** 标识 */
    name?: string;
    /** PDU插口信息 */
    pduSlots?: VoPDUSlot[];
    /** 功率(w) */
    power?: number;
    /** 机柜ID */
    rackID?: string;
    /** 机架位（U），存在机柜时，机架位必填 */
    rackPosition?: number;
    /** 所在机房 */
    serverRoomId?: string;
    /** 序列号 */
    sn?: string;
    /** 规格, 选填 */
    specification?: string;
    /** 状态 */
    state?: string;
    /** 类型 */
    type?: string;
  };

  type BatchUpdateRackReq = {
    /** 客户 */
    customerId?: string;
    dataCenterId?: string;
    /** 描述, 选填 */
    description?: string;
    /** 到期时间 */
    expirationDate?: string;
    /** 高度（U） */
    height?: number;
    /** IDs */
    ids?: string[];
    /** 标签 */
    labels?: string;
    /** 标识, 唯一 */
    name?: string;
    /** 排序方式 */
    orderMode?: string;
    /** pdu ID列表 */
    pduIDs?: string[];
    /** 功率(w) */
    power?: number;
    /** 所在机房 */
    serverRoomId?: string;
    /** 资产编号 */
    sn?: string;
    /** 状态 */
    state?: string;
    /** 1开通,2释放 */
    status?: 1 | 2;
    /** 类型 */
    type?: string;
  };

  type BindingDingTalkReq = {
    /** 要绑定的集成环境ID */
    dingtalkSIID: string;
    /** 用户ID */
    id: string;
    /** 手机号 */
    telephone: string;
  };

  type Breakpoint = {
    stages?: StageBreakpoint[];
  };

  type BreakpointState = "succeeded" | "skipped" | "failed" | "retried";

  type Bucket = {
    doc_count?: number;
    key?: any;
    key_as_string?: string;
  };

  type CallbackWorkOrderReq = {
    /** 数据中心ID */
    dataCenterID?: string;
    /** 工单ID */
    id: string;
    /** 回调类型, pxe */
    kind: string;
    /** pxe装机回调参数 */
    pxe?: PxeReq;
    /** token */
    token: string;
  };

  type CheckNodeEnvReq = {
    /** 节点的数据IP */
    dataIPs?: string;
    /** 输出语言 */
    language: string;
    /** 节点部署IP */
    nodeCtrlIP: string;
    /** 选择的硬盘 */
    selectedDisks: string;
    /** 节点的基准IP，如果存在基准Ip,则目标Ip为所添加节点的数据Ip,否则目标Ip为所有部署节点的数据Ip */
    standardIPs?: string;
  };

  type ChunkUploadForm = {
    chunkNumber: number;
    fileName: string;
    isMiniApp?: boolean;
    path?: string;
    sha256: string;
    totalChunk: number;
  };

  type ClaimAlertEventReq = {
    /** 数据中心ID */
    dataCenterID?: string;
    /** 事件ID */
    ids?: string[];
  };

  type ClusterDetails = {
    /** 集群名称 */
    clusterName?: string;
    /** 集群ID */
    id: string;
    /** 产品名称 */
    productName: string;
    /** 序列号 */
    serialNumber: string;
    /** version */
    version: string;
  };

  type clusterNodeInfosGetParams = {
    /** 节点IP列表，同一个节点的多个IP用逗号分割，每个字符串代表一个不同的节点 */
    ips: string[];
  };

  type CommandIndexEntry = {
    cmd?: string;
    timestamp?: number;
  };

  type CommandIndexList = {
    list?: CommandIndexEntry[];
  };

  type CommentReq = {
    content: string;
    dataCenterId?: string;
    /** ID */
    id: string;
    type: string;
  };

  type CommonBatchOpResp = {
    error?: string;
    id?: string;
    name?: string;
    /** succeeded/failed */
    state?: string;
  };

  type Component = {
    key?: string;
    name?: string;
    subcategories?: Subcategory[];
  };

  type ConvertEventToWorkOrderReq = {
    /** 数据中心ID */
    dataCenterID?: string;
    /** 模板ID，一批告警转工单时，发送事件数组 */
    ids: string[];
    /** pc/h5 */
    source?: string;
    /** 工单类型ID */
    workOrderTypeID: string;
  };

  type CortexConfig = {
    /** Cortex Ruler API 地址, e.g. http://cortex:9009 */
    address?: string;
  };

  type CPU = {
    arch?: string;
    cores?: number;
  };

  type CreateAlertSettingReq = {
    /** 聚合规则 */
    aggregateRule?: string;
    /** prometheus和ssh配置信息 */
    alertConfig?: AlertConfig;
    /** 数据中心id */
    dataCenterId?: string;
    /** 是否聚合 */
    isAggregate?: 0 | 1;
  };

  type CreateAlertTemplateReq = {
    /** 附加标签 key=vale,key=value */
    additionalLabel?: string;
    /** 聚合规则 */
    aggregateRule?: string;
    /** 检查周期，单位秒 */
    checkCycle?: number;
    /** 组件key */
    componentKey?: string;
    /** 组件类型 */
    componentType?: string;
    createdAt?: string;
    /** 数据中心ID */
    dataCenterID?: string;
    /** 持续时间 */
    duration?: number;
    /** 生成工单 0 停用 1 启用 */
    genWorkOrderState?: 0 | 1;
    /** 模板ID */
    id?: string;
    /** 是否聚合 */
    isAggregate?: 0 | 1;
    /** 是否升级 */
    isUpgrade?: 0 | 1;
    /** 模板名称 */
    name: string;
    /** 备注信息 */
    note?: string;
    /** 通知方式配置,多个使用逗号分隔 */
    notifyConfig?: string;
    /** 通知排除标签 tag,tag */
    notifyExcludeLabels?: string;
    /** 通知周期，时间分钟 */
    notifyInterval?: number;
    /** 恢复通知 0 停用 1 启用 */
    resolvedNoticeState?: 0 | 1;
    /** 规则列表 */
    rules?: AlertRule[];
    /** SLA 单位秒 */
    sla?: number;
    /** 1启用 0停用 */
    state?: 0 | 1;
    /** 模板类型 */
    type: "metric" | "log";
    updatedAt?: string;
    /** 阈值，超过后告警升级 */
    upgradeThreshold?: number;
    /** 在时间长度范围内告警次数超过阈值会告警升级 */
    upgradeTimeWindow?: number;
    /** 告警接收组Webhook,多个使用逗号分隔 */
    webhooks?: string;
    workOrderTypeID?: string;
  };

  type CreateCustomerReq = {
    /** 所属公司 */
    company?: string;
    description?: string;
    email?: string;
    name: string;
    phone: string;
    /** 职务 */
    title?: string;
  };

  type CreateDashboardReq = {
    dataCenterID?: string;
    labels?: string;
    name: string;
    path: string;
  };

  type CreateDataCenterReq = {
    /** 描述信息 */
    description?: string;
    /** 名字 */
    name: string;
  };

  type CreateHostCommandReq = {
    /** 命令 */
    command: string;
    hostTypeID: string;
    /** 命令类型 比如 SN，CPU, */
    kind: string;
    /** python数据清晰脚本 */
    script: string;
  };

  type CreateHostGroupReq = {
    /** 数据中心ID */
    dataCenterID?: string;
    /** 描述 */
    description?: string;
    /** 名称 */
    name: string;
  };

  type CreateHostReq = {
    /** create/verify */
    action?: string;
    /** 数据中心ID */
    dataCenterID?: string;
    /** 描述 */
    description?: string;
    /** 设备类型 */
    deviceType?: string;
    hostTypeID?: string;
    /** IP 地址 */
    ipAddress: string;
    /** IPMI地址 */
    ipmiIpAddress?: string;
    /** ipmi 密码 */
    ipmiPassword?: string;
    /** ipmi 用户名 */
    ipmiUsername?: string;
    /** 标签，用逗号分隔 */
    labels?: string;
    /** 机柜位置 */
    rackPosition?: string;
    snmpAuthPassword?: string;
    snmpCommunity?: string;
    snmpPrivPassword?: string;
    snmpUsername?: string;
    snmpVersion?: string;
    /** ssh key */
    sshKey?: string;
    /** ssh 登陆方式，password/key */
    sshLoginMethod: string;
    /** ssh 密码 */
    sshPassword?: string;
    /** ssh 端口号，默认为22 */
    sshPort: number;
    /** ssh 用户名 */
    sshUsername?: string;
  };

  type CreateHostTypeReq = {
    model: string;
    type: "server" | "switch";
    workflowTempID?: string;
  };

  type CreateInspectionTplReq = {
    /** 模板内容 */
    content: string;
    /** 数据中心ID */
    dataCenterID?: string;
  };

  type CreateMachineListViewReq = {
    data: string;
    dataCenterId?: string;
    name: string;
    userId?: string;
  };

  type CreateMachineReq = {
    /** BMC地址，选填 */
    bmcAddress?: string;
    /** 客户 */
    customerId?: string;
    /** 数据中心ID */
    dataCenterId?: string;
    /** 描述, 选填 */
    description?: string;
    /** 到期时间 */
    expirationDate: string;
    /** 高度（U） */
    height: number;
    /** IP地址，选填 */
    ipAddress?: string;
    /** 标签 */
    labels?: string;
    /** 型号 */
    model: string;
    /** 标识 */
    name: string;
    /** PDU插口信息 */
    pduSlots?: VoPDUSlot[];
    /** 功率(w) */
    power: number;
    /** 机柜ID */
    rackID: string;
    /** 机架位（U），存在机柜时，机架位必填 */
    rackPosition?: number;
    /** 所在机房 */
    serverRoomId: string;
    /** 序列号 */
    sn: string;
    /** 规格, 选填 */
    specification?: string;
    /** 状态 */
    state: string;
    /** 供应商 */
    supplier?: string;
    /** 类型 */
    type: string;
  };

  type CreateManufacturerReq = {
    /** 产商全称 */
    company?: string;
    /** 联系人 */
    contact?: string;
    /** 描述 */
    description?: string;
    /** 联系邮箱 */
    email?: string;
    /** 厂商简称 */
    name: string;
    /** 联系电话 */
    phone?: string;
    /** 职务 */
    title?: string;
  };

  type CreateOperationReq = {
    /** 数据中心ID */
    dataCenterID?: string;
    /** description 描述信息 */
    description?: string;
    /** hosts 主机列表 */
    hosts?: OperationHost[];
    /** kind 作业类型，default/temporary */
    kind: "default" | "temporary";
    /** name 作业的名称 */
    name: string;
    /** 计划 */
    schedule?: Schedule;
    /** scripts 脚本列表 */
    scripts?: OperationScript[];
    /** workflowID 流程编排ID 当kind=default时，必传 */
    workflowID?: string;
  };

  type CreatePDUReq = {
    name: string;
    slots?: VoPDUSlot[];
  };

  type CreateRackReq = {
    /** 客户 */
    customerId?: string;
    dataCenterId?: string;
    /** 描述, 选填 */
    description?: string;
    /** 到期时间 */
    expirationDate: string;
    /** 高度（U） */
    height: number;
    /** 标签 */
    labels?: string;
    /** 标识, 唯一 */
    name: string;
    /** 排序方式 */
    orderMode?: string;
    /** pdu ID列表 */
    pduIDs?: string[];
    /** 功率(w) */
    power: number;
    /** 所在机房 */
    serverRoomId: string;
    /** 资产编号 */
    sn?: string;
    /** 状态 */
    state: string;
    /** 1开通,2释放 */
    status?: 1 | 2;
    /** 类型 */
    type: string;
  };

  type CreateRoleRequest = {
    /** Key */
    key: string;
    /** 角色名称 */
    name: string;
  };

  type CreateScriptReq = {
    /** 脚本内容 */
    content: string;
    /** 描述 */
    description?: string;
    /** 标签，用逗号分隔 */
    labels?: string;
    /** 脚本语言,shell/ansible-playbook */
    language: string;
    /** 脚本名称 */
    name: string;
  };

  type CreateServerRoomReq = {
    customerID?: string;
    dataCenterID?: string;
    labels?: string;
    location: string;
    name: string;
    state?: string;
  };

  type CreateServerRoomViewReq = {
    /** 每一行展示的机柜个数 */
    cols?: number;
    /** 数据中心ID */
    dataCenterID?: string;
    /** 机房视图名称 */
    name: string;
    /** 机柜IDs */
    rackIDs: string[];
    /** 机房ID */
    serverRoomID: string;
  };

  type CreateUserRequest = {
    /** 所属角色 */
    dataCenterIDs: string[];
    /** 用户ID */
    id?: string;
    /** 昵称/姓名 */
    name: string;
    /** 非空白字符，8~16个。 */
    password: string;
    /** 所属角色 */
    roleIDs: string[];
    /** 账户状态 */
    state: number;
    /** 账户名，允许字母、数字、@、点，以字母开头，1～32个字符 */
    username: string;
  };

  type CreateWorkflowTempReq = {
    /** 描述 */
    description?: string;
    /** 脚本名称 */
    name: string;
    /** 脚本集合，按用户调整的顺序排序 */
    scripts: Script[];
  };

  type CreateWorkOrderReq = {
    /** 本次操作关联的附件 ID 列表，用逗号","隔开 */
    attachmentIDs?: string;
    /** 抄送人 ID 列表，用逗号","隔开 */
    ccUserIDs?: string;
    /** 工单内容 */
    content?: string;
    /** 客户ID */
    customerID?: string;
    /** 数据中心ID */
    dataCenterID?: string;
    /** 描述信息 */
    description?: string;
    /** 故障交付时间 */
    faultyDeliveryTime?: string;
    /** 故障部件 */
    faultyPart?: string;
    /** 故障上报时间 */
    faultyReportTime?: string;
    /** 标签，用逗号分隔 */
    labels?: string;
    /** 设备ID */
    machineID?: string;
    /** 厂商ID */
    manufacturerID?: string;
    /** 通知方式配置 */
    notifyConfig?: string;
    /** 优先级 */
    priority?: string;
    /** SLA 期望解决时间，工单需在此时间前完成 */
    slaDeadline?: string;
    /** 工单来源 pc/h5 */
    source?: string;
    /** 工单标题，描述工单内容 */
    title?: string;
    /** 工单类型ID */
    workOrderTypeID?: string;
  };

  type CreateWorkOrderTypeReq = {
    dataCenterID?: string;
    duration: number;
    name: string;
    unit: string;
  };

  type CreateWorkOrderViewReq = {
    data: string;
    dataCenterId?: string;
    name: string;
    userId?: string;
  };

  type Customer = {
    /** 所属公司 */
    company?: string;
    createdAt?: string;
    description?: string;
    email?: string;
    id?: string;
    name?: string;
    operator?: MgmtUser;
    operatorID?: string;
    phone?: string;
    state?: string;
    /** 职务 */
    title?: string;
    updatedAt?: string;
  };

  type Dashboard = {
    createdAt?: string;
    dataCenter?: DataCenter;
    dataCenterID?: string;
    id?: string;
    labels?: string;
    /** 名称 */
    name?: string;
    /** 路径 */
    path?: string;
    updatedAt?: string;
  };

  type DataCenter = {
    createdAt?: string;
    description?: string;
    id?: string;
    name?: string;
    operator?: MgmtUser;
    operatorID?: string;
    /** 状态启用/禁用 */
    state?: number;
    stateStr?: string;
    updatedAt?: string;
  };

  type DataCenterOperationRequest = {
    id: string;
  };

  type DeleteAlertTemplateReq = {
    /** 数据中心ID */
    dataCenterId?: string;
    /** ID */
    id: string;
  };

  type DeleteCustomerReq = {
    id: string;
  };

  type DeleteDashboardReq = {
    id: string;
  };

  type DeleteDataCenterReq = {
    /** ID */
    id: string;
  };

  type DeleteDingTalkSIReq = {
    /** 公司ID */
    id?: string;
  };

  type DeleteHostCommandReq = {
    id: string;
  };

  type DeleteHostGroupReq = {
    /** ID */
    id: string;
  };

  type DeleteHostReq = {
    /** ID */
    id: string;
  };

  type DeleteHostTypeReq = {
    id: string;
  };

  type DeleteInspectionTplReq = {
    /** 数据中心ID */
    dataCenterID?: string;
    /** ID */
    id: string;
  };

  type DeleteLarkSIReq = {
    /** 飞书环境ID */
    id?: string;
  };

  type DeleteMachineListViewReq = {
    id: string;
  };

  type DeleteMachineReq = {
    dataCenterId?: string;
    /** ID */
    id: string;
  };

  type DeleteMachineResp = {
    error?: string;
    id?: string;
    name?: string;
    /** succeeded/failed */
    state?: string;
  };

  type DeleteManufacturerReq = {
    id: string;
  };

  type DeleteOperationReq = {
    /** ID */
    id: string;
  };

  type DeletePDUReq = {
    id: string;
  };

  type DeleteRackReq = {
    dataCenterId?: string;
    /** ID, 多个逗号分隔 */
    id: string;
  };

  type DeleteRackResp = {
    error?: string;
    id?: string;
    name?: string;
    /** succeeded/failed */
    state?: string;
  };

  type DeleteReceiverReq = {
    /** 邮箱 */
    email: string;
  };

  type DeleteRoleRequest = {
    /** ID */
    id: string;
  };

  type DeleteScriptReq = {
    /** ID */
    id: string;
  };

  type DeleteServerRoomReq = {
    id: string;
  };

  type DeleteServerRoomViewReq = {
    /** 数据中心ID */
    dataCenterID?: string;
    /** 机房视图ID */
    id: string;
  };

  type DeleteUserReq = {
    /** 用户ID */
    id?: string;
  };

  type DeleteWorkflowTempReq = {
    /** ID */
    id: string;
  };

  type DeleteWorkOrderReq = {
    id: string;
  };

  type DeleteWorkOrderTypeReq = {
    id: string;
  };

  type DeleteWorkOrderViewReq = {
    id: string;
  };

  type DeviceScreenInfo = {
    day?: string;
    downCount?: number;
    failureRate?: string;
    upCount?: number;
  };

  type DeviceState = {
    dataCenterID?: string;
    dataCenterName?: string;
    deviceType?: string;
    healthyCount?: number;
    unhealthyCount?: number;
  };

  type DeviceStateList = {
    serverList?: DeviceState[];
    switchList?: DeviceState[];
  };

  type Dictionary = {
    /** 文本 */
    color?: string;
    createdAt?: string;
    id?: string;
    /** 分类 */
    kind?: string;
    /** 标识 */
    name?: string;
    updatedAt?: string;
  };

  type DictionaryItem = {
    color: string;
    name: string;
  };

  type DingTalkSI = {
    /** 钉钉微应用Agentid */
    agentID?: string;
    /** 钉钉微应用AppKey */
    appKey?: string;
    /** 钉钉微应用AppSecret */
    appSecret?: string;
    /** 企业corpid */
    corpID?: string;
    /** 创建时间 */
    createdAt?: string;
    /** 启用状态 */
    enableState?: boolean;
    /** ID */
    id?: string;
    /** 钉钉微应用小程序ID */
    miniAppID?: string;
    /** 配置名称 */
    name?: string;
  };

  type DistributeFilesReq = {
    /** 数据中心ID */
    dataCenterID?: string;
    /** true：本地文件 false：节点文件 */
    isLocalFile?: boolean;
    /** 本地文件名列表 */
    localFilenames?: string[];
    /** 源节点文件路径 */
    srcFilepath?: string;
    /** 源节点hostIP */
    srcHostIP?: string;
    /** 目标节点文件路径 */
    targetFilepath?: string;
    /** 目标节点host列表 */
    targetHosts?: OperationHost[];
  };

  type DistributeRecord = {
    createdAt?: string;
    dataCenter?: DataCenter;
    dataCenterID?: string;
    id?: string;
    isLocalFile?: boolean;
    operator?: MgmtUser;
    operatorID?: string;
    srcHost?: Host;
    srcHostID?: string;
    srcPath?: string;
    /** running,failed,success */
    status?: string;
    stdOut?: string;
    targetHosts?: Host[];
    targetPath?: string;
    type?: string;
    updatedAt?: string;
  };

  type Duration =
    | -9223372036854776000
    | 9223372036854776000
    | 1
    | 1000
    | 1000000
    | 1000000000
    | 60000000000
    | 3600000000000;

  type EdgeData = {
    RemoteSubPort?: string;
    id?: string;
    linkMode?: string;
    linkSpeed?: string;
    linkStatus?: string;
    localID?: string;
    localName?: string;
    localPort?: string;
    localSubPort?: string;
    remoteID?: string;
    remoteName?: string;
    remotePort?: string;
  };

  type EmailConfig = {
    /** 邮件标题前缀 */
    emailHeaderPrefix?: string;
    /** 是否开启告警通知 */
    enabled?: boolean;
    /** 加密方式，仅限于前端展示使用，具体以端口为准。 */
    encryption?: string;
    /** 密码/smtp授权码 */
    password?: string;
    /** 端口，STARTTLS：587，SSL：465，默认25 */
    port?: number;
    /** 发件人邮箱 */
    senderEmail?: string;
    /** SMTP服务器地址,如:smtp.qq.com */
    smtpServer?: string;
  };

  type Event =
    | "Comment"
    | "Update"
    | "Submit"
    | "Withdraw"
    | "Cancel"
    | "Void"
    | "ApproveInitial"
    | "RejectInitial"
    | "DenyInitial"
    | "SubmitFinal"
    | "Reassign"
    | "Hold"
    | "Resume"
    | "RequestSLAChange"
    | "ApproveSLAChange"
    | "RejectSLAChange"
    | "CancelSLAChange"
    | "ApproveFinal"
    | "RejectFinal"
    | "Reopen"
    | "Archive"
    | "Callback";

  type ExecuteInspectionTplReq = {
    /** 数据中心ID */
    dataCenterID?: string;
    /** ID */
    id: string;
  };

  type ExecuteOperationReq = {
    /** ID */
    id: string;
  };

  type ExprType = ">" | "<" | "=" | ">=" | "<=";

  type FieldType =
    | "text"
    | "textarea"
    | "password"
    | "email"
    | "phone"
    | "url"
    | "richText"
    | "markdown"
    | "number"
    | "integer"
    | "float"
    | "currency"
    | "percent"
    | "select"
    | "multiSelect"
    | "radio"
    | "checkbox"
    | "switch"
    | "treeSelect"
    | "date"
    | "dateTime"
    | "time"
    | "dateRange"
    | "timeRange"
    | "upload"
    | "imageUpload"
    | "avatar"
    | "cascader"
    | "rate"
    | "slider"
    | "colorPicker"
    | "iconPicker"
    | "divider"
    | "title"
    | "description"
    | "custom";

  type FileInfo = {
    isDir?: boolean;
    isHidden?: boolean;
    isSymlink?: boolean;
    modTime?: string;
    mode?: string;
    name?: string;
    path?: string;
    size?: number;
  };

  type FilterCondition = {
    expr?: FilterExpr;
    field?: string;
    value?: any;
  };

  type FilterExpr =
    | "is"
    | "is not"
    | "exists"
    | "does not exist"
    | "is one of"
    | "is not one of"
    | "contains"
    | "does not contains";

  type FilterGroup = {
    conditions?: FilterCondition[];
    operator?: LogicalOp;
  };

  type FormConditionalShow = {
    createdAt?: string;
    enabled?: boolean;
    fieldName?: string;
    formFieldConfigID?: string;
    id?: string;
    matchType?: MatchType;
    matchValue?: string;
    updatedAt?: string;
  };

  type FormFieldConfig = {
    conditionalShow?: FormConditionalShow;
    createdAt?: string;
    customProps?: Record<string, any>;
    /** 后端接收格式为json，这里值需要发成json格式，如"{\"name\":\"fielda\"}" */
    defaultValue?: any;
    description?: string;
    disabled?: boolean;
    displayName?: string;
    fieldName?: string;
    fieldType?: FieldType;
    formItemID?: string;
    id?: string;
    labelLayout?: LabelLayout;
    options?: FormOptionConfig[];
    placeHolder?: string;
    readonly?: boolean;
    required?: boolean;
    span?: number;
    updatedAt?: string;
    validation?: FormValidationRule;
    /** 字段值 */
    value?: any;
  };

  type FormFieldConfig = {
    conditionalShow?: FormConditionalShow;
    createdAt?: string;
    /** 用于前端展示 */
    customProps?: Record<string, any>;
    /** 用于前端展示 */
    defaultValue?: any;
    description?: string;
    disabled?: boolean;
    displayName?: string;
    fieldName?: string;
    fieldType?: FieldType;
    formItemID?: string;
    id?: string;
    labelLayout?: LabelLayout;
    options?: FormOptionConfig[];
    placeHolder?: string;
    readonly?: boolean;
    required?: boolean;
    span?: number;
    updatedAt?: string;
    validation?: FormValidationRule;
    /** 字段值，不存DB，只占数据结构，用于序列化和反序列化 */
    value?: any;
  };

  type FormItem = {
    createdAt?: string;
    id?: string;
    /** 状态 */
    node?: string;
    /** 角色 */
    roleKey?: string;
    /** schema */
    schemas?: FormFieldConfig[];
    /** 上层节点ID，用于关联 */
    topNodeID?: string;
    updatedAt?: string;
  };

  type FormItem = {
    createdAt?: string;
    id?: string;
    /** 状态 */
    node?: string;
    /** 角色 */
    roleKey?: string;
    /** schema */
    schemas?: FormFieldConfig[];
    /** 上层节点ID，用于关联 */
    topNodeID?: string;
    updatedAt?: string;
  };

  type FormOptionConfig = {
    color?: string;
    createdAt?: string;
    disabled?: boolean;
    formFieldConfigID?: string;
    id?: string;
    label?: string;
    updatedAt?: string;
    value?: string;
  };

  type FormValidationRule = {
    createdAt?: string;
    enabled?: boolean;
    formFieldConfigID?: string;
    id?: string;
    max?: number;
    message?: string;
    min?: number;
    pattern?: string;
    updatedAt?: string;
  };

  type GenericLogEntry = {
    "@timestamp"?: string[];
    "agent.ephemeral_id"?: string[];
    "agent.id"?: string[];
    "agent.name"?: string[];
    "agent.type"?: string[];
    "agent.version"?: string[];
    "ecs.version"?: string[];
    "event.dataset"?: string[];
    "host.name"?: string[];
    "input.type"?: string[];
    "log.level"?: string[];
    "log.message"?: string[];
    message?: string[];
    "service.name"?: string[];
  };

  type GetComputilityResp = {
    /** 空闲算力 */
    idleComputility?: number;
    /** 总卡数 */
    totalCardCount?: number;
    /** 总算力 */
    totalComputility?: number;
    /** 使用卡数 */
    usingCardCount?: number;
    /** 使用率 */
    utilization?: number;
  };

  type GetPowerResp = {
    /** 总功率 */
    totalPower?: number;
  };

  type GetRolePermissionsResp = {
    /** 操作接口列表 */
    operationAPIs: OperationAPI[];
    /** 权限列表 */
    permissions: OperationAPI[];
  };

  type GetSIResp = {
    /** 老化脚本所在节点 */
    aiScriptHost: string;
    /** 基地监控北京乐讯 */
    bjlx?: string;
    /** 基地监控河北乐宁 */
    hbln?: string;
    /** 基地监控宁夏乐宁 */
    nxln?: string;
    /** OA系统API前缀 */
    oaUrlPrefix: string;
    /** 百度飞桨OCR接口URL */
    paddleOcrUrl?: string;
    /** PXE脚本所在节点 */
    pxeScriptHost: string;
  };

  type GetVersionResp = {
    /** SN号 */
    sn: string;
    /** UUID */
    uuid: string;
    /** 版本号 */
    version: string;
  };

  type GPUData = {
    /** 驱动版本 */
    driverVersion?: string;
    /** 节点IP */
    ipaddress?: string;
    /** 序列号 */
    sn?: string;
    /** 类型 */
    type?: string;
    /** Vbios版本 */
    vbiosVersion?: string;
  };

  type Hit = {
    _id?: string;
    _index?: string;
    _score?: number;
    _source?: number[];
    fields?: GenericLogEntry;
    highlight?: Record<string, any>;
  };

  type Host = {
    createdAt?: string;
    dataCenter?: DataCenter;
    dataCenterID?: string;
    description?: string;
    /** 是否为SNMP设备 */
    deviceType?: string;
    hostType?: HostType;
    hostTypeID?: string;
    id?: string;
    ipAddress?: string;
    ipmiIpAddress?: string;
    ipmiPassword?: string;
    ipmiUsername?: string;
    /** string_to_array是postgresql内置函数 */
    labels?: string;
    machine?: Machine;
    monitorUrl?: string;
    monitoringStatus?: MonitoringStatus;
    /** 主机名 */
    name?: string;
    operator?: MgmtUser;
    operatorID?: string;
    rackID?: string;
    rackPosition?: string;
    /** 序列号 */
    sn?: string;
    snmpAuthPassword?: string;
    snmpAuthProtocol?: string;
    snmpCommunity?: string;
    snmpPrivPassword?: string;
    snmpPrivProtocol?: string;
    snmpSecurityLevel?: string;
    snmpUsername?: string;
    snmpVersion?: string;
    sshKey?: string;
    sshLoginMethod?: string;
    sshPassword?: string;
    sshPort?: number;
    sshUsername?: string;
    state?: string;
    systemInformation?: SystemInformation;
    updatedAt?: string;
    verifiedState?: string;
  };

  type HostCommand = {
    /** 命令 */
    command?: string;
    createdAt?: string;
    hostType?: HostType;
    hostTypeID?: string;
    id?: string;
    /** 命令 后段指定多种类型 eg 交换机暂时只支持 SN */
    kind?: string;
    operator?: MgmtUser;
    operatorID?: string;
    /** python脚本 */
    script?: string;
    updatedAt?: string;
  };

  type HostFileList = {
    list?: FileInfo[];
    pagination?: PaginationResult;
  };

  type HostGroup = {
    createdAt?: string;
    dataCenter?: DataCenter;
    dataCenterID?: string;
    description?: string;
    hosts?: Host[];
    id?: string;
    name?: string;
    operator?: MgmtUser;
    operatorID?: string;
    updatedAt?: string;
  };

  type HostReq = {
    /** ID */
    id: string;
    /** IP 地址 */
    ipAddress: string;
  };

  type HostType = {
    commands?: HostCommand[];
    createdAt?: string;
    id?: string;
    model?: string;
    operator?: MgmtUser;
    operatorID?: string;
    type?: string;
    updatedAt?: string;
    workflowTemp?: WorkflowTemp;
    workflowTempID?: string;
  };

  type IbLinkInfo = {
    edges?: EdgeData[];
    nodes?: NodeData[];
  };

  type ImportLicenseReq = {
    /** 上传成功后返回的License原始数据 */
    dat: string;
  };

  type InspectionEvent = {
    /** 变化次数 */
    changeTime?: string;
    /** 对端hostname */
    clientHostname?: string;
    /** 对端端口 */
    clientInterface?: string;
    /** 对端位置 */
    clientLocation?: string;
    /** for fe */
    id?: string;
    /** 端口状态 */
    interfaceState?: string;
    /** IP */
    ipAddress?: string;
    /** 上次变化时间戳，秒级 */
    lastChangeTimeStamp?: number;
    /** 本端hostname */
    localHostname?: string;
    /** 本端端口 */
    localInterface?: string;
    /** 本端位置 */
    localLocation?: string;
  };

  type InspectionReport = {
    /** 报告内容 */
    content?: string;
    createdAt?: string;
    creator?: MgmtUser;
    creatorID?: string;
    dataCenter?: DataCenter;
    dataCenterId?: string;
    /** 生成系统 */
    genSystem?: string;
    id?: string;
    /** 报告名称 */
    name?: string;
    /** 报告类型 */
    reportType?: string;
    templateID?: string;
    updatedAt?: string;
  };

  type inspectionReportDetailGetParams = {
    /** 数据中心ID */
    dataCenterID?: string;
    /** ID */
    id: string;
  };

  type inspectionReportListGetParams = {
    /** 当前页，根据前端习惯，默认从第一页开始。 */
    current?: number;
    /** 数据中心ID */
    dataCenterID?: string;
    /** 生成系统 */
    genSystem?: string;
    /** 页大小 */
    pageSize?: number;
    /** 报告名称 */
    reportName?: string;
    /** 报告类型 */
    reportType?: string;
  };

  type InspectionTemplate = {
    content?: string;
    createdAt?: string;
    cronDescription?: string;
    cronEnabled?: boolean;
    cronSpec?: string;
    dataCenter?: DataCenter;
    dataCenterId?: string;
    description?: string;
    displayName?: string;
    id?: string;
    labels?: string;
    name?: string;
    operator?: MgmtUser;
    operatorID?: string;
    updatedAt?: string;
    version?: string;
  };

  type inspectionTplListGetParams = {
    /** 当前页，根据前端习惯，默认从第一页开始。 */
    current?: number;
    /** 数据中心ID */
    dataCenterID?: string;
    /** 标签，用逗号分隔 */
    labels?: string;
    /** 名称 */
    name?: string;
    /** 页大小 */
    pageSize?: number;
  };

  type Invoke = {
    message_id?: string;
    node_id?: string;
    session_id?: string;
    stream?: boolean;
    workflow_id?: string;
  };

  type KanbanInfo = {
    /** 已归档工单 */
    countWorckOrderClosed?: number;
    /** 待提交工单 */
    countWorckOrderNew?: number;
    /** 处理中工单 */
    countWorckOrderProcessing?: number;
    /** 待分配工单 */
    countWorckOrderToBeAllocated?: number;
    /** 待审批工单 */
    countWorckOrderToBeAudited?: number;
    /** 待归档工单 */
    countWorckOrderToBeClosed?: number;
    /** 工单总数 */
    countWorckOrderTotal?: number;
    /** 待办工单 */
    countWorkOrderTodo?: number;
    /** 工单数量趋势 */
    lineWorkOrderCount?: LineData[];
    /** 状态进度分布 */
    lineWorkOrderCountByPriority?: LineData[];
    /** 各类型工单平均处理时长 */
    lineWorkOrderCountByType?: LineData[];
    /** 工程师处理工单数量 */
    lineWorkOrderCountEngineer?: LineData[];
    /** 工单用时分布 */
    pieWorkOrderDuration?: PieData[];
    /** 工单按月分布 */
    pieWorkOrderMonth?: PieData[];
    /** 工单SLA分布 */
    pieWorkOrderSLA?: PieData[];
    /** 工单状态分布 */
    pieWorkOrderState?: PieData[];
    /** 工单类型分布 */
    pieWorkOrderType?: PieData[];
  };

  type LabelDashboardsReq = {
    /** ID列表 */
    ids: string[];
    /** 标签，用逗号分隔 */
    labels: string;
  };

  type LabelHostsReq = {
    /** 主机ID列表 */
    hostIDs: string[];
    /** 标签，用逗号分隔 */
    labels: string;
  };

  type LabelLayout = "horizontal" | "vertical";

  type LabelMachinesReq = {
    dataCenterId?: string;
    /** 标签，用逗号分隔 */
    labels: string;
    /** 机器ID列表 */
    machineIDs: string[];
  };

  type LabelRacksReq = {
    dataCenterId?: string;
    /** 标签，用逗号分隔 */
    labels: string;
    /** 机柜ID列表 */
    rackIDs: string[];
  };

  type LabelScriptsReq = {
    /** 标签，用逗号分隔 */
    labels: string;
    /** 脚本ID列表 */
    scriptIDs: string[];
  };

  type LabelWorkOrdersReq = {
    /** 标签，用逗号分隔 */
    labels: string;
    /** 工单ID列表 */
    orderIDs: string[];
  };

  type LarkSI = {
    /** 应用唯一ID标识 */
    appID?: string;
    /** 应用密钥 */
    appSecret?: string;
    /** 创建时间 */
    createdAt?: string;
    /** 启用状态 */
    enableState?: boolean;
    /** ID */
    id?: string;
    /** 配置名称 */
    name?: string;
  };

  type LicenseContentVO = {
    /** 创建时间戳 */
    createdTime: number;
    /** 是否过期标志位 */
    expired: boolean;
    /** 过期时间戳 */
    expiredTime: number;
    /** License的SN号 */
    licsn: string;
    /** License版本 */
    type: number;
    /** 版本号 */
    version: string;
  };

  type LineData = {
    name?: string;
    /** 优先级，用于状态进度分布 */
    priority?: string;
    value?: number;
    /** 用于工单数量趋势 */
    year?: string;
  };

  type ListResult = {
    /** 当前页 */
    current?: number;
    /** 额外信息 */
    extraData?: any;
    /** 数据列表 */
    list?: any;
    /** 分页大小 */
    pageSize?: number;
    /** 总数 */
    total?: number;
  };

  type LogicalOp = "and" | "or" | "";

  type LoginParam = {
    /** 钉钉登录成功后返回的认证码 */
    authCode?: string;
    /** 认证类型 */
    authType: string;
    /** 密码 */
    password?: string;
    /** 需要严格与获取授权码时设置的 redirect_uri 保持一致 */
    redirectUri?: string;
    /** 当前用于传入AppKey */
    state?: string;
    /** 用户名 */
    userName?: string;
  };

  type LoginRecord = {
    /** 创建时间 */
    createdAt?: string;
    /** ID */
    id: string;
    /** IP地址 */
    ip: string;
    /** 状态: 成功/失败 */
    state?: string;
    /** 终端信息 */
    userAgent: string;
    /** 用户ID */
    userID: string;
    /** 用户名 */
    username?: string;
  };

  type LogSearchRequest = {
    /** 聚合条件 */
    aggs?: Aggregation[];
    /** 必须 */
    component_key?: string;
    /** 当前页，根据前端习惯，默认从第一页开始。 */
    current?: number;
    /** 数据中心 ID */
    data_center_id?: string;
    /** 可选，默认为当前时间 */
    end_time?: string;
    /** 通用 query_string 表达式 */
    filter_expr?: string;
    /** 过滤条件 */
    filters?: FilterGroup[];
    from?: number;
    /** 是否启用高亮 */
    highlight?: boolean;
    highlight_post_tags?: string[];
    highlight_pre_tags?: string[];
    /** 如果 true，则返回的 source 会被包含 */
    include_source?: boolean;
    /** 如果 true，则设置 size = 0 */
    only_aggs?: boolean;
    /** 页大小 */
    pageSize?: number;
    /** 分页大小 */
    size?: number;
    /** 排序方向，true 为升序，false 为降序 */
    sort_asc?: boolean;
    /** 排序字段，如: @timestamp */
    sort_by?: string;
    /** 可选，默认为当前时间 - 7d */
    start_time?: string;
    /** 可选 */
    subcategory_key?: string;
    /** 如果 true，则返回的 fields 会被扁平化 */
    use_flat_fields?: boolean;
  };

  type LogSearchResp = {
    aggregations?: SimpleAggBuckets;
    hits?: Hit[];
    pagination?: PaginationResult;
    total?: number;
  };

  type Machine = {
    /** 1上架，2下架 */
    assemblingState?: number;
    bmcAddress?: string;
    createdAt?: string;
    customer?: Customer;
    customerId?: string;
    dataCenter?: DataCenter;
    dataCenterId?: string;
    description?: string;
    /** 租赁到期 */
    expirationDate?: string;
    /** 高度（U） */
    height?: number;
    id?: string;
    ipAddress?: string;
    labels?: string;
    /** 型号 */
    model?: string;
    modelValue?: Dictionary;
    name?: string;
    operator?: MgmtUser;
    operatorID?: string;
    /** pdu slots */
    pduSlots?: PDUSlot[];
    /** 功率(w) */
    power?: number;
    rack?: Rack;
    rackId?: string;
    /** 机架位（U） */
    rackPosition?: number;
    serverRoom?: ServerRoom;
    serverRoomId?: string;
    /** 序列号 */
    sn?: string;
    /** 规格 */
    specification?: string;
    /** 状态，自定义 */
    state?: string;
    stateValue?: Dictionary;
    /** 存放位置 */
    storagePlace?: string;
    /** 供应商 */
    supplier?: string;
    /** 类型 */
    type?: string;
    typeValue?: Dictionary;
    updatedAt?: string;
  };

  type MachineAssemblingReq = {
    /** 1上架，2下架 */
    assemblingState?: number;
    height?: number;
    /** ID */
    id: string;
    rackID?: string;
    rackPosition?: number;
    /** 状态 */
    state?: string;
    /** 下架机器存放位置 */
    storagePlace?: string;
    /** 工单ID */
    workOrderId?: string;
  };

  type MachineHistory = {
    after?: Machine;
    before?: Machine;
    content?: string;
    createdAt?: string;
    dataAfter?: string;
    dataBefore?: string;
    dataCenter?: DataCenter;
    dataCenterID?: string;
    id?: string;
    /** 类型 default, comment, operation */
    kind?: string;
    machine?: Machine;
    machineId?: string;
    type?: string;
    updatedAt?: string;
    user?: MgmtUser;
    userId?: string;
    workOrder?: WorkOrder;
    workOrderId?: string;
  };

  type MachineListView = {
    createdAt?: string;
    data?: string;
    dataCenter?: DataCenter;
    dataCenterID?: string;
    id?: string;
    name?: string;
    updatedAt?: string;
    user?: MgmtUser;
    userId?: string;
  };

  type Manufacturer = {
    /** 公司全称 */
    company?: string;
    /** 联系人 */
    contact?: string;
    createdAt?: string;
    description?: string;
    email?: string;
    id?: string;
    /** 公司简称 */
    name?: string;
    operator?: MgmtUser;
    operatorID?: string;
    phone?: string;
    state?: string;
    /** 职务 */
    title?: string;
    updatedAt?: string;
  };

  type MatchType = "equal" | "notEqual" | "contains" | "in";

  type MemberJoinRequest = {
    /** IP地址 */
    address: string;
    /** 节点名称 */
    name: string;
  };

  type MemberOperationRequest = {
    /** 成员ID */
    id: string;
    /** 节点名称 */
    name: string;
  };

  type Menu = {
    /** 请求方法 */
    ops?: string[];
    /** 路由 */
    route?: string;
  };

  type MessageRobot = {
    /** 群类型 */
    groupType?: string;
    /** 告警级别 */
    level?: string[];
    /** 名称，用于区别选择机器人 */
    name: string;
    /** 消息前缀 */
    prefix?: string;
    /** 消息机器人类型，dingtalk/feishu/qywx */
    robotType: string;
    /** 密钥,钉钉/飞书中的加签 */
    secret?: string;
    /** 推送消息的接口 */
    webHook: string;
  };

  type MetricValue = {
    /** 时间戳UNIXTimeStamp */
    time?: number;
    /** 数值 */
    value?: number;
  };

  type mgmtDataCenterListGetParams = {
    /** 当前页，根据前端习惯，默认从第一页开始。 */
    current?: number;
    /** 页大小 */
    pageSize?: number;
  };

  type mgmtDatacenterStatisticGetParams = {
    /** 数据中心ID */
    dataCenterID?: string;
    /** 结束时间 */
    endAt?: string;
    /** 开始时间 */
    startAt?: string;
  };

  type mgmtDictionaryListGetParams = {
    /** 当前页，根据前端习惯，默认从第一页开始。 */
    current?: number;
    id?: string;
    /** serverRoomState/rackType/rackState/machineType/machineModel/machineState/machineHistoryType */
    kind?: string;
    /** 页大小 */
    pageSize?: number;
  };

  type MgmtRole = {
    createdAt?: string;
    id?: string;
    key?: string;
    /** 菜单权限 */
    menus?: number[];
    name?: string;
    updatedAt?: string;
    /** 多对多，该角色下的用户列表 */
    users?: MgmtUser[];
  };

  type mgmtRolePermissionsGetParams = {
    /** 角色标识 */
    roleKey: string;
  };

  type mgmtRolesGetParams = {
    /** 当前页，根据前端习惯，默认从第一页开始。 */
    current?: number;
    /** 页大小 */
    pageSize?: number;
  };

  type mgmtSiDingtalkGetParams = {
    /** 当前页，根据前端习惯，默认从第一页开始。 */
    current?: number;
    /** 启用状态 */
    enableState?: boolean;
    /** 页大小 */
    pageSize?: number;
  };

  type mgmtSiLarkGetParams = {
    /** 当前页，根据前端习惯，默认从第一页开始。 */
    current?: number;
    /** 启用状态 */
    enableState?: boolean;
    /** 页大小 */
    pageSize?: number;
  };

  type MgmtUser = {
    createdAt?: string;
    /** 所属数据中心，多对多 */
    dataCenters?: DataCenter[];
    /** 所属企业corpid */
    dingTalkCorpId?: string;
    /** 在企业下的userid */
    dingTalkUserId?: string;
    id?: string;
    /** 飞书的应用ID */
    larkAppId?: string;
    /** 在飞书企业或组织下的userid */
    larkUserId?: string;
    /** 手机号 */
    mobile?: string;
    /** 姓名 */
    name?: string;
    /** 所属角色，多对多 */
    roles?: MgmtRole[];
    /** 状态启用/禁用 */
    state?: number;
    updatedAt?: string;
    /** 登录账户 */
    username?: string;
  };

  type mgmtUserAuditOprecordsGetParams = {
    apipath?: string;
    /** 当前页，根据前端习惯，默认从第一页开始。 */
    current?: number;
    endAt?: string;
    /** 需要额外展示的字段，逗号分隔，extraFields=request,response */
    extraFields?: string;
    id?: string;
    method?: string;
    /** 昵称/姓名 */
    name?: string;
    /** 页大小 */
    pageSize?: number;
    startAt?: string;
    userID?: string;
    /** 账户名 */
    username?: string;
  };

  type mgmtUserLoginrecordsGetParams = {
    /** 当前页，根据前端习惯，默认从第一页开始。 */
    current?: number;
    /** 页大小 */
    pageSize?: number;
  };

  type mgmtUserOprecordsGetParams = {
    apipath?: string;
    /** 当前页，根据前端习惯，默认从第一页开始。 */
    current?: number;
    endAt?: string;
    /** 需要额外展示的字段，逗号分隔，extraFields=request,response */
    extraFields?: string;
    id?: string;
    method?: string;
    /** 昵称/姓名 */
    name?: string;
    /** 页大小 */
    pageSize?: number;
    startAt?: string;
    userID?: string;
    /** 账户名 */
    username?: string;
  };

  type mgmtUsersGetParams = {
    /** 当前页，根据前端习惯，默认从第一页开始。 */
    current?: number;
    /** 姓名 */
    name?: string;
    /** 页大小 */
    pageSize?: number;
    /** 状态 */
    state?: number;
    /** 账户 */
    username?: string;
  };

  type MimirConfig = {
    /** Mimir Ruler API 地址, e.g. http://cortex:9009 */
    addresses?: string[];
  };

  type monitorDashboardListGetParams = {
    /** 当前页，根据前端习惯，默认从第一页开始。 */
    current?: number;
    /** 数据中心ID */
    dataCenterID?: string;
    /** 标签，用逗号分隔 */
    labels?: string;
    name?: string;
    /** 页大小 */
    pageSize?: number;
  };

  type monitorGputopnGetParams = {
    /** 前n个，默认10 */
    topN: number;
  };

  type monitorIbinfoGetParams = {
    nodeID?: string;
  };

  type MonitoringStatus = 0 | 1 | 2 | 3;

  type monitorPortFlowListGetParams = {
    /** 结束时间戳，秒级 */
    endTime?: number;
    ifName?: string;
    instance?: string;
    /** 流量类型，in，out，all */
    octetstype?: string;
    /** 开始时间戳，秒级 */
    startTime?: number;
    /** 间隔步长 */
    step?: number;
  };

  type MyWorkOrderStatis = {
    created: number;
    related: number;
    todo: number;
    total: number;
  };

  type NodeData = {
    id?: string;
    level?: number;
    name?: string;
    type?: string;
  };

  type NotConvertEventToWorkOrderReq = {
    /** 数据中心ID */
    dataCenterID?: string;
    /** 模板ID，一批告警转工单时，发送事件数组 */
    ids: string[];
    /** 不转工单理由，如果不转工单，填写此字段即可 */
    noConvertReason?: string;
  };

  type OFSConfig = {
    /** 集群名称 */
    clusterName?: string;
    /** 密码 */
    password?: string;
    /** 集群IP路径 */
    url?: string;
    /** 用户名 */
    username?: string;
    /** 集群Web VIP */
    webUrl?: string;
  };

  type OFSConfigList = {
    list?: OFSConfig[];
  };

  type OperateGroupHostReq = {
    /** 主机ID列表 */
    hostIDs?: string[];
    /** ID */
    id: string;
    /** 添加时为true，移除时为false */
    isAdd?: boolean;
  };

  type OperateWorkOrderReq = {
    /** 处理人 */
    assigneeId?: string;
    /** 本次操作关联的附件 ID 列表，用逗号","隔开 */
    attachmentIDs?: string;
    /** 内容 */
    content?: string;
    /** 数据中心id */
    dataCenterId?: string;
    /** 事件 */
    event: string;
    /** 只发id/node/roleKey/Schemas{id/fieldName/value} */
    formItem?: FormItem;
    /** 工单id */
    id: string;
    /** SLA 期望解决时间，用于SLA变申请 */
    slaDeadline?: string;
    /** 来源 pc, h5 */
    source?: string;
  };

  type Operation = {
    breakpoint?: Breakpoint;
    createdAt?: string;
    data?: OperationData;
    dataCenter?: DataCenter;
    dataCenterID?: string;
    description?: string;
    endTime?: string;
    id?: string;
    /** default,temporary */
    kind?: string;
    name?: string;
    operator?: MgmtUser;
    operatorID?: string;
    roundNumber?: number;
    schedule?: Schedule;
    /** one-time,periodic,immediately */
    scheduleKind?: string;
    startTime?: string;
    state?: string;
    updatedAt?: string;
    workflowID?: string;
  };

  type OperationAPI = {
    /** 接口描述 */
    description: string;
    /** HTTP方法 */
    method: string;
    /** API路径 */
    path: string;
    /** 分类标签 */
    tag: string;
  };

  type OperationData = {
    hosts?: Host[];
    kind?: string;
    scripts?: Script[];
  };

  type OperationHost = {
    /** 主机ID */
    id?: string;
    /** 主机名称 */
    name?: string;
  };

  type OperationLog = {
    createdAt?: string;
    endTime?: string;
    id?: string;
    kind?: string;
    operationID?: string;
    operator?: MgmtUser;
    operatorID?: string;
    roundNumber?: number;
    startTime?: string;
    state?: string;
    stdErr?: string;
    stdOut?: string;
    taskLogs?: TaskLog[];
    updatedAt?: string;
  };

  type OperationRecord = {
    /** API描述 */
    apiDescription?: string;
    /** API路径 */
    apipath: string;
    /** 操作IP */
    clientIP: string;
    /** ID */
    id: string;
    /** 请求方法 */
    method: string;
    /** 昵称/姓名 */
    name: string;
    /** 请求体 */
    request?: string;
    /** 响应体 */
    response?: string;
    /** 请求耗时，单位ms */
    rt: number;
    /** 创建时间 */
    startAt?: string;
    /** 执行状态 */
    status: number;
    /** 用户ID */
    userID: string;
    /** 账户名 */
    username: string;
  };

  type OperationScript = {
    /** 脚本参数 */
    args?: string;
    /** content 脚本内容 */
    content?: string;
    /** 脚本id */
    id?: string;
    /** Language 脚本语言类型 shell/ansible-playbook */
    language?: "shell" | "ansible-playbook";
    /** 脚本名称 */
    name?: string;
  };

  type OperationTaskLog = {
    createdAt?: string;
    endTime?: string;
    hostID?: string;
    hostIpAddress?: string;
    hostName?: string;
    id?: string;
    kind?: string;
    name?: string;
    operationID?: string;
    operator?: MgmtUser;
    operatorID?: string;
    roundNumber?: number;
    scriptID?: string;
    scriptName?: string;
    startTime?: string;
    state?: string;
    stdErr?: string;
    stdOut?: string;
    updatedAt?: string;
  };

  type opsHostCommandListParams = {
    /** 当前页，根据前端习惯，默认从第一页开始。 */
    current?: number;
    id?: string;
    /** 页大小 */
    pageSize?: number;
  };

  type opsHostFileDeleteParams = {
    /** 数据中心ID */
    dataCenterID?: string;
    /** 主机ID */
    id: string;
    /** 文件路径 */
    path: string;
  };

  type opsHostFileGetParams = {
    /** 数据中心ID */
    dataCenterID?: string;
    /** 主机ID */
    id: string;
    /** 文件路径 */
    path: string;
  };

  type opsHostFileListGetParams = {
    /** 数据中心ID */
    dataCenterID?: string;
    /** 主机ID */
    id: string;
    /** 文件路径 */
    path?: string;
  };

  type opsHostFileUploadPostParams = {
    /** 数据中心ID */
    dataCenterID?: string;
    /** 主机ID */
    id: string;
    /** 切片上传整合后的path */
    localPath: string;
    /** 文件路径 */
    path: string;
  };

  type opsHostGroupListGetParams = {
    /** 当前页，根据前端习惯，默认从第一页开始。 */
    current?: number;
    /** 数据中心ID */
    dataCenterID?: string;
    /** 需要额外展示的字段，逗号分隔，支持的字段：hosts,dataCenter. 例如：需要加载 hosts信息，extraFields=hosts */
    extraFields?: string;
    id?: string;
    /** 页大小 */
    pageSize?: number;
  };

  type opsHostListGetParams = {
    /** 当前页，根据前端习惯，默认从第一页开始。 */
    current?: number;
    /** 数据中心ID */
    dataCenterID?: string;
    deviceType?: string;
    /** 主机组ID */
    hostGroupID?: string;
    hostTypeID?: string;
    ip?: string;
    /** 标签，用逗号分隔 */
    labels?: string;
    model?: string;
    name?: string;
    /** 页大小 */
    pageSize?: number;
    sn?: string;
  };

  type opsHostTerminalGetParams = {
    /** 终端宽度 */
    cols?: number;
    /** 数据中心ID */
    dataCenterID?: string;
    /** 主机ID */
    id?: string;
    /** 终端高度 */
    rows?: number;
  };

  type opsHostTerminalListGetParams = {
    /** 当前页，根据前端习惯，默认从第一页开始。 */
    current?: number;
    dataCenterID?: string;
    hostId?: string;
    /** 页大小 */
    pageSize?: number;
    /** online/paused/offline */
    state?: string;
    userId?: string;
  };

  type opsHostTerminalMonitorGetParams = {
    dataCenterID?: string;
    sessionID: string;
  };

  type opsHostTypeListParams = {
    /** 当前页，根据前端习惯，默认从第一页开始。 */
    current?: number;
    id?: string;
    /** 页大小 */
    pageSize?: number;
    type?: string;
  };

  type opsOperationListGetParams = {
    /** 当前页，根据前端习惯，默认从第一页开始。 */
    current?: number;
    /** 数据中心ID */
    dataCenterID?: string;
    /** 需要额外展示的字段，逗号分隔，例如：需要加载 data信息，extraFields=data,breakpoint,schedule */
    extraFields?: string;
    /** kind 作业类型，default/temporary/schedule */
    kind?: string;
    /** 名称 */
    name?: string;
    /** 页大小 */
    pageSize?: number;
    /** one-time,periodic,immediately */
    scheduleKind?: string;
    /** 作业状态 newborn/running/failed/succeeded */
    state?: string;
  };

  type opsOperationLogListGetParams = {
    /** 当前页，根据前端习惯，默认从第一页开始。 */
    current?: number;
    /** 需要额外展示的字段，逗号分隔，例如：需要加载 task log信息，extraFields=taskLog */
    extraFields?: string;
    /** 作业ID */
    operationID: string;
    /** 页大小 */
    pageSize?: number;
    /** 轮次 */
    roundNumber?: number;
    /** 作业日志状态newborn/running/failed/succeeded */
    state?: string;
  };

  type opsOperationTaskLogListGetParams = {
    /** 当前页，根据前端习惯，默认从第一页开始。 */
    current?: number;
    /** 主机ID */
    hostID?: string;
    /** 主机ip地址 */
    hostIPAddress?: string;
    /** 作业任务名称 */
    name?: string;
    /** 作业ID */
    operationID?: string;
    /** 页大小 */
    pageSize?: number;
    /** 轮次 */
    roundNumber?: number;
    /** 脚本ID */
    scriptID?: string;
    /** 脚本名称 */
    scriptName?: string;
    /** 作业日志状态newborn/running/failed/succeeded */
    state?: string;
  };

  type opsScriptFileDistributeListGetParams = {
    /** 当前页，根据前端习惯，默认从第一页开始。 */
    current?: number;
    /** 页大小 */
    pageSize?: number;
  };

  type opsScriptListGetParams = {
    /** 当前页，根据前端习惯，默认从第一页开始。 */
    current?: number;
    /** 标签，用逗号分隔 */
    labels?: string;
    /** 名称 */
    name?: string;
    /** 页大小 */
    pageSize?: number;
  };

  type opsScriptVersionListGetParams = {
    /** 当前页，根据前端习惯，默认从第一页开始。 */
    current?: number;
    /** 标签，用逗号分隔 */
    labels?: string;
    /** 名称 */
    name?: string;
    /** 页大小 */
    pageSize?: number;
  };

  type opsScriptWorkflowListGetParams = {
    /** 当前页，根据前端习惯，默认从第一页开始。 */
    current?: number;
    /** 需要额外展示的字段，逗号分隔，例如：需要加载 data信息，extraFields=data */
    extraFields?: string;
    /** ID */
    id?: string;
    /** 名称 */
    name?: string;
    /** 页大小 */
    pageSize?: number;
  };

  type opsTerminalRecordFileCastDownloadGetParams = {
    dataCenterID?: string;
    sessionID: string;
  };

  type opsTerminalRecordFileCatGetParams = {
    dataCenterID?: string;
    sessionID: string;
  };

  type opsTerminalRecordIndexGetParams = {
    dataCenterID?: string;
    sessionID: string;
  };

  type OptHostsPowerReq = {
    /** 主机ID列表 */
    hostIDs?: string[];
    /** 操作状态码 */
    optCode?: number;
  };

  type OrderCount = {
    count?: number;
    day?: string;
  };

  type OS = {
    kernel?: string;
    name?: string;
  };

  type PaginationResult = {
    /** 当前页 */
    current?: number;
    /** 分页大小 */
    pageSize?: number;
    /** 总数 */
    total?: number;
  };

  type PDU = {
    createdAt?: string;
    id?: string;
    name?: string;
    operator?: MgmtUser;
    operatorID?: string;
    racks?: Rack[];
    slots?: PDUSlot[];
    updatedAt?: string;
  };

  type PDUSlot = {
    createdAt?: string;
    id?: string;
    /** 插口和机器 */
    machines?: Machine[];
    name?: string;
    occuptState?: boolean;
    operator?: MgmtUser;
    operatorID?: string;
    pdu?: PDU;
    pduID?: string;
    pduName?: string;
    state?: string;
    updatedAt?: string;
  };

  type PieData = {
    name?: string;
    value?: number;
  };

  type PingOptions = {
    /** 发送次数 */
    count?: number;
    /** 目标主机 */
    host?: string;
    /** 是否使用特权模式 */
    privileged?: boolean;
    /** 超时时间 */
    timeout?: Duration;
  };

  type PingResult = {
    /** 字节数 */
    bytes?: number;
    /** 错误信息字符串 */
    err?: string;
    /** IP 地址 */
    ip?: string;
    /** 往返时间 (毫秒) */
    rtt_ms?: number;
    /** 序号, -1 表示结束 */
    seq?: number;
    /** 最终统计信息 */
    stats?: PingStats;
    /** 生存时间 */
    ttl?: number;
  };

  type PingStats = {
    /** 平均 RTT (毫秒) */
    avg_rtt_ms?: number;
    /** 最大 RTT (毫秒) */
    max_rtt_ms?: number;
    /** 最小 RTT (毫秒) */
    min_rtt_ms?: number;
    /** 丢包率 (%) */
    packet_loss?: number;
    /** 接收包数 */
    packets_recv?: number;
    /** 发送包数 */
    packets_sent?: number;
    /** RTT 标准差 (毫秒) */
    std_dev_rtt_ms?: number;
  };

  type Platform = {
    buttonColor?: string;
    copyRight?: string;
    customColor?: string;
    defaultColor?: string;
    menuColor?: string;
    productDisplayName?: string;
    productName?: string;
    /** 判断是否存在数据 0无 1有 */
    type?: number;
  };

  type PlatformImageRes = {
    image?: number[];
  };

  type PlatformReq = {
    buttonColor?: string;
    copyRight?: string;
    customColor?: string;
    defaultColor?: string;
    icon?: number;
    logo?: number;
    menuColor?: string;
    productDisplayName?: string;
    productName?: string;
  };

  type PortOptions = {
    /** 并发扫描时使用 */
    concurrency?: number;
    /** 扫描端口范围时使用 */
    end?: number;
    host?: string;
    /** 扫描单个端口时使用 */
    port?: number;
    /** 扫描多个端口时使用 */
    ports?: number[];
    /** 扫描端口范围时使用 */
    start?: number;
    /** 扫描超时时间 */
    timeout?: Duration;
  };

  type PortResult = {
    /** 端口扫描错误 */
    err?: any;
    /** 端口是否开放 */
    open?: boolean;
    /** 端口号 */
    port?: number;
  };

  type PrometheusConfig = {
    /** rules 文件路径 */
    rulesFilePath?: string;
    /** Prometheus 服务器地址 */
    server?: string;
  };

  type PutDictionaryReq = {
    items?: DictionaryItem[];
    /** Kind serverRoomState/rackType/rackState/machineType/machineModel/machineState/machineHistoryType */
    kind: string;
  };

  type PxeReq = {
    /** 设备SN */
    sn?: string;
    /** 装机状态: pending, deploying, completed, failed */
    state?: string;
  };

  type QueryResult = {
    /** 期望带宽 */
    bandwidth?: string;
    dataCenterName?: string;
    /** 指标值 */
    datas?: MetricValue[];
    ifName?: string;
    inOrOut?: string;
    instance?: string;
  };

  type Rack = {
    createdAt?: string;
    customer?: Customer;
    customerId?: string;
    dataCenter?: DataCenter;
    dataCenterId?: string;
    description?: string;
    expirationDate?: string;
    height?: number;
    id?: string;
    labels?: string;
    machines?: Machine[];
    name?: string;
    operator?: MgmtUser;
    operatorID?: string;
    orderMode?: string;
    /** pdus */
    pdus?: PDU[];
    /** 功率(w) */
    power?: number;
    serverRoom?: ServerRoom;
    serverRoomId?: string;
    /** 用于存储已放置的机器 */
    slots?: Record<string, any>;
    /** 资产编号 */
    sn?: string;
    state?: string;
    stateValue?: Dictionary;
    /** 状态 使用中/未使用 */
    status?: number;
    /** 类型 */
    type?: string;
    typeValue?: Dictionary;
    updatedAt?: string;
  };

  type RackStateInfo = {
    emptyCount?: number;
    useCount?: number;
  };

  type ReceiverConfig = {
    /** 邮箱 */
    email: string;
    /** 告警级别 */
    level: string[];
  };

  type ReletReq = {
    dataCenterId?: string;
    /** 到期时间 */
    expirationDate: string;
    /** ID */
    id: string;
  };

  type RemoveMessageRobotReq = {
    /** 推送消息的接口 */
    webHook: string;
  };

  type ResponseResult = {
    /** response to frontend data content. */
    data?: any;
    /** 错误码 */
    errorCode: number;
    /** convenient for backend troubleshooting: response error details */
    errorDetails?: string;
    /** 错误消息 */
    errorMessage?: string;
    /** error display type: 0 silent; 1 message.warn; 2 message.error; 4 notification; 9 page */
    showType?: number;
    /** if request is success */
    success: boolean;
  };

  type RingBellState = {
    createdAt?: string;
    id?: string;
    operator?: MgmtUser;
    /** 用户拥有各自的铃铛状态 */
    operatorID?: string;
    state?: boolean;
    updatedAt?: string;
  };

  type Role = {
    /** 创建时间 */
    createdAt?: string;
    /** 角色ID */
    id: string;
    /** 菜单权限列表 */
    menus?: Menu[];
    /** 角色标识 */
    roleKey: string;
    /** 角色名称 */
    roleName: string;
    /** 角色中的用户列表 */
    users?: User[];
  };

  type RulesPreviewResp = {
    /** 原始YAML格式 */
    yaml?: string;
  };

  type SaveCustomFormForWorkorderTypeReq = {
    forms?: FormItem[];
    workorderTypeID?: string;
  };

  type Schedule = {
    /** 结束时间，ISO标准时间 */
    endTime?: string;
    /** 执行时间，用于一次性作业，ISO标准时间，比如"2024-11-01T17:00:10.923Z" */
    executeTime?: string;
    /** immediately,one-time,periodic */
    kind?: string;
    /** cron表达式 */
    spec?: string;
    /** 开始时间，ISO标准时间 */
    startTime?: string;
  };

  type Script = {
    /** 脚本参数，用于流程编排时自定义参数，脚本没有默认参数，所以数据库不存储此字段 */
    args?: string;
    content?: string;
    createdAt?: string;
    description?: string;
    fatherScriptID?: string;
    id?: string;
    /** string_to_array是postgresql内置函数 */
    labels?: string;
    language?: string;
    name?: string;
    operator?: MgmtUser;
    operatorID?: string;
    updatedAt?: string;
    version?: number;
  };

  type ServerRoom = {
    createdAt?: string;
    customer?: Customer;
    customerID?: string;
    dataCenter?: DataCenter;
    dataCenterID?: string;
    id?: string;
    labels?: string;
    location?: string;
    name?: string;
    operator?: MgmtUser;
    operatorID?: string;
    state?: string;
    stateValue?: Dictionary;
    updatedAt?: string;
  };

  type ServerRoomView = {
    /** 每一行展示的机柜个数 */
    cols?: number;
    /** 数据中心 */
    dataCenter?: VoDataCenter;
    /** 数据中心ID */
    dataCenterID?: string;
    /** 机房视图ID */
    id?: string;
    /** 机房视图名称 */
    name?: string;
    /** 机柜IDs */
    rackIDs?: string[];
    /** 机房ID */
    serverRoomID?: string;
  };

  type SetRolePermissionsReq = {
    /** 操作接口列表 */
    operationAPIs: OperationAPI[];
    /** 角色标识 */
    roleKey: string;
  };

  type settingsAlarmNotifyMsgGetParams = {
    /** 消息机器人类型，dingtalk/Feishu/qywx */
    robotTypes?: string[];
  };

  type settingsOfsConfigBackupParams = {
    /** 集群ID，用于识别所属系统 */
    clusterID: string;
  };

  type SimpleAggBuckets = true;

  type Slot = {
    machineHeight?: number;
    machineId?: string;
    machineName?: string;
    position?: number;
  };

  type SSHConfig = {
    /** SSH 主机地址 */
    host?: string;
    /** SSH 密码 */
    password?: string;
    /** SSH 端口 */
    port?: number;
    /** SSH 用户名 */
    username?: string;
  };

  type StageBreakpoint = {
    name?: string;
    steps?: StepBreakpoint[];
  };

  type StarWorkOrderReq = {
    id: string;
    /** 操作，star,unstar，默认star */
    option?: string;
  };

  type StatisticAlert = {
    levelCritical?: number;
    levelMajor?: number;
    levelMinor?: number;
    levelNone?: number;
    levelUrgency?: number;
  };

  type StatisticAlertEventListResp = {
    /** 自动恢复 */
    autoRecovered?: number;
    /** 已认领-待转工单 */
    claimed?: number;
    /** 已认领未处理-自动恢复 */
    claimedAndAutoRecovered?: number;
    /** 已认领-不转工单 */
    claimedNoWorkOrder?: number;
    /** 超时升级 */
    claimedOverTime?: number;
    /** 已认领-已转工单 */
    claimedWorkOrder?: number;
    /** 人工恢复 */
    manuallyRecovered?: number;
    /** 未认领 */
    noClaimed?: number;
    /** 工单闭环 */
    workOrderRecovered?: number;
  };

  type StatisticAlertEventsResp = {
    /** 告警级别分布 */
    pieAlertCountByLevel?: PieData[];
    /** 告警按月分布 */
    pieAlertCountByMonth?: PieData[];
    /** 严重告警按月分布 */
    pieCriticalAlertCountByMonth?: PieData[];
    /** 主要告警按月分布 */
    pieMajorAlertCountByMonth?: PieData[];
    /** 次要告警按月分布 */
    pieMinorAlertCountByMonth?: PieData[];
    /** 紧急告警按月分布 */
    pieUrgencyAlertCountByMonth?: PieData[];
    /** Top10告警规则的告警数量 */
    top10RuleNameAlertCount?: PieData[];
  };

  type StatisticDataCentersResp = {
    /** 数据中心数量 */
    countDataCenter?: number;
    /** 机柜数量 */
    countRack?: number;
    /** 机房数量 */
    countServerRoom?: number;
  };

  type StatisticMachinesResp = {
    /** 机器使用状态分布 */
    pieMachineCountByAssemblingState?: PieData[];
    /** 每月机器分布 */
    pieMachineCountByMonth?: PieData[];
    /** 机器状态分布 */
    pieMachineCountByState?: PieData[];
    /** 设备总数 */
    totalMachineCount?: number;
  };

  type StatusRackResp = {
    error?: string;
    id?: string;
    name?: string;
    /** succeeded/failed */
    state?: string;
  };

  type StatusReq = {
    customerId?: string;
    dataCenterId?: string;
    /** ID 支持多个，逗号分隔 */
    id: string;
    /** 1开通,2释放 */
    status: 1 | 2;
  };

  type StepBreakpoint = {
    id?: string;
    name?: string;
    state?: BreakpointState;
    tasks?: TaskBreakpoint[];
  };

  type Subcategory = {
    key?: string;
    name?: string;
  };

  type SwitchRingBellStateReq = {
    /** 铃铛状态 */
    state?: boolean;
  };

  type SystemInformation = {
    cpu?: CPU;
    disk?: Record<string, any>;
    gpu?: string;
    hostname?: string;
    memory?: number;
    os?: OS;
  };

  type SystemTime = {
    /** 系统时间戳，单位：毫秒 */
    timestamp?: number;
  };

  type TaskBreakpoint = {
    id?: string;
    ip?: string;
    name?: string;
    state?: BreakpointState;
  };

  type TaskLog = {
    log?: OperationTaskLog[];
    script?: Script;
  };

  type TerminalSession = {
    clientIP?: string;
    createdAt?: string;
    dataCenterID?: string;
    duration?: number;
    endTime?: string;
    host?: Host;
    hostID?: string;
    id?: string;
    nodeName?: string;
    startTime?: string;
    /** online/offline/paused */
    state?: TerminalSessionState;
    updatedAt?: string;
    user?: MgmtUser;
    userID?: string;
  };

  type TerminalSessionReq = {
    dataCenterID?: string;
    sessionID: string;
  };

  type TerminalSessionState = "online" | "offline" | "paused";

  type TestEmailConfig = {
    /** 联系人信息 */
    receiver: ReceiverConfig;
    /** 发件人信息 */
    sender: EmailConfig;
  };

  type TimeConfig = {
    /** 手动修改 */
    manualConfig?: TimeManualConfig;
    /** NTP配置 */
    ntpConfig?: TimeNTPConfig;
    /** true：使用NTP配置，false：手动 */
    ntpEnabled?: boolean;
  };

  type TimeManualConfig = {
    /** 相对于UTC时间的偏移，单位：秒 */
    offset?: number;
    /** 设置的时间戳，单位：毫秒 */
    timestamp?: number;
  };

  type TimeNTPConfig = {
    /** NTP认证开关，true：启用，false：禁用 */
    authEnabled?: boolean;
    /** 相对于UTC时间的偏移，单位：秒 */
    offset?: number;
    /** NTP服务器地址 */
    servers?: string[];
  };

  type TraceHop = {
    /** 是否为最终目标 */
    final?: boolean;
    header?: string;
    /** 探测结果列表 */
    probes?: TraceProbe[];
    /** 跳数 */
    ttl?: number;
  };

  type TraceOptions = {
    /** 目标端口 */
    dst_port?: number;
    /** 目标主机 */
    host?: string;
    /** 最大跳数 */
    max_hops?: number;
    /** 每跳探测次数 */
    probes?: number;
    /** 超时时间 */
    timeout?: Duration;
  };

  type TraceProbe = {
    /** 地址 */
    addr?: string;
    /** 错误信息 */
    err?: string;
    /** 往返时间 (毫秒) */
    rtt_ms?: number;
  };

  type UpdateAlertTemplateReq = {
    /** 附加标签 key=vale,key=value */
    additionalLabel?: string;
    /** 聚合规则 */
    aggregateRule?: string;
    /** 检查周期，单位秒 */
    checkCycle?: number;
    /** 组件key */
    componentKey?: string;
    /** 组件类型 */
    componentType?: string;
    createdAt?: string;
    /** 数据中心ID */
    dataCenterID?: string;
    /** 持续时间 */
    duration?: number;
    /** 生成工单 0 停用 1 启用 */
    genWorkOrderState?: 0 | 1;
    /** 模板ID */
    id: string;
    /** 是否聚合 */
    isAggregate?: 0 | 1;
    /** 是否升级 */
    isUpgrade?: 0 | 1;
    /** 模板名称 */
    name: string;
    /** 备注信息 */
    note?: string;
    /** 通知方式配置,多个使用逗号分隔 */
    notifyConfig?: string;
    /** 通知排除标签 tag,tag */
    notifyExcludeLabels?: string;
    /** 通知周期，时间分钟 */
    notifyInterval?: number;
    /** 恢复通知 0 停用 1 启用 */
    resolvedNoticeState?: 0 | 1;
    /** 规则列表 */
    rules?: AlertRule[];
    /** SLA 单位秒 */
    sla?: number;
    /** 1启用 0停用 */
    state?: 0 | 1;
    /** 模板类型 */
    type: "metric" | "log";
    updatedAt?: string;
    /** 阈值，超过后告警升级 */
    upgradeThreshold?: number;
    /** 在时间长度范围内告警次数超过阈值会告警升级 */
    upgradeTimeWindow?: number;
    /** 告警接收组Webhook,多个使用逗号分隔 */
    webhooks?: string;
    workOrderTypeID?: string;
  };

  type UpdateCustomerReq = {
    /** 所属公司 */
    company?: string;
    description?: string;
    email?: string;
    id: string;
    name: string;
    phone: string;
    /** 职务 */
    title?: string;
  };

  type UpdateDashboardReq = {
    dataCenterID?: string;
    id: string;
    labels?: string;
    name: string;
    path: string;
  };

  type UpdateDataCenterReq = {
    /** 描述 */
    description?: string;
    /** ID */
    id: string;
    /** 名字 */
    name: string;
  };

  type UpdateDingTalkSIReq = {
    /** 钉钉微应用Agentid */
    agentID?: string;
    /** 钉钉微应用AppKey */
    appKey?: string;
    /** 钉钉微应用AppSecret */
    appSecret?: string;
    /** 企业corpid */
    corpID?: string;
    /** 启用状态 */
    enableState?: boolean;
    /** 钉钉企业应用ID */
    id?: string;
    /** 钉钉微应用小程序ID */
    miniAppID?: string;
    /** 配置名称 */
    name?: string;
  };

  type UpdateHostCommandReq = {
    /** 命令 */
    command: string;
    id: string;
    /** 数据清晰脚本 */
    script: string;
  };

  type UpdateHostGroupReq = {
    /** 描述 */
    description?: string;
    /** ID */
    id: string;
    /** 名称 */
    name: string;
  };

  type UpdateHostReq = {
    /** update/verify */
    action?: string;
    /** 数据中心ID */
    dataCenterID?: string;
    /** 描述 */
    description?: string;
    /** 设备类型 */
    deviceType?: string;
    hostTypeID?: string;
    /** ID */
    id: string;
    /** IP 地址 */
    ipAddress: string;
    /** IPMI地址 */
    ipmiIpAddress?: string;
    /** ipmi 密码 */
    ipmiPassword?: string;
    /** ipmi 用户名 */
    ipmiUsername?: string;
    /** 标签，用逗号分隔 */
    labels?: string;
    /** 设备序列号 */
    sn?: string;
    snmpAuthPassword?: string;
    snmpCommunity?: string;
    snmpPrivPassword?: string;
    snmpUsername?: string;
    snmpVersion?: string;
    /** ssh key */
    sshKey?: string;
    /** ssh 登陆方式，password/key */
    sshLoginMethod: string;
    /** ssh 密码 */
    sshPassword?: string;
    /** ssh 端口号，默认为22 */
    sshPort: number;
    /** ssh 用户名 */
    sshUsername?: string;
  };

  type UpdateHostsReq = {
    /** 数据中心ID */
    dataCenterID?: string;
    hosts?: HostReq[];
  };

  type UpdateHostTypeReq = {
    id: string;
    model: string;
    type: "server" | "switch";
    workflowTempID?: string;
  };

  type UpdateInspectionTplReq = {
    /** 脚本内容 */
    content: string;
    /** 数据中心ID */
    dataCenterID?: string;
    /** ID */
    id: string;
  };

  type UpdateLarkSIReq = {
    /** 应用唯一ID标识 */
    appID?: string;
    /** 应用密钥 */
    appSecret?: string;
    /** 启用状态 */
    enableState?: boolean;
    /** 飞书环境ID */
    id?: string;
    /** 配置名称 */
    name?: string;
  };

  type UpdateMachineReq = {
    /** BMC地址，选填 */
    bmcAddress?: string;
    /** 客户 */
    customerId?: string;
    /** 数据中心ID */
    dataCenterId?: string;
    /** 描述, 选填 */
    description?: string;
    /** 到期时间 */
    expirationDate: string;
    /** 高度（U） */
    height: number;
    /** ID */
    id: string;
    /** IP地址，选填 */
    ipAddress?: string;
    /** 标签 */
    labels?: string;
    /** 型号 */
    model: string;
    /** 标识 */
    name: string;
    /** PDU插口信息 */
    pduSlots?: VoPDUSlot[];
    /** 功率(w) */
    power: number;
    /** 机柜ID */
    rackID: string;
    /** 机架位（U），存在机柜时，机架位必填 */
    rackPosition?: number;
    /** 所在机房 */
    serverRoomId: string;
    /** 序列号 */
    sn: string;
    /** 规格, 选填 */
    specification?: string;
    /** 状态 */
    state: string;
    /** 供应商 */
    supplier?: string;
    /** 类型 */
    type: string;
  };

  type UpdateManufacturerReq = {
    /** 产商全称 */
    company?: string;
    /** 联系人 */
    contact?: string;
    /** 描述 */
    description?: string;
    /** 联系邮箱 */
    email?: string;
    id: string;
    /** 厂商简称 */
    name: string;
    /** 联系电话 */
    phone?: string;
    /** 职务 */
    title?: string;
  };

  type UpdateMessageRobotReq = {
    /** 群类型 */
    groupType?: string;
    /** 告警级别 */
    level?: string[];
    /** 名称，用于区别选择机器人 */
    name: string;
    /** 消息前缀 */
    prefix?: string;
    /** 密钥,钉钉/飞书中的加签 */
    secret?: string;
    /** 修改后的WebHook */
    webHookAfter: string;
    /** 修改前的WebHook */
    webHookBefore: string;
  };

  type UpdateOperationReq = {
    /** description */
    description?: string;
    /** ID */
    id: string;
    /** name */
    name?: string;
  };

  type UpdatePasswordParam = {
    /** 新密码 */
    newPassword: string;
    /** 旧密码 */
    oldPassword: string;
  };

  type UpdatePDUReq = {
    id: string;
    name: string;
    slots?: VoPDUSlot[];
  };

  type UpdateRackReq = {
    /** 客户 */
    customerId?: string;
    dataCenterId?: string;
    /** 描述, 选填 */
    description?: string;
    /** 到期时间 */
    expirationDate: string;
    /** 高度（U） */
    height: number;
    /** ID */
    id: string;
    /** 标签 */
    labels?: string;
    /** 标识, 唯一 */
    name: string;
    /** 排序方式 */
    orderMode?: string;
    /** pdu ID列表 */
    pduIDs?: string[];
    /** 功率(w) */
    power: number;
    /** 所在机房 */
    serverRoomId: string;
    /** 资产编号 */
    sn?: string;
    /** 状态 */
    state: string;
    /** 1开通,2释放 */
    status?: 1 | 2;
    /** 类型 */
    type: string;
  };

  type UpdateReceiverReq = {
    /** 修改后邮箱 */
    emailAfter: string;
    /** 修改前邮箱 */
    emailBefore: string;
    /** 告警级别 */
    level: string[];
  };

  type UpdateRoleMenusReq = {
    /** ID */
    id: string;
    /** 菜单权限列表 */
    menus?: Menu[];
  };

  type UpdateRoleRequest = {
    /** ID */
    id: string;
    /** 角色名称 */
    name?: string;
  };

  type UpdateScriptReq = {
    /** 脚本内容 */
    content: string;
    /** 描述 */
    description?: string;
    /** ID */
    id: string;
    /** 标签，用逗号分隔 */
    labels?: string;
    /** 脚本语言,shell/ansible-playbook */
    language: string;
    /** 脚本名称 */
    name: string;
  };

  type UpdateServerRoomReq = {
    customerID?: string;
    dataCenterID?: string;
    id: string;
    labels?: string;
    location: string;
    name: string;
    state?: string;
  };

  type UpdateSIReq = {
    /** 老化脚本所在节点 */
    aiScriptHost: string;
    /** 基地监控北京乐讯 */
    bjlx?: string;
    /** 基地监控河北乐宁 */
    hbln?: string;
    /** 基地监控宁夏乐宁 */
    nxln?: string;
    /** OA系统API前缀 */
    oaUrlPrefix: string;
    /** 百度飞桨OCR接口URL */
    paddleOcrUrl?: string;
    /** PXE脚本所在节点 */
    pxeScriptHost: string;
  };

  type UpdateUserFavoriteMenusReq = {
    /** 收藏夹菜单 */
    favoriteMenus?: string[];
    /** 用户ID */
    id?: string;
  };

  type UpdateUserRequest = {
    /** 所属角色 */
    dataCenterIDs: string[];
    /** 用户ID */
    id?: string;
    /** 昵称/姓名 */
    name: string;
    /** 所属角色 */
    roleIDs: string[];
    /** 账户状态 */
    state: number;
    /** 账户名，允许字母、数字、@、点，以字母开头，1～32个字符 */
    username: string;
  };

  type UpdateWorkflowTempReq = {
    /** 描述 */
    description?: string;
    /** ID */
    id: string;
    /** 脚本名称 */
    name: string;
    /** 脚本集合，按用户调整的顺序排序 */
    scripts: Script[];
  };

  type UpdateWorkOrderLabelsReq = {
    dataCenterID?: string;
    id: string;
    /** 标签，用逗号分隔 */
    labels?: string;
  };

  type UpdateWorkOrderReq = {
    /** 本次操作关联的附件 ID 列表，用逗号","隔开 */
    attachmentIDs?: string;
    /** 抄送人 ID 列表，用逗号","隔开 */
    ccUserIDs?: string;
    /** 工单内容 */
    content?: string;
    /** 客户ID */
    customerID?: string;
    /** 数据中心ID */
    dataCenterID?: string;
    /** 描述信息 */
    description?: string;
    /** 故障交付时间 */
    faultyDeliveryTime?: string;
    /** 故障部件 */
    faultyPart?: string;
    /** 故障上报时间 */
    faultyReportTime?: string;
    id: string;
    /** 标签，用逗号分隔 */
    labels?: string;
    /** 设备ID */
    machineID?: string;
    /** 厂商ID */
    manufacturerID?: string;
    /** 通知方式配置 */
    notifyConfig?: string;
    /** 优先级 */
    priority?: string;
    /** SLA 期望解决时间，工单需在此时间前完成 */
    slaDeadline?: string;
    /** 工单来源 pc/h5 */
    source?: string;
    /** 工单标题，描述工单内容 */
    title?: string;
    /** 工单类型ID */
    workOrderTypeID?: string;
  };

  type UpdateWorkOrderTypeReq = {
    dataCenterID?: string;
    duration: number;
    id: string;
    name: string;
    unit: string;
  };

  type UploadLicenseResp = {
    /** License解析后内容，用于前端展示 */
    content: LicenseContentVO;
    /** License原始数据，用于导入时回填参数 */
    dat: string;
  };

  type User = {
    /** 飞书应用ID */
    LarkAppID?: string;
    /** 创建时间 */
    createdAt?: string;
    /** 所属角色 */
    dataCenters: DataCenter[];
    /** 所属企业corpid */
    dingTalkCorpID?: string;
    /** 在企业下的userid */
    dingTalkUserID?: string;
    /** 收藏夹菜单 */
    favoriteMenus?: string[];
    /** 用户ID */
    id: string;
    /** 飞书的userid */
    larkUserID?: string;
    /** 菜单权限列表 */
    menus?: Menu[];
    /** 手机号 */
    mobile?: string;
    /** 昵称/姓名 */
    name: string;
    /** 所属角色 */
    roles: Role[];
    /** 账户状态 */
    state: number;
    /** 账户状态字符串 */
    stateStr?: string;
    /** 账户名，允许字母、数字、@、点，以字母开头，1～32个字符 */
    username: string;
  };

  type UserLoginInfo = {
    /** 临时token */
    token?: string;
    /** 用户ID */
    userId?: string;
    /** 用户名 */
    userName?: string;
  };

  type UserOperationRequest = {
    id: string;
  };

  type ValidateNTPServerRequest = {
    server: string;
  };

  type ValidatePromQL = {
    /** PromQL语句 */
    promql: string;
  };

  type VerifyHostResp = {
    error?: string;
    id?: string;
    ipAddress?: string;
    latency?: Duration;
    name?: string;
    /** succeeded/failed */
    state?: string;
  };

  type VerifyHostsReq = {
    /** 主机ID列表 */
    hostIDs?: string[];
  };

  type VoDataCenter = {
    /** 描述 */
    description?: string;
    /** ID */
    id: string;
    /** 名字 */
    name: string;
  };

  type VoPDUSlot = {
    id?: string;
    name: string;
    pduID?: string;
    pduName?: string;
    state?: string;
  };

  type WebClusterMember = {
    /** Agent地址 */
    agentAddr: string;
    /** 节点ID */
    id?: string;
    /** 节点名称 */
    name: string;
    /** 节点角色 */
    role?: string;
    /** Server地址 */
    serverAddr?: string;
    /** 在线状态 */
    status: string;
    /** 参与选举 */
    voter?: boolean;
  };

  type WebClusterServiceCheck = {
    /** 地址 */
    address: string;
    /** 端口 */
    port: number;
    /** 服务ID */
    serviceID: string;
    /** 服务名称 */
    serviceName: string;
    /** 状态 */
    status: string;
  };

  type WebhookMessage = {
    alerts?: Alert[];
    receiver?: string;
    status?: string;
  };

  type WebVIP = {
    /** IP地址 */
    ip?: string;
    /** 子网掩码 */
    mask?: number;
    /** 绑定网卡名称 */
    nic: string;
  };

  type WorkflowTemp = {
    createdAt?: string;
    data?: string;
    description?: string;
    id?: string;
    name?: string;
    operator?: MgmtUser;
    operatorID?: string;
    scripts?: Script[];
    updatedAt?: string;
  };

  type WorkflowTemp = {
    createdAt?: string;
    data?: number[];
    description?: string;
    id?: string;
    name?: string;
    operator?: MgmtUser;
    operatorID?: string;
    updatedAt?: string;
  };

  type WorkOrder = {
    /** 当前登录用户操作的动作列表 */
    action?: Action[];
    alertEvents?: AlertEvent[];
    approver?: MgmtUser;
    /** 审批人ID */
    approverId?: string;
    assignee?: MgmtUser;
    /** 当前处理人ID */
    assigneeId?: string;
    attachment?: WorkOrderAttachment[];
    /** 本次操作关联的附件 ID 列表，JSON 格式，可为空 */
    attachmentIDs?: string[];
    /** 抄送人员 */
    ccUsers?: MgmtUser[];
    /** 工单内容 */
    content?: string;
    createdAt?: string;
    /** 创建人 */
    creator?: MgmtUser;
    /** 创建人ID */
    creatorId?: string;
    /** 当前状态，如 New、Pending、InProgress.Working */
    currentState?: string;
    customer?: Customer;
    customerID?: string;
    dataCenter?: DataCenter;
    dataCenterID?: string;
    description?: string;
    /** 工单事件 */
    event?: WorkOrderEvent[];
    /** 交付时间 */
    faultyDeliveryTime?: string;
    /** 故障件 */
    faultyPart?: string;
    /** 报告时间 */
    faultyReportTime?: string;
    /** 来源 */
    from?: string;
    /** 挂起人 ID，关联 users 表，可为空 */
    hangUserID?: string;
    id?: string;
    /** 工单扩展，用于存储扩展的状态 */
    integrations?: WorkOrderIntegration[];
    /** 当前登录用户是否是审批人 */
    isApprover?: boolean;
    /** 当前登录用户是否是处理人 */
    isAssignee?: boolean;
    /** 当前登录用户是否是创建人 */
    isCreator?: boolean;
    /** 用于列表，是否超时 */
    isOvertime?: number;
    /** 是否关注，用于前端列表展示 */
    isStared?: boolean;
    labels?: string;
    machine?: Machine;
    /** 设备ID */
    machineID?: string;
    manufacturer?: Manufacturer;
    manufacturerID?: string;
    /** 通知方式配置,多个使用逗号分隔 */
    notifyConfig?: string;
    /** 工单编号 */
    orderID?: string;
    /** 用于列表，超时时间 */
    overtime?: number;
    /** 用于SLA变更 */
    pendingSlaDeadline?: string;
    /** 优先权 */
    priority?: string;
    /** SLA 期望解决时间，工单需在此时间前完成 */
    slaDeadline?: string;
    /** 冗余存储 */
    sn?: string;
    /** 解决时间 */
    solvedTime?: string;
    /** pc, h5, alert, callback */
    source?: string;
    staredUsers?: MgmtUser[];
    /** 工单标题，描述工单内容 */
    title?: string;
    updatedAt?: string;
    workOrderType?: WorkOrderType;
    workOrderTypeID?: string;
  };

  type workOrderActionListGetParams = {
    state:
      | "New"
      | "InitialReview"
      | "InProgress.Working"
      | "InProgress.OnHold.Idle"
      | "InProgress.OnHold.SLAChange"
      | "FinalApproval"
      | "Completed"
      | "Closed"
      | "Canceled"
      | "Voided";
  };

  type WorkOrderAttachment = {
    createdAt?: string;
    /** 关联事件 ID，外键指向 work_order_events 表，可为空（创建时可能无事件） */
    eventID?: string;
    /** 文件名，如 example.pdf */
    fileName?: string;
    /** 文件存储相对路径，如 ${NFSPath}/example.pdf */
    filePath?: string;
    id?: string;
    updatedAt?: string;
    /** 上传时间，默认当前时间 */
    uploadedAt?: string;
    user?: MgmtUser;
    /** 上传者 ID，关联 users 表 */
    userID?: string;
    /** 关联工单 ID，外键指向 work_order_work_orders 表 */
    workOrderID?: string;
  };

  type workOrderDetailGetParams = {
    dataCenterId?: string;
    id: string;
    withEvents?: boolean;
  };

  type WorkOrderEvent = {
    action?: Action;
    after?: WorkOrder;
    attachment?: WorkOrderAttachment[];
    /** 本次操作关联的附件 ID 列表，JSON 格式，可为空 */
    attachmentIDs?: string[];
    before?: WorkOrder;
    content?: string;
    createdAt?: string;
    dataAfter?: string;
    dataBefore?: string;
    duration?: number;
    /** 操作类型 */
    event?: string;
    fromState?: string;
    id?: string;
    nextAssignee?: MgmtUser;
    /** 下一个处理人id, 初审通过和转交时有值 */
    nextAssigneeId?: string;
    /** 查询展示用 */
    schemas?: FormFieldConfig[];
    /** pc, h5, alert, callback */
    source?: string;
    /** 概述 */
    summary?: string;
    toState?: string;
    updatedAt?: string;
    user?: MgmtUser;
    /** 处理人 ID，关联 users 表 */
    userID?: string;
    workOrder?: WorkOrder;
    /** 关联工单 ID，外键指向 work_order_work_orders 表 */
    workOrderID?: string;
  };

  type workOrderEventDetailGetParams = {
    dataCenterId?: string;
    id: string;
    workOrderId: string;
  };

  type workOrderEventListGetParams = {
    /** 当前页，根据前端习惯，默认从第一页开始。 */
    current?: number;
    dataCenterId?: string;
    fuzzyQuery?: string;
    id?: string;
    /** 页大小 */
    pageSize?: number;
    sort?: "desc" | "asc";
    userId?: string;
    workOrderId?: string;
  };

  type workOrderFileDownloadParams = {
    /** 附件ID */
    attachmentID: string;
  };

  type workOrderFilePreviewParams = {
    /** 附件ID */
    attachmentID: string;
  };

  type WorkOrderIntegration = {
    createdAt?: string;
    id?: string;
    kind?: string;
    name?: string;
    state?: string;
    updatedAt?: string;
    /** 关联工单 ID，外键指向 work_order_work_orders 表 */
    workOrderID?: string;
  };

  type workOrderKanbanGetParams = {
    /** 创建时间截至 */
    createdAtEnd?: string;
    /** 创建时间开始 */
    createdAtStart?: string;
    /** 当前状态，如 New、Pending、InProgress.Working, 支持多个状态，使用逗号分隔 */
    currentState?: string;
    /** 客户ID */
    customerID?: string;
    /** 数据中心ID */
    dataCenterID?: string;
    /** 处理人ID */
    handlerID?: string;
    /** 工单类型ID */
    workOrderTypeId?: string;
  };

  type workOrderListGetParams = {
    /** dcID */
    DataCenterID?: string;
    /** 当前处理人ID */
    assigneeID?: string;
    /** 正文内容关键词搜索 */
    content?: string;
    /** 创建时间截至 */
    createdAtEnd?: string;
    /** 创建时间开始 */
    createdAtStart?: string;
    /** 当前页，根据前端习惯，默认从第一页开始。 */
    current?: number;
    /** 当前状态，如 New、Pending、InProgress.Working, 支持多个状态，使用逗号分隔 */
    currentState?: string;
    /** 客户ID */
    customerID?: string;
    /** 客户名 */
    customerName?: string;
    /** 报障时间截至 */
    faultyReportTimeEnd?: string;
    /** 报障时间开始 */
    faultyReportTimeStart?: string;
    /** 模糊查询字段（SN、编号、标题）都从这里接收 */
    fuzzyQueryStr?: string;
    /** 多个逗号分隔 */
    ids?: string;
    /** 是否关注 */
    isStared?: boolean;
    /** 标签，用逗号分隔 */
    labels?: string;
    /** 厂商ID */
    manufacturerID?: string;
    /** 厂商名 */
    manufacturerName?: string;
    /** 通知方式配置,筛选只接收单个 */
    notifyConfig?: string;
    /** 工单编号,逗号分隔 */
    orderIDs?: string;
    /** 是否超时,0不筛选，1未超时，2超时 */
    overtimeState?: number;
    /** 页大小 */
    pageSize?: number;
    /** 优先权 */
    priority?: string;
    /** 设备SN */
    sn?: string;
    /** 工单标题，描述工单内容 */
    title?: string;
    /** 视角，my 我的，approval 待审批， todo待办, cc抄送我的 */
    view?: string;
    /** 工单类型ID */
    workOrderTypeId?: string;
    /** 工单类型名 */
    workOrderTypeName?: string;
  };

  type WorkOrderState =
    | "New"
    | "InitialReview"
    | "InProgress.Working"
    | "InProgress.OnHold.Idle"
    | "InProgress.OnHold.SLAChange"
    | "FinalApproval"
    | "Completed"
    | "Closed"
    | "Canceled"
    | "Voided";

  type WorkOrderStatistics = {
    total?: number;
    totalNoTimeoutUnsolved?: number;
    totalTimeoutUnsolved?: number;
    totalTodayResolved?: number;
  };

  type WorkOrderType = {
    createdAt?: string;
    dataCenter?: VoDataCenter;
    dataCenterID?: string;
    duration?: number;
    /** 表单项 */
    forms?: FormItem[];
    id?: string;
    /** 名称 */
    name?: string;
    unit?: string;
    updatedAt?: string;
  };

  type WorkOrderType = {
    createdAt?: string;
    dataCenter?: DataCenter;
    dataCenterID?: string;
    duration?: number;
    /** 表单项 */
    forms?: FormItem[];
    id?: string;
    /** 名称 */
    name?: string;
    unit?: string;
    updatedAt?: string;
  };

  type workOrderTypeCustomformListGetParams = {
    node?: string;
    roleKey?: string;
    /** 所属工单类型ID，必填 */
    workorderTypeID: string;
  };

  type workOrderTypeListGetParams = {
    DataCenterID?: string;
    /** 当前页，根据前端习惯，默认从第一页开始。 */
    current?: number;
    /** 多个逗号分隔 */
    id?: string;
    /** 模糊匹配 */
    name?: string;
    /** 页大小 */
    pageSize?: number;
  };

  type WorkOrderView = {
    createdAt?: string;
    data?: string;
    dataCenter?: DataCenter;
    dataCenterID?: string;
    id?: string;
    name?: string;
    updatedAt?: string;
    user?: MgmtUser;
    userId?: string;
  };

  type workOrderViewListGetParams = {
    /** 当前页，根据前端习惯，默认从第一页开始。 */
    current?: number;
    dataCenterId?: string;
    id?: string;
    /** 页大小 */
    pageSize?: number;
    userId?: string;
  };

  type WSData = {
    ping?: PingResult;
    portscan?: PortResult;
    trace?: TraceHop;
  };

  type WSOptions = {
    ping?: PingOptions;
    portscan?: PortOptions;
    trace?: TraceOptions;
  };

  type WSRequest = {
    /** 命令: "start" (默认) 或 "interrupt" */
    command?: string;
    /** 当 command="start" 时必需 */
    options?: WSOptions;
    /** 当 command="start" 时必需 */
    tool: "ping" | "portscan" | "trace";
  };

  type WSResponse = {
    data?: WSData;
    error?: string;
    is_done?: boolean;
    tool?: string;
  };
}
