// src/app.tsx
import React, { useEffect, useMemo, useState } from "react";
import { useLocation, useNavigate, useRoutes } from "react-router-dom";
import { appLogger } from "./lib/logger";
import routes from "./router";
import { mgmtLogin, mgmtUserCurrentGet } from "./services/ops/mgmt";
import { useUserStore } from "./store/userStore";
import { getLoginCode } from "./utils/auth";

const App: React.FC = () => {
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();
  const element = useRoutes(routes);
  const { user, setUser } = useUserStore();
  const location = useLocation();

  const logger = useMemo(() => appLogger.withPrefix("App"), []);

  // 处理特殊的 platform 参数，跳过登录流程，防止卡在登录页
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const platform = params.get("platform");
    if (platform?.length) {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    const initLogin = async () => {
      try {
        const token = user?.id;
        logger.info("检测到是否已登录:", Boolean(token));

        // ✅ 已登录用户，直接放行
        if (token) {
          setLoading(false);
          return;
        }

        // ✅ 未登录，开始飞书登录流程
        const code = await getLoginCode();
        if (!code) {
          logger.warn("未获取到飞书授权码，跳转登录页");
          navigate("/login", { replace: true });
          setLoading(false);
          return;
        }

        sessionStorage.setItem("loginCode", String(code));
        logger.info("获取到授权码:", code);

        const appId = import.meta.env.VITE_FEISHU_APP_ID;

        // ✅ 调用后端登录接口
        await mgmtLogin({
          authCode: String(code),
          authType: "lark",
          state: appId,
        });

        // ✅ 再获取当前用户信息
        const current = await mgmtUserCurrentGet();
        const data = current.data as unknown as API.User;
        setUser(data);
        if (!localStorage.getItem("dataCenterId")) {
          const dataCenterId = data.dataCenters?.[0]?.id || "";
          localStorage.setItem("dataCenterId", dataCenterId);
        }

        logger.info("飞书自动登录成功:", current.data);
      } catch (err) {
        logger.error("登录流程出错:", err);
        navigate("/login", { replace: true });
      } finally {
        setLoading(false);
      }
    };

    initLogin();
  }, [navigate, location.pathname, logger, setUser, user?.id]);

  // ✅ 页面加载状态
  if (loading) {
    return <div style={{ padding: 40, textAlign: "center" }}>登录中...</div>;
  }

  return <>{element}</>;
};

export default App;
