import React from "react";
import "./index.less";

export interface ChinaSymbolProps {
  /**
   * 文字颜色
   * @default '#15428a' (深蓝色)
   */
  textColor?: string;
  /**
   * 太阳图标颜色
   * @default '#ff6b00' (橘红色)
   */
  sunColor?: string;
  /**
   * 组件尺寸
   * @default 40 (单位rpx)
   */
  size?: number;
  /**
   * 是否显示左侧小圆点
   * @default false
   */
  showDots?: boolean;
  text: string;
}

const ChinaSymbol: React.FC<ChinaSymbolProps> = ({
  textColor = "#000000",
  sunColor = "#ff6b00",
  size = 8,
  showDots = false,
  text,
}) => {
  return (
    <div className="china-symbol-container">
      {showDots && (
        <div className="dots">
          <div className="dot" style={{ backgroundColor: textColor }} />
          <div className="dot" style={{ backgroundColor: textColor }} />
        </div>
      )}

      <div
        className="sun"
        style={{
          backgroundColor: sunColor,
          width: `${size}px`,
          height: `${size}px`,
        }}
      />

      <span
        className="character"
        style={{
          color: textColor,
          lineHeight: `${size}px`,
        }}
      >
        {text || "-"}
      </span>
    </div>
  );
};

export default ChinaSymbol;
