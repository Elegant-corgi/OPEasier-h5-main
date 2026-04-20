export type FieldTypeValue =
  | "text"
  | "textarea"
  | "password"
  | "email"
  | "phone"
  | "url"
  | "richText"
  | "markdown"
  | "number"
  | "integer"
  | "float"
  | "currency"
  | "percent"
  | "select"
  | "multiSelect"
  | "radio"
  | "checkbox"
  | "switch"
  | "treeSelect"
  | "date"
  | "dateTime"
  | "time"
  | "dateRange"
  | "timeRange"
  | "upload"
  | "imageUpload"
  | "avatar"
  | "cascader"
  | "rate"
  | "slider"
  | "colorPicker"
  | "iconPicker"
  | "divider"
  | "title"
  | "description"
  | "custom";

type SupportedFieldType =
  | "text"
  | "textarea"
  | "password"
  | "number"
  | "select"
  | "multiSelect"
  | "radio"
  | "checkbox"
  | "switch"
  | "date"
  | "dateRange"
  | "time"
  | "rate"
  | "slider";

export interface BuilderOption {
  label: string;
  value: string | number;
  description?: string;
  disabled?: boolean;
}

export const FieldType = {
  TEXT: "text",
  INPUT: "text",
  TEXTAREA: "textarea",
  PASSWORD: "password",
  EMAIL: "email",
  PHONE: "phone",
  URL: "url",
  RICH_TEXT: "richText",
  MARKDOWN: "markdown",
  NUMBER: "number",
  INTEGER: "integer",
  FLOAT: "float",
  CURRENCY: "currency",
  PERCENT: "percent",
  SELECT: "select",
  MULTI_SELECT: "multiSelect",
  RADIO: "radio",
  CHECKBOX: "checkbox",
  SWITCH: "switch",
  TREE_SELECT: "treeSelect",
  DATE: "date",
  DATE_TIME: "dateTime",
  TIME: "time",
  DATE_RANGE: "dateRange",
  TIME_RANGE: "timeRange",
  UPLOAD: "upload",
  IMAGE_UPLOAD: "imageUpload",
  AVATAR: "avatar",
  CASCADER: "cascader",
  RATE: "rate",
  SLIDER: "slider",
  COLOR_PICKER: "colorPicker",
  ICON_PICKER: "iconPicker",
  DIVIDER: "divider",
  TITLE: "title",
  DESCRIPTION: "description",
  CUSTOM: "custom",
} as const;

const FIELD_TYPE_MAP: Record<FieldTypeValue, SupportedFieldType> = {
  text: "text",
  textarea: "textarea",
  password: "password",
  email: "text",
  phone: "text",
  url: "text",
  richText: "textarea",
  markdown: "textarea",
  number: "number",
  integer: "number",
  float: "number",
  currency: "number",
  percent: "number",
  select: "select",
  multiSelect: "multiSelect",
  radio: "radio",
  checkbox: "checkbox",
  switch: "switch",
  treeSelect: "select",
  date: "date",
  dateTime: "date",
  time: "time",
  dateRange: "dateRange",
  timeRange: "dateRange",
  upload: "text",
  imageUpload: "text",
  avatar: "text",
  cascader: "select",
  rate: "rate",
  slider: "slider",
  colorPicker: "text",
  iconPicker: "text",
  divider: "text",
  title: "text",
  description: "textarea",
  custom: "text",
};

export const normalizeFieldType = (
  fieldType?: FieldTypeValue | null,
): SupportedFieldType => {
  if (!fieldType) {
    return FieldType.INPUT;
  }

  return FIELD_TYPE_MAP[fieldType] || FieldType.INPUT;
};

export interface OptionConfig {
  label: string;
  value: string;
  disabled?: boolean;
}

export interface ValidationRule {
  enabled: boolean;
  min?: number;
  max?: number;
  pattern?: string;
  message?: string;
}

export interface ConditionalShow {
  enabled: boolean;
  fieldName?: string;
  matchType?: "equal" | "notEqual" | "contains" | "in";
  matchValue?: any;
}

export type LabelLayout = "horizontal" | "vertical";

export interface ValidationError {
  id: string;
  errors: string[];
}

export const FIELD_TYPE_OPTIONS: BuilderOption[] = [
  {
    label: "单行文本",
    value: FieldType.INPUT,
    description: "适合姓名、标题、编码等短文本",
  },
  {
    label: "密码框",
    value: FieldType.PASSWORD,
    description: "适合密码、令牌等敏感文本",
  },
  {
    label: "多行文本",
    value: FieldType.TEXTAREA,
    description: "适合备注、描述、原因说明",
  },
  {
    label: "数字",
    value: FieldType.NUMBER,
    description: "适合数量、金额、权重等数值输入",
  },
  {
    label: "下拉单选",
    value: FieldType.SELECT,
    description: "适合从固定选项中选择一个值",
  },
  {
    label: "下拉多选",
    value: FieldType.MULTI_SELECT,
    description: "适合一次选择多个标签或分类",
  },
  {
    label: "单选按钮",
    value: FieldType.RADIO,
    description: "适合少量候选项的单选场景",
  },
  {
    label: "多选框组",
    value: FieldType.CHECKBOX,
    description: "适合少量候选项的多选场景",
  },
  {
    label: "开关",
    value: FieldType.SWITCH,
    description: "适合启用、是否展示等布尔值",
  },
  {
    label: "日期",
    value: FieldType.DATE,
    description: "适合选择一个日期",
  },
  {
    label: "日期范围",
    value: FieldType.DATE_RANGE,
    description: "适合起止时间区间",
  },
  {
    label: "时间",
    value: FieldType.TIME,
    description: "适合一天中的某个时间点",
  },
  {
    label: "评分",
    value: FieldType.RATE,
    description: "适合满意度、星级等评分",
  },
  {
    label: "滑块",
    value: FieldType.SLIDER,
    description: "适合连续区间的快速选择",
  },
];

export const SPAN_OPTIONS = [24, 12, 8, 6];

export const MATCH_TYPE_OPTIONS: BuilderOption[] = [
  { label: "等于", value: "equal" },
  { label: "不等于", value: "notEqual" },
  { label: "包含", value: "contains" },
  { label: "在集合中", value: "in" },
];

export const LABEL_LAYOUT_OPTIONS: BuilderOption[] = [
  { label: "纵向", value: "vertical" },
  { label: "横向", value: "horizontal" },
];

const OPTION_FIELD_TYPES: SupportedFieldType[] = [
  FieldType.SELECT,
  FieldType.MULTI_SELECT,
  FieldType.RADIO,
  FieldType.CHECKBOX,
];

const MULTIPLE_VALUE_TYPES: SupportedFieldType[] = [
  FieldType.MULTI_SELECT,
  FieldType.CHECKBOX,
  FieldType.DATE_RANGE,
];

const BOOLEAN_VALUE_TYPES: SupportedFieldType[] = [FieldType.SWITCH];

const NUMBER_VALUE_TYPES: SupportedFieldType[] = [
  FieldType.NUMBER,
  FieldType.SLIDER,
  FieldType.RATE,
];

export const supportsOptions = (fieldType?: FieldTypeValue | null) =>
  OPTION_FIELD_TYPES.includes(normalizeFieldType(fieldType));

export const supportsMultipleValue = (fieldType?: FieldTypeValue | null) =>
  MULTIPLE_VALUE_TYPES.includes(normalizeFieldType(fieldType));

export const supportsBooleanValue = (fieldType?: FieldTypeValue | null) =>
  BOOLEAN_VALUE_TYPES.includes(normalizeFieldType(fieldType));

export const supportsNumberValue = (fieldType?: FieldTypeValue | null) =>
  NUMBER_VALUE_TYPES.includes(normalizeFieldType(fieldType));

export const generateFieldId = () =>
  `field_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;

export const createDefaultFieldConfig = (): API.FormFieldConfig => {
  const id = generateFieldId();

  return {
    id,
    formItemID: id,
    displayName: "",
    fieldName: "",
    fieldType: FieldType.INPUT,
    placeHolder: "",
    description: "",
    required: false,
    disabled: false,
    readonly: false,
    labelLayout: "horizontal",
    span: 24,
    defaultValue: "",
    options: [],
    validation: {
      enabled: false,
    },
    conditionalShow: {
      enabled: false,
      fieldName: undefined,
      matchType: "equal",
      matchValue: "",
    },
    customProps: {
      maxLength: undefined,
      rows: 4,
      min: undefined,
      max: undefined,
      step: undefined,
      precision: undefined,
    },
  };
};

export const getDefaultValueByType = (fieldType?: FieldTypeValue | null) => {
  const normalizedFieldType = normalizeFieldType(fieldType);

  if (supportsMultipleValue(normalizedFieldType)) {
    return [];
  }

  if (supportsBooleanValue(normalizedFieldType)) {
    return false;
  }

  if (supportsNumberValue(normalizedFieldType)) {
    return undefined;
  }

  return "";
};

export const normalizeFieldConfig = (
  field: API.FormFieldConfig,
): API.FormFieldConfig => {
  const defaultField = createDefaultFieldConfig();
  const defaultValidation = defaultField.validation || { enabled: false };
  const defaultConditionalShow = defaultField.conditionalShow || {
    enabled: false,
    fieldName: undefined,
    matchType: "equal" as const,
    matchValue: "",
  };

  const nextField: API.FormFieldConfig = {
    ...defaultField,
    ...field,
    id: field.id || defaultField.id,
    formItemID: field.formItemID || field.id || defaultField.formItemID,
    displayName: field.displayName ?? defaultField.displayName,
    fieldName: field.fieldName ?? defaultField.fieldName,
    fieldType: normalizeFieldType(field.fieldType),
    placeHolder: field.placeHolder ?? defaultField.placeHolder,
    description: field.description ?? defaultField.description,
    required: field.required ?? defaultField.required,
    disabled: field.disabled ?? defaultField.disabled,
    readonly: field.readonly ?? defaultField.readonly,
    labelLayout: field.labelLayout ?? defaultField.labelLayout,
    span: field.span ?? defaultField.span,
    options: field.options || [],
    validation: {
      enabled: field.validation?.enabled ?? defaultValidation.enabled,
      min: field.validation?.min,
      max: field.validation?.max,
      pattern: field.validation?.pattern,
      message: field.validation?.message,
    },
    conditionalShow: {
      enabled:
        field.conditionalShow?.enabled ?? defaultConditionalShow.enabled,
      fieldName: field.conditionalShow?.fieldName,
      matchType:
        field.conditionalShow?.matchType ?? defaultConditionalShow.matchType,
      matchValue:
        field.conditionalShow?.matchValue ?? defaultConditionalShow.matchValue,
    },
    customProps: {
      ...defaultField.customProps,
      ...(field.customProps || {}),
    },
  };

  if (!supportsOptions(nextField.fieldType)) {
    nextField.options = [];
  }

  if (nextField.defaultValue === undefined) {
    nextField.defaultValue = getDefaultValueByType(nextField.fieldType);
  }

  return nextField;
};

export const validateFormFieldConfigs = (
  configs: API.FormFieldConfig[],
): { valid: boolean; errors: ValidationError[] } => {
  const errors: ValidationError[] = [];
  const seenFieldNames = new Set<string>();

  configs.forEach((rawField) => {
    const field = normalizeFieldConfig(rawField);
    const displayName = field.displayName ?? "";
    const fieldName = field.fieldName ?? "";
    const fieldErrors: string[] = [];

    if (!displayName.trim()) {
      fieldErrors.push("显示名称不能为空");
    }

    if (!fieldName.trim()) {
      fieldErrors.push("字段名称不能为空");
    } else if (!/^[a-zA-Z][a-zA-Z0-9_]*$/.test(fieldName)) {
      fieldErrors.push("字段名称需以字母开头，且只能包含字母、数字和下划线");
    } else if (seenFieldNames.has(fieldName)) {
      fieldErrors.push("字段名称必须唯一");
    } else {
      seenFieldNames.add(fieldName);
    }

    if (supportsOptions(field.fieldType) && !field.options?.length) {
      fieldErrors.push("当前字段类型至少需要一个选项");
    }

    if (field.options?.length) {
      const values = field.options.map((option) => option.value);
      const labels = field.options.map((option) => option.label);

      if (values.some((value) => !String(value).trim())) {
        fieldErrors.push("选项值不能为空");
      }

      if (labels.some((label) => !String(label).trim())) {
        fieldErrors.push("选项名称不能为空");
      }

      if (new Set(values).size !== values.length) {
        fieldErrors.push("选项值不能重复");
      }
    }

    if (
      field.validation?.enabled &&
      field.validation.min !== undefined &&
      field.validation.max !== undefined &&
      field.validation.min > field.validation.max
    ) {
      fieldErrors.push("校验最小值不能大于最大值");
    }

    if (field.conditionalShow?.enabled && !field.conditionalShow.fieldName) {
      fieldErrors.push("启用显示条件后，需要选择关联字段");
    }

    if (fieldErrors.length) {
      errors.push({ id: field.id || "", errors: fieldErrors });
    }
  });

  return {
    valid: errors.length === 0,
    errors,
  };
};
