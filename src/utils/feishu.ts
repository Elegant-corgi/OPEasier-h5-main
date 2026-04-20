import { appLogger } from "@/lib/logger";

declare global {
  interface Window {
    tt?: any;
  }
}

const logger = appLogger.withPrefix("feishu").withPrefix("initFeishuAuth");

/**
 * 初始化飞书 JSSDK 并获取登录预授权码
 * @returns {Promise<string>} 返回一个 Promise，成功时会 resolve 预授权码 code
 */
export function initFeishuAuth(): Promise<string> {
  return new Promise((resolve, reject) => {
    const appId = import.meta.env.VITE_FEISHU_APP_ID;
    logger.info(import.meta.env);

    const callRequestAuthCode = () => {
      if (!window.tt || !window.tt.requestAuthCode) {
        return reject(new Error("飞书 JSSDK (requestAuthCode) 未加载"));
      }
      window.tt.requestAuthCode({
        appId: appId,
        success: (res: { code: string }) => {
          logger.info(
            "飞书免登授权成功 (requestAuthCode)，获取到 code:",
            res.code
          );
          resolve(res.code);
        },
        fail: (err: { errno: number; errString: string }) => {
          logger.error("飞书免登授权失败 (requestAuthCode):", err);
          reject(
            new Error(
              `飞书免登授权失败: ${err.errString} (错误码: ${err.errno})`
            )
          );
        },
      });
    };

    if (window.tt && window.tt.requestAccess) {
      logger.info("使用 window.tt.requestAccess 进行授权");
      logger.debug("appId:", appId);

      window.tt.requestAccess({
        appID: appId,
        scopeList: [], // 根据需要申请权限，此处为空
        success: (res: { code: string }) => {
          logger.info("飞书授权成功 (requestAccess)，获取到 code:", res.code);
          resolve(res.code);
        },
        fail: (err: { errno: number; errString: string }) => {
          logger.error("飞书授权失败 (requestAccess):", err);
          if (err.errno === 103) {
            // 客户端版本过低，不支持 requestAccess，回退到 requestAuthCode
            logger.warn("客户端版本过低，回退到 requestAuthCode");
            callRequestAuthCode();
          } else {
            // 用户拒绝授权或其他失败
            reject(
              new Error(`飞书授权失败: ${err.errString} (错误码: ${err.errno})`)
            );
          }
        },
      });
    } else {
      // JSSDK 版本过低或不存在，直接调用 requestAuthCode
      logger.info("JSSDK 不支持 requestAccess, 直接调用 requestAuthCode");
      callRequestAuthCode();
    }
  });
}
