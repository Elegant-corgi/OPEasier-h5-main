import { TabBar } from "antd-mobile";
import { AppOutline, UserOutline } from "antd-mobile-icons";
import { Outlet, useLocation, useNavigate } from "react-router-dom";

export default function TabLayout() {
  const navigate = useNavigate();
  const location = useLocation();

  const tabs = [
    { key: "/home", title: "首页", icon: <AppOutline /> },
    { key: "/profile", title: "我的", icon: <UserOutline /> },
    // { key: "/settings", title: "设置", icon: <SetOutline /> },
  ];

  const setRouteActive = (key: string) => {
    navigate(key);
  };

  return (
    <div className="tab-layout">
      <div className="content">
        <Outlet />
      </div>
      <TabBar
        activeKey={location.pathname}
        onChange={setRouteActive}
        style={{ backgroundColor: "#ffffff" }}
      >
        {tabs.map((item) => (
          <TabBar.Item key={item.key} icon={item.icon} title={item.title} />
        ))}
      </TabBar>
    </div>
  );
}
