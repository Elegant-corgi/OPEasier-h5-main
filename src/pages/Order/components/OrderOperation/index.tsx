import { FormRenderer } from "@/components/DynamicFormBuilder";
import UserSelector from "@/components/UserSelector";
import {
  workOrderActionPost,
  workOrderTypeCustomformListGet,
} from "@/services/ops/workOrder";
import { useOrderStore } from "@/store/orderStore";
import { formatIsoTime } from "@/utils/dateUtils";
import { request } from "@/utils/request";
import { calculateSHA256, formatResult } from "@/utils/utils";
import { Button } from "antd";
import {
  DatePicker,
  Form,
  ImageUploader,
  NavBar,
  TextArea,
  type DatePickerRef,
  type ImageUploadItem,
} from "antd-mobile";
import dayjs from "dayjs";
import { useEffect, useMemo, useState, type RefObject } from "react";
import { useLocation, useNavigate } from "react-router-dom";

const disposeState = ["ApproveInitial", "Reassign"];

type UpdateType = {
  url: string;
  id: string;
};

const DEFAULT_SCHEMAS: API.FormFieldConfig[] = [];

const getUserRoleFn = (
  isAssignee: boolean,
  isApprover: boolean,
  isCreator: boolean,
) => {
  if (isAssignee) {
    return "Assignee";
  }
  if (isApprover) {
    return "Approver";
  }
  if (isCreator) {
    return "Creator";
  }
  return "Onlooker";
};

const OrderOperation: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const orderData = location.state as API.Action & {
    orderID: string;
    workorderData: API.WorkOrder;
  };
  const workorderData = orderData.workorderData as API.WorkOrder;
  const orderID = orderData.orderID;
  const [form] = Form.useForm();
  const { setNeedRefresh } = useOrderStore();
  const [formsData, setFormsData] = useState<API.FormItem[]>([]);

  const isCommentEvent = orderData.event === "Comment";

  const [fileList, setFileList] = useState<ImageUploadItem[]>([]);
  const [attachmentIDs, setAttachmentIDs] = useState<UpdateType[]>([]);

  // 真正上传逻辑
  const uploadImage = async (file: File) => {
    try {
      const arrBuffer = await file.arrayBuffer();

      const data = {
        file,
        chunkNumber: 1,
        fileName: file.name,
        sha256: calculateSHA256(arrBuffer),
        totalChunk: 1,
      };

      const res = await request({
        url: "/workorder/file/upload",
        method: "POST",
        data,
        headers: {
          "Content-Type": "multipart/form-data",
        },
        transformRequest: [
          (data) => {
            const form = new FormData();
            Object.entries(data).forEach(([key, value]) => {
              form.append(key, value as any);
            });
            return form;
          },
        ],
      });

      // ✅ 成功
      const url = URL.createObjectURL(file);
      setAttachmentIDs((v) => [...v, { url, id: res.data }]);
      return { url };
      // eslint-disable-next-line @typescript-eslint/no-unused-vars
    } catch (error) {
      // ❌ 一定要 throw
      // ❌ 上传失败，返回“失败图片”
      return {
        url: "/images/error.svg",
        extra: {
          failed: true,
          originFile: file,
        },
      };
    }
  };

  const roleKey = getUserRoleFn(
    workorderData.isAssignee || false,
    workorderData.isApprover || false,
    workorderData.isCreator || false,
  );

  useEffect(() => {
    if (!orderData.event?.length || !orderID.length) {
      return;
    }
    workOrderTypeCustomformListGet({
      workorderTypeID: workorderData.workOrderTypeID || "",
      node: workorderData.currentState,
      roleKey: roleKey,
    }).then((res) => {
      const forms = formatResult(res as unknown as API.ResponseResult)
        .data as API.FormItem[];
      setFormsData(forms);
    });
  }, [
    orderData.event?.length,
    orderID,
    roleKey,
    workorderData.currentState,
    workorderData.isApprover,
    workorderData.isAssignee,
    workorderData.isCreator,
    workorderData.workOrderTypeID,
  ]);

  // 判断是否有节点
  const schemas = useMemo(
    () => formsData[0]?.schemas ?? DEFAULT_SCHEMAS,
    [formsData],
  );

  return (
    <div style={{ display: "flex", flexDirection: "column", height: "100%" }}>
      <NavBar
        onBack={() => {
          navigate(-1);
        }}
      >
        {orderData?.description || ""}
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
          onFinish={() => {}}
          form={form}
          style={{
            backgroundColor: "#ffffff",
          }}
        >
          <Form.Item
            name="dateSel"
            label="截止日期"
            trigger="onConfirm"
            hidden={orderData.event !== "RequestSLAChange"}
            rules={[
              {
                required: orderData.event === "RequestSLAChange",
                message: "请填写截止日期",
              },
            ]}
            onClick={(_, datePickerRef: RefObject<DatePickerRef>) => {
              datePickerRef.current?.open();
            }}
          >
            <DatePicker precision="minute" min={new Date()}>
              {(value) => {
                return value
                  ? dayjs(value).format("YYYY-MM-DD HH:mm")
                  : "请选择日期";
              }}
            </DatePicker>
          </Form.Item>

          {/* 处理人选择 */}
          <UserSelector
            form={form}
            name="assigneeId"
            label="处理人"
            placeholder="请选择处理人"
            multiple={false}
            hidden={!disposeState.includes(orderData.event || "")}
            rules={[
              {
                required: disposeState.includes(orderData.event || ""),
                message: "请填写处理人",
              },
            ]}
          />

          <Form.Item
            name="content"
            label="评论"
            hidden={!!schemas.length && isCommentEvent}
            rules={[
              {
                required: !schemas.length || !isCommentEvent,
                message: "请填写评论",
              },
            ]}
          >
            <TextArea placeholder="请输入内容" rows={5} />
          </Form.Item>
          {isCommentEvent && (
            <FormRenderer
              configs={schemas}
              form={isCommentEvent ? form : undefined}
            />
          )}
          <Form.Item name="disabledField" label="图片">
            <ImageUploader
              value={fileList}
              multiple={true}
              onDelete={(v) => {
                setAttachmentIDs((d) => d.filter((a) => a.url !== v.url));
              }}
              onChange={setFileList}
              upload={uploadImage}
              capture={false} // 禁止直接调用摄像头，防止部分飞书版本闪退
            />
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
          type="primary"
          color="primary"
          size="large"
          style={{ width: "90%" }}
          onClick={async () => {
            await form.validateFields();
            const data = form.getFieldsValue();
            const formItem: API.FormItem = {
              id: formsData[0].id,
              node: workorderData.currentState,
              roleKey: roleKey,
              schemas: formsData[0].schemas?.map((v) => {
                const fieldName = v.fieldName || "";
                return {
                  ...v,
                  id: v.id,
                  value: data[fieldName],
                };
              }),
            };
            await workOrderActionPost({
              assigneeId: data.assigneeId?.[0],
              attachmentIDs: attachmentIDs?.length
                ? attachmentIDs?.map((v) => v.id)?.join(",")
                : undefined,
              content: data.content,
              dataCenterId:
                localStorage.getItem("dataCenterId") ||
                "3c6e5147-aa97-4cde-91e4-f48ae7d5577d",
              event: orderData.event || "",
              id: orderID,
              slaDeadline: data?.dateSel?.length
                ? formatIsoTime(data.dateSel)
                : undefined,
              formItem: formItem,
              source: "h5",
            });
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
export default OrderOperation;
