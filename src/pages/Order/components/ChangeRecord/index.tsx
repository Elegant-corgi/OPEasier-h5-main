import ImagesComponent from "@/components/Images";
import { workOrderEventListGet } from "@/services/ops/workOrder";
import { convertUTCToLocalTime, generateTimeWithUnit } from "@/utils/dateUtils";
import { downloadFile, fileGroupFn, formatListResponse } from "@/utils/utils";
import {
  InfiniteScroll,
  List,
  Popup,
  PullToRefresh,
  Steps,
  Toast,
} from "antd-mobile";
import { Step } from "antd-mobile/es/components/steps/step";
import React, { useEffect, useState } from "react";
import "./index.less";

const ChangeRecord: React.FC<{
  order: API.WorkOrder | undefined;
}> = ({ order }) => {
  const [popupVisible, setPopupVisible] = useState(false);
  const [popupTitle, setPopupTitle] = useState("意见详情");
  const [popupSchemas, setPopupSchemas] = useState<API.FormFieldConfig[]>([]);
  const [popupContent, setPopupContent] = useState("-");

  const hasSchemaValue = (value: unknown) => {
    if (value === null || value === undefined) {
      return false;
    }
    if (typeof value === "string") {
      return value.trim() !== "";
    }
    if (Array.isArray(value)) {
      return value.length > 0;
    }
    return true;
  };

  const formatSchemaValue = (value: unknown): string => {
    if (!hasSchemaValue(value)) {
      return "-";
    }
    if (typeof value === "string") {
      return value;
    }
    if (
      typeof value === "number" ||
      typeof value === "boolean" ||
      typeof value === "bigint"
    ) {
      return String(value);
    }
    if (Array.isArray(value)) {
      return value.map((item) => formatSchemaValue(item)).join("，");
    }
    if (typeof value === "object") {
      const objectValue = value as Record<string, unknown>;
      if (hasSchemaValue(objectValue.label)) {
        return String(objectValue.label);
      }
      if (hasSchemaValue(objectValue.value)) {
        return formatSchemaValue(objectValue.value);
      }
      return JSON.stringify(value);
    }
    return String(value);
  };

  const normalizeSchemaValue = (value: string) =>
    value.replace(/↵/g, "\n").replace(/\r\n/g, "\n");

  const getDisplaySchemas = (schemas?: API.FormFieldConfig[]) =>
    schemas?.filter((schema) => hasSchemaValue(schema?.value)) || [];

  const openSchemaPopup = (
    schemas?: API.FormFieldConfig[],
    content?: string,
    title = "意见详情",
  ) => {
    setPopupTitle(title);
    setPopupSchemas(getDisplaySchemas(schemas));
    setPopupContent(content || "-");
    setPopupVisible(true);
  };

  const renderSchemaContent = (
    schemas?: API.FormFieldConfig[],
    content?: string,
  ) => {
    const displaySchemas = getDisplaySchemas(schemas);

    if (!displaySchemas.length) {
      return <div className="change-record-plain-text">{content || "-"}</div>;
    }

    return (
      <div className="change-record-popup-entry">
        <div className="change-record-popup-hint">
          已填 {displaySchemas.length} 项内容
        </div>
        <span
          className="change-record-popup-link"
          onClick={() => openSchemaPopup(schemas, content)}
        >
          查看详情
        </span>
      </div>
    );
  };

  const dataHeaders = [
    "名称",
    "处理人",
    "转交人",
    "意见",
    "停留时间",
    "处理时间",
    "图片",
    "附件",
  ];
  const [dataCenterID, setDataCenterID] = useState<string>("");
  const [eventData, setEventData] = useState<API.WorkOrderEvent[]>([]);
  const [hasMore, setHasMore] = useState(true);
  const [page, setPage] = useState(1);
  const pageSize = 10; // 每页加载的数量

  useEffect(() => {
    const id =
      order?.dataCenterID || localStorage.getItem("dataCenterId") || "";
    setDataCenterID(id);
  }, [order?.dataCenterID]);

  async function loadData(currentPage: number) {
    if (!order?.id || !dataCenterID) {
      return;
    }
    try {
      const res = await workOrderEventListGet(
        {
          workOrderId: order.id,
          sort: "desc",
          current: currentPage,
          pageSize,
        },
        {
          "X-Dc-Id": dataCenterID,
        },
      );
      const { list: currentList } = formatListResponse<API.WorkOrderEvent>(res);
      setEventData((prev) => {
        if (currentPage === 1) {
          return currentList;
        }

        const prevIds = new Set(prev.map((item) => item.id));
        const uniqueNewItems = currentList.filter(
          (item) => !prevIds.has(item.id),
        );

        return [...prev, ...uniqueNewItems];
      });
      setHasMore(currentList.length >= pageSize);
      setPage(currentPage + 1);
    } catch (err: any) {
      Toast.show({
        icon: "fail",
        content: err.message || "加载失败",
      });
      setHasMore(false); // 加载失败时，停止无限滚动
    }
  }

  async function onRefresh() {
    setHasMore(true);
    setPage(1);
    await loadData(1);
  }

  const renderItem = (item: string, v: API.WorkOrderEvent) => {
    const data = fileGroupFn(v.attachment || []);
    switch (item) {
      case "名称":
        return v.action?.description || "-";
      case "处理人":
        return v.user?.name || "-";
      case "转交人": {
        const eventList = ["ApproveInitial", "Reassign", "Reopen"];
        return eventList.includes(v.event || "")
          ? v.nextAssignee?.name || ""
          : "-";
      }
      case "意见":
        return renderSchemaContent(v.schemas, v.content);
      case "停留时间":
        return generateTimeWithUnit(v.duration || 0, "s") || "-";
      case "处理时间":
        return convertUTCToLocalTime(v.createdAt || "") || "-";
      case "图片": {
        return data?.imageFiles?.length ? (
          <ImagesComponent
            key={Math.random()}
            urlIds={data?.imageFiles?.map((file) => file?.id || "")}
          />
        ) : (
          "-"
        );
      }
      case "附件": {
        return data?.otherFiles?.length
          ? data?.otherFiles?.map((file) => (
              <div key={file.id}>
                <a
                  className="attachment-link"
                  onClick={() => {
                    downloadFile(
                      "/workorder/file/download",
                      file.fileName || "",
                      {
                        attachmentID: file.id,
                      },
                    );
                  }}
                >
                  {file.fileName}
                </a>
              </div>
            ))
          : "-";
      }
      default:
        return "-";
    }
  };

  return (
    <>
      <PullToRefresh onRefresh={onRefresh}>
        <Steps direction="vertical" className="record-steps">
          {eventData?.map((event) => (
            <Step
              key={event?.id}
              status="finish"
              title={
                <div
                  style={{
                    backgroundColor: "#ffffff",
                    borderRadius: 15,
                    padding: 12,
                    boxShadow: "0 2px 8px rgba(0, 0, 0, 0.05)",
                  }}
                >
                  {dataHeaders.map((item) => {
                    return (
                      <div key={item + event?.id} className="change-record-row">
                        <div className="change-record-label">{item}: </div>
                        <div className="change-record-value">
                          {renderItem(item, event)}
                        </div>
                      </div>
                    );
                  })}
                </div>
              }
            />
          ))}
        </Steps>
        <InfiniteScroll loadMore={() => loadData(page)} hasMore={hasMore} />
      </PullToRefresh>

      <Popup
        visible={popupVisible}
        onMaskClick={() => setPopupVisible(false)}
        bodyStyle={{ borderTopLeftRadius: 16, borderTopRightRadius: 16 }}
      >
        <div className="change-record-popup">
          <div className="change-record-popup-header">
            <div className="change-record-popup-title">{popupTitle}</div>
            <span
              className="change-record-popup-close"
              onClick={() => setPopupVisible(false)}
            >
              关闭
            </span>
          </div>

          {popupSchemas.length ? (
            <List mode="card" className="change-record-schema-list">
              {popupSchemas.map((schema) => {
                const label = schema.displayName || schema.fieldName || "-";
                const formattedValue = normalizeSchemaValue(
                  formatSchemaValue(schema.value),
                );
                return (
                  <List.Item
                    key={
                      schema.id || `${label}-${formatSchemaValue(schema.value)}`
                    }
                    className="change-record-schema-item"
                    description={
                      <div className="change-record-schema-content">
                        {formattedValue}
                      </div>
                    }
                  >
                    <div className="change-record-schema-title">{label}</div>
                  </List.Item>
                );
              })}
            </List>
          ) : (
            <div className="change-record-plain-text">{popupContent}</div>
          )}
        </div>
      </Popup>
    </>
  );
};

export default ChangeRecord;
