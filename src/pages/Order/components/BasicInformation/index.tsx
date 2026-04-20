import ChinaSymbol from "@/components/ChinaSymbol";
import ImagesComponent from "@/components/Images";
import QuillComponent from "@/components/QuillComponent";
import Tag from "@/components/Tag";
import { useUserStore } from "@/store/userStore";
import { initFlatform } from "@/utils/constants";
import {
  convertDateTime,
  convertUTCToLocalTime,
  generateTimeWithUnit,
  getSLARenderColor,
} from "@/utils/dateUtils";
import { environmentData, platformGetFn } from "@/utils/storage";
import { downloadFile, fileGroupFn, type FileGroupType } from "@/utils/utils";
import { Button } from "antd-mobile";
import { StarFill, StarOutline } from "antd-mobile-icons";
import dayjs from "dayjs";
import { useEffect, useState } from "react";
import "./index.less";
import { workOrderStarPost } from "@/services/ops/workOrder";

const WORK_ORDER_STATES = {
  New: "New",
  StateNew: "New",
  Canceled: "Canceled",
  StateCanceled: "Canceled",
  InitialReview: "InitialReview",
  StateInitialReview: "InitialReview",
  "InProgress.Working": "InProgress.Working",
  StateInProgressWorking: "InProgress.Working",
  "InProgress.OnHold.Idle": "InProgress.OnHold.Idle",
  StateInProgressOnHoldIdle: "InProgress.OnHold.Idle",
  "InProgress.OnHold.SLAChange": "InProgress.OnHold.SLAChange",
  StateInProgressOnHoldSLAChange: "InProgress.OnHold.SLAChange",
  FinalApproval: "FinalApproval",
  StateFinalApproval: "FinalApproval",
  Completed: "Completed",
  StateCompleted: "Completed",
  Closed: "Closed",
  StateClosed: "Closed",
};
//状态映射到中文显示文本（用于表格展示）
const stateValueEnum = {
  [WORK_ORDER_STATES.StateNew]: { text: "未提交", status: "#bfbfbf" },
  [WORK_ORDER_STATES.New]: { text: "未提交", status: "#bfbfbf" },
  [WORK_ORDER_STATES.StateInitialReview]: {
    text: "待分配",
    status: "#1677ff",
  },
  [WORK_ORDER_STATES.InitialReview]: {
    text: "待分配",
    status: "#1677ff",
  },
  [WORK_ORDER_STATES.StateInProgressWorking]: {
    text: "处理中",
    status: "#1677ff",
  },
  [WORK_ORDER_STATES["InProgress.Working"]]: {
    text: "处理中",
    status: "#1677ff",
  },
  [WORK_ORDER_STATES.StateInProgressOnHoldIdle]: {
    text: "处理中（挂起）",
    status: "#faad14",
  },
  [WORK_ORDER_STATES["InProgress.OnHold.SLAChange"]]: {
    text: "处理中（挂起）",
    status: "#faad14",
  },
  [WORK_ORDER_STATES.StateInProgressOnHoldSLAChange]: {
    text: "处理中（SLA变更）",
    status: "#faad14",
  },

  [WORK_ORDER_STATES["InProgress.OnHold.SLAChange"]]: {
    text: "处理中（SLA变更）",
    status: "#faad14",
  },
  [WORK_ORDER_STATES.StateFinalApproval]: {
    text: "待审批",
    status: "#1677ff",
  },
  [WORK_ORDER_STATES.FinalApproval]: {
    text: "待审批",
    status: "#1677ff",
  },
  [WORK_ORDER_STATES.StateCompleted]: { text: "已完成", status: "#52c41a" },
  [WORK_ORDER_STATES.Completed]: { text: "已完成", status: "#52c41a" },
  [WORK_ORDER_STATES.StateClosed]: { text: "已归档", status: "#52c41a" },
  [WORK_ORDER_STATES.Closed]: { text: "已归档", status: "#52c41a" },
  [WORK_ORDER_STATES.StateCanceled]: { text: "已取消", status: "#ff4d4f" },
  [WORK_ORDER_STATES.Canceled]: { text: "已取消", status: "#ff4d4f" },
};

export const SlaDeadline: React.FC<{
  slaDeadline: string;
  currentState?: string;
}> = ({ slaDeadline, currentState }) => {
  if (slaDeadline === "0001-01-01T00:00:00Z" || !slaDeadline.length) {
    return <div>-</div>;
  }
  const data = getSLARenderColor(
    convertDateTime(slaDeadline),
    currentState || "",
  );

  return (
    <div style={{ color: currentState ? data.color : undefined }}>
      {dayjs(slaDeadline).format("YYYY-MM-DD HH:mm")}
    </div>
  );
};
const Labels: React.FC<{
  data: string[];
  color?: string;
}> = ({ data }) => {
  return (
    <div className="at-row at-row--wrap">
      {data.map((item) => (
        <Tag key={item} text={item} />
      ))}
    </div>
  );
};

// 纯展示数据中心和平台
export const PlatFormAndDcShow: React.FC<{
  isOrder?: boolean;
  platform: string;
  dataCenter: API.DataCenter | undefined;
}> = ({ platform, dataCenter, isOrder }) => {
  return (
    <div
      className="grid-container"
      style={{
        marginBottom: isOrder ? 0 : 12,
        padding: isOrder ? 0 : undefined,
      }}
    >
      <div className="flex-container">
        <div
          className="item"
          style={{ flex: "0 0 30%", color: "#666c73", fontSize: 14 }}
        >
          平台:
        </div>
        <div
          className="item"
          style={{ flex: "0 0 70%", color: "#000000", fontSize: 14 }}
        >
          {platform}
        </div>
      </div>
      <div className="flex-container">
        <div
          className="item"
          style={{ flex: "0 0 30%", color: "#666c73", fontSize: 14 }}
        >
          数据中心:
        </div>
        <div
          className="item"
          style={{ flex: "0 0 70%", color: "#000000", fontSize: 14 }}
        >
          {dataCenter?.name}
        </div>
      </div>
    </div>
  );
};

const BasicInformation: React.FC<{
  platform?: string | undefined;
  order: API.WorkOrder | undefined;
  dataCenterID: string;
  refreshFn: () => void;
}> = ({ order, dataCenterID, platform, refreshFn }) => {
  const { user } = useUserStore();
  const [dataCenter, setDataCenter] = useState<API.DataCenter>();
  const [plat, setPlat] = useState<string>("");
  const [fileGroupData, setFileGroupData] = useState<FileGroupType>();
  const [loading, setLoading] = useState<boolean>(false);

  useEffect(() => {
    if (user?.dataCenters?.length) {
      const data = user.dataCenters.find((v) => v.id === dataCenterID);
      setDataCenter(data);
    }
  }, [dataCenterID, user?.dataCenters]);
  useEffect(() => {
    const pl = platform ? platform : platformGetFn() || initFlatform;
    const data = environmentData.find((v) => v.value === pl)?.label;
    setPlat(data || "");
  }, [platform]);

  useEffect(() => {
    if (order?.attachment?.length) {
      const data = fileGroupFn(order.attachment);
      setFileGroupData(data);
    }
  }, [order?.attachment, order?.attachment?.length]);

  const priorityFn = new Map([
    ["high", { text: "高", sunColor: "#f45c5e" }],
    ["middle", { text: "中", sunColor: "#fa8e5a" }],
    ["low", { text: "低", sunColor: "#fdca5a" }],
  ]);
  const data = [
    {
      name: "编号",
      value: (
        <div
          style={{
            display: "flex",
            gap: 16,
            width: "100%",
          }}
        >
          <div
            style={{
              flex: 1,
              display: "flex",
              alignItems: "center",
            }}
          >
            {order?.orderID || "-"}
          </div>
          <Button
            fill="none"
            loading={loading}
            style={{
              flex: "none",
              padding: 0,
            }}
            onClick={async () => {
              try {
                setLoading(true);
                await workOrderStarPost({
                  id: order?.id || "",
                  option: order?.isStared ? "unstar" : "star",
                });
                refreshFn();
              } finally {
                setLoading(false);
              }
            }}
          >
            <img
              style={{ width: 20, height: 20, paddingTop: 5 }}
              src={
                order?.isStared
                  ? "/images/pentagram1.png"
                  : "/images/pentagram.png"
              }
            />
          </Button>
        </div>
      ),
    },
    {
      name: "标题",
      value: order?.title || "-",
    },
    {
      name: "描述",
      value: order?.description || "-",
    },
    {
      name: "优先级",
      value: priorityFn.get(order?.priority || "") && (
        <ChinaSymbol
          text={priorityFn.get(order?.priority || "")?.text || ""}
          sunColor={priorityFn.get(order?.priority || "")?.sunColor}
        />
      ),
    },
    {
      name: "类型",
      value: order?.workOrderType?.name || "-",
    },
    {
      name: "客户",
      value: order?.customer?.name || "-",
    },
    {
      name: "厂商",
      value: order?.manufacturer?.name || "-",
    },
    {
      name: "状态",
      value: stateValueEnum[order?.currentState || ""] && (
        <ChinaSymbol
          text={stateValueEnum[order?.currentState || ""]?.text || ""}
          sunColor={stateValueEnum[order?.currentState || ""]?.status}
        />
      ),
    },
    {
      name: "处理人",
      value: order?.assignee?.name || "-",
    },
    {
      name: "抄送人",
      value: order?.ccUsers && order?.ccUsers?.length > 0
        ? order.ccUsers.map((u) => u.name).join("、")
        : "-",
    },
    {
      name: "来源",
      value: order?.from === "user" ? "用户" : "-",
    },
    {
      name: "标签",
      value: order?.labels ? (
        <Labels data={order?.labels?.split(",") || []} />
      ) : (
        "-"
      ),
    },
    {
      name: "截止",
      value: (
        <SlaDeadline
          slaDeadline={order?.slaDeadline || ""}
          currentState={order?.currentState || ""}
        />
      ),
    },
    {
      name: "解决",
      value: <SlaDeadline slaDeadline={order?.solvedTime || ""} />,
    },
    {
      name: "报障",
      value: <SlaDeadline slaDeadline={order?.faultyReportTime || ""} />,
    },
    {
      name: "交付",
      value: <SlaDeadline slaDeadline={order?.faultyDeliveryTime || ""} />,
    },
    {
      name: "创建人",
      value: order?.creator?.name || "-",
    },
    {
      name: "创建",
      value: convertUTCToLocalTime(order?.createdAt || ""),
    },
    {
      name: "关注",
      value: order?.isStared ? <StarFill color={"#fadb14"} /> : <StarOutline />,
    },
    {
      name: "超时",
      value:
        order?.isOvertime === 2 ? (
          <ChinaSymbol
            text={generateTimeWithUnit(order?.overtime || 0, "s")}
            sunColor={"#ff4d4f"}
          />
        ) : (
          "否"
        ),
    },
    {
      name: "SN",
      value: order?.machine?.sn || "-",
    },
    {
      name: "故障件",
      value: order?.faultyPart || "-",
    },
  ];
  return (
    <div style={{ height: "auto" }}>
      <PlatFormAndDcShow platform={plat} dataCenter={dataCenter} />
      <div className="grid-container">
        {data.map((item, i) => (
          <div key={item.name + i}>
            <div className="flex-container">
              <div
                className="item"
                style={{ flex: "0 0 30%", color: "#666c73", fontSize: 14 }}
              >
                {item.name}:
              </div>
              <div className="item" style={{ flex: "0 0 70%", fontSize: 14 }}>
                {item.value || "-"}
              </div>
            </div>
          </div>
        ))}
        <div>
          <div className="flex-container">
            <div className="item" style={{ flex: "0 0 30%", color: "#666c73" }}>
              图片:
            </div>
            <div className="item" style={{ flex: "0 0 70%" }}>
              {fileGroupData?.imageFiles?.length ? (
                <ImagesComponent
                  urlIds={fileGroupData?.imageFiles.map((v) => v.id || "")}
                />
              ) : (
                "-"
              )}
            </div>
          </div>
          <div className="flex-container">
            <div className="item" style={{ flex: "0 0 30%", color: "#666c73" }}>
              附件:
            </div>
            <div className="item" style={{ flex: "0 0 70%" }}>
              {fileGroupData?.otherFiles?.length
                ? fileGroupData?.otherFiles?.map((v) => (
                    <a
                      key={v.id}
                      onClick={() => {
                        downloadFile(
                          "/workorder/file/download",
                          v.fileName || "",
                          { attachmentID: v.id },
                        );
                      }}
                    >
                      {v.fileName}
                    </a>
                  ))
                : "-"}
            </div>
          </div>
        </div>
      </div>
      <div
        className="grid-container"
        hidden={!order?.content}
        style={{
          marginBottom: 12,
          marginTop: 12,
          display: order?.content ? undefined : "none",
        }}
      >
        <QuillComponent value={order?.content || ""} readOnly={true} />
      </div>
    </div>
  );
};
export default BasicInformation;
