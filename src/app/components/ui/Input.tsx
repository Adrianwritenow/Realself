"use client";

import Button from "@mui/material/Button";

interface Props {
  children: React.ReactNode;
  loading?: boolean;
  color?: "primary" | "secondary";
  onClick?: () => void;
  type?: "button" | "submit";
}

export default function AppButton({ children, loading, color = "primary", ...props }: Props) {
  return (
    <Button
      variant="contained"
      color={color}
      disabled={loading}
      {...props}
    >
      {loading ? "Loading..." : children}
    </Button>
  );
}
