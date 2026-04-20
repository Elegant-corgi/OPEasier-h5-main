import ChinaSymbol from "@/components/ChinaSymbol";
import { usePageParams } from "@/hooks/usePageParams";
import { PlatFormAndDcShow } from "@/pages/Order/components/BasicInformation";
import { alertsEventClaimPost, alertsEventList } from "@/services/ops/alerts";
import { useUserStore } from "@/store/userStore";
import { DefaultColor, initFlatform, ProcessingColor } from "@/utils/constants";
import { convertUTCToLocalTime } from "@/utils/dateUtils";
import { environmentData, platformGetFn, platformSetFn } from "@/utils/storage";
import { formatResult, loginFn } from "@/utils/utils";
import {
  Button,
  Dialog,
  Space,
  TabBar,
  Tabs,
  Toast,
  type TabBarItemProps,
} from "antd-mobile";
import { useEffect, useState } from "react";
import ReactJson from "react-json-view";
import { useNavigate } from "react-router-dom";
import {
  alarmStateEnum,
  alarmType,
  alertListStatus,
  alertValueEnum,
} from "../..";
import "./index.less";

export type AlarmParamsType = {
  alarmId: string;
  dataCenterId?: string;
};

const BasicInformation: React.FC<{
  alarm: API.AlertEvent | undefined;
  dataCenterID: string;
  platform?: string;
}> = ({ alarm: alarm, dataCenterID, platform }) => {
  const { user } = useUserStore();
  const [dataCenter, setDataCenter] = useState<API.DataCenter>();
  const [plat, setPlat] = useState<string>("");

  useEffect(() => {
    const pl = platform ? platform : platformGetFn() || initFlatform;
    const data = environmentData.find((v) => v.value === pl)?.label;
    setPlat(data || "");
  }, [platform]);

  useEffect(() => {
    if (user?.dataCenters?.length) {
      const data = user.dataCenters.find((v) => v.id === dataCenterID);
      setDataCenter(data);
    }
  }, [dataCenterID, user?.dataCenters]);

  const data = [
    {
      name: "规则名称",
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
            {alarm?.name || "-"}
          </div>
        </div>
      ),
    },
    {
      name: "告警级别",
      value: alertValueEnum[Number(alarm?.level)] && (
        <ChinaSymbol
          text={alertValueEnum[Number(alarm?.level)]?.text || ""}
          sunColor={alertValueEnum[Number(alarm?.level)]?.color}
        />
      ),
    },
    {
      name: "告警类型",
      value: alarm?.type ? alarmType[alarm?.type] : "-",
    },
    {
      name: "告警实例",
      value: alarm?.instance || "-",
    },
    {
      name: "标签",
      value: (
        <div>
          {alarm?.labels ? (
            Object.entries(alarm?.labels).map(([key, value]) => (
              <div key={key} style={{ marginRight: 4 }}>
                <span style={{ color: "#8c8c8c" }}>{key}</span>: {value}
              </div>
            ))
          ) : (
            <>-</>
          )}
        </div>
      ),
    },
    {
      name: "次数",
      value: alarm?.count || "-",
    },
    {
      name: "触发值",
      value: alarm?.triggerValue || "-",
    },
    {
      name: "升级",
      value: alarm?.isUpgrade !== undefined && (
        <ChinaSymbol
          text={alarm?.isUpgrade ? "是" : "否"}
          sunColor={alarm?.isUpgrade ? ProcessingColor : DefaultColor}
        />
      ),
    },
    {
      name: "指纹",
      value: alarm?.fingerprint || "-",
    },
    {
      name: "告警开始时间",
      value: convertUTCToLocalTime(alarm?.startTime || ""),
    },
    {
      name: "告警恢复时间",
      value: convertUTCToLocalTime(alarm?.resolvedTime || ""),
    },
    {
      name: "恢复状态",
      value: alarmStateEnum?.[Number(alarm?.state)] && (
        <ChinaSymbol
          text={alarmStateEnum?.[Number(alarm?.state)]?.text || ""}
          sunColor={alarmStateEnum?.[Number(alarm?.state)]?.color}
        />
      ),
    },
    {
      name: "状态",
      value: alarm?.status !== undefined ? alertListStatus[alarm?.status] : "-",
    },
    {
      name: "认领人",
      value: alarm?.claimUserName || "-",
    },
    {
      name: "工单",
      value: alarm?.workOrders?.[0]?.orderID || "-",
    },
    {
      name: "AI建议",
      value: alarm?.aiMessage || "-",
    },
    {
      name: "不转工单理由",
      value: alarm?.noWorkOrderReason || "-",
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
                style={{ flex: "0 0 32%", color: "#666c73", fontSize: 14 }}
              >
                {item?.name}:
              </div>
              <div
                className="item"
                style={{ flex: "0 0 68%", fontSize: 14, color: "#000000" }}
              >
                {item?.value || "-"}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

type AlarmTabBarType = TabBarItemProps & { key: string };
const orderSet = new Set([2, 3]);
const AlarmTabBar: React.FC<{
  alarmData: API.AlertEvent | undefined;
  dataCenterID: string | undefined;
  refreshFn: () => void;
}> = ({ alarmData, dataCenterID, refreshFn }) => {
  const navigate = useNavigate();
  const [tabList, setTabList] = useState<AlarmTabBarType[]>([]);
  const [visible, setVisible] = useState<boolean>(false);

  useEffect(() => {
    const tab = [];

    if (!alarmData?.claimUserName?.length || alarmData?.status !== 3) {
      tab.push({
        title: "认领",
        key: "claim",
        image: "/images/claim.png",
        icon: "/images/claim.png",
        onClick: () => {
          setVisible(true);
        },
      });
    }
    if (!orderSet.has(Number(alarmData?.status || 0) || 0)) {
      tab.push({
        title: "转工单",
        key: "changeRecord",
        image: "/images/transferWorkOrder.png",
        icon: "/images/transferWorkOrder.png",
        onClick: () => {
          navigate("/home/alarm/transferWorkOrder", { state: alarmData });
        },
      });
    }
    setTabList(tab);
  }, [alarmData, alarmData?.status, navigate]);

  return (
    <>
      <Dialog
        visible={visible}
        content={
          <div style={{ textAlign: "center" }}>
            <div>确定认领该告警吗？</div>
            <div> 认领后您将负责处理此告警事件</div>
          </div>
        }
        title={
          <Space style={{ "--gap": "2px" }}>
            <img
              src="/images/alarmIcon.png"
              alt="认领"
              style={{ width: 40, height: 40 }}
            />
            <div
              style={{
                lineHeight: "40px",
              }}
            >
              认领
            </div>
          </Space>
        }
        closeOnAction
        onClose={() => {
          setVisible(false);
        }}
        actions={[
          [
            {
              key: "cancel",
              text: "取消",
              style: { color: "#999999" },
              onClick: () => {
                setVisible(false);
              },
            },
            {
              key: "delete",
              text: "确定",
              onClick: () => {
                alertsEventClaimPost({
                  ids: alarmData?.id ? [alarmData.id] : [],
                  dataCenterID: dataCenterID,
                });
                refreshFn();
                setVisible(false);
              },
            },
          ],
        ]}
      />
      <TabBar
        style={{
          backgroundColor: "#ffffff",
          display: tabList.length ? undefined : "none",
        }}
        activeKey=""
      >
        <Button onClick={() => setVisible(true)}>123</Button>
        {tabList.map((item) => (
          <TabBar.Item
            key={item.key}
            icon={
              <img
                src={item.icon as string}
                alt=""
                style={{ width: 24, height: 24 }}
              />
            }
            title={item.title}
            onClick={item.onClick}
          />
        ))}
      </TabBar>
    </>
  );
};

const DetailAlarm: React.FC = () => {
  const alarmParams = usePageParams<AlarmParamsType>();
  const [alarmData, setAlarmData] = useState<API.AlertEvent>();
  const [refresh, setRefresh] = useState<number>(0);
  const [dataCenterID, setDataCenterID] = useState<string>("");

  const refreshFn = () => {
    setRefresh((v) => v + 1);
  };

  // // 处理平台切换问题
  useEffect(() => {
    const platform = alarmParams?.platform || "";
    const currentData = platformGetFn();
    if (!platform.length) {
      return;
    }
    platformSetFn(String(platform));
    if (platform !== currentData) {
      localStorage.removeItem("user-storage");
      loginFn().then(() => {
        window.location.reload();
      });
    }
  }, [alarmParams?.platform]);

  useEffect(() => {
    if (alarmParams.dataCenterId) {
      localStorage.setItem("dataCenterId", alarmParams.dataCenterId);
      setDataCenterID(alarmParams.dataCenterId);
    } else {
      setDataCenterID(localStorage.getItem("dataCenterId") || "");
    }
  }, [alarmParams?.dataCenterId]);

  useEffect(() => {
    if (!alarmParams.alarmId || !dataCenterID) {
      return;
    }
    Toast.show({
      icon: "loading",
      content: "加载中…",
    });
    alertsEventList(
      {
        ids: alarmParams?.alarmId || "b9b9e97f-0533-4b84-904c-cba4c4ef0f3e",
      },
      {
        dataCenterID: dataCenterID || "3c6e5147-aa97-4cde-91e4-f48ae7d5577d",
      }
    ).then((res) => {
      const data = formatResult(res as never as API.ResponseResult);
      setAlarmData(data.data?.length ? data.data[0] : undefined);
      Toast.show({
        icon: "success",
        content: "成功",
      });
    });
  }, [refresh, dataCenterID, alarmParams?.alarmId]);

  return (
    <div>
      <Tabs
        className="orderTab"
        style={{
          height: "calc(100vh - 63px)",
          marginBottom: 14,
        }}
      >
        <Tabs.Tab
          title="基础信息"
          key="fruits"
          className="tabsevs"
          style={{ backgroundColor: "#ffffff" }}
        >
          <BasicInformation
            alarm={alarmData}
            platform={
              alarmParams?.platform
                ? alarmParams?.platform
                : platformGetFn() || ""
            }
            dataCenterID={dataCenterID}
          />
        </Tabs.Tab>
        <Tabs.Tab
          title="原始内容"
          key="vegetables"
          className="tabsevs"
          style={{ backgroundColor: "#ffffff" }}
        >
          <ReactJson
            name={false}
            src={JSON.parse(alarmData?.originalMessage || "{}")}
            enableClipboard={false}
            displayDataTypes={false}
          />
        </Tabs.Tab>
      </Tabs>
      <AlarmTabBar
        alarmData={alarmData}
        dataCenterID={dataCenterID}
        refreshFn={refreshFn}
      />
    </div>
  );
};

export default DetailAlarm;
