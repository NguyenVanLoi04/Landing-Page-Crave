import Image from "next/image";
import { MapPin, Play } from "lucide-react";

const WHEEL_SIZE = 228;
const OUTER_SIZE = 256;
const WHEEL_RADIUS = WHEEL_SIZE / 2;
const RIM_DOT_COUNT = 16;
const RIM_DOT_RADIUS = OUTER_SIZE / 2 - 7;

const WHEEL_PALETTE = [
  "#2563EB", // Royal Blue
  "#0EA5E9", // Crisp Sky
  "#10B981", // Fresh Mint
  "#F59E0B", // Warm Amber
  "#EC4899", // Berry Rose
  "#8B5CF6", // Soft Violet
];

interface WheelSegment {
  id: string;
  label: string;
  image: string;
}

const WHEEL_SEGMENTS: WheelSegment[] = [
  {
    id: "1",
    label: "Phở Bò",
    image: "/assets/hero-dish-pho.png",
  },
  {
    id: "2",
    label: "Bánh Mì",
    image: "/assets/banh-mi-thit-nuong.png",
  },
  {
    id: "3",
    label: "Gà Rán",
    image: "/assets/ga-ran-gion-cay.jpg",
  },
  {
    id: "4",
    label: "Mì Ý Gà",
    image: "/assets/jollibee-cap-doi-an-y.jpg",
  },
  {
    id: "5",
    label: "Trà Nho",
    image: "/assets/phuc-long-nho-mau-don.jpg",
  },
  {
    id: "6",
    label: "Ăn Vặt",
    image: "/assets/playlist-street-food.jpg",
  },
];

const polarToCartesian = (
  cx: number,
  cy: number,
  r: number,
  angleInDegrees: number
) => {
  const angleInRadians = ((angleInDegrees - 90) * Math.PI) / 180.0;
  return {
    x: Number((cx + r * Math.cos(angleInRadians)).toFixed(2)),
    y: Number((cy + r * Math.sin(angleInRadians)).toFixed(2)),
  };
};

const createSlicePath = (
  cx: number,
  cy: number,
  r: number,
  startAngle: number,
  endAngle: number
) => {
  const start = polarToCartesian(cx, cy, r, endAngle);
  const end = polarToCartesian(cx, cy, r, startAngle);
  const largeArcFlag = endAngle - startAngle <= 180 ? "0" : "1";
  return [
    "M",
    cx,
    cy,
    "L",
    start.x,
    start.y,
    "A",
    r,
    r,
    0,
    largeArcFlag,
    0,
    end.x,
    end.y,
    "Z",
  ].join(" ");
};

export default function InteractiveWheel() {
  const segmentCount = WHEEL_SEGMENTS.length;
  const segmentAngle = 360 / segmentCount;

  return (
    <div className="flex flex-col items-center justify-center pt-4 pb-1 w-full select-none">
      {/* Top Active Pointer Pill */}
      <div className="relative z-20 flex flex-col items-center ">
        <div className="inline-flex items-center gap-1 bg-crave-primary-hover text-white px-3 py-1 rounded-full border-2 border-white shadow-[0_4px_10px_rgba(0,94,184,0.28)]">

          <span className="text-[10px] font-extrabold tracking-wide uppercase">
            Selected
          </span>
        </div>
        <div
          className="w-0 h-0 border-l-[7px] border-r-[7px] border-t-[9px] border-l-transparent border-r-transparent border-t-crave-primary-hover"
          aria-hidden="true"
        />
      </div>

      {/* Festive Outer Wheel Rim */}
      <div
        style={{ width: OUTER_SIZE, height: OUTER_SIZE }}
        className="relative rounded-full bg-white border-4 border-crave-accent-subtle shadow-[0_12px_28px_rgba(0,94,184,0.16)] flex items-center justify-center"
      >
        {/* Rim Lights */}
        {Array.from({ length: RIM_DOT_COUNT }).map((_, idx) => {
          const dotAngle = (idx * 360) / RIM_DOT_COUNT;
          const isEven = idx % 2 === 0;
          return (
            <span
              key={`rim-dot-${idx}`}
              style={{
                transform: `rotate(${dotAngle}deg) translateY(-${RIM_DOT_RADIUS}px)`,
              }}
              className={`absolute size-[6px] rounded-full ${isEven ? "bg-crave-primary" : "bg-crave-accent-subtle"
                }`}
            />
          );
        })}

        {/* Wheel Body */}
        <div
          style={{ width: WHEEL_SIZE, height: WHEEL_SIZE }}
          className="relative rounded-full overflow-hidden bg-white border-[3px] border-white flex items-center justify-center"
        >
          {/* Colorful SVG Pie Slices */}
          <svg
            width={WHEEL_SIZE}
            height={WHEEL_SIZE}
            viewBox={`0 0 ${WHEEL_SIZE} ${WHEEL_SIZE}`}
            className="absolute inset-0"
          >
            <g>
              {WHEEL_SEGMENTS.map((seg, idx) => {
                const startAngle = idx * segmentAngle - segmentAngle / 2;
                const endAngle = idx * segmentAngle + segmentAngle / 2;
                const sliceColor = WHEEL_PALETTE[idx % WHEEL_PALETTE.length];

                return (
                  <path
                    key={`slice-${seg.id}`}
                    d={createSlicePath(
                      WHEEL_RADIUS,
                      WHEEL_RADIUS,
                      WHEEL_RADIUS,
                      startAngle,
                      endAngle
                    )}
                    fill={sliceColor}
                    stroke="#FFFFFF"
                    strokeWidth={2.5}
                  />
                );
              })}
            </g>
          </svg>

          {/* Radial Food Thumbnails */}
          {WHEEL_SEGMENTS.map((seg, idx) => {
            const angle = idx * segmentAngle;
            const radiusOffset = -Math.round(WHEEL_RADIUS * 0.62);

            return (
              <div
                key={`slot-${seg.id}`}
                style={{
                  transform: `rotate(${angle}deg) translateY(${radiusOffset}px)`,
                }}
                className="absolute z-10 flex items-center justify-center"
              >
              </div>
            );
          })}

          {/* Center Hub */}
          <div className="relative z-20 size-[60px] rounded-full bg-crave-primary border-[3.5px] border-white shadow-[0_4px_12px_rgba(0,71,141,0.38)] flex flex-col items-center justify-center text-white">
            <Play className="size-4 fill-white ml-0.5" />
            <span className="text-[9px] font-black tracking-wider mt-0.5 uppercase">
              SPIN
            </span>
          </div>
        </div>
      </div>


    </div>
  );
}
