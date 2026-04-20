import PlatformAndDataCenter from "@/components/PlatformAndDataCenter";
import { useUserStore } from "@/store/userStore";
import { getEnv } from "@/utils/env";
import { clearCacheFn, loginFn } from "@/utils/utils";
import { Avatar, Button, List, Toast } from "antd-mobile";
import React from "react";
import { useNavigate } from "react-router-dom";
import "./index.less";
import LongPress from "@/components/LongPress";
import { platformSetFn } from "@/utils/storage";
import { mgmtLogout } from "@/services/ops/mgmt";

const Profile: React.FC = () => {
  const navigate = useNavigate();
  const { user, clearUser } = useUserStore();

  const handleLogout = async () => {
    await mgmtLogout();
    clearUser();
    Toast.show({ icon: "success", content: "已退出登录" });
    navigate("/login");
  };

  if (!user) {
    return (
      <div className="profile-empty">
        <p>您还未登录</p>
        <Button color="primary" onClick={() => navigate("/login")}>
          去登录
        </Button>
      </div>
    );
  }

  return (
    <div className="profile-page">
      <div className="profile-card">
        <Avatar
          src={"https://via.placeholder.com/80"}
          style={{ "--size": "66px" }}
        />
        <div className="profile-info">
          <LongPress
            onLongPress={async () => {
              clearCacheFn();
              platformSetFn("lxkj");
              await loginFn();
              window.location.reload();
            }}
            children={
              <div style={{ fontSize: 22 }}>{user?.name || "未命名用户"}</div>
            }
          />
          <p style={{ fontSize: 14 }}>ID: {user?.id || "未知"}</p>
        </div>
      </div>
      <PlatformAndDataCenter />
      <List header="账户设置" className="profile-list">
        {/* <List.Item onClick={() => navigate("/settings")}>设置</List.Item> */}
        <List.Item onClick={() => Toast.show("功能开发中")}>关于我们</List.Item>
      </List>
      <Button
        size="small"
        style={{
          color: "#999",
          border: "none",
          background: "none",
          display: "flex",
          boxShadow: "none",
          padding: "0 8px",
          justifyContent: "flex-end",
          fontSize: 12,
        }}
        onClick={async () => {
          clearCacheFn();
          await loginFn();
        }}
      >
        清理缓存
      </Button>
      <div className="profile-footer" hidden={getEnv() !== "h5"}>
        <Button block color="danger" onClick={handleLogout}>
          退出登录
        </Button>
      </div>
    </div>
  );
};

export default Profile;
