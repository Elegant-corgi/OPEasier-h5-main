import request from "@/utils/request";

/** 网络工具 WebSocket 接口 提供网络诊断工具 (ping, portscan, trace) 的实时流式结果。

**注意: 这是一个 WebSocket 接口。**
1. 客户端通过标准的 WebSocket 协议连接到此端点。
2. 连接建立后，客户端可以发送 JSON 格式的请求 (参考下面的 `body` 参数模型)。
3. 服务器会以流的形式实时返回 JSON 格式的响应 (参考下面的 `200` 成功响应模型)。
4. `is_done` 字段为 `true` 时，表示当前工具的任务已执行完毕。 GET /ops/nettool/ws */
export async function opsNettoolWs(
  body: API.WSRequest,
  options?: { [key: string]: any }
) {
  return request<API.WSResponse>("/ops/nettool/ws", {
    method: "GET",
    headers: {
      "Content-Type": "application/json",
    },
    data: body,
    ...(options || {}),
  });
}
