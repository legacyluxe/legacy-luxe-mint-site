"use client";
import { CrossmintPayButton } from "@crossmint/client-sdk-react-ui";

export default function CrossmintButton() {
  const clientId = process.env.NEXT_PUBLIC_CROSSMINT_CLIENT_ID || "";

  return (
    <div
      style={{
        width: "100%",
        display: "flex",
        justifyContent: "center",
      }}
    >
      <CrossmintPayButton
        clientId={clientId}
        // Force inline, centered, non-floating
        style={{
          position: "static",
          inset: "auto",
          transform: "none",
          width: "100%",
          maxWidth: 340,
          boxShadow: "none",
        }}
      />
    </div>
  );
}
