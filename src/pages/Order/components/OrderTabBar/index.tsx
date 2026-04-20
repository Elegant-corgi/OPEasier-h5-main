import { TabBar, type TabBarItemProps } from "antd-mobile";
import { AppOutline } from "antd-mobile-icons";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

const eventDescriptions: Record<string, string> = {
  Comment: "comment.svg", //"评论",

  Submit: "submit.svg", //"提交工单",
  Update: "update.svg", //  "更新工单",
  Withdraw: "withdraw.svg", // "撤回工单",
  Cancel: "cancel.svg", // "取消工单",

  ApproveInitial: "passedReview.svg", //"通过初审",
  DenyInitial: "veto.svg", // "否决初审",
  RejectInitial: "refuse.svg", //"拒绝初审",
  Reassign: "assign.svg", // "重新指派",

  Hold: "hangup.svg", // "挂起工单",
  Resume: "recover.svg", // "恢复工单",
  RequestSLAChange: "orderChange.svg", // "请求SLA变更",
  ApproveSLAChange: "orderChange.svg", // "批准SLA变更",
  RejectSLAChange: "orderChange.svg", // "拒绝SLA变更",
  CancelSLAChange: "orderChange.svg", // "取消SLA变更",

  SubmitFinal: "finalSubmission.svg", //"提交最终审批",
  ApproveFinal: "pass.svg", // "通过最终审批",
  RejectFinal: "refuse.svg", //"拒绝最终审批",

  Reopen: "reopen.svg", // "重新打开工单",
  Archive: "archive.svg", // "归档工单",
};

export type TabItemType = TabBarItemProps & {
  key: React.Key;
  data: API.Action;
};

const OrderTabBar: React.FC<{
  orderID: string | undefined;
  workorderData: API.WorkOrder | undefined;
}> = ({ workorderData, orderID }) => {
  const navigate = useNavigate();
  const [tabList, setTabList] = useState<TabItemType[]>([]);

  useEffect(() => {
    if (workorderData?.action?.length) {
      const tab: TabItemType[] = workorderData?.action.map((a, i) => {
        const url: string = eventDescriptions[a?.event || "comment.svg"];
        const image = eventDescriptions[a?.event || ""]?.length ? (
          "/images/" + url
        ) : (
          <AppOutline />
        );
        return {
          title: a.description,
          image,
          key: a.event || i,
          icon: image,
          data: a as API.Action,
        } as TabItemType;
      });
      setTabList(tab);
    }
  }, [workorderData?.action]);
  return (
    <TabBar
      style={{
        backgroundColor: "#ffffff",
        display: tabList.length ? undefined : "none",
      }}
      activeKey=""
    >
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
          onClick={() => {
            if (item.key === "Update") {
              // 更新工单 - 跳转到 CreateOrder 并传入工单数据
              navigate("/home/order/create", {
                state: { workorderData, orderID, isEdit: true },
              });
            } else {
              navigate("/home/order/operation", {
                state: {
                  ...item.data,
                  orderID,
                  workorderData,
                },
              });
            }
          }}
        />
      ))}
    </TabBar>
  );
};
export default OrderTabBar;
