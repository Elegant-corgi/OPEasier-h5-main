import request from "@/utils/request";

/** 发起工作流执行 GET /ai/chat/invoke */
export async function chatInvokeGet(options?: { [key: string]: any }) {
  return request<API.ResponseResult & { data?: API.Invoke }>(
    "/ai/chat/invoke",
    {
      method: "GET",
      ...(options || {}),
    }
  );
}

/** 工作流执行 GET /ai/chat/ws */
export async function chatWs(
  body: API.Invoke,
  options?: { [key: string]: any }
) {
  return request<number[]>("/ai/chat/ws", {
    method: "GET",
    headers: {
      "Content-Type": "application/json",
    },
    data: body,
    ...(options || {}),
  });
}
