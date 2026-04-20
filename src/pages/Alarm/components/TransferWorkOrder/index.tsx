import {
  alertsEventConvertWorkorder,
  alertsEventNotconvertWorkorder,
} from "@/services/ops/alerts";
import { workOrderTypeListGet } from "@/services/ops/workOrder";
import { useAlarmStore } from "@/store/alarmStore";
import { formatResult } from "@/utils/utils";
import {
  Button,
  Form,
  NavBar,
  Picker,
  Switch,
  TextArea,
  type DatePickerRef,
} from "antd-mobile";
import type { PickerColumnItem } from "antd-mobile/es/components/picker";
import { useEffect, useState, type RefObject } from "react";
import { useLocation, useNavigate } from "react-router-dom";

const TransferWorkOrder: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const locationData = location.state as API.AlertEvent;
  const [form] = Form.useForm();
  const { setNeedRefresh } = useAlarmStore();
  const [isOrder, setIsOrder] = useState<boolean>(true);

  const [orderTypeData, setOrderTypeData] = useState<PickerColumnItem[]>([]);

  // 工单类型
  useEffect(() => {
    workOrderTypeListGet({
      current: 1,
      pageSize: 500,
    }).then((res) => {
      const payload = formatResult(res as unknown as API.ResponseResult)
        .data as API.WorkOrderType[];
      const columns = payload.map((item) => ({
        label: item.name || "",
        value: item.id || "",
      }));
      setOrderTypeData(columns);
    });
  }, []);

  return (
    <div style={{ display: "flex", flexDirection: "column", height: "100%" }}>
      <NavBar
        onBack={() => {
          navigate(-1);
        }}
      >
        {"转工单 - " + (locationData?.name || "")}
      </NavBar>
      <div
        style={{
          height: "calc(100vh - 50px)",
          flex: 1,
          overflowY: "auto",
        }}
      >
        <Form
          name="form"
          layout="horizontal"
          onFinish={() => {}}
          form={form}
          style={{
            backgroundColor: "#ffffff",
          }}
        >
          <Form.Item
            name="transferWorkOrder"
            label="转工单"
            valuePropName="checked"
            initialValue={true}
          >
            <Switch
              onChange={(v) => {
                setIsOrder(v);
              }}
            />
          </Form.Item>
          <Form.Item
            name="workOrderTypeID"
            label="工单类型"
            hidden={!isOrder}
            rules={[
              {
                required: isOrder,
                message: "请选择工单类型",
              },
            ]}
            trigger="onConfirm"
            valuePropName="value"
            onClick={(_, datePickerRef: RefObject<DatePickerRef>) => {
              datePickerRef.current?.open();
            }}
          >
            <Picker columns={[orderTypeData]}>
              {(items) => {
                return items?.every((item) => item === null)
                  ? "未选择"
                  : items?.map((item) => item?.label ?? "未选择").join(" - ");
              }}
            </Picker>
          </Form.Item>
          <Form.Item
            name="noConvertReason"
            label="不转理由"
            hidden={isOrder}
            rules={[{ required: !isOrder, message: "请填写不转理由" }]}
          >
            <TextArea placeholder="请输入内容" rows={5} />
          </Form.Item>
        </Form>
      </div>

      <div
        style={{
          backgroundColor: "#ffffff",
          height: 60,
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        <Button
          block
          color="primary"
          size="large"
          style={{ width: "90%" }}
          onClick={async () => {
            await form.validateFields();
            const data = form.getFieldsValue();
            const transferWorkOrder = data.transferWorkOrder as boolean;
            console.log("submit", data);
            const ids = [locationData?.id || ""];
            if (transferWorkOrder) {
              await alertsEventConvertWorkorder({
                ids: ids,
                dataCenterID: localStorage.getItem("dataCenterId") || "",
                workOrderTypeID: data.workOrderTypeID?.[0],
              });
            } else {
              await alertsEventNotconvertWorkorder({
                ids: ids,
                dataCenterID: localStorage.getItem("dataCenterId") || "",
                noConvertReason: data.noConvertReason,
              });
            }
            setNeedRefresh(true);
            navigate(-1);
          }}
        >
          提交
        </Button>
      </div>
    </div>
  );
};
export default TransferWorkOrder;
