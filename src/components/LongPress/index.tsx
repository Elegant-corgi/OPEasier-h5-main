import React, { useRef } from "react";

interface LongPressProps {
  onLongPress: () => void;
  onClick?: () => void;
  duration?: number;
  children: React.ReactNode;
  // 新增：是否阻止默认长按菜单（默认 true）
  preventDefault?: boolean;
}

const LongPress: React.FC<LongPressProps> = ({
  onLongPress,
  onClick,
  duration = 2000,
  children,
  preventDefault = true, // 默认开启防护
}) => {
  const timerRef = useRef<number | null>(null);
  const isLongPress = useRef(false);
  const touchStartX = useRef(0);
  const touchStartY = useRef(0);

  // ✅ 关键：阻止默认长按菜单 —— 通过 CSS + JS 拦截
  const handleTouchStart = (e: React.TouchEvent | React.MouseEvent) => {
    if (preventDefault) {
      e.preventDefault(); // ⭐ 阻止默认行为（如文本选中）
    }

    // 记录起始位置（用于判断是否滑动）
    if ("touches" in e) {
      touchStartX.current = e.touches[0].clientX;
      touchStartY.current = e.touches[0].clientY;
    }

    isLongPress.current = false;
    timerRef.current = window.setTimeout(() => {
      onLongPress();
      isLongPress.current = true;
    }, duration);
  };

  const handleTouchEnd = (e: React.TouchEvent | React.MouseEvent) => {
    if (preventDefault) {
      e.preventDefault(); // ⭐ 再次确保不触发默认行为
    }

    if (timerRef.current) {
      clearTimeout(timerRef.current);
      timerRef.current = null;
    }
  };

  // ✅ 新增：touchmove 中判断是否滑动，滑动则取消长按
  const handleTouchMove = (e: React.TouchEvent) => {
    if (!preventDefault) return;

    // 防止轻微抖动误判，加 5px 阈值
    const moveThreshold = 5;
    const currentX = e.touches[0].clientX;
    const currentY = e.touches[0].clientY;

    const dx = Math.abs(currentX - touchStartX.current);
    const dy = Math.abs(currentY - touchStartY.current);

    if (dx > moveThreshold || dy > moveThreshold) {
      handleTouchEnd(e); // 滑动了，取消长按
    }
  };

  const handleClick = (e: React.MouseEvent) => {
    if (preventDefault) {
      e.preventDefault();
    }
    if (!isLongPress.current && onClick) {
      onClick();
    }
  };

  return (
    <div
      // ⭐ 样式：彻底禁止文本选中 & 系统手势
      style={{
        userSelect: "none", // 标准
        WebkitUserSelect: "none", // Safari
        touchAction: "none", // ⭐ 关键！禁用默认 touch 行为（如双指缩放/长按菜单）
        // 可选：防止点击高亮
        WebkitTapHighlightColor: "transparent",
      }}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      onTouchMove={handleTouchMove}
      onMouseDown={handleTouchStart}
      onMouseUp={handleTouchEnd}
      onMouseLeave={handleTouchEnd} // 鼠标移出也取消
      onClick={handleClick}
    >
      {children}
    </div>
  );
};

export default LongPress;
