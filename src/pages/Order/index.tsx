import ChinaSymbol from "@/components/ChinaSymbol";
import { usePageParams } from "@/hooks/usePageParams";
import { mgmtUserCurrentGet } from "@/services/ops/mgmt";
import {
  workOrderListGet,
  workOrderTypeListGet,
} from "@/services/ops/workOrder";
import { useOrderStore } from "@/store/orderStore";
import { useUserStore } from "@/store/userStore";
import { initFlatform } from "@/utils/constants";
import {
  convertDateTime,
  convertUTCToLocalTime,
  getSLARenderColor,
} from "@/utils/dateUtils";
import {
  dataCenterGetFn,
  environmentData,
  platformGetFn,
} from "@/utils/storage";
import { formatResult } from "@/utils/utils";
import {
  DotLoading,
  InfiniteScroll,
  Popup,
  PullToRefresh,
  SearchBar,
  TabBar,
  Tabs,
  type SearchBarRef,
} from "antd-mobile";
import { CloseCircleOutline, FilterOutline } from "antd-mobile-icons";
import dayjs from "dayjs";
import React, { useEffect, useRef, useState } from "react";
import KeepAlive, { useActivate } from "react-activation";
import { useNavigate } from "react-router-dom";
import { PlatFormAndDcShow } from "./components/BasicInformation";
import type { ParamsType } from "./components/DetailOrder";
import "./index.less";

// eslint-disable-next-line react-refresh/only-export-components
export const WORK_ORDER_STATES = {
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
  ["InProgress.Working"]: {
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

const SlaDeadline: React.FC<{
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

const orderLabel: React.CSSProperties = {
  fontSize: 12,
};

const orderValue: React.CSSProperties = {
  fontSize: 12,
};

const WorkOrderItem: React.FC<{ order: API.WorkOrder }> = ({ order }) => {
  const navigate = useNavigate();
  return (
    <div
      className="work-order-item"
      onClick={() =>
        navigate(
          `/home/order/detail?orderId=${encodeURIComponent(order.id || "")}`,
        )
      }
    >
      <div className="work-order-header">
        <div className="work-order-id" style={{ fontSize: 14 }}>
          {order?.orderID}
        </div>
        <div className="work-order-date" style={{ fontSize: 12 }}>
          {convertUTCToLocalTime(order?.createdAt || "")}
        </div>
      </div>

      <div className="work-order-detail">
        <div className="work-order-label" style={orderLabel}>
          标题:
        </div>
        <div className="work-order-value" style={orderValue}>
          {order.title}
        </div>
      </div>

      <div className="work-order-detail">
        <div className="work-order-label" style={orderLabel}>
          类型:
        </div>
        <div className="work-order-value" style={orderValue}>
          {order?.workOrderType?.name}
        </div>
      </div>

      <div className="work-order-detail">
        <div className="work-order-label" style={orderLabel}>
          截止:
        </div>
        <div className="work-order-value sla-time" style={orderValue}>
          <SlaDeadline
            slaDeadline={order?.slaDeadline || ""}
            currentState={order?.currentState || ""}
          />
        </div>
      </div>

      <div className="work-order-header">
        <div className="work-order-id">
          <div className="work-order-detail">
            <div className="work-order-label" style={orderLabel}>
              状态:
            </div>
            <div className="work-order-value status-badge" style={orderValue}>
              {stateValueEnum?.[order?.currentState || ""] && (
                <ChinaSymbol
                  text={stateValueEnum?.[order?.currentState || ""]?.text || ""}
                  sunColor={stateValueEnum?.[order?.currentState || ""]?.status}
                />
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const OrderList: React.FC = () => {
  const navigate = useNavigate();
  // const location = useLocation();
  const { setUser } = useUserStore();
  const { needRefresh, setNeedRefresh } = useOrderStore();
  const [userData, setUserData] = useState<API.User>();
  const searchRef = useRef<SearchBarRef>(null);
  const [orderTab, setOrderTab] = useState<string>("1");
  const [myOrderTab, setMyOrderTab] = useState<"my" | "cc">("my");
  const [order, setOrder] = useState<API.WorkOrder[]>([]);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);
  const [loading, setLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);
  const scrollPos = useRef(0);

  const tabSet = new Set(["1", "2"]);

  const [dataCenter, setDataCenter] = useState<API.DataCenter>();
  const [plat, setPlat] = useState<string>("");
  const orderParams = usePageParams<ParamsType>();

  const [searchData, setSearchData] = useState<string>("");
  const [refresh, setRefresh] = useState<number>(0);

  // 筛选状态
  const [filterState, setFilterState] = useState<string>("");
  const [filterTypeId, setFilterTypeId] = useState<string>("");
  const [workOrderTypes, setWorkOrderTypes] = useState<API.WorkOrderType[]>([]);
  const [filterPopupVisible, setFilterPopupVisible] = useState(false);
  const [filterTab, setFilterTab] = useState<"state" | "type">("state");

  const refreshFn = () => {
    setRefresh((v) => v + 1);
  };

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

  // 获取工单类型列表
  useEffect(() => {
    workOrderTypeListGet({ current: 1, pageSize: 100 }).then((res) => {
      const types = formatResult(res as unknown as API.ResponseResult)
        .data as API.WorkOrderType[];
      setWorkOrderTypes(types || []);
    });
  }, []);

  // 加载更多数据
  const loadMore = async (reset = false) => {
    if (loading) return;
    if (!dataCenterGetFn()?.length) {
      return;
    }
    setLoading(true);
    const current = reset ? 1 : page;

    const view =
      orderTab === "my"
        ? myOrderTab
        : tabSet.has(orderTab)
          ? undefined
          : orderTab;
    const isStared = orderTab === "2" ? true : undefined;

    try {
      /** 视角，my 我的，approval 待审批， todo待办，cc 抄送我的 */
      // view?: string;
      const res = await workOrderListGet({
        current,
        pageSize: 20,
        view: view,
        isStared: isStared,
        fuzzyQueryStr: searchData.length ? searchData : undefined,
        currentState: filterState || undefined,
        workOrderTypeId: filterTypeId || undefined,
      });
      const list: API.WorkOrder[] =
        formatResult(res as unknown as API.ResponseResult).data || [];

      if (reset) {
        setOrder(list);
        setPage(2);
      } else {
        setOrder((prev) => [...prev, ...list]);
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

  useEffect(() => {
    if (needRefresh) {
      loadMore(true); // 自动刷新列表

      // 暂不错处理
      // 自动刷新后滚动到顶部（关键代码）
      // scrollPos.current = 0;
      // if (scrollRef.current) {
      //   scrollRef.current.scrollTop = 0;
      // }
      setNeedRefresh(false);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [needRefresh]);

  // 切换tab
  useEffect(() => {
    if (!orderTab) {
      return;
    }

    loadMore(true);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [orderTab]);

  useEffect(() => {
    if (orderTab !== "my") {
      return;
    }

    loadMore(true);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [myOrderTab]);

  useEffect(() => {
    if (!refresh) {
      return;
    }
    loadMore(true);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [refresh]);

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

  const tabs = [
    {
      key: "create",
      title: "创建",
      icon: "/images/createOrder.svg",
      onClick: () => {
        navigate("/home/order/create");
      },
    },
  ];

  return (
    <PullToRefresh
      onRefresh={async () => {
        await loadMore(true);
      }}
    >
      <div
        style={{
          height: "100vh",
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
        <div
          style={{
            padding: "2px 10px",
            backgroundColor: "#ffffff",
            position: "relative",
          }}
        >
          <SearchBar
            ref={searchRef}
            placeholder="请输入SN、编号、标题"
            onSearch={(val) => {
              setSearchData(val);
              refreshFn();
            }}
            onClear={() => {
              setSearchData("");
              refreshFn();
            }}
          />
          {/* 筛选按钮 */}
          <div
            onClick={() => {
              navigate("/home/order/kanban");
            }}
            style={{
              position: "absolute",
              right: 94,
              top: "50%",
              transform: "translateY(-50%)",
              display: "flex",
              alignItems: "center",
              gap: 4,
              padding: "6px 12px",
              backgroundColor: "#f5f5f5",
              borderRadius: 16,
              cursor: "pointer",
              fontSize: 13,
              color: "#3b82f6",
              fontWeight: 500,
            }}
          >
            <span>统计</span>
          </div>
          <div
            onClick={() => setFilterPopupVisible(true)}
            style={{
              position: "absolute",
              right: 20,
              top: "50%",
              transform: "translateY(-50%)",
              display: "flex",
              alignItems: "center",
              gap: 4,
              padding: "6px 12px",
              backgroundColor: "#f5f5f5",
              borderRadius: 16,
              cursor: "pointer",
              fontSize: 13,
              color: "#666",
            }}
          >
            <FilterOutline fontSize={14} />
            <span>筛选</span>
            {(filterState || filterTypeId) && (
              <span
                style={{
                  marginLeft: 2,
                  padding: "0 6px",
                  backgroundColor: "#ff4d4f",
                  color: "#fff",
                  borderRadius: 8,
                  fontSize: 11,
                }}
              >
                {filterState && filterTypeId ? "2" : "1"}
              </span>
            )}
          </div>
        </div>
        {/* 已选筛选条件标签 */}
        {(filterState || filterTypeId) && (
          <div
            style={{
              padding: "8px 12px",
              backgroundColor: "#fff",
              borderBottom: "1px solid #f0f0f0",
              display: "flex",
              flexWrap: "wrap",
              gap: 8,
              alignItems: "center",
            }}
          >
            {filterState && (
              <div
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 4,
                  padding: "4px 10px",
                  backgroundColor: "#e6f7ff",
                  color: "#1677ff",
                  borderRadius: 16,
                  fontSize: 13,
                }}
              >
                <span>
                  状态: {stateValueEnum[filterState]?.text || filterState}
                </span>
                <CloseCircleOutline
                  fontSize={14}
                  onClick={() => {
                    setFilterState("");
                    refreshFn();
                  }}
                  style={{ cursor: "pointer" }}
                />
              </div>
            )}
            {filterTypeId && (
              <div
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 4,
                  padding: "4px 10px",
                  backgroundColor: "#e6f7ff",
                  color: "#1677ff",
                  borderRadius: 16,
                  fontSize: 13,
                }}
              >
                <span>
                  类型:{" "}
                  {workOrderTypes.find((t) => t.id === filterTypeId)?.name ||
                    ""}
                </span>
                <CloseCircleOutline
                  fontSize={14}
                  onClick={() => {
                    setFilterTypeId("");
                    refreshFn();
                  }}
                  style={{ cursor: "pointer" }}
                />
              </div>
            )}
          </div>
        )}
        {/* 筛选弹窗 */}
        <Popup
          visible={filterPopupVisible}
          onMaskClick={() => setFilterPopupVisible(false)}
          position="bottom"
          bodyStyle={{
            borderTopLeftRadius: 12,
            borderTopRightRadius: 12,
            padding: 0,
          }}
        >
          <div style={{ padding: "16px" }}>
            {/* 筛选分类 Tab */}
            <div
              style={{
                display: "flex",
                borderBottom: "1px solid #f0f0f0",
                marginBottom: 16,
              }}
            >
              <div
                onClick={() => setFilterTab("state")}
                style={{
                  flex: 1,
                  textAlign: "center",
                  padding: "12px 0",
                  fontSize: 14,
                  color: filterTab === "state" ? "#1677ff" : "#666",
                  borderBottom:
                    filterTab === "state" ? "2px solid #1677ff" : "none",
                  cursor: "pointer",
                }}
              >
                工单状态
              </div>
              <div
                onClick={() => setFilterTab("type")}
                style={{
                  flex: 1,
                  textAlign: "center",
                  padding: "12px 0",
                  fontSize: 14,
                  color: filterTab === "type" ? "#1677ff" : "#666",
                  borderBottom:
                    filterTab === "type" ? "2px solid #1677ff" : "none",
                  cursor: "pointer",
                }}
              >
                工单类型
              </div>
            </div>

            {/* 状态选项 */}
            {filterTab === "state" && (
              <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                <div
                  onClick={() => {
                    setFilterState("");
                    setFilterPopupVisible(false);
                    refreshFn();
                  }}
                  style={{
                    padding: "12px 16px",
                    backgroundColor: !filterState ? "#e6f7ff" : "transparent",
                    borderRadius: 8,
                    cursor: "pointer",
                    fontSize: 14,
                    color: !filterState ? "#1677ff" : "#333",
                  }}
                >
                  全部
                </div>
                {Object.entries(stateValueEnum).map(([key, value]) => (
                  <div
                    key={key}
                    onClick={() => {
                      setFilterState(key);
                      setFilterPopupVisible(false);
                      refreshFn();
                    }}
                    style={{
                      padding: "12px 16px",
                      backgroundColor:
                        filterState === key ? "#e6f7ff" : "transparent",
                      borderRadius: 8,
                      cursor: "pointer",
                      fontSize: 14,
                      color: filterState === key ? "#1677ff" : "#333",
                    }}
                  >
                    {value.text}
                  </div>
                ))}
              </div>
            )}

            {/* 类型选项 */}
            {filterTab === "type" && (
              <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                <div
                  onClick={() => {
                    setFilterTypeId("");
                    setFilterPopupVisible(false);
                    refreshFn();
                  }}
                  style={{
                    padding: "12px 16px",
                    backgroundColor: !filterTypeId ? "#e6f7ff" : "transparent",
                    borderRadius: 8,
                    cursor: "pointer",
                    fontSize: 14,
                    color: !filterTypeId ? "#1677ff" : "#333",
                  }}
                >
                  全部
                </div>
                {workOrderTypes.map((type) => (
                  <div
                    key={type.id}
                    onClick={() => {
                      setFilterTypeId(type.id || "");
                      setFilterPopupVisible(false);
                      refreshFn();
                    }}
                    style={{
                      padding: "12px 16px",
                      backgroundColor:
                        filterTypeId === type.id ? "#e6f7ff" : "transparent",
                      borderRadius: 8,
                      cursor: "pointer",
                      fontSize: 14,
                      color: filterTypeId === type.id ? "#1677ff" : "#333",
                    }}
                  >
                    {type.name}
                  </div>
                ))}
              </div>
            )}
          </div>
        </Popup>
        <Tabs
          style={{
            flex: "none",
          }}
          defaultActiveKey="1"
          activeLineMode="fixed"
          className="orderTab"
          onChange={(v) => {
            setOrder([]);
            setOrderTab(v);
          }}
        >
          <Tabs.Tab title="全部" key="1" disabled={loading} />
          <Tabs.Tab title="待办" key="todo" disabled={loading} />
          <Tabs.Tab
            title="审批"
            disabled={loading}
            style={{
              display: userData?.roles.find(
                (v) => v.roleKey === "workorder_admin",
              )?.id
                ? undefined
                : "none",
            }}
            key="approval"
          />
          <Tabs.Tab title="我的" key="my" disabled={loading} />
          <Tabs.Tab title="关注" key="2" disabled={loading} />
        </Tabs>
        {orderTab === "my" && (
          <div
            style={{
              padding: "4px 12px 0",
              backgroundColor: "#fff",
              borderBottom: "1px solid #f0f0f0",
              boxShadow: "0 1px 2px rgba(0, 0, 0, 0.04)",
            }}
          >
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gap: 6,
                padding: 3,
                backgroundColor: "#f5f5f5",
                borderRadius: 10,
                marginBottom: 8,
              }}
            >
              {[
                { key: "my", title: "我创建的" },
                { key: "cc", title: "抄送我的" },
              ].map((item) => {
                const active = myOrderTab === item.key;
                return (
                  <div
                    key={item.key}
                    onClick={() => {
                      if (loading || myOrderTab === item.key) {
                        return;
                      }
                      setOrder([]);
                      setMyOrderTab(item.key as "my" | "cc");
                    }}
                    style={{
                      textAlign: "center",
                      padding: "8px 10px",
                      borderRadius: 8,
                      fontSize: 13,
                      fontWeight: active ? 500 : 400,
                      color: active ? "#1677ff" : "#666",
                      backgroundColor: active ? "#ffffff" : "transparent",
                      boxShadow: active
                        ? "0 1px 4px rgba(22, 119, 255, 0.12)"
                        : "none",
                      cursor: loading ? "not-allowed" : "pointer",
                      transition: "all 0.2s ease",
                    }}
                  >
                    {item.title}
                  </div>
                );
              })}
            </div>
          </div>
        )}
        <div
          ref={scrollRef}
          style={{
            flex: 1,
            height:
              orderTab !== "my"
                ? "calc(100vh - 76px)"
                : "calc(100vh - 182px)",
            overflowY: "auto",
            background: "#f7f8fa",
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
            {order.map((v, index) => (
              <WorkOrderItem key={index + (v?.id || "")} order={v} />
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
            display: orderTab !== "my" ? "none" : undefined,
          }}
        >
          {tabs.map((item) => (
            <TabBar.Item
              style={{ color: "#000000" }}
              key={item.key}
              icon={
                <img src={item.icon} alt="" style={{ width: 24, height: 24 }} />
              }
              title={item.title}
              onClick={item.onClick}
            />
          ))}
        </TabBar>
      </div>
    </PullToRefresh>
  );
};

const OrderComponent: React.FC = () => {
  return (
    <KeepAlive name="OrderList" when={() => true}>
      <OrderList />
    </KeepAlive>
  );
};

export default OrderComponent;
