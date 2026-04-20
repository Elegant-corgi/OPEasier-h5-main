import React, { useEffect, useState } from "react";
import {
  Button,
  Card,
  Divider,
  Empty,
  Input,
  NoticeBar,
  Selector,
  Space,
  Switch,
  TextArea,
} from "antd-mobile";
import FormRenderer from "./FormRenderer";
import {
  createDefaultFieldConfig,
  FIELD_TYPE_OPTIONS,
  FieldType,
  LABEL_LAYOUT_OPTIONS,
  MATCH_TYPE_OPTIONS,
  normalizeFieldConfig,
  SPAN_OPTIONS,
  supportsBooleanValue,
  supportsMultipleValue,
  supportsNumberValue,
  supportsOptions,
  validateFormFieldConfigs,
  type BuilderOption,
  type OptionConfig,
} from "./schema";
import {
  AddOutline,
  DeleteOutline,
  DownOutline,
  EyeOutline,
  PicturesOutline,
  SetOutline,
  UpOutline,
} from "antd-mobile-icons";

export interface DynamicFormBuilderProps {
  value?: API.FormFieldConfig[];
  onChange?: (value: API.FormFieldConfig[]) => void;
  disabled?: boolean;
  showPreview?: boolean;
  formLayout?: "horizontal" | "vertical" | "inline";
  labelCol?: Record<string, any>;
  wrapperCol?: Record<string, any>;
}

const labelStyle: React.CSSProperties = {
  fontSize: 13,
  fontWeight: 500,
  color: "#4b5563",
  marginBottom: 8,
};

const panelStyle: React.CSSProperties = {
  border: "1px solid #f3f4f6",
  borderRadius: 12,
  padding: 12,
  display: "grid",
  gap: 12,
};

const chipStyle = (error: boolean): React.CSSProperties => ({
  display: "inline-flex",
  alignItems: "center",
  padding: "4px 8px",
  borderRadius: 999,
  fontSize: 12,
  background: error ? "#fff1f0" : "#eef6ff",
  color: error ? "#cf1322" : "#1677ff",
});

const createOption = (index: number): OptionConfig => ({
  label: `选项${index + 1}`,
  value: `option_${index + 1}`,
});

const hasFieldValue = (value: any) =>
  value !== undefined && value !== null && value !== "";

const SingleSelector: React.FC<{
  options: BuilderOption[];
  value?: string | number;
  onChange: (value: any) => void;
  disabled?: boolean;
  columns?: number;
}> = ({ options, value, onChange, disabled, columns = 2 }) => (
  <Selector
    options={options.map((item) => ({
      label: item.description ? (
        <div style={{ textAlign: "left" }}>
          <div>{item.label}</div>
          <div style={{ fontSize: 11, color: "#94a3b8", marginTop: 4 }}>
            {item.description}
          </div>
        </div>
      ) : (
        item.label
      ),
      value: item.value,
      disabled: item.disabled,
    }))}
    value={value === undefined || value === null || value === "" ? [] : [value]}
    onChange={(nextValue) => onChange(nextValue?.[0])}
    disabled={disabled}
    columns={columns}
    showCheckMark
  />
);

const NumberField: React.FC<{
  value?: number;
  onChange: (value: number | undefined) => void;
  disabled?: boolean;
  placeholder: string;
  min?: number;
}> = ({ value, onChange, disabled, placeholder, min }) => (
  <Input
    type="number"
    value={value === undefined || value === null ? "" : String(value)}
    onChange={(nextValue) => {
      if (nextValue === "") {
        onChange(undefined);
        return;
      }
      const parsed = Number(nextValue);
      if (!Number.isNaN(parsed) && (min === undefined || parsed >= min)) {
        onChange(parsed);
      }
    }}
    disabled={disabled}
    placeholder={placeholder}
  />
);

const DefaultValueInput: React.FC<{
  field: API.FormFieldConfig;
  disabled?: boolean;
  onChange: (value: any) => void;
}> = ({ field, disabled, onChange }) => {
  if (supportsBooleanValue(field.fieldType)) {
    return <Switch checked={Boolean(field.defaultValue)} onChange={onChange} disabled={disabled} />;
  }

  if (supportsMultipleValue(field.fieldType)) {
    if (field.fieldType === FieldType.DATE_RANGE) {
      return (
        <TextArea
          value={Array.isArray(field.defaultValue) ? field.defaultValue.join(",") : ""}
          onChange={(value) =>
            onChange(
              value
                .split(",")
                .map((item) => item.trim())
                .filter(Boolean),
            )
          }
          disabled={disabled}
          placeholder="多个默认值请用逗号分隔"
          rows={2}
        />
      );
    }

    return (
      <Selector
        options={(field.options || []).map((option) => ({
          label: option.label,
          value: option.value,
          disabled: option.disabled,
        }))}
        multiple
        value={Array.isArray(field.defaultValue) ? field.defaultValue : []}
        onChange={onChange}
        disabled={disabled}
        showCheckMark
      />
    );
  }

  if (supportsNumberValue(field.fieldType)) {
    return (
      <Input
        type="number"
        value={field.defaultValue === undefined || field.defaultValue === null ? "" : String(field.defaultValue)}
        onChange={(value) => onChange(value === "" ? undefined : Number(value))}
        disabled={disabled}
        placeholder="请输入默认值"
      />
    );
  }

  if (supportsOptions(field.fieldType)) {
    return (
      <Selector
        options={(field.options || []).map((option) => ({
          label: option.label,
          value: option.value,
          disabled: option.disabled,
        }))}
        value={hasFieldValue(field.defaultValue) ? [field.defaultValue] : []}
        onChange={(nextValue) => onChange(nextValue?.[0] || "")}
        disabled={disabled}
        showCheckMark
      />
    );
  }

  return (
    <Input
      value={hasFieldValue(field.defaultValue) ? String(field.defaultValue) : ""}
      onChange={onChange}
      disabled={disabled}
      placeholder="请输入默认值"
    />
  );
};

const DynamicFormBuilder: React.FC<DynamicFormBuilderProps> = ({
  value = [],
  onChange,
  disabled = false,
  showPreview = false,
  formLayout = "horizontal",
  labelCol,
  wrapperCol,
}) => {
  const [fieldConfigs, setFieldConfigs] = useState<API.FormFieldConfig[]>(
    value.map((item) => normalizeFieldConfig(item)),
  );
  const [errors, setErrors] = useState<Record<string, string[]>>({});

  useEffect(() => {
    const nextConfigs = value.map((item) => normalizeFieldConfig(item));
    setFieldConfigs(nextConfigs);
    const validationResult = validateFormFieldConfigs(nextConfigs);
    setErrors(
      validationResult.errors.reduce<Record<string, string[]>>((acc, item) => {
        acc[item.id] = item.errors;
        return acc;
      }, {}),
    );
  }, [value]);

  const emitChange = (nextConfigs: API.FormFieldConfig[]) => {
    setFieldConfigs(nextConfigs);
    onChange?.(nextConfigs);
    const validationResult = validateFormFieldConfigs(nextConfigs);
    setErrors(
      validationResult.errors.reduce<Record<string, string[]>>((acc, item) => {
        acc[item.id] = item.errors;
        return acc;
      }, {}),
    );
  };

  const updateField = (id: string, patch: Partial<API.FormFieldConfig>) => {
    const nextConfigs = fieldConfigs.map((field) => {
      if (field.id !== id) return field;
      const nextField = normalizeFieldConfig({ ...field, ...patch });
      if (patch.fieldType && patch.fieldType !== field.fieldType) {
        if (supportsOptions(nextField.fieldType) && !nextField.options?.length) {
          nextField.options = [createOption(0), createOption(1)];
        }
      }
      return nextField;
    });
    emitChange(nextConfigs);
  };

  const updateCustomProps = (id: string, patch: Record<string, any>) => {
    const targetField = fieldConfigs.find((field) => field.id === id);
    if (!targetField) return;
    updateField(id, {
      customProps: {
        ...(targetField.customProps || {}),
        ...patch,
      },
    });
  };

  const updateNestedField = (
    id: string,
    key: "validation" | "conditionalShow",
    patch: any,
  ) => {
    const targetField = fieldConfigs.find((field) => field.id === id);
    if (!targetField) return;
    updateField(id, {
      [key]: {
        ...(targetField[key] || {}),
        ...patch,
      },
    } as Partial<API.FormFieldConfig>);
  };

  const addField = () => emitChange([...fieldConfigs, createDefaultFieldConfig()]);
  const removeField = (id: string) => emitChange(fieldConfigs.filter((field) => field.id !== id));

  const duplicateField = (field: API.FormFieldConfig) => {
    const nextDefaultField = createDefaultFieldConfig();
    const duplicate = normalizeFieldConfig({
      ...field,
      id: nextDefaultField.id,
      formItemID: nextDefaultField.formItemID,
      displayName: field.displayName ? `${field.displayName}副本` : "",
      fieldName: field.fieldName ? `${field.fieldName}_copy` : "",
    });
    const index = fieldConfigs.findIndex((item) => item.id === field.id);
    const nextConfigs = [...fieldConfigs];
    nextConfigs.splice(index + 1, 0, duplicate);
    emitChange(nextConfigs);
  };

  const moveField = (id: string, direction: "up" | "down") => {
    const index = fieldConfigs.findIndex((field) => field.id === id);
    if (index < 0) return;
    const targetIndex = direction === "up" ? index - 1 : index + 1;
    if (targetIndex < 0 || targetIndex >= fieldConfigs.length) return;
    const nextConfigs = [...fieldConfigs];
    const [current] = nextConfigs.splice(index, 1);
    nextConfigs.splice(targetIndex, 0, current);
    emitChange(nextConfigs);
  };

  return (
    <Space direction="vertical" style={{ "--gap": "12px", width: "100%" }}>
      <Card>
        <Space align="center" style={{ marginBottom: 8 }}>
          <SetOutline />
          <span style={{ fontSize: 16, fontWeight: 700 }}>动态表单字段配置</span>
        </Space>
        <div style={{ fontSize: 13, lineHeight: 1.6, color: "#6b7280" }}>
          当前配置器已切换为移动端组件，支持字段类型、默认值、校验和显示条件编辑。
        </div>
        {fieldConfigs.length > 0 && (
          <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginTop: 12 }}>
            {fieldConfigs.map((field) => (
              <span key={field.id} style={chipStyle(Boolean(errors[field.id || ""]?.length))}>
                {field.displayName || field.fieldName || "未命名字段"}
              </span>
            ))}
          </div>
        )}
      </Card>

      {fieldConfigs.length === 0 ? (
        <Card>
          <Empty description="还没有字段配置，点击下方按钮开始搭建。" />
        </Card>
      ) : (
        fieldConfigs.map((field, index) => (
          <Card
            key={field.id}
            title={field.displayName || `字段 ${index + 1}`}
            extra={
              <Space>
                <Button size="small" fill="none" disabled={disabled || index === 0} onClick={() => moveField(field.id || "", "up")}><UpOutline /></Button>
                <Button size="small" fill="none" disabled={disabled || index === fieldConfigs.length - 1} onClick={() => moveField(field.id || "", "down")}><DownOutline /></Button>
                <Button size="small" fill="none" disabled={disabled} onClick={() => duplicateField(field)}><PicturesOutline /></Button>
                <Button size="small" fill="none" color="danger" disabled={disabled} onClick={() => removeField(field.id || "")}><DeleteOutline /></Button>
              </Space>
            }
          >
            <Space direction="vertical" style={{ "--gap": "12px", width: "100%" }}>
              {errors[field.id || ""]?.length ? (
                <NoticeBar color="alert" content={`字段配置存在问题：${errors[field.id || ""].join("；")}`} />
              ) : null}

              <div>
                <div style={labelStyle}>字段类型</div>
                <SingleSelector
                  options={FIELD_TYPE_OPTIONS}
                  value={field.fieldType || FieldType.INPUT}
                  disabled={disabled}
                  columns={2}
                  onChange={(nextValue) =>
                    updateField(field.id || "", {
                      fieldType: nextValue,
                      defaultValue:
                        nextValue === FieldType.MULTI_SELECT ||
                        nextValue === FieldType.CHECKBOX ||
                        nextValue === FieldType.DATE_RANGE
                          ? []
                          : nextValue === FieldType.SWITCH
                            ? false
                            : supportsNumberValue(nextValue as any)
                              ? undefined
                              : "",
                    })
                  }
                />
              </div>

              <div>
                <div style={labelStyle}>显示名称</div>
                <Input value={field.displayName} onChange={(nextValue) => updateField(field.id || "", { displayName: nextValue })} disabled={disabled} placeholder="例如：姓名" />
              </div>

              <div>
                <div style={labelStyle}>字段名称</div>
                <Input value={field.fieldName} onChange={(nextValue) => updateField(field.id || "", { fieldName: nextValue })} disabled={disabled} placeholder="例如：userName" />
              </div>

              <div>
                <div style={labelStyle}>占位提示</div>
                <TextArea value={field.placeHolder} onChange={(nextValue) => updateField(field.id || "", { placeHolder: nextValue })} disabled={disabled} placeholder="例如：请输入姓名" rows={2} />
              </div>

              <div>
                <div style={labelStyle}>说明文案</div>
                <Input value={field.description} onChange={(nextValue) => updateField(field.id || "", { description: nextValue })} disabled={disabled} placeholder="字段补充说明" />
              </div>

              <div>
                <div style={labelStyle}>栅格宽度</div>
                <SingleSelector
                  options={SPAN_OPTIONS.map((item) => ({ label: `${item} 栅格`, value: item }))}
                  value={field.span}
                  disabled={disabled}
                  columns={4}
                  onChange={(nextValue) => updateField(field.id || "", { span: Number(nextValue) })}
                />
              </div>

              <div>
                <div style={labelStyle}>Label 布局</div>
                <SingleSelector
                  options={LABEL_LAYOUT_OPTIONS}
                  value={field.labelLayout || "horizontal"}
                  disabled={disabled}
                  onChange={(nextValue) => updateField(field.id || "", { labelLayout: nextValue as any })}
                />
              </div>

              <div>
                <div style={labelStyle}>默认值</div>
                <DefaultValueInput field={field} disabled={disabled} onChange={(nextValue) => updateField(field.id || "", { defaultValue: nextValue })} />
              </div>

              <div style={panelStyle}>
                <div style={{ fontWeight: 600 }}>字段状态</div>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}><span>必填</span><Switch checked={Boolean(field.required)} disabled={disabled} onChange={(checked) => updateField(field.id || "", { required: checked })} /></div>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}><span>禁用</span><Switch checked={Boolean(field.disabled)} disabled={disabled} onChange={(checked) => updateField(field.id || "", { disabled: checked })} /></div>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}><span>只读</span><Switch checked={Boolean(field.readonly)} disabled={disabled} onChange={(checked) => updateField(field.id || "", { readonly: checked })} /></div>
              </div>

              {(field.fieldType === FieldType.INPUT || field.fieldType === FieldType.PASSWORD || field.fieldType === FieldType.TEXTAREA || field.fieldType === FieldType.NUMBER || field.fieldType === FieldType.SLIDER || field.fieldType === FieldType.RATE) && (
                <div style={panelStyle}>
                  <div style={{ fontWeight: 600 }}>高级设置</div>
                  {(field.fieldType === FieldType.INPUT || field.fieldType === FieldType.PASSWORD || field.fieldType === FieldType.TEXTAREA) && (
                    <div>
                      <div style={labelStyle}>最大长度</div>
                      <NumberField value={field.customProps?.maxLength} onChange={(nextValue) => updateCustomProps(field.id || "", { maxLength: nextValue })} disabled={disabled} placeholder="例如：100" min={1} />
                    </div>
                  )}
                  {field.fieldType === FieldType.TEXTAREA && (
                    <div>
                      <div style={labelStyle}>文本行数</div>
                      <NumberField value={field.customProps?.rows} onChange={(nextValue) => updateCustomProps(field.id || "", { rows: nextValue })} disabled={disabled} placeholder="默认 4" min={2} />
                    </div>
                  )}
                  {(field.fieldType === FieldType.NUMBER || field.fieldType === FieldType.SLIDER || field.fieldType === FieldType.RATE) && (
                    <>
                      <div><div style={labelStyle}>最小值</div><NumberField value={field.customProps?.min} onChange={(nextValue) => updateCustomProps(field.id || "", { min: nextValue })} disabled={disabled} placeholder="可选" /></div>
                      <div><div style={labelStyle}>最大值</div><NumberField value={field.customProps?.max} onChange={(nextValue) => updateCustomProps(field.id || "", { max: nextValue })} disabled={disabled} placeholder="可选" /></div>
                      <div><div style={labelStyle}>步长</div><NumberField value={field.customProps?.step} onChange={(nextValue) => updateCustomProps(field.id || "", { step: nextValue })} disabled={disabled} placeholder="可选" /></div>
                    </>
                  )}
                </div>
              )}

              {supportsOptions(field.fieldType) && (
                <div style={panelStyle}>
                  <div style={{ fontWeight: 600 }}>选项配置</div>
                  {(field.options || []).map((option, optionIndex) => {
                    const nextOptions = [...(field.options || [])];
                    return (
                      <div key={`${field.id}_${option.value}_${optionIndex}`} style={{ ...panelStyle, background: "#fafafa" }}>
                        <div><div style={labelStyle}>选项名称</div><Input value={option.label} onChange={(nextValue) => { nextOptions[optionIndex] = { ...option, label: nextValue }; updateField(field.id || "", { options: nextOptions }); }} disabled={disabled} placeholder="请输入名称" /></div>
                        <div><div style={labelStyle}>选项值</div><Input value={option.value} onChange={(nextValue) => { nextOptions[optionIndex] = { ...option, value: nextValue }; updateField(field.id || "", { options: nextOptions }); }} disabled={disabled} placeholder="请输入值" /></div>
                        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}><span>禁用该选项</span><Switch checked={Boolean(option.disabled)} disabled={disabled} onChange={(checked) => { nextOptions[optionIndex] = { ...option, disabled: checked }; updateField(field.id || "", { options: nextOptions }); }} /></div>
                        <Button color="danger" fill="outline" disabled={disabled} onClick={() => updateField(field.id || "", { options: (field.options || []).filter((_, currentIndex) => currentIndex !== optionIndex) })}>删除选项</Button>
                      </div>
                    );
                  })}
                  <Button fill="outline" color="primary" disabled={disabled} block onClick={() => updateField(field.id || "", { options: [...(field.options || []), createOption((field.options || []).length)] })}><Space align="center"><AddOutline /><span>新增选项</span></Space></Button>
                </div>
              )}

              <div style={panelStyle}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}><span style={{ fontWeight: 600 }}>校验规则</span><Switch checked={Boolean(field.validation?.enabled)} disabled={disabled} onChange={(checked) => updateNestedField(field.id || "", "validation", { enabled: checked })} /></div>
                {field.validation?.enabled ? (
                  <>
                    <div><div style={labelStyle}>最小值 / 最短长度</div><NumberField value={field.validation?.min} onChange={(nextValue) => updateNestedField(field.id || "", "validation", { min: nextValue })} disabled={disabled} placeholder="可选" /></div>
                    <div><div style={labelStyle}>最大值 / 最长长度</div><NumberField value={field.validation?.max} onChange={(nextValue) => updateNestedField(field.id || "", "validation", { max: nextValue })} disabled={disabled} placeholder="可选" /></div>
                    <div><div style={labelStyle}>正则表达式</div><Input value={field.validation?.pattern} onChange={(nextValue) => updateNestedField(field.id || "", "validation", { pattern: nextValue })} disabled={disabled} placeholder="例如：^[a-zA-Z0-9_]+$" /></div>
                    <div><div style={labelStyle}>校验提示</div><Input value={field.validation?.message} onChange={(nextValue) => updateNestedField(field.id || "", "validation", { message: nextValue })} disabled={disabled} placeholder="例如：请输入正确的编码格式" /></div>
                  </>
                ) : (
                  <div style={{ color: "#94a3b8", fontSize: 13 }}>关闭后仅保留“必填”校验。</div>
                )}
              </div>

              <div style={panelStyle}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}><span style={{ fontWeight: 600 }}>显示条件</span><Switch checked={Boolean(field.conditionalShow?.enabled)} disabled={disabled} onChange={(checked) => updateNestedField(field.id || "", "conditionalShow", { enabled: checked })} /></div>
                {field.conditionalShow?.enabled ? (
                  <>
                    <div>
                      <div style={labelStyle}>关联字段</div>
                      <SingleSelector
                        options={fieldConfigs.filter((item) => item.id !== field.id).map((item) => ({ label: item.displayName || item.fieldName || "未命名", value: item.fieldName || "" }))}
                        value={field.conditionalShow?.fieldName}
                        disabled={disabled}
                        columns={1}
                        onChange={(nextValue) => updateNestedField(field.id || "", "conditionalShow", { fieldName: nextValue })}
                      />
                    </div>
                    <div>
                      <div style={labelStyle}>匹配条件</div>
                      <SingleSelector
                        options={MATCH_TYPE_OPTIONS}
                        value={field.conditionalShow?.matchType || "equal"}
                        disabled={disabled}
                        onChange={(nextValue) => updateNestedField(field.id || "", "conditionalShow", { matchType: nextValue })}
                      />
                    </div>
                    <div><div style={labelStyle}>匹配值</div><Input value={hasFieldValue(field.conditionalShow?.matchValue) ? String(field.conditionalShow?.matchValue) : ""} onChange={(nextValue) => updateNestedField(field.id || "", "conditionalShow", { matchValue: nextValue })} disabled={disabled} placeholder="例如：yes 或 admin,user" /></div>
                  </>
                ) : (
                  <div style={{ color: "#94a3b8", fontSize: 13 }}>关闭后字段始终展示。</div>
                )}
              </div>
            </Space>
          </Card>
        ))
      )}

      {!disabled && (
        <Button block color="primary" fill="outline" onClick={addField}>
          <Space align="center"><AddOutline /><span>新增字段</span></Space>
        </Button>
      )}

      {showPreview ? (
        <Card title={<Space align="center"><EyeOutline /><span>表单预览</span></Space>}>
          <Divider />
          <FormRenderer
            configs={fieldConfigs}
            bordered={false}
            layout={formLayout}
            labelCol={labelCol}
            wrapperCol={wrapperCol}
            initialValues={fieldConfigs.reduce<Record<string, any>>((acc, currentField) => {
              acc[currentField.fieldName || currentField.formItemID || currentField.id || ""] = currentField.defaultValue;
              return acc;
            }, {})}
          />
        </Card>
      ) : null}
    </Space>
  );
};

export type { ConditionalShow, OptionConfig, ValidationError, ValidationRule } from "./schema";
export { default as FormRenderer } from "./FormRenderer";
export default DynamicFormBuilder;
