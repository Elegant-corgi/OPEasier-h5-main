import { configGetPlatform } from "@/services/ops/config";
import { mgmtLogin, mgmtUserCurrentGet } from "@/services/ops/mgmt";
import { useUserStore } from "@/store/userStore";
import { Button, Form, Input } from "antd-mobile";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

const LoginComponent: React.FC = () => {
  const [form] = Form.useForm();
  const { setUser } = useUserStore();
  const navigate = useNavigate();
  const [platformData, setPlatformData] = useState<API.Platform>();

  const onSubmit = async () => {
    const values = form.getFieldsValue();
    await mgmtLogin({ ...values, authType: "account" });
    const current = await mgmtUserCurrentGet();
    const data = current.data as unknown as API.User;
    setUser(data);
    if (!localStorage.getItem("dataCenterId")) {
      const dataCenterId = data.dataCenters?.[0]?.id || "";
      localStorage.setItem("dataCenterId", dataCenterId);
    }

    navigate("/home");
  };

  useEffect(() => {
    configGetPlatform().then((res) => {
      setPlatformData(res.data as API.Platform);
    });
  }, []);

  return (
    <div
      style={{
        backgroundColor: "#ffffff",
        width: "100%",
        height: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <Form
        layout="horizontal"
        form={form}
        footer={
          <div style={{ position: "relative" }}>
            <Button
              block
              type="submit"
              color="primary"
              size="large"
              style={{ width: "100%" }}
              onClick={onSubmit}
            >
              提交
            </Button>
            <Button
              size="small"
              style={{
                position: "absolute",
                right: 0,
                bottom: -32,
                color: "#999",
                border: "none",
                background: "none",
                boxShadow: "none",
                padding: "0 8px",
                fontSize: 12,
              }}
              onClick={() => {
                localStorage.clear();
                sessionStorage.clear();
                window.location.href = "/#/home";
              }}
            >
              清理缓存
            </Button>
          </div>
        }
      >
        <div
          style={{
            width: "100%",
            textAlign: "center",
            marginBottom: 24,
            fontSize: 24,
          }}
        >
          {platformData?.productDisplayName}
        </div>
        <Form.Item
          name="userName"
          label="账号"
          rules={[{ required: true, message: "账号不能为空" }]}
        >
          <Input placeholder="请输入账号" />
        </Form.Item>
        <Form.Item
          label="密码"
          name="password"
          rules={[{ required: true, message: "密码不能为空" }]}
        >
          <Input placeholder="请输入密码" clearable type="password" />
        </Form.Item>
      </Form>
    </div>
  );
};

export default LoginComponent;
