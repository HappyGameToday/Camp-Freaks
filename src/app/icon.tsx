import { ImageResponse } from "next/og";

export const size = { width: 32, height: 32 };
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
          background: "#2f5233",
          borderRadius: 6,
        }}
      >
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#f7f4ec" strokeWidth="2">
          <path d="M3.5 21 12 3l8.5 18" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M7.5 13 12 3l4.5 10" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M2 21h20" strokeLinecap="round" />
        </svg>
      </div>
    ),
    size
  );
}
