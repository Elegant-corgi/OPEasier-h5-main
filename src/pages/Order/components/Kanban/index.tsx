import { useUserStore } from "@/store/userStore";
import { workOrderKanbanGet } from "@/services/ops/workOrder";
import { initFlatform } from "@/utils/constants";
import { dataCenterGetFn, environmentData, platformGetFn } from "@/utils/storage";
import { DatePicker, DotLoading, NavBar, Toast } from "antd-mobile";
import dayjs from "dayjs";
import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import "./index.less";

const PIE_COLORS = [
  "#4A84FF",
  "#64D1FF",
  "#7B5BFF",
  "#F8D45D",
  "#36CFC9",
  "#FA8C16",
  "#F759AB",
  "#13C2C2",
];

type KanbanInfoExt = API.KanbanInfo & {
  countWorkOrderExpired?: number;
  pieExpiredWorkOrderType?: API.PieData[];
  pieWorkOrderCustomer?: API.PieData[];
};

type PieItem = {
  color: string;
  name: string;
  value: number;
};

type PieSegment = PieItem & {
  endAngle: number;
  startAngle: number;
};

const polarToCartesian = (
  centerX: number,
  centerY: number,
  radius: number,
  angleInDegrees: number,
) => {
  const angleInRadians = ((angleInDegrees - 90) * Math.PI) / 180;
  return {
    x: centerX + radius * Math.cos(angleInRadians),
    y: centerY + radius * Math.sin(angleInRadians),
  };
};

const buildSlicePath = (
  centerX: number,
  centerY: number,
  radius: number,
  startAngle: number,
  endAngle: number,
) => {
  const safeEndAngle =
    endAngle - startAngle >= 360 ? startAngle + 359.999 : endAngle;
  const start = polarToCartesian(centerX, centerY, radius, startAngle);
  const end = polarToCartesian(centerX, centerY, radius, safeEndAngle);
  const largeArcFlag = safeEndAngle - startAngle > 180 ? 1 : 0;

  return [
    `M ${centerX} ${centerY}`,
    `L ${start.x} ${start.y}`,
    `A ${radius} ${radius} 0 ${largeArcFlag} 1 ${end.x} ${end.y}`,
    "Z",
  ].join(" ");
};

const normalizePieData = (source?: API.PieData[]): PieItem[] => {
  return (source || [])
    .map((item, index) => ({
      color: PIE_COLORS[index % PIE_COLORS.length],
      name: item.name || "-",
      value: Number(item.value || 0),
    }))
    .filter((item) => item.value > 0);
};

const toSegments = (data: PieItem[]): PieSegment[] => {
  const total = data.reduce((sum, item) => sum + item.value, 0);
  if (!total) {
    return [];
  }
  let cursor = 0;
  return data.map((item) => {
    const startAngle = cursor;
    const angle = (item.value / total) * 360;
    const endAngle = startAngle + angle;
    cursor = endAngle;
    return {
      ...item,
      endAngle,
      startAngle,
    };
  });
};

const PieChart: React.FC<{
  activeIndex: number;
  items: PieItem[];
}> = ({ activeIndex, items }) => {
  const segments = toSegments(items);
  const centerX = 120;
  const centerY = 100;
  const radius = 56;

  if (!segments.length) {
    return <div className="kanban-empty">暂无统计数据</div>;
  }

  return (
    <svg className="kanban-pie-chart" viewBox="0 0 260 220" role="img">
      <g transform={`translate(${centerX}, ${centerY})`}>
        <circle cx={0} cy={0} r={radius + 2} fill="#f6f9ff" />
      </g>
      {segments.map((segment, index) => (
        <path
          key={`${segment.name}-${index}`}
          d={buildSlicePath(
            centerX,
            centerY,
            radius,
            segment.startAngle,
            segment.endAngle,
          )}
          fill={segment.color}
          opacity={activeIndex === index ? 1 : 0.86}
          stroke="#ffffff"
          strokeWidth={2}
        />
      ))}
      {segments.map((segment, index) => {
        const middleAngle = segment.startAngle + (segment.endAngle - segment.startAngle) / 2;
        const lineStart = polarToCartesian(centerX, centerY, radius + 2, middleAngle);
        const lineMiddle = polarToCartesian(centerX, centerY, radius + 18, middleAngle);
        const isRight = Math.cos(((middleAngle - 90) * Math.PI) / 180) >= 0;
        const lineEndX = lineMiddle.x + (isRight ? 24 : -24);
        const labelX = lineEndX + (isRight ? 4 : -4);

        return (
          <g key={`label-${segment.name}-${index}`} opacity={activeIndex === index ? 1 : 0.7}>
            <polyline
              fill="none"
              points={`${lineStart.x},${lineStart.y} ${lineMiddle.x},${lineMiddle.y} ${lineEndX},${lineMiddle.y}`}
              stroke={segment.color}
              strokeWidth={2}
            />
            <text
              x={labelX}
              y={lineMiddle.y + 4}
              fill={segment.color}
              fontSize={11}
              fontWeight={500}
              textAnchor={isRight ? "start" : "end"}
            >
              {segment.name}
            </text>
          </g>
        );
      })}
    </svg>
  );
};

const PieSection: React.FC<{
  badgeType: "danger" | "primary" | "warning";
  data?: API.PieData[];
  title: string;
}> = ({ badgeType, data, title }) => {
  const pieData = normalizePieData(data);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    setActiveIndex(0);
  }, [pieData.length]);

  const hasData = pieData.length > 0;
  const current = pieData[activeIndex] || pieData[0];

  const goPrev = () => {
    if (pieData.length <= 1) {
      return;
    }
    setActiveIndex((index) => (index - 1 + pieData.length) % pieData.length);
  };

  const goNext = () => {
    if (pieData.length <= 1) {
      return;
    }
    setActiveIndex((index) => (index + 1) % pieData.length);
  };

  return (
    <section className="kanban-section">
      <div className={`kanban-section-badge ${badgeType}`}>{title}</div>
      <PieChart activeIndex={activeIndex} items={pieData} />
      <div className="kanban-section-footer">
        {hasData ? (
          <div className="kanban-legend">
            <span
              className="kanban-legend-dot"
              style={{
                backgroundColor: current.color,
              }}
            />
            <span>{current.name}</span>
          </div>
        ) : (
          <div className="kanban-legend">暂无可展示类别</div>
        )}
        {hasData && (
          <div className="kanban-pager">
            <button type="button" onClick={goPrev}>
              ▲
            </button>
            <span>
              {activeIndex + 1}/{pieData.length}
            </span>
            <button type="button" onClick={goNext}>
              ▼
            </button>
          </div>
        )}
      </div>
    </section>
  );
};

const WorkOrderKanbanComponent: React.FC = () => {
  const navigate = useNavigate();
  const { user } = useUserStore();
  const [selectedDate, setSelectedDate] = useState<Date>(() =>
    dayjs().startOf("day").toDate(),
  );
  const [loading, setLoading] = useState(false);
  const [kanbanData, setKanbanData] = useState<KanbanInfoExt>({});

  const platformName = useMemo(() => {
    const platformValue = platformGetFn() || initFlatform;
    return (
      environmentData.find((item) => item.value === platformValue)?.label ||
      platformValue
    );
  }, []);

  const dataCenterName = useMemo(() => {
    const currentDataCenterId = dataCenterGetFn();
    return (
      user?.dataCenters?.find((item) => item.id === currentDataCenterId)?.name ||
      "-"
    );
  }, [user?.dataCenters]);

  const loadKanban = async (targetDate: Date) => {
    const dayText = dayjs(targetDate).format("YYYY-MM-DD");
    setLoading(true);
    try {
      const response = await workOrderKanbanGet({
        createdAtEnd: `${dayText}T23:59:59+08:00`,
        createdAtStart: `${dayText}T00:00:00+08:00`,
      });
      setKanbanData((response.data || {}) as KanbanInfoExt);
    } catch {
      Toast.show({
        content: "工单统计加载失败，请稍后重试",
        icon: "fail",
      });
      setKanbanData({});
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    void loadKanban(selectedDate);
  }, [selectedDate]);

  return (
    <div className="work-order-kanban-page">
      <NavBar
        onBack={() => {
          navigate(-1);
        }}
      >
        工单统计
      </NavBar>
      <div className="work-order-kanban-content">
        <div className="work-order-kanban-card">
          <div className="kanban-header">
            <h2>工单统计</h2>
            <button
              type="button"
              className="kanban-refresh"
              onClick={() => {
                void loadKanban(selectedDate);
              }}
            >
              刷新
            </button>
          </div>

          <div className="kanban-date-row">
            <span>日期：</span>
            <DatePicker
              precision="day"
              value={selectedDate}
              onConfirm={(value) => {
                setSelectedDate(value);
              }}
            >
              {(value) => (
                <span className="kanban-date-value">
                  {dayjs(value || selectedDate).format("YYYY-MM-DD")}
                </span>
              )}
            </DatePicker>
          </div>

          <div className="kanban-summary-grid">
            <div className="summary-item">
              <span className="summary-title">平台信息</span>
              <span className="summary-value">{platformName}</span>
            </div>
            <div className="summary-item">
              <span className="summary-title">数据中心</span>
              <span className="summary-value">{dataCenterName}</span>
            </div>
          </div>

          <div className="kanban-total-processing">
            处理中工单总数：{Number(kanbanData.countWorckOrderTotal || 0)}个
          </div>

          <div className="kanban-divider" />

          {loading ? (
            <div className="kanban-loading">
              <DotLoading />
              <span>加载中...</span>
            </div>
          ) : (
            <>
              <PieSection
                badgeType="primary"
                data={kanbanData.pieWorkOrderType}
                title={`工单总数：${Number(kanbanData.countWorckOrderTotal || 0)}个`}
              />
              <PieSection
                badgeType="danger"
                data={kanbanData.pieExpiredWorkOrderType}
                title={`超时工单：${Number(kanbanData.countWorkOrderExpired || 0)}个`}
              />
              <PieSection
                badgeType="warning"
                data={kanbanData.pieWorkOrderCustomer}
                title="客户分布"
              />
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default WorkOrderKanbanComponent;
