import TabLayout from "@/layout/TabLayout";
import AlarmComponent from "@/pages/Alarm";
import DetailAlarm from "@/pages/Alarm/components/DetailAlarm";
import TransferWorkOrder from "@/pages/Alarm/components/TransferWorkOrder";
import Home from "@/pages/Home";
import JumpAlarmComponent from "@/pages/JumpAlarm";
import LoginComponent from "@/pages/Login";
import OrderComponent from "@/pages/Order";
import CreateOrderComponent from "@/pages/Order/components/CreateOrder";
import DetailOrderComponent from "@/pages/Order/components/DetailOrder";
import WorkOrderKanbanComponent from "@/pages/Order/components/Kanban";
import OrderOperation from "@/pages/Order/components/OrderOperation";
import NoPermisssion from "@/pages/permission/403";
import Profile from "@/pages/Profile";
import { Navigate } from "react-router-dom";

export default [
  {
    path: "/",
    element: <Navigate to="/home" />,
  },
  {
    path: "/",
    element: <TabLayout />,
    children: [
      { path: "home", element: <Home /> },
      { path: "profile", element: <Profile /> },
      // { path: "settings", element: <Settings /> },
    ],
  },
  {
    path: "/login",
    element: <LoginComponent />,
  },
  {
    path: "/home/order",
    element: <OrderComponent />,
  },
  {
    path: "/home/order/detail",
    element: <DetailOrderComponent />,
  },
  {
    path: "/home/order/kanban",
    element: <WorkOrderKanbanComponent />,
  },
  {
    path: "/home/order/operation",
    element: <OrderOperation />,
  },
  {
    path: "/home/order/create",
    element: <CreateOrderComponent />,
  },
  {
    path: "/home/alarm/",
    element: <AlarmComponent />,
  },
  {
    path: "/home/alarm/detail",
    element: <DetailAlarm />,
  },
  {
    path: "/home/alarm/transferWorkOrder",
    element: <TransferWorkOrder />,
  },
  {
    path: "/home/jumpAlarm",
    element: <JumpAlarmComponent />,
  },
  {
    path: "/403",
    element: <NoPermisssion />,
  },
];
