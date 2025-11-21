import "./globals.css";

import { SelectedServiceProvider } from "./context/SelectedServiceContext";

export const metadata = {
  title: "Booking App",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <SelectedServiceProvider>{children}</SelectedServiceProvider>
      </body>
    </html>
  );
}
