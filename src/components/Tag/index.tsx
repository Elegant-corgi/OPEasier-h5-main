import React from "react";
import { getLighterBackground } from "@/utils/utils";

interface TagProps {
  text: string;
  bgColor?: string;
  fontColor?: string;
  borderColor?: string;
}

const Tag: React.FC<TagProps> = ({
  text,
  bgColor = "",
  fontColor = "#0958d9",
  // borderColor = "#0958d9",
}) => {
  const bgCo = bgColor ? bgColor : getLighterBackground("#0958d9", 0.69);
  return (
    <div
      style={{
        display: "inline-block",
        padding: "4px 12px",
        lineHeight: 1,
        borderRadius: "8px",
        marginRight: "4px",
        marginBottom: "4px",
        backgroundColor: bgCo,
        color: fontColor,
        border: `1px solid ${fontColor}`,
      }}
    >
      <span>{text}</span>
    </div>
  );
};
export default Tag;
