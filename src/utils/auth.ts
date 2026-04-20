import { getEnv } from "./env";
import { initDingTalkAuth } from "./ding";
import { initFeishuAuth } from "./feishu";

export async function getLoginCode() {
  const env = getEnv();
  if (env === "dingtalk") return await initDingTalkAuth();
  if (env === "feishu") return await initFeishuAuth();
  return null; // 普通浏览器无需授权
}
