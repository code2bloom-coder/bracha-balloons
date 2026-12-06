import path from "node:path";
import { fileURLToPath } from "node:url";

// כתובת משנה לאתר ב-GitHub Pages (למשל /bracha-balloons). בפיתוח מקומי ובדומיין משלה היא ריקה.
const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // אתר סטטי: נבנה לתיקיית out ואפשר להעלות לכל אחסון סטטי
  output: "export",
  basePath,
  trailingSlash: true,
  images: { unoptimized: true },
  turbopack: { root: path.dirname(fileURLToPath(import.meta.url)) },
};

export default nextConfig;
