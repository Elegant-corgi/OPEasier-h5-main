import React, { useEffect, useMemo, useState } from "react";
import {
  CalendarPicker,
  DatePicker,
  Empty,
  Form,
  Input,
  Picker,
  Rate,
  Selector,
  Slider,
  Switch,
  TextArea,
} from "antd-mobile";
import dayjs from "dayjs";
import {
  FieldType,
  normalizeFieldType,
  supportsBooleanValue,
  supportsMultipleValue,
  supportsNumberValue,
  supportsOptions,
} from "./schema";

export interface FormRendererProps {
  configs: API.FormFieldConfig[];
  form?: ReturnType<typeof Form.useForm>[0];
  initialValues?: Record<string, any>;
  onFinish?: (values: Record<string, any>) => void;
  onValuesChange?: (
    changedValues: Record<string, any>,
    allValues: Record<string, any>,
  ) => void;
  layout?: "horizontal" | "vertical" | "inline";
  labelCol?: any;
  wrapperCol?: any;
  bordered?: boolean;
}

type ChoiceFieldProps = {
  value?: string[];
  onChange?: (value: string[]) => void;
  options?: API.FormFieldConfig["options"];
  disabled?: boolean;
  multiple?: boolean;
};

type DateFieldProps = {
  value?: Date | null;
  onChange?: (value: Date | null) => void;
  disabled?: boolean;
  placeholder?: string;
};

type DateRangeFieldProps = {
  value?: [Date, Date] | null;
  onChange?: (value: [Date, Date] | null) => void;
  disabled?: boolean;
  placeholder?: string;
};

type TimeFieldProps = {
  value?: string;
  onChange?: (value: string) => void;
  disabled?: boolean;
  placeholder?: string;
};

const EMPTY_INITIAL_VALUES: Record<string, any> = {};

const hasFieldValue = (value: any) =>
  value !== undefined && value !== null && value !== "";

const normalizeDateValue = (value: any) => {
  if (!hasFieldValue(value)) {
    return null;
  }

  if (value instanceof Date) {
    return Number.isNaN(value.getTime()) ? null : value;
  }

  if (dayjs.isDayjs(value)) {
    return value.isValid() ? value.toDate() : null;
  }

  const parsedDate = dayjs(value);
  return parsedDate.isValid() ? parsedDate.toDate() : null;
};

const normalizeFieldValue = (config: API.FormFieldConfig, value: any) => {
  const normalizedFieldType = normalizeFieldType(config.fieldType);

  if (normalizedFieldType === FieldType.DATE) {
    return normalizeDateValue(value);
  }

  if (normalizedFieldType === FieldType.DATE_RANGE) {
    if (!Array.isArray(value) || value.length !== 2) {
      return null;
    }

    const start = normalizeDateValue(value[0]);
    const end = normalizeDateValue(value[1]);

    if (!start || !end) {
      return null;
    }

    return [start, end] as [Date, Date];
  }

  return value;
};

const buildInitialValues = (
  configs: API.FormFieldConfig[],
  initialValues: Record<string, any>,
) =>
  configs.reduce<Record<string, any>>((accumulator, config) => {
    const fieldName = config.fieldName || config.formItemID || config.id || "";
    const nextValue =
      initialValues[fieldName] !== undefined
        ? initialValues[fieldName]
        : config.defaultValue;

    accumulator[fieldName] = normalizeFieldValue(config, nextValue);
    return accumulator;
  }, {});

const formatFieldValue = (config: API.FormFieldConfig, value: any) => {
  const normalizedFieldType = normalizeFieldType(config.fieldType);
  const normalizedValue = normalizeFieldValue(config, value);

  if (!hasFieldValue(normalizedValue)) {
    return "-";
  }

  if (supportsOptions(config.fieldType)) {
    const optionMap = new Map(
      (config.options || []).map((option) => [option.value, option.label]),
    );

    if (Array.isArray(normalizedValue)) {
      return (
        normalizedValue.map((item) => optionMap.get(item) || item).join("、") ||
        "-"
      );
    }

    return optionMap.get(normalizedValue) || normalizedValue;
  }

  if (normalizedFieldType === FieldType.SWITCH) {
    return normalizedValue ? "是" : "否";
  }

  if (normalizedFieldType === FieldType.DATE && normalizedValue instanceof Date) {
    return dayjs(normalizedValue).format("YYYY-MM-DD");
  }

  if (normalizedFieldType === FieldType.DATE_RANGE && Array.isArray(normalizedValue)) {
    const [start, end] = normalizedValue;
    if (start instanceof Date && end instanceof Date) {
      return `${dayjs(start).format("YYYY-MM-DD")} ~ ${dayjs(end).format("YYYY-MM-DD")}`;
    }
  }

  return Array.isArray(normalizedValue)
    ? normalizedValue.join("、")
    : String(normalizedValue);
};

const ChoiceField: React.FC<ChoiceFieldProps> = ({
  value = [],
  onChange,
  options = [],
  disabled,
  multiple = false,
}) => {
  return (
    <Selector
      options={(options || []).map((option) => ({
        label: option.label,
        value: option.value || "",
        disabled: option.disabled,
      }))}
      multiple={multiple}
      disabled={disabled}
      value={multiple ? value : value.slice(0, 1)}
      onChange={(nextValue) => onChange?.(nextValue as string[])}
      showCheckMark
    />
  );
};

const MobileDateField: React.FC<DateFieldProps> = ({
  value,
  onChange,
  disabled,
  placeholder,
}) => {
  const [visible, setVisible] = useState(false);

  return (
    <>
      <div
        onClick={() => {
          if (!disabled) {
            setVisible(true);
          }
        }}
        style={{
          minHeight: 44,
          padding: "12px 0",
          color: value ? "#171717" : "#999999",
        }}
      >
        {value instanceof Date
          ? dayjs(value).format("YYYY-MM-DD")
          : placeholder || "请选择日期"}
      </div>
      <DatePicker
        visible={visible}
        value={value || null}
        onClose={() => setVisible(false)}
        onConfirm={(nextValue) => {
          onChange?.(nextValue);
          setVisible(false);
        }}
      />
    </>
  );
};

const MobileDateRangeField: React.FC<DateRangeFieldProps> = ({
  value,
  onChange,
  disabled,
  placeholder,
}) => {
  const [visible, setVisible] = useState(false);

  return (
    <>
      <div
        onClick={() => {
          if (!disabled) {
            setVisible(true);
          }
        }}
        style={{
          minHeight: 44,
          padding: "12px 0",
          color: Array.isArray(value) ? "#171717" : "#999999",
        }}
      >
        {Array.isArray(value) && value[0] && value[1]
          ? `${dayjs(value[0]).format("YYYY-MM-DD")} ~ ${dayjs(value[1]).format("YYYY-MM-DD")}`
          : placeholder || "请选择日期范围"}
      </div>
      <CalendarPicker
        visible={visible}
        selectionMode="range"
        value={value || null}
        onClose={() => setVisible(false)}
        onConfirm={(nextValue) => {
          onChange?.(nextValue);
          setVisible(false);
        }}
      />
    </>
  );
};

const MobileTimeField: React.FC<TimeFieldProps> = ({
  value,
  onChange,
  disabled,
  placeholder,
}) => {
  const [visible, setVisible] = useState(false);
  const timeColumns = useMemo(
    () => [
      Array.from({ length: 24 }, (_, index) => ({
        label: `${String(index).padStart(2, "0")} 时`,
        value: String(index).padStart(2, "0"),
      })),
      Array.from({ length: 60 }, (_, index) => ({
        label: `${String(index).padStart(2, "0")} 分`,
        value: String(index).padStart(2, "0"),
      })),
    ],
    [],
  );
  const pickerValue = useMemo(() => {
    if (value && /^\d{2}:\d{2}$/.test(value)) {
      return value.split(":");
    }
    return ["00", "00"];
  }, [value]);

  return (
    <Picker
      columns={timeColumns}
      value={pickerValue}
      visible={visible}
      title="选择时间"
      onClose={() => setVisible(false)}
      onConfirm={(nextValue) => {
        onChange?.(`${nextValue[0] || "00"}:${nextValue[1] || "00"}`);
        setVisible(false);
      }}
    >
      {(_, actions) => (
        <div
          onClick={() => {
            if (!disabled) {
              setVisible(true);
              actions.open();
            }
          }}
          style={{
            minHeight: 44,
            padding: "12px 0",
            color: value ? "#171717" : "#999999",
          }}
        >
          {value || placeholder || "请选择时间"}
        </div>
      )}
    </Picker>
  );
};

const buildRules = (config: API.FormFieldConfig) => {
  const rules: any[] = [];

  if (config.required) {
    rules.push({
      required: true,
      type: supportsMultipleValue(config.fieldType) ? "array" : undefined,
      message: supportsOptions(config.fieldType)
        ? `请选择${config.displayName}`
        : `请输入${config.displayName}`,
    });
  }

  if (config.validation?.enabled) {
    if (config.validation.pattern) {
      try {
        rules.push({
          pattern: new RegExp(config.validation.pattern),
          message: config.validation.message || `${config.displayName}格式不正确`,
        });
      } catch (error) {
        console.warn("Invalid regex pattern", error);
      }
    }

    if (config.validation.min !== undefined) {
      if (supportsNumberValue(config.fieldType)) {
        rules.push({
          type: "number",
          min: config.validation.min,
          message: `${config.displayName}不能小于 ${config.validation.min}`,
        });
      } else {
        rules.push({
          min: config.validation.min,
          message: `${config.displayName}长度不能小于 ${config.validation.min}`,
        });
      }
    }

    if (config.validation.max !== undefined) {
      if (supportsNumberValue(config.fieldType)) {
        rules.push({
          type: "number",
          max: config.validation.max,
          message: `${config.displayName}不能大于 ${config.validation.max}`,
        });
      } else {
        rules.push({
          max: config.validation.max,
          message: `${config.displayName}长度不能大于 ${config.validation.max}`,
        });
      }
    }
  }

  return rules;
};

const FormRenderer: React.FC<FormRendererProps> = ({
  configs,
  form,
  initialValues,
  onFinish,
  onValuesChange,
  layout = "horizontal",
  bordered = false,
}) => {
  const [internalForm] = Form.useForm();
  const formInstance: ReturnType<typeof Form.useForm>[0] = form || internalForm;
  const resolvedInitialValues = initialValues ?? EMPTY_INITIAL_VALUES;
  const normalizedInitialValues = useMemo(
    () => buildInitialValues(configs, resolvedInitialValues),
    [configs, resolvedInitialValues],
  );
  const [formValues, setFormValues] = useState<Record<string, any>>(() =>
    normalizedInitialValues,
  );

  useEffect(() => {
    formInstance.setFieldsValue(normalizedInitialValues);
    setFormValues(normalizedInitialValues);
  }, [formInstance, normalizedInitialValues]);

  const visibleConfigs = useMemo(
    () =>
      configs.filter((config) => {
        if (!config.conditionalShow?.enabled) {
          return true;
        }

        const {
          fieldName,
          matchType = "equal",
          matchValue,
        } = config.conditionalShow;

        if (!fieldName) {
          return true;
        }

        const relatedValue = formValues[fieldName];

        switch (matchType) {
          case "equal":
            return relatedValue === matchValue;
          case "notEqual":
            return relatedValue !== matchValue;
          case "contains":
            return Array.isArray(relatedValue)
              ? relatedValue.includes(matchValue)
              : String(relatedValue || "").includes(String(matchValue || ""));
          case "in": {
            const candidateList = Array.isArray(matchValue)
              ? matchValue
              : String(matchValue || "")
                  .split(",")
                  .map((item) => item.trim())
                  .filter(Boolean);
            return candidateList.includes(String(relatedValue ?? ""));
          }
          default:
            return true;
        }
      }),
    [configs, formValues],
  );

  const renderControl = (config: API.FormFieldConfig) => {
    const normalizedFieldType = normalizeFieldType(config.fieldType);
    const commonDisabled = config.disabled || config.readonly;
    const commonPlaceholder =
      config.placeHolder ||
      (supportsOptions(config.fieldType)
        ? `请选择${config.displayName}`
        : `请输入${config.displayName}`);

    if (config.readonly) {
      return <div style={{ color: "#666666" }}>{formatFieldValue(config, formValues[config.fieldName || config.formItemID || config.id || ""])}</div>;
    }

    switch (normalizedFieldType) {
      case FieldType.INPUT:
        return (
          <Input
            placeholder={commonPlaceholder}
            maxLength={config.customProps?.maxLength}
            disabled={commonDisabled}
          />
        );
      case FieldType.PASSWORD:
        return (
          <Input
            type="password"
            placeholder={commonPlaceholder}
            maxLength={config.customProps?.maxLength}
            disabled={commonDisabled}
          />
        );
      case FieldType.TEXTAREA:
        return (
          <TextArea
            placeholder={commonPlaceholder}
            rows={config.customProps?.rows || 4}
            maxLength={config.customProps?.maxLength}
            disabled={commonDisabled}
          />
        );
      case FieldType.NUMBER:
        return (
          <Input
            type="number"
            placeholder={commonPlaceholder}
            disabled={commonDisabled}
            min={config.customProps?.min}
            max={config.customProps?.max}
            step={config.customProps?.step}
          />
        );
      case FieldType.SELECT:
      case FieldType.RADIO:
        return (
          <ChoiceField
            options={config.options}
            disabled={commonDisabled}
            multiple={false}
          />
        );
      case FieldType.MULTI_SELECT:
      case FieldType.CHECKBOX:
        return (
          <ChoiceField
            options={config.options}
            disabled={commonDisabled}
            multiple
          />
        );
      case FieldType.SWITCH:
        return <Switch disabled={commonDisabled} />;
      case FieldType.DATE:
        return (
          <MobileDateField
            disabled={commonDisabled}
            placeholder={commonPlaceholder}
          />
        );
      case FieldType.DATE_RANGE:
        return (
          <MobileDateRangeField
            disabled={commonDisabled}
            placeholder={commonPlaceholder}
          />
        );
      case FieldType.TIME:
        return (
          <MobileTimeField
            disabled={commonDisabled}
            placeholder={commonPlaceholder}
          />
        );
      case FieldType.RATE:
        return (
          <Rate
            count={config.customProps?.count || 5}
            readOnly={commonDisabled}
          />
        );
      case FieldType.SLIDER:
        return (
          <Slider
            min={config.customProps?.min ?? 0}
            max={config.customProps?.max ?? 100}
            step={config.customProps?.step || 1}
            disabled={commonDisabled}
          />
        );
      default:
        return <Input placeholder={commonPlaceholder} disabled={commonDisabled} />;
    }
  };

  if (!visibleConfigs.length) {
    return (
      <Empty
        description="暂无可渲染字段，请先在配置器中添加字段。"
        style={{ padding: "24px 0" }}
      />
    );
  }

  return (
    <Form
      form={formInstance}
      layout={layout === "inline" ? "horizontal" : layout}
      initialValues={normalizedInitialValues}
      onFinish={onFinish}
      onValuesChange={(changedValues, allValues) => {
        setFormValues(allValues);
        onValuesChange?.(changedValues, allValues);
      }}
      style={{
        padding: bordered ? 12 : 0,
        border: bordered ? "1px solid #f3f4f6" : "none",
        borderRadius: bordered ? 12 : 0,
        background: bordered ? "#ffffff" : "transparent",
      }}
    >
      {visibleConfigs.map((config) => {
        const fieldName = config.fieldName || config.formItemID || config.id || "";
        const description = config.description || undefined;
        const isNumberField = supportsNumberValue(config.fieldType);

        return (
          <Form.Item
            key={config.id}
            name={fieldName}
            label={config.displayName}
            description={description}
            layout={config.labelLayout || (layout === "horizontal" ? "horizontal" : "vertical")}
            rules={buildRules(config)}
            valuePropName={
              supportsBooleanValue(config.fieldType) ? "checked" : "value"
            }
            normalize={
              isNumberField
                ? (value) => {
                    if (value === "" || value === undefined || value === null) {
                      return undefined;
                    }
                    const nextValue = Number(value);
                    return Number.isNaN(nextValue) ? undefined : nextValue;
                  }
                : undefined
            }
            getValueProps={
              supportsOptions(config.fieldType)
                ? (value) => ({
                    value: Array.isArray(value)
                      ? value
                      : hasFieldValue(value)
                        ? [value]
                        : [],
                  })
                : isNumberField
                  ? (value) => ({
                      value: hasFieldValue(value) ? String(value) : "",
                    })
                : undefined
            }
            getValueFromEvent={
              supportsOptions(config.fieldType) && !supportsMultipleValue(config.fieldType)
                ? (value: string[]) => value?.[0]
                : undefined
            }
          >
            {renderControl(config)}
          </Form.Item>
        );
      })}
    </Form>
  );
};

export default FormRenderer;
