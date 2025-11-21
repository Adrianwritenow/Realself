import { headers } from "next/headers";

export async function getBaseUrl() {
  const allHeaders = await headers();
  const host = allHeaders.get("host")!;
  const protocol = process.env.NODE_ENV === "development" ? "http" : "https";
  return `${protocol}://${host}`;
}
