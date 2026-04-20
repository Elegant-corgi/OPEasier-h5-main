import "antd-mobile/es/global";
import { AliveScope } from "react-activation";
import { createRoot } from "react-dom/client";
import { HashRouter } from "react-router-dom";
import App from "./App.tsx";
import "./global.less";

createRoot(document.getElementById("root")!).render(
  // TODO 正式环境需打开
  // <StrictMode>
  <HashRouter>
    <AliveScope>
      <App />
    </AliveScope>
  </HashRouter>
  // </StrictMode>
);
