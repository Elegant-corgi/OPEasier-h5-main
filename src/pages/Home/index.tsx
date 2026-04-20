import PlatformAndDataCenter from "@/components/PlatformAndDataCenter";
import { useUserStore } from "@/store/userStore";
import { Button, Grid } from "antd-mobile";
import { useNavigate } from "react-router-dom";
import "./style.less";

const Home: React.FC = () => {
  const { user } = useUserStore();
  const navigate = useNavigate();

  return (
    <div className="home-page">
      <h1 className="title center">欢迎使用</h1>
      <div style={{ margin: 12 }}>
        <PlatformAndDataCenter />
      </div>
      <Button
        style={{
          display: user?.name ? "none" : undefined,
        }}
        onClick={() => {
          navigate("/login");
        }}
      >
        登录
      </Button>
      <Grid
        columns={4}
        gap={8}
        className="center"
        style={{
          backgroundColor: "#ffffff",
          margin: 12,
          borderRadius: 10,
          paddingTop: 12,
          paddingBottom: 12,
          minHeight: 200,
        }}
      >
        <Grid.Item
          onClick={() => {
            navigate("/home/order");
          }}
        >
          <div>
            <img
              src="/images/order.png"
              alt="order"
              style={{
                width: 50,
                height: 50,
                objectFit: "contain",
                borderRadius: 10,
              }}
            />
          </div>
          <div>工单</div>
        </Grid.Item>
        <Grid.Item
          onClick={() => {
            navigate("/home/alarm");
          }}
        >
          <div>
            <img
              src="/images/alarm.png"
              alt="order"
              style={{
                width: 50,
                height: 50,
                objectFit: "contain",
                borderRadius: 10,
              }}
            />
          </div>
          <div>告警</div>
        </Grid.Item>
      </Grid>
    </div>
  );
};

export default Home;
