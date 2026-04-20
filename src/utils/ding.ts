import * as dd from "dingtalk-jsapi";

export async function initDingTalkAuth() {
  return new Promise((resolve, reject) => {
    dd.ready(() => {
      dd.requestAuthCode({
        corpId: "ding699636ba3a29ce9ef2c783f7214b6d69", // 企业 ID（必填）
        clientId: "dingwjwnnuqdfm8kobsn",
        onSuccess: (res: { code: string }) => {
          resolve(res.code);
        },
        onFail: reject,
      });
    });
  });
}
