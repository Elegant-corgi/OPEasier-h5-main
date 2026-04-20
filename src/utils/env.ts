import { initFlatform } from "./constants";
import { platformGetFn, platformSetFn } from "./storage";

// # 🧭 环境检测（钉钉/飞书/H5）
export function getEnv() {
  const ua = navigator.userAgent.toLowerCase();
  if (ua.includes("dingtalk")) return "dingtalk";
  if (ua.includes("lark") || ua.includes("feishu")) return "feishu";
  return "h5";
}

export function getDynamicPrefix() {
  const params = new URLSearchParams(window.location.search);
  const platform = params.get("platform");
  if (platform) {
    platformSetFn(platform);
  }
  return platform || platformGetFn() || initFlatform; // 默认值
}
