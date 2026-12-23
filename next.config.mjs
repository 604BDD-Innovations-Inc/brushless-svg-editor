import path from "node:path";
import { fileURLToPath } from "node:url";

const here = path.dirname(fileURLToPath(import.meta.url));

/** @type {import('next').NextConfig} */
const nextConfig = {
  // Stops Next from guessing the project root when a lockfile exists in a parent folder.
  outputFileTracingRoot: here,
};

export default nextConfig;
