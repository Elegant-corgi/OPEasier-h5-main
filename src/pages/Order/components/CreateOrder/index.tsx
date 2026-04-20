import CheckBokComponent from "@/components/Checkbox";
import RemoteSelect from "@/components/RemoteSelect";
import UserSelector from "@/components/UserSelector";
import {
  assetCustomerListGet,
  assetManufacturerListGet,
} from "@/services/ops/asset";
import {
  workOrderAdd,
  workOrderLabelListGet,
  workOrderPut,
  workOrderTypeListGet,
} from "@/services/ops/workOrder";
import { useOrderStore } from "@/store/orderStore";
import { formatIsoTime } from "@/utils/dateUtils";
import { fetchBlob, request } from "@/utils/request";
import { calculateSHA256, formatResult } from "@/utils/utils";
import {
  Button,
  DatePicker,
  Form,
  ImageUploader,
  Input,
  NavBar,
  Picker,
  TextArea,
  type DatePickerRef,
  type ImageUploadItem,
} from "antd-mobile";
import type { PickerColumnItem } from "antd-mobile/es/components/picker-view";
import dayjs from "dayjs";
import { useEffect, useState, type RefObject } from "react";
import { useNavigate, useLocation } from "react-router-dom";
const exigencyOption = {
  high: "高",
  middle: "中",
  low: "低",
};
type UpdateType = {
  url: string;
  id: string;
};

const CreateOrderComponent: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [form] = Form.useForm();
  const { setNeedRefresh } = useOrderStore();

  // 获取传入的编辑数据
  const { workorderData, orderID, isEdit } = location.state || {};
  const [fileList, setFileList] = useState<ImageUploadItem[]>([]);
  const [attachmentIDs, setAttachmentIDs] = useState<UpdateType[]>([]);
  const [orderLabel, setOrderLable] = useState<string[]>([]);
  const [orderTypeData, setOrderTypeData] = useState<PickerColumnItem[]>([]);
  const [assetCustomerData, setAssetCustomerData] = useState<
    PickerColumnItem[]
  >([]);
  const [manufacturerData, setManufacturerData] = useState<PickerColumnItem[]>(
    [],
  );

  // 真正上传逻辑
  const uploadImage = async (file: File) => {
    const arrBuffer = await file.arrayBuffer();
    const data = {
      file: file,
      chunkNumber: 1,
      fileName: file.name,
      sha256: calculateSHA256(arrBuffer),
      totalChunk: 1,
    };
    try {
      const res = await request({
        url: "/workorder/file/upload",
        method: "POST",
        data: data,
        headers: {
          "Content-Type": "multipart/form-data",
        },
        transformRequest: [
          (data) => {
            const form = new FormData();
            Object.entries(data).forEach(([key, value]) => {
              const val: any = value;
              form.append(key, val);
            });
            return form;
          },
        ],
      });
      const url = URL.createObjectURL(file);
      setAttachmentIDs((v) => [...v, { url: url, id: res.data }]);
      return {
        url: url,
      };
    } catch (err) {
      throw new Error("上传失败，请重试" + err);
    }
  };

  // 标签
  useEffect(() => {
    workOrderLabelListGet().then((res) => {
      const list = (res.data as { list?: string[] })?.list || [];
      setOrderLable(list);
    });
  }, []);

  // 编辑模式：设置表单初始值
  useEffect(() => {
    if (isEdit && workorderData) {
      form.setFieldsValue({
        title: workorderData.title,
        description: workorderData.description,
        content: workorderData.content,
        labels: workorderData.labels.length
          ? workorderData.labels?.split(",")
          : [],
        workOrderTypeID: workorderData.workOrderTypeID
          ? [workorderData.workOrderTypeID]
          : undefined,
        machineID: workorderData.machineID,
        priority: workorderData.priority
          ? [workorderData.priority]
          : ["middle"],
        customerID: workorderData.customerID
          ? [workorderData.customerID]
          : undefined,
        manufacturerID: workorderData.manufacturerID
          ? [workorderData.manufacturerID]
          : undefined,
        faultyReportTime: workorderData.faultyReportTime
          ? new Date(workorderData.faultyReportTime)
          : undefined,
        faultyDeliveryTime: workorderData.faultyDeliveryTime
          ? new Date(workorderData.faultyDeliveryTime)
          : undefined,
        faultyPart: workorderData.faultyPart,
        ccUserIDs: workorderData.ccUsers?.map((u: API.MgmtUser) => u.id) || [],
      });

      // 编辑模式：加载附件预览
      const loadAttachments = async () => {
        if (workorderData.attachment && workorderData.attachment.length > 0) {
          const attachments = workorderData.attachment.filter(
            (item: API.WorkOrderAttachment) => item.id,
          );
          if (attachments.length > 0) {
            const blobPromises = attachments.map(
              async (item: API.WorkOrderAttachment) => {
                const blobUrl = await fetchBlob("/workorder/file/preview", {
                  attachmentID: item.id!,
                });
                return {
                  key: item.id!,
                  url: blobUrl,
                  id: item.id!,
                };
              },
            );
            const results = await Promise.all(blobPromises);
            const validResults = results.filter(
              (r) => r.url && typeof r.url === "string",
            );
            setFileList(validResults.map((r) => ({ key: r.key, url: r.url })));
            setAttachmentIDs(validResults);
          }
        }
      };
      loadAttachments();
    }
  }, [isEdit, workorderData, form, orderID]);

  // 监听 fileList 变化
  useEffect(() => {
    console.log("fileList 已更新:", fileList);
  }, [fileList]);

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

  // 客户
  useEffect(() => {
    assetCustomerListGet({ current: 1, pageSize: 500 }).then((res) => {
      const assetCustomer = formatResult(res as unknown as API.ResponseResult)
        .data as API.Customer[];
      const data = assetCustomer.map((item) => ({
        label: item.name || "",
        value: item.id || "",
      }));
      setAssetCustomerData(data);
    });
  }, []);

  // 厂商
  useEffect(() => {
    assetManufacturerListGet({ current: 1, pageSize: 500 }).then((res) => {
      const assetManufacturer = formatResult(
        res as unknown as API.ResponseResult,
      ).data as API.Manufacturer[];
      const data = assetManufacturer.map((item) => ({
        label: item.name || "",
        value: item.id || "",
      }));
      setManufacturerData(data);
    });
  }, []);

  return (
    <div style={{ display: "flex", flexDirection: "column", height: "100%" }}>
      <NavBar
        onBack={() => {
          navigate(-1);
        }}
      >
        {isEdit ? "编辑工单" : "创建工单"}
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
            label="工单标题"
            name="title"
            rules={[{ required: true, message: "请填写工单标题" }]}
          >
            <Input placeholder="请输入" />
          </Form.Item>
          <Form.Item name="description" label="描述" layout="vertical">
            <TextArea placeholder="请输入内容" rows={3} />
          </Form.Item>
          <Form.Item name="content" label="内容" layout="vertical">
            <TextArea
              placeholder={`○ 填写如下信息：
● 事件描述：谁，通过什么途径，反馈什么问题，需要怎么操作`}
              rows={3}
            />
          </Form.Item>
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
            {/* 触发 ImageUploader 重新渲染 */}
            {isEdit && (
              <div style={{ display: "none" }}>
                {fileList.map((item, index) => (
                  <img key={index} src={item.url} alt="" />
                ))}
              </div>
            )}
          </Form.Item>
          <CheckBokComponent
            form={form}
            name="labels"
            label="标签"
            options={orderLabel.map((v) => ({
              label: v,
              value: v,
            }))}
          />
          <UserSelector
            form={form}
            name="ccUserIDs"
            label="抄送人"
            placeholder="请选择抄送人"
            multiple={true}
          />
          <Form.Item
            name="workOrderTypeID"
            label="工单类型"
            rules={[
              {
                required: true,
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
          <RemoteSelect name="machineID" label="SN" form={form} />
          <Form.Item
            name="priority"
            label="优先级"
            rules={[
              {
                required: true,
                message: "请选择优先级",
              },
            ]}
            trigger="onConfirm"
            valuePropName="value"
            initialValue={["middle"]}
            onClick={(_, datePickerRef: RefObject<DatePickerRef>) => {
              datePickerRef.current?.open();
            }}
          >
            <Picker
              columns={[
                Object.entries(exigencyOption).map((v) => ({
                  label: v[1],
                  value: v[0],
                })),
              ]}
            >
              {(items) => {
                return items?.every((item) => item === null)
                  ? "未选择"
                  : items?.map((item) => item?.label ?? "未选择").join(" - ");
              }}
            </Picker>
          </Form.Item>
          <Form.Item
            name="customerID"
            label="客户"
            trigger="onConfirm"
            valuePropName="value"
            onClick={(_, datePickerRef: RefObject<DatePickerRef>) => {
              datePickerRef.current?.open();
            }}
          >
            <Picker columns={[assetCustomerData]}>
              {(items) => {
                return items?.every((item) => item === null)
                  ? "未选择"
                  : items?.map((item) => item?.label ?? "未选择").join(" - ");
              }}
            </Picker>
          </Form.Item>
          <Form.Item
            name="manufacturerID"
            label="厂商"
            trigger="onConfirm"
            valuePropName="value"
            onClick={(_, datePickerRef: RefObject<DatePickerRef>) => {
              datePickerRef.current?.open();
            }}
          >
            <Picker columns={[manufacturerData]}>
              {(items) => {
                return items?.every((item) => item === null)
                  ? "未选择"
                  : items?.map((item) => item?.label ?? "未选择").join(" - ");
              }}
            </Picker>
          </Form.Item>
          <Form.Item
            name="faultyReportTime"
            label="报障时间"
            trigger="onConfirm"
            rules={[]}
            onClick={(_, datePickerRef: RefObject<DatePickerRef>) => {
              datePickerRef.current?.open();
            }}
          >
            <DatePicker precision="minute">
              {(value) => {
                return value
                  ? dayjs(value).format("YYYY-MM-DD HH:mm")
                  : "请选择日期";
              }}
            </DatePicker>
          </Form.Item>
          <Form.Item
            name="faultyDeliveryTime"
            label="交付时间"
            trigger="onConfirm"
            rules={[]}
            onClick={(_, datePickerRef: RefObject<DatePickerRef>) => {
              datePickerRef.current?.open();
            }}
          >
            <DatePicker precision="minute">
              {(value) => {
                return value
                  ? dayjs(value).format("YYYY-MM-DD HH:mm")
                  : "请选择日期";
              }}
            </DatePicker>
          </Form.Item>
          <Form.Item name="faultyPart" label="故障件" layout="vertical">
            <TextArea placeholder="请输入内容" autoSize={{ minRows: 2 }} />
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
            const body: API.CreateWorkOrderReq = {
              /** 工单标题，描述工单内容 */
              title: data.title,
              /** 描述信息 */
              description: data.description,
              /** 标签，用逗号分隔 */
              labels: data.labels?.join(","),
              /** 抄送人 ID 列表，用逗号","隔开 */
              ccUserIDs: data.ccUserIDs?.length
                ? data.ccUserIDs?.join(",")
                : undefined,
              /** 工单类型ID */
              workOrderTypeID: data.workOrderTypeID?.[0],
              /** 本次操作关联的附件 ID 列表，用逗号","隔开 */
              attachmentIDs: attachmentIDs.length
                ? attachmentIDs?.map((v) => v?.id)?.join(",")
                : undefined,
              /** 工单内容 */
              content: data.content,
              /** 客户ID */
              customerID: data.customerID?.[0],
              /** 数据中心ID */
              dataCenterID: localStorage.getItem("dataCenterId") || undefined,
              /** 故障交付时间 */
              faultyDeliveryTime: data?.faultyDeliveryTime
                ? formatIsoTime(data.faultyDeliveryTime)
                : undefined,
              /** 故障部件 */
              faultyPart: data.faultyPart,
              /** 故障上报时间 */
              faultyReportTime: data?.faultyReportTime
                ? formatIsoTime(data.faultyReportTime)
                : undefined,
              /** 设备ID */
              machineID: data.machineID,
              /** 厂商ID */
              manufacturerID: data.manufacturerID?.[0],
              /** 通知方式配置 */
              notifyConfig: "lark",
              /** 优先级 */
              priority: data.priority?.[0],
              /** SLA 期望解决时间，工单需在此时时间前完成 */
              // slaDeadline?: string;
              /** 工单来源 pc/h5 */
              source: "h5",
            };
            if (isEdit && orderID) {
              // 编辑模式 - 调用 PUT 接口
              await workOrderPut({ id: orderID, ...body });
            } else {
              // 新增模式 - 调用 POST 接口
              await workOrderAdd(body);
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
export default CreateOrderComponent;
