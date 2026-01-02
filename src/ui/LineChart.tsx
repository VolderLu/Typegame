interface DataPoint {
  date: string;
  value: number;
}

interface LineChartProps {
  data: DataPoint[];
  width?: number;
  height?: number;
  color?: string;
  label?: string;
}

export default function LineChart({
  data,
  width = 600,
  height = 300,
  color = '#3b82f6',
  label = 'Value',
}: LineChartProps) {
  if (data.length === 0) {
    return (
      <div
        className="flex items-center justify-center bg-gray-800/40 rounded-lg"
        style={{ width, height }}
      >
        <p className="text-gray-500">尚無資料</p>
      </div>
    );
  }

  const padding = 40;
  const chartWidth = width - padding * 2;
  const chartHeight = height - padding * 2;

  // 找出最大值和最小值
  const values = data.map((d) => d.value);
  const maxValue = Math.max(...values);
  const minValue = Math.min(...values, 0);
  const valueRange = maxValue - minValue || 1; // 避免除以 0

  // 計算點的位置
  const points = data.map((d, i) => {
    const x = padding + (i / (data.length - 1 || 1)) * chartWidth;
    const y = padding + chartHeight - ((d.value - minValue) / valueRange) * chartHeight;
    return { x, y, ...d };
  });

  // 建立路徑
  const pathD = points
    .map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.x} ${p.y}`)
    .join(' ');

  return (
    <div className="bg-gray-800/40 rounded-lg p-4">
      <p className="text-sm text-gray-400 mb-2">{label}</p>
      <svg width={width} height={height} className="overflow-visible">
        {/* 網格線 */}
        <line
          x1={padding}
          y1={padding + chartHeight}
          x2={padding + chartWidth}
          y2={padding + chartHeight}
          stroke="#374151"
          strokeWidth="1"
        />
        <line
          x1={padding}
          y1={padding}
          x2={padding}
          y2={padding + chartHeight}
          stroke="#374151"
          strokeWidth="1"
        />

        {/* 折線 */}
        <path d={pathD} fill="none" stroke={color} strokeWidth="2" />

        {/* 資料點 */}
        {points.map((p, i) => (
          <g key={i}>
            <circle cx={p.x} cy={p.y} r="4" fill={color} />
            {/* 日期標籤（每隔一個顯示） */}
            {i % 2 === 0 && (
              <text
                x={p.x}
                y={padding + chartHeight + 20}
                textAnchor="middle"
                fill="#9ca3af"
                fontSize="10"
              >
                {p.date.slice(5)} {/* MM-DD */}
              </text>
            )}
            {/* 數值標籤（hover 時顯示） */}
            <title>
              {p.date}: {p.value.toFixed(1)}
            </title>
          </g>
        ))}

        {/* Y 軸標籤 */}
        <text
          x={padding - 10}
          y={padding - 10}
          textAnchor="end"
          fill="#9ca3af"
          fontSize="12"
        >
          {maxValue.toFixed(0)}
        </text>
        <text
          x={padding - 10}
          y={padding + chartHeight + 5}
          textAnchor="end"
          fill="#9ca3af"
          fontSize="12"
        >
          {minValue.toFixed(0)}
        </text>
      </svg>
    </div>
  );
}
