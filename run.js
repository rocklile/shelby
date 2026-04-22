/**
 * ShelbyServes 发布版入口
 * 运行: node run.js（需在 dist 目录，且已 npm install）
 * 或: 在项目根目录执行 node dist/run.js
 */
import { fileURLToPath } from "url";
import { dirname } from "path";
const __dirname = dirname(fileURLToPath(import.meta.url));
process.env.APP_ROOT = __dirname;
await import("./bundle.js");
