/* eslint-disable react-refresh/only-export-components */
import ChinaSymbol from "@/components/ChinaSymbol";
import { usePageParams } from "@/hooks/usePageParams";
import { alertsEventList } from "@/services/ops/alerts";
import { mgmtUserCurrentGet } from "@/services/ops/mgmt";
import { useAlarmStore } from "@/store/alarmStore";
import { useUserStore } from "@/store/userStore";
import { ErrorColor, initFlatform, SuccessColor } from "@/utils/constants";
import { convertUTCToLocalTime } from "@/utils/dateUtils";
import {
  dataCenterGetFn,
  environmentData,
  platformGetFn,
} from "@/utils/storage";
import {
  DotLoading,
  InfiniteScroll,
  PullToRefresh,
  TabBar,
  Tabs,
} from "antd-mobile";
import { useEffect, useRef, useState } from "react";
import KeepAlive, { useActivate } from "react-activation";
import { useNavigate } from "react-router-dom";
import { PlatFormAndDcShow } from "../Order/components/BasicInformation";
import type { ParamsType } from "../Order/components/DetailOrder";
import "./index.less";

const orderLabel: React.CSSProperties = {
  fontSize: 12,
  width: 60,
};

const orderValue: React.CSSProperties = {
  fontSize: 12,
};

const ColorType = {
  // 正常颜色
  normalColor: "#00a846",
  // 警告颜色
  warningColor: "#fdca5a",
  // 紧急颜色
  urgencyColor: "#ff4d4f",
  // 严重颜色
  criticalColor: "#fa8c16",
  // 主要颜色
  majorColor: "#faad14",
  // 次要颜色
  minorColor: "#bfb42d",
  // 禁用灰色
  disabledColor: "#8e939d",
};

export const alarmType: Record<string, string> = {
  log: "日志",
  metric: "指标",
};

export const alertValueEnum: Record<number, { text: string; color: string }> = {
  0: { text: "紧急", color: ColorType.urgencyColor },
  1: { text: "严重", color: ColorType.criticalColor },
  2: { text: "主要", color: ColorType.majorColor },
  3: { text: "次要", color: ColorType.minorColor },
};
export const alarmStateEnum: Record<number, { text: string; color: string }> = {
  0: { text: "未恢复", color: ErrorColor },
  1: { text: "系统自动恢复", color: SuccessColor },
  2: { text: "人工恢复", color: SuccessColor },
  3: { text: "工单关闭后恢复", color: SuccessColor },
};

export const alertListStatus: Record<number, string> = {
  0: "未认领",
  1: "已认领，待转工单",
  2: "已认领，已转工单",
  3: "已认领，不转工单",
}; // 使用Map结构定义状态

export interface AlertStatusItem {
  label: string;
  state: number;
  status?: number;
  isOvertime?: boolean;
}

const RealtimeAlertStatusMap = new Map<string, AlertStatusItem>([
  ["noClaimed", { label: "未认领", state: 0, status: 0 }],
  ["claimed", { label: "待转工单", state: 0, status: 1 }],
  ["claimedWorkOrder", { label: "已转工单", state: 0, status: 2 }],
  ["claimedNoWorkOrder", { label: "不转工单", state: 0, status: 3 }],
  [
    "claimedOvertime",
    { label: "超时升级", state: 0, isOvertime: true, status: 1 },
  ],
]);

// 使用Map结构定义状态
const HistoryAlertStatusMap = new Map<string, AlertStatusItem>([
  ["autoRecovered", { label: "自动恢复", state: 1 }],
  ["manuallyRecovered", { label: "人工恢复", state: 2 }],
  ["workOrderRecovered", { label: "工单闭环", state: 3 }],
  [
    "claimedAndAutoRecovered",
    { label: "已认领未处理-自动恢复", state: 1, status: 1 },
  ],
]);

const AlarmStatusMap = new Map<string, AlertStatusItem>([
  ...RealtimeAlertStatusMap,
  ...HistoryAlertStatusMap,
]);

const AlarmItem: React.FC<{ alarm: API.AlertEvent }> = ({ alarm }) => {
  const navigate = useNavigate();
  return (
    <div
      className="work-order-item"
      onClick={() =>
        navigate(
          `/home/alarm/detail?alarmId=${encodeURIComponent(alarm.id || "")}`
        )
      }
    >
      <div className="work-order-header">
        <div className="work-order-id" style={{ fontSize: 14 }}>
          {alarm?.name}
        </div>
        <div className="work-order-date" style={{ fontSize: 12 }}>
          {convertUTCToLocalTime(alarm?.createdAt || "")}
        </div>
      </div>

      <div className="work-order-detail">
        <div className="work-order-label" style={orderLabel}>
          级别:
        </div>
        <div className="work-order-value" style={orderValue}>
          {alertValueEnum[Number(alarm?.level)] && (
            <ChinaSymbol
              text={alertValueEnum[Number(alarm?.level)]?.text || ""}
              sunColor={alertValueEnum[Number(alarm?.level)]?.color}
            />
          )}
        </div>
      </div>

      <div className="work-order-detail">
        <div className="work-order-label" style={orderLabel}>
          类型:
        </div>
        <div className="work-order-value" style={orderValue}>
          {alarm.type ? alarmType[alarm.type] : "-"}
        </div>
      </div>
      <div className="work-order-detail">
        <div className="work-order-label" style={orderLabel}>
          状态:
        </div>
        <div className="work-order-value" style={orderValue}>
          {alarm.status !== undefined ? alertListStatus[alarm.status] : "-"}
        </div>
      </div>
      <div className="work-order-detail">
        <div className="work-order-label" style={orderLabel}>
          实例:
        </div>
        <div className="work-order-value sla-time" style={orderValue}>
          {alarm.instance || "-"}
        </div>
      </div>

      <div className="work-order-detail">
        <div className="work-order-label" style={orderLabel}>
          恢复状态:
        </div>
        <div className="work-order-value status-badge" style={orderValue}>
          {alarmStateEnum?.[Number(alarm?.state)] && (
            <ChinaSymbol
              text={alarmStateEnum?.[Number(alarm?.state)]?.text || ""}
              sunColor={alarmStateEnum?.[Number(alarm?.state)]?.color}
            />
          )}
        </div>
      </div>
      <div className="work-order-detail">
        <div className="work-order-label" style={orderLabel}>
          认领人:
        </div>
        <div className="work-order-value" style={orderValue}>
          {alarm.claimUserName || "-"}
        </div>
      </div>
      <div className="work-order-detail">
        <div className="work-order-label" style={orderLabel}>
          标签:
        </div>
        <div
          className="work-order-value"
          style={{ ...orderValue, fontSize: 10 }}
        >
          {alarm.labels ? (
            Object.entries(alarm?.labels).map(([key, value]) => (
              <div key={key} style={{ marginRight: 4 }}>
                <span style={{ color: "#8c8c8c" }}>{key}</span>: {value}
              </div>
            ))
          ) : (
            <>-</>
          )}
        </div>
      </div>
    </div>
  );
};

const AlarmList: React.FC = () => {
  // const location = useLocation();
  const { setUser } = useUserStore();
  const { needRefresh, setNeedRefresh } = useAlarmStore();
  const [userData, setUserData] = useState<API.User>();
  const [alarmList, setAlarmList] = useState<API.AlertEvent[]>([]);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);
  const [loading, setLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);
  const scrollPos = useRef(0);
  const [alarmTab, setAlarmTab] = useState<string>("noClaimed");

  const [dataCenter, setDataCenter] = useState<API.DataCenter>();
  const [plat, setPlat] = useState<string>("");
  const orderParams = usePageParams<ParamsType>();

  // 获取用户信息
  useEffect(() => {
    mgmtUserCurrentGet().then((current) => {
      setUser(current.data as unknown as API.User);
      setUserData(current.data as unknown as API.User);
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (userData?.dataCenters?.length) {
      const dcid = dataCenterGetFn();
      const data = userData?.dataCenters?.find((v) => v.id === dcid);
      setDataCenter(data);
    }
  }, [userData?.dataCenters]);

  useEffect(() => {
    const pf = orderParams.platform
      ? orderParams.platform
      : platformGetFn() || initFlatform;
    const data = environmentData.find((v) => v.value === pf)?.label;
    setPlat(data || "");
  }, [orderParams.platform]);

  // 加载更多数据
  const loadMore = async (reset = false) => {
    if (loading) return;
    if (!dataCenterGetFn()?.length) {
      return;
    }
    setLoading(true);
    const current = reset ? 1 : page;

    try {
      const res = await alertsEventList({
        current,
        pageSize: 20,
        state: AlarmStatusMap.get(alarmTab)?.state,
        status: AlarmStatusMap.get(alarmTab)?.status,
        isOverTime: AlarmStatusMap.get(alarmTab)?.isOvertime,
      });
      // res.data 的具体类型可能包含 list，显式断言为包含 list 的类型以通过编译检查
      const list =
        (res.data as { list?: API.AlertEvent[] } | undefined)?.list || [];

      if (reset) {
        setAlarmList(list);
        setPage(2);
      } else {
        setAlarmList((prev) => [...prev, ...list]);
        setPage((prev) => prev + 1);
      }

      setHasMore(list.length > 0);
      setLoading(false);
      // eslint-disable-next-line @typescript-eslint/no-unused-vars
    } catch (err) {
      setLoading(false);
      setHasMore(false);
    }
  };

  // 切换tab
  useEffect(() => {
    if (!alarmTab) {
      return;
    }

    loadMore(true);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [alarmTab]);

  useEffect(() => {
    if (needRefresh) {
      loadMore(true); // 自动刷新列表

      // 自动刷新后滚动到顶部
      // scrollPos.current = 0;
      // if (scrollRef.current) {
      //   scrollRef.current.scrollTop = 0;
      // }
      setNeedRefresh(false);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [needRefresh]);

  // 页面重新激活时恢复滚动位置
  useActivate(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollPos.current;
    }
  });

  // 记录滚动位置
  const onScroll = (e: React.UIEvent<HTMLDivElement>) => {
    scrollPos.current = e.currentTarget.scrollTop;
  };

  return (
    <PullToRefresh
      onRefresh={async () => {
        await loadMore(true);
      }}
    >
      <div
        style={{
          height: "100vh",
          position: "relative",
        }}
      >
        {loading && (
          <div
            style={{
              position: "fixed",
              inset: 0,
              zIndex: 9999,
              background: "transparent", // 不影响视觉
            }}
          />
        )}
        <Tabs
          style={{
            flex: "none",
          }}
          defaultActiveKey="noClaimed"
          activeLineMode="fixed"
          activeKey={alarmTab}
          className="orderTab"
          onChange={(v) => {
            setAlarmList([]);
            setAlarmTab(v);
          }}
        >
          {Array.from(RealtimeAlertStatusMap).map(([key, item]) => (
            <Tabs.Tab
              disabled={loading}
              title={item.label}
              key={key}
              style={{
                display: !RealtimeAlertStatusMap.has(alarmTab)
                  ? "none"
                  : "block",
              }}
            />
          ))}
          {Array.from(HistoryAlertStatusMap).map(([key, item]) => (
            <Tabs.Tab
              title={item.label}
              disabled={loading}
              key={key}
              style={{
                display: !HistoryAlertStatusMap.has(alarmTab)
                  ? "none"
                  : "block",
              }}
            />
          ))}
        </Tabs>
        <div
          ref={scrollRef}
          style={{
            flex: 1,
            height: "calc(100vh - 89px)",
            overflowY: "auto",
            background: "#f5f5f5",
          }}
          onScroll={onScroll}
        >
          <div className="work-order-item">
            <PlatFormAndDcShow
              platform={plat}
              dataCenter={dataCenter}
              isOrder={true}
            />
          </div>
          <div>
            {alarmList.map((v, index) => (
              <AlarmItem key={index + (v?.id || "")} alarm={v} />
            ))}
            <InfiniteScroll
              loadMore={loadMore}
              hasMore={hasMore}
              style={{ paddingTop: 4 }}
            >
              {loading ? (
                <div style={{ textAlign: "center" }}>
                  <DotLoading /> 加载中...
                </div>
              ) : (
                !hasMore && (
                  <div style={{ textAlign: "center" }}>
                    --- 我是有底线的 ---
                  </div>
                )
              )}
            </InfiniteScroll>
          </div>
        </div>
        <TabBar
          style={{
            backgroundColor: "#ffffff",
          }}
          onChange={(v) => {
            setAlarmList([]);
            if (v === "realtimeAlert") {
              setAlarmTab("noClaimed");
            } else if (v === "historyAlert") {
              setAlarmTab("autoRecovered");
            }
          }}
        >
          <TabBar.Item
            key={"realtimeAlert"}
            style={{
              opacity: loading ? 0.6 : 1,
            }}
            icon={
              <img
                src={
                  RealtimeAlertStatusMap.has(alarmTab)
                    ? "/images/realtimeAlertCurrent.png"
                    : "/images/realtimeAlert.png"
                }
                alt=""
                style={{
                  width: 24,
                  height: 24,
                }}
              />
            }
            title={"实时告警"}
          />
          <TabBar.Item
            key={"historyAlert"}
            style={{
              opacity: loading ? 0.6 : 1,
            }}
            icon={
              <img
                src={
                  HistoryAlertStatusMap.has(alarmTab)
                    ? "/images/historyAlertCurrent.png"
                    : "/images/historyAlert.png"
                }
                alt=""
                style={{
                  width: 24,
                  height: 24,
                }}
              />
            }
            title={"历史告警"}
          />
        </TabBar>
      </div>
    </PullToRefresh>
  );
};

const AlarmComponent: React.FC = () => {
  return (
    <KeepAlive name="AlarmList" when={() => true}>
      <AlarmList />
    </KeepAlive>
  );
};
export default AlarmComponent;
