import { ImageResponse } from "next/og";

export const size = { width: 512, height: 512 };
export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "linear-gradient(135deg, #071a20 0%, #16474b 100%)",
          borderRadius: 112,
        }}
      >
        <svg width="352" height="352" viewBox="0 0 36 36" fill="none">
          <rect x="7" y="7" width="22" height="22" rx="2" stroke="white" strokeOpacity=".72" strokeWidth="1" />
          <path d="M10 12.5L13.5 24L18 15.5L22.5 24L26 12.5" stroke="white" strokeWidth="1.8" strokeLinecap="square" strokeLinejoin="miter" />
        </svg>
      </div>
    ),
    { ...size }
  );
}
