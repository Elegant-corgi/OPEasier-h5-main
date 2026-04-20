import dayjs from "dayjs";
import duration from "dayjs/plugin/duration";
const returnColorState = ["Closed", "Canceled"];

dayjs.extend(duration);

// 超时判断
export const getSLARenderColor = (
  targetDate: any,
  currentState: string
): {
  color: string;
  tooltip: string;
} => {
  if (!targetDate) {
    throw new Error("目标日期不能为空");
  }
  // 当前日期，仅保留日期部分
  const currentDate = dayjs().startOf("day");
  // 目标日期，仅保留日期部分
  const endDate = dayjs(targetDate).startOf("day");

  // 计算相差天数
  const daysUntil = endDate.diff(currentDate, "day");
  // 返回颜色
  if (returnColorState.includes(currentState)) {
    return { color: "", tooltip: "" }; // 无颜色
  }
  if (daysUntil <= 0) {
    return { color: "red", tooltip: "已超时" };
  } else if (daysUntil <= 7) {
    return { color: "orange", tooltip: "即将超时" };
  } else {
    return { color: "", tooltip: "" }; // 无颜色
  }
};

/**
 * 将日期转换为指定格式 YYYY-MM-DD
 * @param date 日期
 * @returns
 */
export const convertDateTime = (date: string | number | Date) => {
  return dayjs(date).format("YYYY-MM-DD");
};

/**
 * 将 UTC 时间字符串转换为本地时间字符串，并使用自定义格式化
 * @param timeString - 后端传回的时间字符串（例如："2023-10-14T08:00:00"）
 * @returns 转换后的本地时间字符串，日期部分用"-"分隔
 */
export const convertUTCToLocalTime = (timeString: string): string => {
  if (!timeString.length) {
    return "-";
  }
  const date = new Date(timeString);
  // 检查日期是否有效
  if (isNaN(date.getTime())) {
    return "无效时间";
  }

  // 返回格式化后的字符串
  return dayjs(timeString).format("YYYY-MM-DD HH:mm");
};
type unitType =
  | "seconds"
  | "s"
  | "minutes"
  | "m"
  | "hours"
  | "h"
  | "days"
  | "d"
  | "weeks"
  | "w"
  | "months"
  | "M"
  | "years"
  | "y";

/**
 * 转换毫秒为时分秒的形式并输出
 * @param duration - 时长数值
 * @param unit - duration的时间单位，默认不传为毫秒
 * @returns 格式化后的时间字符串
 */
export const generateTimeWithUnit = (
  duration: number,
  unit?: unitType
): string => {
  const time = dayjs.duration(duration, unit);
  const hours = time.hours() + "时";
  const minutes = time.minutes() + "分";
  const s = time.seconds() + "秒";

  if (time.days() >= 1) {
    return Math.floor(time.asDays()) + "天" + hours + minutes + s;
  }
  if (time.hours() >= 1) {
    return Math.floor(time.asHours()) + "时" + minutes + s;
  }
  if (time.minutes() >= 1) {
    return Math.floor(time.asMinutes()) + "分" + s;
  }
  return `${Math.floor(time.asSeconds())}秒`;
};

// 转换iso时间
export const formatIsoTime = (isoTime: string) => {
  return new Date(isoTime).toISOString();
};
