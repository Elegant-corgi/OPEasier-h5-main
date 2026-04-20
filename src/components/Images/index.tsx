import { fetchBlob } from "@/utils/request";
import { Spin } from "antd";
import { Image, Space, Button } from "antd-mobile";
import { RefreshCcw, ChevronLeft, ChevronRight } from "lucide-react";
import { useEffect, useState, useRef } from "react";
import { ImageViewer } from "antd-mobile";
import { createPortal } from "react-dom";

interface ImageItem {
  id: string;
  url: string | null;
  status: "loading" | "success" | "error";
}

const ImagesComponent: React.FC<{ urlIds: string[] }> = ({ urlIds }) => {
  const [visible, setVisible] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [imageList, setImageList] = useState<ImageItem[]>([]);
  const modalRootRef = useRef<HTMLDivElement | null>(null);

  /** 确保 modal-root 元素存在 */
  useEffect(() => {
    let modalRoot = document.getElementById(
      "modal-root"
    ) as HTMLDivElement | null;
    if (!modalRoot) {
      modalRoot = document.createElement("div") as HTMLDivElement;
      modalRoot.id = "modal-root";
      modalRoot.style.position = "fixed";
      modalRoot.style.top = "0";
      modalRoot.style.left = "0";
      modalRoot.style.right = "0";
      modalRoot.style.bottom = "0";
      modalRoot.style.pointerEvents = "none"; // 允许点击穿透
      document.body.appendChild(modalRoot);
    }
    modalRootRef.current = modalRoot;

    return () => {
      if (modalRoot && document.body.contains(modalRoot)) {
        document.body.removeChild(modalRoot);
      }
    };
  }, []);

  /** 加载单张图片 */
  const loadImage = async (id: string) => {
    setImageList((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, status: "loading" } : item
      )
    );
    try {
      const blobUrl = await fetchBlob("/workorder/file/preview", {
        attachmentID: id,
      });
      if (!blobUrl) throw new Error("blobUrl为空");

      setImageList((prev) =>
        prev.map((item) =>
          item.id === id
            ? { ...item, url: blobUrl as string, status: "success" }
            : item
        )
      );
    } catch (error) {
      console.error("图片加载失败:", error);
      setImageList((prev) =>
        prev.map((item) =>
          item.id === id ? { ...item, url: null, status: "error" } : item
        )
      );
    }
  };

  /** 初始化图片 */
  useEffect(() => {
    if (!urlIds.length) return;
    setImageList(urlIds.map((id) => ({ id, url: null, status: "loading" })));
    urlIds.forEach((id) => loadImage(id));
  }, [urlIds]);

  /** 重试加载 */
  const handleRetry = (id: string) => loadImage(id);

  /** 有效图片 URL */
  const viewerImages = imageList
    .filter((item) => item.status === "success" && item.url)
    .map((item) => item.url!);

  // 渲染图片查看器，使用 Portal 确保层级最高
  const renderImageViewer = () => {
    if (!visible || !modalRootRef.current) return null;

    return createPortal(
      <div
        style={{
          position: "relative",
          zIndex: 2147483647, // 最大可能的z-index
          pointerEvents: "auto", // 允许交互
        }}
      >
        <ImageViewer.Multi
          key={currentIndex}
          images={viewerImages}
          visible={visible}
          defaultIndex={currentIndex}
          onClose={() => setVisible(false)}
          onIndexChange={setCurrentIndex}
          renderFooter={() => (
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                position: "absolute",
                width: "90%",
                bottom: "46vh",
                padding: "0 20px",
                color: "#fff",
              }}
            >
              <Button
                color="default"
                fill="none"
                onClick={(e) => {
                  e.stopPropagation();
                  setCurrentIndex((prev) =>
                    prev > 0 ? prev - 1 : viewerImages.length - 1
                  );
                }}
                style={{
                  background: "rgba(0,0,0,0.4)",
                  borderRadius: "50%",
                  width: 40,
                  height: 40,
                }}
              >
                <ChevronLeft color="#fff" style={{ marginLeft: -4 }} />
              </Button>

              <Button
                color="default"
                fill="none"
                onClick={(e) => {
                  e.stopPropagation();
                  setCurrentIndex((prev) =>
                    prev < viewerImages.length - 1 ? prev + 1 : 0
                  );
                }}
                style={{
                  background: "rgba(0,0,0,0.4)",
                  borderRadius: "50%",
                  width: 40,
                  height: 40,
                }}
              >
                <ChevronRight color="#fff" style={{ marginLeft: -4 }} />
              </Button>
            </div>
          )}
        />
      </div>,
      modalRootRef.current
    );
  };

  return (
    <div>
      <Space wrap>
        {imageList?.map((item, index) => (
          <div
            key={item.id}
            style={{
              width: 50,
              height: 50,
              border: "1px solid #eee",
              borderRadius: 4,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              overflow: "hidden",
              cursor: item.status === "success" ? "pointer" : "default",
            }}
          >
            {item.status === "loading" && <Spin size="small" />}
            {item.status === "success" && item.url && (
              <Image
                onClick={() => {
                  setCurrentIndex(index);
                  setVisible(true);
                }}
                style={{ width: "100%", height: "100%", objectFit: "cover" }}
                src={item.url}
              />
            )}
            {item.status === "error" && (
              <Button
                size="small"
                onClick={() => handleRetry(item.id)}
                style={{
                  width: "100%",
                  height: "100%",
                  padding: 0,
                  backgroundColor: "#f5f5f5",
                }}
              >
                <RefreshCcw size={16} />
              </Button>
            )}
          </div>
        ))}
      </Space>

      {/* 使用 Portal 渲染图片查看器，确保层级最高 */}
      {renderImageViewer()}
    </div>
  );
};

export default ImagesComponent;
