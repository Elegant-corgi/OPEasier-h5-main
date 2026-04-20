import React, { useEffect, useState } from "react";
import { Form, Popup, SearchBar, List, Button, SpinLoading } from "antd-mobile";
import { formatResult } from "@/utils/utils";
import type { FormInstance } from "antd-mobile/es/components/form/form";
import { assetMachineListGet } from "@/services/ops/asset";

interface Option {
  label: string;
  value: string;
}

interface RemoteSelectProps {
  name: string;
  label: string;
  placeholder?: string;
  form: FormInstance;
}

const RemoteSelect: React.FC<RemoteSelectProps> = ({
  name,
  label,
  placeholder = "请选择",
  form,
}) => {
  const [visible, setVisible] = useState(false);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(false);
  const [options, setOptions] = useState<Option[]>([]);
  const [selected, setSelected] = useState<Option | null>(null);

  /** 搜索函数 */
  const handleSearch = async (keyword: string) => {
    setLoading(true);
    try {
      const result = await assetMachineListGet({
        sn: keyword,
        pageSize: 20,
        current: 1,
      });
      const machine = formatResult(result as unknown as API.ResponseResult)
        .data as API.Machine[];
      const data = machine.map((v) => ({
        label: `${v?.sn || ""}-${v?.name || ""}-${v?.type || ""}`,
        value: v.id || "",
      }));
      setOptions(data);
    } catch (err) {
      console.error("搜索失败", err);
    } finally {
      setLoading(false);
    }
  };

  /** 初次加载时加载全部数据 */
  useEffect(() => {
    handleSearch("");
  }, []);

  /** 监听 form 值变化，同步 selected 状态 */
  useEffect(() => {
    const value = form.getFieldValue(name);
    if (value && options.length > 0) {
      const found = options.find((opt) => opt.value === value);
      if (found) {
        setSelected(found);
      }
    }
  }, [form, name, options]);

  return (
    <Form.Item
      name={name}
      label={label}
      onClick={() => setVisible(true)}
      trigger="onConfirm"
    >
      <div>{selected?.label || placeholder}</div>

      <Popup
        visible={visible}
        onMaskClick={() => setVisible(false)}
        bodyStyle={{ height: "60vh", padding: 0 }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            padding: 4,
            borderBottom: "1px solid #eee",
          }}
        >
          <Button
            color="primary"
            fill="none"
            style={{ fontSize: 15 }}
            onClick={() => setVisible(false)}
          >
            取消
          </Button>
          <Button
            color="primary"
            fill="none"
            style={{ fontSize: 15 }}
            onClick={() => {
              form.setFieldValue(name, selected?.value);
              setVisible(false);
            }}
          >
            确定
          </Button>
        </div>
        {/* 顶部搜索栏 */}
        <div
          style={{
            borderBottom: "1px solid #eee",
            padding: "8px 12px",
          }}
        >
          <SearchBar
            placeholder="请输入SN"
            value={search}
            onChange={(v) => {
              setSearch(v);
            }}
            onSearch={(v) => {
              handleSearch(v);
            }}
            onClear={() => {
              handleSearch("");
            }}
            style={{ "--height": "36px" }}
          />
        </div>

        {/* 列表部分 */}
        <div
          style={{
            height: "calc(60vh - 90px)",
            overflowY: "auto",
          }}
        >
          {loading ? (
            <div
              style={{
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                height: "100%",
              }}
            >
              <SpinLoading />
            </div>
          ) : (
            <List>
              {options.map((item) => (
                <List.Item
                  key={item.value}
                  onClick={() => setSelected(item)}
                  arrow={false}
                  style={{
                    background:
                      selected?.value === item.value
                        ? "rgba(25, 137, 250, 0.1)"
                        : "#fff",
                  }}
                >
                  {item.label}
                </List.Item>
              ))}
            </List>
          )}
        </div>

        {/* 底部操作 */}
      </Popup>
    </Form.Item>
  );
};

export default RemoteSelect;
