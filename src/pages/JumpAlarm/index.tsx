import ChinaSymbol from "@/components/ChinaSymbol";
import { usePageParams } from "@/hooks/usePageParams";
import { alertsEventList } from "@/services/ops/alerts";
import { useAlarmStore } from "@/store/alarmStore";
import { useUserStore } from "@/store/userStore";
import { ErrorColor, initFlatform, SuccessColor } from "@/utils/constants";
import { convertUTCToLocalTime } from "@/utils/dateUtils";
import {
  dataCenterGetFn,
  environmentData,
  platformGetFn,
  platformSetFn,
} from "@/utils/storage";
import { loginFn } from "@/utils/utils";
import { PullToRefresh } from "antd-mobile";
import { useEffect, useRef, useState } from "react";
import KeepAlive, { useActivate } from "react-activation";
import { useNavigate } from "react-router-dom";
import type { AlarmParamsType } from "../Alarm/components/DetailAlarm";
import { PlatFormAndDcShow } from "../Order/components/BasicInformation";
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

const alarmType: Record<string, string> = {
  log: "日志",
  metric: "指标",
};

const alertValueEnum: Record<number, { text: string; color: string }> = {
  0: { text: "紧急", color: ColorType.urgencyColor },
  1: { text: "严重", color: ColorType.criticalColor },
  2: { text: "主要", color: ColorType.majorColor },
  3: { text: "次要", color: ColorType.minorColor },
};
const alarmStateEnum: Record<number, { text: string; color: string }> = {
  0: { text: "未恢复", color: ErrorColor },
  1: { text: "系统自动恢复", color: SuccessColor },
  2: { text: "人工恢复", color: SuccessColor },
  3: { text: "工单关闭后恢复", color: SuccessColor },
};

const alertListStatus: Record<number, string> = {
  0: "未认领",
  1: "已认领，待转工单",
  2: "已认领，已转工单",
  3: "已认领，不转工单",
}; // 使用Map结构定义状态

const AlarmItem: React.FC<{ alarm: API.AlertEvent }> = ({ alarm }) => {
  const navigate = useNavigate();
  return (
    <div
      className="work-order-item"
      onClick={() =>
        navigate(`/home/alarm/detail`, {
          state: { alarmId: alarm.id } as AlarmParamsType,
        })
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

type AlarmAllParamsType = {
  dataCenterId?: string | undefined;
  alarmIds?: string | undefined;
  platform?: string | undefined;
};

const AlarmList: React.FC = () => {
  // const location = useLocation();
  const { user } = useUserStore();
  const alarmParams = usePageParams<AlarmAllParamsType>();
  const { needRefresh, setNeedRefresh } = useAlarmStore();
  const [alarmList, setAlarmList] = useState<API.AlertEvent[]>([]);
  const [loading, setLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);
  const scrollPos = useRef(0);

  const [dataCenter, setDataCenter] = useState<API.DataCenter>();
  const [plat, setPlat] = useState<string>("");
  const [dataCenterID, setDataCenterID] = useState<string>("");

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
    if (user?.dataCenters?.length) {
      const dcid = dataCenterGetFn();
      const data = user?.dataCenters?.find((v) => v.id === dcid);
      setDataCenter(data);
    }
  }, [user?.dataCenters]);

  useEffect(() => {
    const pf = alarmParams.platform
      ? alarmParams.platform
      : platformGetFn() || initFlatform;
    const data = environmentData.find((v) => v.value === pf)?.label;
    setPlat(data || "");
  }, [alarmParams?.platform]);

  // 加载更多数据
  const loadMore = async () => {
    if (!dataCenterID) {
      return;
    }
    if (loading) return;
    setLoading(true);

    try {
      const res = await alertsEventList(
        {
          current: 1,
          pageSize: 20,
          ids: alarmParams.alarmIds,
        },
        {
          headers: {
            "X-Data-Center-ID": dataCenterID || "",
          },
        }
      );
      // res.data 的具体类型可能包含 list，显式断言为包含 list 的类型以通过编译检查
      const list =
        (res.data as { list?: API.AlertEvent[] } | undefined)?.list || [];
      setAlarmList(list);
      setLoading(false);
      // eslint-disable-next-line @typescript-eslint/no-unused-vars
    } catch (err) {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (dataCenterID) {
      loadMore();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [dataCenterID]);

  useEffect(() => {}, []);

  useEffect(() => {
    if (needRefresh) {
      loadMore(); // 自动刷新列表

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
        await loadMore();
      }}
    >
      <div
        style={{
          height: "100vh",
        }}
      >
        <div
          ref={scrollRef}
          style={{
            flex: 1,
            height: "calc(100vh)",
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
          </div>
        </div>
      </div>
    </PullToRefresh>
  );
};

const JumpAlarmComponent: React.FC = () => {
  return (
    <KeepAlive name="jumpAlarmList" when={() => true}>
      <AlarmList />
    </KeepAlive>
  );
};
export default JumpAlarmComponent;
