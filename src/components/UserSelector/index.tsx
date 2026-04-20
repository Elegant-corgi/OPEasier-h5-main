import { mgmtUsersGet } from "@/services/ops/mgmt";
import { formatResult } from "@/utils/utils";
import { Button, Checkbox, Form, List, Popup, SearchBar } from "antd-mobile";
import type { FormInstance } from "antd-mobile/es/components/form/form";
import { useEffect, useState } from "react";

const ListItemWithCheckbox: React.FC<{
  user: API.User;
  isChecked: boolean;
  onToggle: () => void;
}> = ({ user, isChecked, onToggle }) => {
  return (
    <List.Item
      style={{
        height: 48,
        border: "none",
      }}
      prefix={
        <div onClick={(e) => e.stopPropagation()}>
          <Checkbox checked={isChecked} />
        </div>
      }
      onClick={onToggle}
      arrow={false}
    >
      {user.name}
    </List.Item>
  );
};

interface UserSelectorProps {
  name: string;
  label: React.ReactNode;
  form: FormInstance;
  placeholder?: string;
  multiple?: boolean;
  initialValue?: string[];
  hidden?: boolean;
  rules?: any[];
}

const UserSelector: React.FC<UserSelectorProps> = ({
  name,
  label,
  form,
  placeholder = "请选择",
  multiple = true,
  initialValue = [],
  hidden = false,
  rules = [],
}) => {
  const [visible, setVisible] = useState(false);
  const [selectedValues, setSelectedValues] = useState<string[]>(initialValue);
  const [users, setUsers] = useState<API.User[]>([]);
  const [filteredUsers, setFilteredUsers] = useState<API.User[]>([]);
  const [searchKeyword, setSearchKeyword] = useState<string>("");

  // 获取用户列表
  useEffect(() => {
    mgmtUsersGet({ pageSize: 500, current: 1, state: 1 }).then((res) => {
      const results = formatResult(res as unknown as API.ResponseResult);
      setUsers(results.data);
      setFilteredUsers(results.data);
    });
  }, []);

  // 搜索过滤
  useEffect(() => {
    if (!searchKeyword.trim()) {
      setFilteredUsers(users);
      return;
    }
    const keyword = searchKeyword.toLowerCase().trim();
    const filtered = users?.filter((user) =>
      user.name.toLowerCase().includes(keyword)
    );
    setFilteredUsers(filtered);
  }, [searchKeyword, users]);

  // 切换选中状态
  const handleToggle = (userId: string) => {
    if (multiple) {
      // 多选模式
      setSelectedValues((prev) =>
        prev.includes(userId)
          ? prev.filter((id) => id !== userId)
          : [...prev, userId]
      );
    } else {
      // 单选模式
      setSelectedValues([userId]);
    }
  };

  // 获取选中用户名称
  const getSelectedUserNames = () => {
    const currentValues = form.getFieldValue(name) || [];
    if (!currentValues.length) return placeholder;

    const names = users
      .filter((u) => currentValues.includes(u.id))
      .map((u) => u.name);
    return names.join("、");
  };

  return (
    <div hidden={hidden}>
      <Form.Item
        name={name}
        label={label}
        trigger="onConfirm"
        valuePropName="value"
        rules={rules}
        onClick={() => {
          // 打开弹窗并同步当前值
          setSelectedValues(form.getFieldValue(name) || []);
          setSearchKeyword("");
          setVisible(true);
        }}
      >
        {getSelectedUserNames()}
      </Form.Item>

      {/* 弹窗 */}
      <Popup
        visible={visible}
        onMaskClick={() => setVisible(false)}
        onClose={() => setVisible(false)}
        position="bottom"
        bodyStyle={{
          borderTopLeftRadius: 12,
          borderTopRightRadius: 12,
          height: "60vh",
        }}
      >
        <div
          style={{
            height: "100%",
            display: "flex",
            flexDirection: "column",
            backgroundColor: "#fff",
          }}
        >
          {/* 标题和搜索区 */}
          <div
            style={{
              padding: "12px 16px",
              borderBottom: "1px solid #eee",
            }}
          >
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                marginBottom: 12,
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
              <span style={{ fontSize: 16, fontWeight: 500 }}>
                {label}
              </span>
              <Button
                color="primary"
                fill="none"
                style={{ fontSize: 15 }}
                onClick={() => {
                  // 点击确定：更新 Form 值
                  form.setFieldValue(name, selectedValues);
                  setVisible(false);
                }}
              >
                确定
              </Button>
            </div>
            <SearchBar
              placeholder="搜索用户"
              value={searchKeyword}
              onChange={setSearchKeyword}
              clearable
            />
          </div>

          {/* 用户列表区 */}
          <div
            style={{
              flex: 1,
              overflowY: "auto",
            }}
          >
            {filteredUsers.length > 0 ? (
              <List>
                {filteredUsers.map((user) => (
                  <ListItemWithCheckbox
                    key={user.id}
                    user={user}
                    isChecked={selectedValues.includes(user.id || "")}
                    onToggle={() => handleToggle(user.id || "")}
                  />
                ))}
              </List>
            ) : (
              <div
                style={{
                  textAlign: "center",
                  padding: "40px 20px",
                  color: "#999",
                }}
              >
                没有找到匹配的用户
              </div>
            )}
          </div>
        </div>
      </Popup>
    </div>
  );
};

export default UserSelector;
