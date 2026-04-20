import {
  Button,
  Checkbox,
  Form,
  List,
  Popup,
  type CheckboxRef,
  type SelectorOption,
} from "antd-mobile";
import type { FormInstance } from "antd-mobile/es/components/form/form";
import { useRef, useState } from "react";

const ListItemWithCheckbox: React.FC<{
  item: string;
}> = (props) => {
  const checkboxRef = useRef<CheckboxRef>(null);
  return (
    <List.Item
      style={{
        height: 40,
        border: "none",
      }}
      prefix={
        <div onClick={(e) => e.stopPropagation()}>
          <Checkbox value={props.item} ref={checkboxRef} />
        </div>
      }
      onClick={() => {
        checkboxRef.current?.toggle();
      }}
      arrow={false}
    >
      {props.item}
    </List.Item>
  );
};

const CheckBokComponent: React.FC<{
  name: string;
  options: SelectorOption<string>[];
  label: React.ReactNode;
  form: FormInstance;
}> = ({ options, form, name, label }) => {
  const [visible, setVisible] = useState(false);
  const [selectedValues, setSelectedValues] = useState<string[]>([]); // 临时选中的值

  return (
    <div>
      <Form.Item
        name={name}
        label={label}
        trigger="onConfirm"
        valuePropName="value"
        onClick={() => {
          // 打开弹窗并同步当前值
          setSelectedValues(form.getFieldValue(name) || []);
          setVisible(true);
        }}
      >
        {/* 展示选中的值 */}
        {form.getFieldValue(name)?.length
          ? form.getFieldValue(name).join("、")
          : "请选择"}
      </Form.Item>

      {/* 弹窗 */}
      <Popup
        visible={visible}
        onMaskClick={() => setVisible(false)}
        onClose={() => setVisible(false)}
      >
        <div
          style={{
            height: "45vh",
            display: "flex",
            flexDirection: "column",
            backgroundColor: "#fff",
          }}
        >
          {/* 顶部操作区 */}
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
                // ✅ 点击确定：更新 Form 值
                form.setFieldValue(name, selectedValues);
                setVisible(false);
              }}
            >
              确定
            </Button>
          </div>

          {/* 内容区 */}
          <div
            style={{
              flex: 1,
              overflowY: "auto",
            }}
          >
            <Checkbox.Group
              value={selectedValues}
              onChange={(val) => {
                setSelectedValues(val as string[]);
              }}
            >
              <List>
                {options.map((item, i) => (
                  <ListItemWithCheckbox
                    key={`${item.value}-${i}`}
                    item={item.value || ""}
                  />
                ))}
              </List>
            </Checkbox.Group>
          </div>
        </div>
      </Popup>
    </div>
  );
};

export default CheckBokComponent;
