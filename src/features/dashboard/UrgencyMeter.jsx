import { useCallback, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { PieChart, Pie, Cell, Sector } from "recharts";

const COLORS = ["#22c55e", "#eab308", "#ef4444"];
const PRIORITIES = ["LOW", "MEDIUM", "HIGH"];

function ActiveShape(props) {
  const { cx, cy, innerRadius, outerRadius, startAngle, endAngle, fill } =
    props;

  return (
    <Sector
      cx={cx}
      cy={cy}
      innerRadius={innerRadius - 4}
      outerRadius={outerRadius + 4}
      startAngle={startAngle}
      endAngle={endAngle}
      fill={fill}
      style={{ cursor: "pointer", transition: "all 0.2s ease" }}
    />
  );
}

const RADIAN = Math.PI / 180;

function Needle({ cx, cy, radius, rotation }) {
  const tipX = cx + radius;
  const arrowSize = 6;

  return (
    <g>
      <g
        style={{
          transformOrigin: `${cx}px ${cy}px`,
          transform: `rotate(${rotation}deg)`,
          transition: "transform 1s cubic-bezier(0.34, 1.56, 0.64, 1)",
        }}
      >
        <line
          x1={cx}
          y1={cy}
          x2={tipX}
          y2={cy}
          stroke="#374151"
          strokeWidth={3}
        />
        <polygon
          points={`${tipX + arrowSize},${cy} ${tipX - arrowSize},${cy - arrowSize} ${tipX - arrowSize},${cy + arrowSize}`}
          fill="#374151"
        />
      </g>
      <circle cx={cx} cy={cy} r={6} fill="#374151" />
    </g>
  );
}

function UrgencyMeter({ byPriority }) {
  const navigate = useNavigate();
  const [activeIndex, setActiveIndex] = useState(null);

  const high = byPriority["HIGH"] ?? 0;
  const medium = byPriority["MEDIUM"] ?? 0;
  const low = byPriority["LOW"] ?? 0;
  const total = high + medium + low || 1;

  // Urgency score: 0 (all low) to 1 (all high)
  const urgency = (high * 1 + medium * 0.5 + low * 0) / total;

  // Map urgency [0..1] to angle [180..0] (left=low, right=high)
  const needleAngle = 180 - urgency * 180;

  const [needleRotation, setNeedleRotation] = useState(-180);

  useEffect(() => {
    const timeout = setTimeout(() => setNeedleRotation(-needleAngle), 50);
    return () => clearTimeout(timeout);
  }, [needleAngle]);

  const data = [
    { name: "Low", value: 1 },
    { name: "Medium", value: 1 },
    { name: "High", value: 1 },
  ];

  const onMouseEnter = useCallback((_, index) => setActiveIndex(index), []);
  const onMouseLeave = useCallback(() => setActiveIndex(null), []);
  const onClick = useCallback(
    (_, index) => navigate(`/tickets?priority=${PRIORITIES[index]}`),
    [navigate],
  );

  const cx = 150;
  const cy = 130;
  const outerRadius = 110;
  const needleRadius = outerRadius - 50;

  return (
    <div className="flex flex-col items-center rounded-md border border-grey-100 bg-grey-0 p-6">
      <h5 className="mb-2 text-[1.2rem] font-semibold uppercase tracking-[0.4px] text-grey-500">
        Urgency Meter (by priority)
      </h5>
      <div className="relative" style={{ width: 300, height: 150 }}>
        <PieChart width={300} height={150}>
          <Pie
            data={data}
            cx={cx}
            cy={cy}
            startAngle={180}
            endAngle={0}
            innerRadius={70}
            outerRadius={outerRadius}
            dataKey="value"
            stroke="none"
            isAnimationActive={true}
            animationBegin={0}
            animationDuration={800}
            animationEasing="ease-out"
            activeIndex={activeIndex}
            activeShape={ActiveShape}
            onMouseEnter={onMouseEnter}
            onMouseLeave={onMouseLeave}
            onClick={onClick}
          >
            {data.map((_, i) => (
              <Cell key={i} fill={COLORS[i]} style={{ cursor: "pointer" }} />
            ))}
          </Pie>
        </PieChart>
        <svg
          width={300}
          height={150}
          className="pointer-events-none absolute left-0 top-0"
        >
          <Needle cx={cx} cy={cy} radius={needleRadius} rotation={needleRotation} />
        </svg>
      </div>
      <div className="flex gap-6 text-[1.6rem] font-medium">
        <span className="flex items-center gap-2">
          <span className="inline-block h-4 w-4 rounded-full bg-green-500" />
          Low: {low}
        </span>
        <span className="flex items-center gap-2">
          <span className="inline-block h-4 w-4 rounded-full bg-yellow-500" />
          Medium: {medium}
        </span>
        <span className="flex items-center gap-2">
          <span className="inline-block h-4 w-4 rounded-full bg-red-500" />
          High: {high}
        </span>
      </div>
    </div>
  );
}

export default UrgencyMeter;
