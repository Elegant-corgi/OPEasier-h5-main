import { usePageParams } from "@/hooks/usePageParams";
import { workOrderDetailGet } from "@/services/ops/workOrder";
import { platformGetFn, platformSetFn } from "@/utils/storage";
import { loginFn } from "@/utils/utils";
import { Tabs, Toast } from "antd-mobile";
import { useEffect, useState } from "react";
import BasicInformation from "../BasicInformation";
import ChangeRecord from "../ChangeRecord";
import OrderTabBar from "../OrderTabBar";
import "./index.less";

export type ParamsType = {
  orderId: string;
  dataCenterId?: string;
  platform?: string;
};

const DetailOrderComponent: React.FC = () => {
  const orderParams = usePageParams<ParamsType>();
  const [workorderData, setWorkorderData] = useState<API.WorkOrder>();
  const [refresh, setRefresh] = useState<number>(0);
  const [dataCenterID, setDataCenterID] = useState<string>("");
  const [activeTab, setActiveTab] = useState("info");

  const refreshFn = () => {
    setRefresh((v) => v + 1);
  };

  // 处理平台切换问题
  useEffect(() => {
    const platform = orderParams?.platform || "";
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
  }, [orderParams?.platform]);

  useEffect(() => {
    if (orderParams.dataCenterId) {
      localStorage.setItem("dataCenterId", orderParams.dataCenterId);
      setDataCenterID(orderParams.dataCenterId);
    } else {
      setDataCenterID(localStorage.getItem("dataCenterId") || "");
    }
  }, [orderParams?.dataCenterId]);

  // 获取工单基础信息
  useEffect(() => {
    if (!orderParams.orderId || !dataCenterID) {
      return;
    }
    Toast.show({
      icon: "loading",
      content: "加载中…",
      duration: 0,
    });
    workOrderDetailGet(
      {
        id: orderParams.orderId,
        withEvents: false,
      },
      {
        "X-Dc-Id": dataCenterID,
      }
    )
      .then((res) => {
        setWorkorderData(res.data as unknown as API.WorkOrder);
        Toast.clear();
      })
      .catch((err) => {
        Toast.show({
          icon: "fail",
          content: err.message || "加载失败",
        });
      });
  }, [orderParams?.orderId, refresh, dataCenterID]);

  return (
    <div>
      <div>
        <Tabs
          className="orderTab"
          style={{
            height: "calc(100vh - 63px)",
            marginBottom: 14,
          }}
          onChange={setActiveTab}
          activeKey={activeTab}
        >
          <Tabs.Tab
            title="基础信息"
            key="info"
            className="tabsevs"
            style={{ backgroundColor: "#ffffff" }}
          >
            <BasicInformation
              refreshFn={refreshFn}
              platform={
                orderParams?.platform
                  ? orderParams?.platform
                  : platformGetFn() || ""
              }
              order={workorderData}
              dataCenterID={dataCenterID}
            />
          </Tabs.Tab>
          <Tabs.Tab
            title="处理记录"
            key="record"
            style={{ backgroundColor: "#ffffff" }}
          >
            {/* 当Tab激活时，渲染ChangeRecord组件，利用key确保每次都重新加载 */}
            {activeTab === "record" && (
              <ChangeRecord key={Date.now()} order={workorderData} />
            )}
          </Tabs.Tab>
        </Tabs>
        <OrderTabBar
          workorderData={workorderData}
          orderID={workorderData?.id}
        />
      </div>
    </div>
  );
};
export default DetailOrderComponent;
