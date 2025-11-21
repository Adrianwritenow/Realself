"use client";

import "./globals.css";

import { ThemeProvider, createTheme } from "@mui/material/styles";

import CssBaseline from "@mui/material/CssBaseline";
import { SelectedServiceProvider } from "./context/SelectedServiceContext";

const theme = createTheme({
  palette: {
    primary: {
      main: "#1976d2", // light customization
    },
    secondary: {
      main: "#9c27b0",
    },
  },
  shape: {
    borderRadius: 8,
  },
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body >
      <ThemeProvider theme={theme}>
          <CssBaseline />

        <SelectedServiceProvider>
          {children}
        </SelectedServiceProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
