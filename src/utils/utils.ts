import {mgmtLogin, mgmtUserCurrentGet} from "@/services/ops/mgmt";
import * as CryptoJS from "crypto-js";
import {getLoginCode} from "./auth";
import {imageExtensions} from "./constants";
import service from "./request";

/**
 * 转换标准响应JSON到ProTable Request获取到的数据内容
 * @param result 后端返回的标准JSON格式
 * @returns
 */
export const formatResult = (
  result: API.ResponseResult
): {
  success: boolean;
  data: any[];
  total: number;
} => {
    return {
      success: result.success,
      data: result?.data?.list || [],
      total: result?.data?.total || 0,
  };
};

export interface FormattedListResult<T> {
    list: T[];
    total: number;
    success: boolean;
    // 如果需要，也可以包含其他字段
    // extraData?: any;
}

/**
 * 将 API 返回的列表数据格式化为干净、完整且类型安全的对象。
 * @param response 从 API 请求返回的原始响应对象。
 * @returns 返回一个包含 list, total, success 的对象。
 *          - list: 保证为一个数组 (T[])。
 *          - total: 保证为一个数字 (number)，默认为 0。
 *          - success: 保证为一个布尔值 (boolean)，默认为 false。
 */
export function formatListResponse<T>(response: any): FormattedListResult<T> {
    const list = response?.data?.list;
    const total = response?.data?.total;
    const success = response?.success;

    const formattedList: T[] = Array.isArray(list) ? (list as T[]) : [];

    const formattedTotal: number = typeof total === 'number' ? total : 0;

    const formattedSuccess: boolean = typeof success === 'boolean' ? success : false;

    return {
        list: formattedList,
        total: formattedTotal,
        success: formattedSuccess,
    };
}

/**
 * 生成比当前颜色更浅的背景色（匹配图片中的浅蓝色风格）
 * @param baseColor 基础颜色（如选中的蓝色 `#1890FF`）
 * @param lightenRatio 变浅比例（0-1，默认0.18，匹配图片中浅蓝与蓝色的对比度）
 * @returns 浅色背景（如 `#E6F7FF`）
 */
export const getLighterBackground = (
  baseColor: string,
  lightenRatio: number = 0.18
): string => {
  // 解析HEX/RGB颜色
  const parseColor = (color: string): [number, number, number] => {
    if (color.startsWith("#")) {
      const hex = color.slice(1);
      return [
        parseInt(hex.slice(0, 2), 16),
        parseInt(hex.slice(2, 4), 16),
        parseInt(hex.slice(4, 6), 16),
      ];
    }
    throw new Error("仅支持HEX颜色");
  };
  const [r, g, b] = parseColor(baseColor);

  // 混合白色实现变浅（保留色相）
  const blendWithWhite = (channel: number): number => {
    return Math.round(channel + (255 - channel) * lightenRatio);
  };

  // 生成浅色背景
  const lightR = blendWithWhite(r);
  const lightG = blendWithWhite(g);
  const lightB = blendWithWhite(b);

  // 转回HEX
  const toHex = (value: number): string =>
    value.toString(16).padStart(2, "0").toUpperCase();

  return `#${toHex(lightR)}${toHex(lightG)}${toHex(lightB)}`;
};

/**
 * 计算ArrayBuffer的SHA256哈希
 */
export function calculateSHA256(arrayBuffer: ArrayBuffer) {
  // 将ArrayBuffer转换为WordArray
  const wordArray = CryptoJS.lib.WordArray.create(arrayBuffer);

  // 计算SHA256
  const hash = CryptoJS.SHA256(wordArray);

  // 返回十六进制字符串
  return hash.toString();
}

//** get请求接口参数转换  */
export const getURLSearchParamsFn = (data: Record<string, string>) => {
  return new URLSearchParams(data).toString();
};

/**
 * 判断是否是图片
 * @param filename
 * @returns
 */
export const isImageFile = (filename: string) => {
  if (!filename) {
    return false;
  }
  const extension = filename
    .toLowerCase() // 将文件名转为小写，确保比较时不区分大小写（例如.JPG和.jpg等效）
    .split(".") // 根据点号分割文件名，得到一个数组（例如 "image.jpg?v=1" 会变成 ["image", "jpg?v=1"]）
    .pop() // 获取数组最后一个元素，即扩展名部分（"jpg?v=1"）
    ?.replace(/\?+.+$/, ""); // 使用正则表达式清除URL查询参数（将"jpg?v=1"中的"?v=1"去掉，只留下"jpg"）

  // 3. 判断扩展名是否在图片扩展名列表中
  return imageExtensions.includes(extension || "");
};

/**
 * 下载文件（自动携带 token 和请求头）
 * @param url 文件接口地址
 * @param fileName 下载保存的文件名
 * @param params 请求参数（可选）
 */
export const downloadFile = async (
  url: string,
  fileName: string,
  params?: Record<string, unknown>
) => {
  try {
    const res = await service.get(url, {
      responseType: "blob",
      params,
      headers: {
        Authorization: `Bearer ${localStorage.getItem("token") || ""}`,
        "X-Dc-Id": sessionStorage.getItem("dataCenterId") || "",
      },
    });

    const responseData = (res as any).data ?? res;
    const blob =
      responseData instanceof Blob ? responseData : new Blob([responseData]);
    const urlObject = URL.createObjectURL(blob);

    // 检测移动端飞书
    const isMobileFeishu =
      /Feishu|Lark/.test(navigator.userAgent) &&
      /Mobile/.test(navigator.userAgent);

    if (isMobileFeishu) {
      // 使用模态框而不是新窗口
      const modal = document.createElement("div");
      modal.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: rgba(0,0,0,0.5);
        display: flex;
        align-items: center;
        justify-content: center;
        z-index: 9999;
        padding: 20px;
        box-sizing: border-box;
      `;

      modal.innerHTML = `
        <div style="background: white; padding: 24px; border-radius: 12px; max-width: 400px; width: 100%; text-align: center; box-shadow: 0 4px 20px rgba(0,0,0,0.15);">
          <h3 style="margin: 0 0 16px 0; color: #333;">文件下载</h3>
          <div style="text-align: left; margin-bottom: 20px;">
            <p style="margin: 8px 0;"><strong>文件名:</strong> ${fileName}</p>
            <p style="margin: 8px 0;"><strong>文件大小:</strong> ${(
              blob.size / 1024
            ).toFixed(2)} KB</p>
          </div>
          <a href="${urlObject}" download="${fileName}" 
             style="display: block; padding: 14px; background: #1890ff; color: white; text-decoration: none; border-radius: 8px; margin: 16px 0; font-size: 16px; font-weight: 500;">
            📥 点击下载
          </a>
          <p style="color: #666; font-size: 14px; margin: 12px 0;">
            如果无法下载，请长按上方按钮选择"下载链接文件"
          </p>
          <button onclick="this.closest('.download-modal').remove(); URL.revokeObjectURL('${urlObject}')" 
                  style="width: 100%; padding: 12px; background: #f5f5f5; border: 1px solid #ddd; border-radius: 8px; font-size: 14px; color: #666; cursor: pointer; margin-top: 8px;">
            取消
          </button>
        </div>
      `;

      modal.className = "download-modal";
      document.body.appendChild(modal);

      // 点击遮罩层关闭
      modal.addEventListener("click", (e) => {
        if (e.target === modal) {
          document.body.removeChild(modal);
          URL.revokeObjectURL(urlObject);
        }
      });

      // 自动点击下载链接
      setTimeout(() => {
        const downloadLink = modal.querySelector("a");
        if (downloadLink) {
          downloadLink.click();
        }
      }, 500);

      // 10秒后自动关闭并清理
      setTimeout(() => {
        if (document.body.contains(modal)) {
          document.body.removeChild(modal);
          URL.revokeObjectURL(urlObject);
        }
      }, 10000);
    } else {
      // PC端正常下载
      const link = document.createElement("a");
      link.href = urlObject;
      link.download = fileName;
      link.style.display = "none";
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(urlObject);
    }
  } catch (err) {
    console.error("❌ 文件下载失败:", err);
  }
};

export const loginFn = async () => {
  getLoginCode().then(async (code) => {
    if (code) {
      const appId = import.meta.env.VITE_FEISHU_APP_ID;

      // ✅ 调用后端登录接口
      await mgmtLogin({
        authCode: String(code),
        authType: "lark",
        state: appId,
      });

      // ✅ 再获取当前用户信息
      const current = await mgmtUserCurrentGet();
      const data = current.data as unknown as API.User;
      localStorage.setItem("user-storage", JSON.stringify(data));
      if (!localStorage.getItem("dataCenterId")) {
        const dataCenterId = data?.dataCenters?.[0]?.id || "";
        localStorage.setItem("dataCenterId", dataCenterId);
      }
      location.reload();
    } else {
      window.location.href = "/#/login";
    }
  });
};

export const clearCacheFn = () => {
  localStorage.clear();
  sessionStorage.clear();
};

export type FileGroupType = {
  imageFiles: API.WorkOrderAttachment[];
  otherFiles: API.WorkOrderAttachment[];
};
// 定义图片格式后缀集合
const imageExts = ["jpg", "jpeg", "png", "gif", "bmp", "webp"];
// 附件分组函数
export const fileGroupFn = (
  files: API.WorkOrderAttachment[]
): FileGroupType => {
  const { imageFiles, otherFiles } = files.reduce(
    (acc, file) => {
      const ext = file?.fileName?.split(".").pop()?.toLowerCase() || "";
      if (imageExts.includes(ext)) {
        acc.imageFiles.push(file);
      } else {
        acc.otherFiles.push(file);
      }
      return acc;
    },
    { imageFiles: [] as typeof files, otherFiles: [] as typeof files }
  );
  return { imageFiles, otherFiles };
};
