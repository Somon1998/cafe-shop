import { ImageResponse } from "next/og";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "linear-gradient(135deg, #f97316 0%, #dc2626 100%)",
          borderRadius: 40,
        }}
      >
        <svg
          width="96"
          height="96"
          viewBox="0 0 32 32"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <g
            stroke="#ffffff"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M11.5 7.5v11.5" />
            <path d="M9.5 7.5v5.5a2 2 0 0 0 4 0V7.5" />
            <path d="M20.5 7.5v11.5" />
            <path d="M18.5 7.5c0 3.2 1.4 5.2 3.5 6.8" />
          </g>
        </svg>
      </div>
    ),
    { ...size },
  );
}
