import { useUserStore } from "@/store/userStore";
import { initFlatform } from "@/utils/constants";
import {
  dataCenterGetFn,
  dataCenterSetFn,
  environmentData,
  platformGetFn,
  platformSetFn,
} from "@/utils/storage";
import { clearCacheFn, loginFn } from "@/utils/utils";
import { Form, Picker, type DatePickerRef } from "antd-mobile";
import type { PickerColumn } from "antd-mobile/es/components/picker-view";
import { useEffect, useState, type RefObject } from "react";

const PlatformAndDataCenter: React.FC = () => {
  const [form] = Form.useForm();
  const { user } = useUserStore();
  const [value, setValue] = useState<(string | number | null)[]>([]);
  const [platform, setPlatform] = useState<(string | number | null)[]>([]);
  const [columns, setColumns] = useState<PickerColumn>([]);

  useEffect(() => {
    if (user?.dataCenters?.length) {
      const data = user.dataCenters.map((v) => ({
        label: v.name || "",
        value: v.id || "",
      }));
      setColumns(data);
    }
  }, [user?.dataCenters]);

  useEffect(() => {
    // platform
    form.setFieldValue("platform", [platformGetFn() || initFlatform]);
    setPlatform([platformGetFn() || initFlatform]);

    form.setFieldValue("dataCenter", [dataCenterGetFn() || ""]);
    setValue([dataCenterGetFn() || ""]);
  }, [form]);
  return (
    <div
      style={{
        backgroundColor: "#ffffff",
        paddingLeft: 6,
        paddingRight: 6,
        borderRadius: 10,
        marginBottom: 10,
      }}
    >
      <Form form={form} layout="horizontal">
        <Form.Item
          layout="horizontal"
          name="platform"
          label="平台:"
          trigger="onConfirm"
          valuePropName="value"
          initialValue={value}
          onClick={(_, datePickerRef: RefObject<DatePickerRef>) => {
            datePickerRef.current?.open();
          }}
        >
          <Picker
            columns={[environmentData]}
            value={platform}
            onConfirm={async (v) => {
              setValue(v as (string | number | null)[]);
              const data = v?.[0] || "";
              if (data) {
                clearCacheFn();
                platformSetFn(String(data));
                await loginFn();
                window.location.reload();
              }
            }}
          >
            {(items) => {
              return items?.every((item) => item === null)
                ? "未选择"
                : items?.map((item) => item?.label ?? "未选择").join(" - ");
            }}
          </Picker>
        </Form.Item>
        <Form.Item
          layout="horizontal"
          name="dataCenter"
          label="数据中心:"
          trigger="onConfirm"
          valuePropName="value"
          initialValue={value}
          onClick={(_, datePickerRef: RefObject<DatePickerRef>) => {
            datePickerRef.current?.open();
          }}
        >
          <Picker
            columns={[columns]}
            value={value}
            onConfirm={(v) => {
              setValue(v as (string | number | null)[]);
              const data = v?.[0] || "";
              if (data) {
                dataCenterSetFn(String(data));
                window.location.reload();
              }
            }}
          >
            {(items) => {
              return items?.every((item) => item === null)
                ? "未选择"
                : items?.map((item) => item?.label ?? "未选择").join(" - ");
            }}
          </Picker>
        </Form.Item>
      </Form>
    </div>
  );
};

export default PlatformAndDataCenter;
