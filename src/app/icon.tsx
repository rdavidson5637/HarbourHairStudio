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
          background: "#FDE8E9",
          borderRadius: "50%",
          border: "2px solid #F43F5E",
          color: "#F43F5E",
          fontSize: 11,
          fontWeight: 700,
          fontFamily: "serif",
        }}
      >
        HHS
      </div>
    ),
    { ...size }
  );
}
